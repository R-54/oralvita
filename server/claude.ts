import Anthropic from "@anthropic-ai/sdk";

import { type AppointmentRequest, type ChatEvent, type ChatTurn } from "../src/utils/chatProtocol.ts";
import { SYSTEM_PROMPT } from "./systemPrompt.ts";

/**
 * Change this one constant to use another Claude model. Claude Haiku 5.5 is the
 * lowest-cost current model. It has no server-side refusal fallback, so the
 * request sends no `fallbacks`: a refusal ends as a friendly `error` event.
 */
const MODEL = "claude-haiku-5-5";

/** Model calls per request: one answer, plus one follow-up after the WhatsApp tool. */
const MAX_MODEL_CALLS = 2;

const TOOL_NAME = "prepare_whatsapp_request";

/** Longest value accepted for each appointment field. */
const MAX_FIELD_CHARS = 200;

// Reads ANTHROPIC_API_KEY from the environment. Server-side only.
const client = new Anthropic();

const whatsappTool: Anthropic.Beta.BetaTool = {
  name: TOOL_NAME,
  description:
    "Muestra al visitante un botón para enviar su solicitud de cita a la clínica por WhatsApp, con el mensaje ya escrito. Úsala solo cuando ya tengas el nombre, el motivo y el día u horario preferido.",
  input_schema: {
    type: "object",
    properties: {
      name: { type: "string", description: "Nombre de la persona que pide la cita." },
      reason: { type: "string", description: "Motivo de la consulta, en pocas palabras." },
      preferredTime: { type: "string", description: "Día u horario preferido, tal como lo dijo la persona." },
    },
    required: ["name", "reason", "preferredTime"],
    additionalProperties: false,
  },
  strict: true,
  eager_input_streaming: true,
};

type Emit = (event: ChatEvent) => Promise<void>;

/** Validates the tool's input: three non-empty strings of reasonable length. */
function parseAppointment(input: unknown): AppointmentRequest | null {
  if (typeof input !== "object" || input === null) return null;
  const { name, reason, preferredTime } = input as Record<string, unknown>;
  const fields = [name, reason, preferredTime].map((value) =>
    typeof value === "string" ? value.trim() : "",
  );
  if (fields.some((value) => !value || value.length > MAX_FIELD_CHARS)) return null;
  const [cleanName, cleanReason, cleanTime] = fields;
  return { name: cleanName, reason: cleanReason, preferredTime: cleanTime };
}

/**
 * Runs one chat request: streams Claude's answer as `text` events and, when it
 * calls the WhatsApp tool, emits a `whatsapp` event and lets it write a closing line.
 */
export async function runChat(turns: ChatTurn[], emit: Emit, signal: AbortSignal) {
  const messages: Anthropic.Beta.BetaMessageParam[] = turns.map(({ role, text }) => ({
    role,
    content: text,
  }));
  let wroteText = false;

  for (let call = 0; call < MAX_MODEL_CALLS; call++) {
    const stream = client.beta.messages.stream(
      {
        model: MODEL,
        max_tokens: 4000,
        output_config: { effort: "low" },
        cache_control: { type: "ephemeral" },
        system: SYSTEM_PROMPT,
        tools: [whatsappTool],
        messages,
      },
      { signal },
    );

    let separated = !wroteText;
    for await (const event of stream) {
      if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
        // Separate the follow-up from the text written before the tool call
        const prefix = separated ? "" : "\n\n";
        separated = true;
        wroteText = true;
        await emit({ type: "text", text: prefix + event.delta.text });
      }
    }
    const message = await stream.finalMessage();

    if (message.stop_reason === "refusal") {
      await emit({
        type: "error",
        message: `No puedo ayudarte con eso. Si tienes dudas, escríbenos o llama a la clínica.`,
      });
      return;
    }

    if (message.stop_reason !== "tool_use") {
      if (!wroteText) {
        await emit({ type: "error", message: "No pude generar una respuesta. Intenta de nuevo." });
      }
      return;
    }

    // Answer every tool call, then let the model write its closing line
    const results: Anthropic.Beta.BetaToolResultBlockParam[] = [];
    for (const block of message.content) {
      if (block.type !== "tool_use") continue;
      const appointment = block.name === TOOL_NAME ? parseAppointment(block.input) : null;
      if (appointment) {
        await emit({ type: "whatsapp", ...appointment });
        results.push({
          type: "tool_result",
          tool_use_id: block.id,
          content: "Se mostró al visitante el botón para enviar su solicitud por WhatsApp.",
        });
      } else {
        results.push({
          type: "tool_result",
          tool_use_id: block.id,
          is_error: true,
          content: "Datos incompletos o no válidos. Pide al visitante el dato que falte.",
        });
      }
    }
    messages.push({ role: "assistant", content: message.content });
    messages.push({ role: "user", content: results });
  }
}

/** Turns an SDK error into a message the visitor can read. */
export function describeError(error: unknown): string {
  if (error instanceof Anthropic.RateLimitError) {
    return "Hay muchas consultas en este momento. Intenta de nuevo en un minuto.";
  }
  if (error instanceof Anthropic.APIConnectionError) {
    return "No pude conectarme con el asistente. Revisa tu conexión e intenta de nuevo.";
  }
  if (error instanceof Anthropic.APIError) {
    return "El asistente no está disponible por ahora. Intenta de nuevo más tarde.";
  }
  return "Ocurrió un error inesperado. Intenta de nuevo.";
}
