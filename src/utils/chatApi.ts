import { type ChatEvent, type ChatRequest, type ChatTurn } from "./chatProtocol";

const ENDPOINT = "/api/chat";

/** Error with a message that can be shown to the visitor as is. */
export class ChatApiError extends Error {}

/**
 * Sends the conversation to the server and calls `onEvent` for each event of its
 * newline-delimited JSON stream, in order.
 */
export async function streamChat(
  turns: ChatTurn[],
  onEvent: (event: ChatEvent) => void,
  signal: AbortSignal,
) {
  const body: ChatRequest = { turns };
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });

  if (!response.ok || !response.body) {
    const fallback =
      response.status === 429
        ? "Demasiadas solicitudes. Intenta de nuevo en unos minutos."
        : "El asistente no está disponible por ahora. Intenta de nuevo más tarde.";
    throw new ChatApiError(fallback);
  }

  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += value;
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      if (line.trim()) onEvent(JSON.parse(line) as ChatEvent);
    }
  }
  if (buffer.trim()) onEvent(JSON.parse(buffer) as ChatEvent);
}
