import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from "react";

import { MAX_CHARS } from "../../utils/chatProtocol";
import { contact } from "../../utils/constants";
import { type ChatMessage, useChat } from "../../utils/useChat";
import { buildWhatsAppLink } from "../../utils/whatsapp";
import { buttonClass } from "../Button/buttonStyles";
import { CloseIcon, SendIcon, WhatsAppIcon } from "../Icons/Icons";

const GREETING =
  "¡Hola! Soy el asistente de Oralvita. Puedo resolver dudas sobre nuestros servicios, horarios y ubicación, o ayudarte a agendar una cita.";

const QUICK_REPLIES = [
  "¿Qué servicios ofrecen?",
  "¿Cuál es su horario y ubicación?",
  "Quiero agendar una cita",
] as const;

const bubbleBase = "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap";
const assistantBubble = `${bubbleBase} self-start rounded-bl-md bg-surface text-body`;
const userBubble = `${bubbleBase} self-end rounded-br-md bg-primary text-on-primary`;

function AssistantMessage({ message }: { message: ChatMessage }) {
  const { text, appointment } = message;
  return (
    <>
      {text && (
        <p className={assistantBubble}>
          <span className="sr-only">Asistente: </span>
          {text}
        </p>
      )}
      {appointment && (
        <div className="max-w-[85%] self-start rounded-2xl border border-line bg-card p-4 text-sm">
          <p className="font-semibold text-ink">Tu solicitud de cita</p>
          <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-body">
            <dt className="text-muted">Nombre</dt>
            <dd>{appointment.name}</dd>
            <dt className="text-muted">Motivo</dt>
            <dd>{appointment.reason}</dd>
            <dt className="text-muted">Horario</dt>
            <dd>{appointment.preferredTime}</dd>
          </dl>
          <a
            href={buildWhatsAppLink(appointment)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("primary", "mt-3 w-full gap-2")}
          >
            <WhatsAppIcon className="size-5" />
            Enviar por WhatsApp
          </a>
        </div>
      )}
    </>
  );
}

interface ChatPanelProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Stays mounted while closed so it can animate out and keep the conversation.
 * When closed it is `inert` (no focus, no clicks, hidden from screen readers).
 */
export default function ChatPanel({ open, onClose }: ChatPanelProps) {
  const { messages, status, error, send, retry, reset } = useChat();
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const streaming = status === "streaming";

  // Focus the composer when the panel opens
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Keep the newest message in view
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, error]);

  function submit(text: string) {
    if (!text.trim() || streaming) return;
    void send(text);
    setDraft("");
    inputRef.current?.focus();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submit(draft);
  }

  // Enter sends; Shift+Enter adds a new line
  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit(draft);
    }
  }

  const lastMessage = messages.at(-1);
  const waitingForReply =
    streaming && lastMessage?.role === "assistant" && !lastMessage.text && !lastMessage.appointment;

  return (
    <div
      id="chat-panel"
      role="dialog"
      aria-modal="false"
      aria-labelledby="chat-panel-title"
      inert={!open}
      // Phones: slides up as a sheet. sm+: fades and grows from the button's corner.
      // `visibility` is transitioned too, so the panel stays visible until it has faded out.
      className={`fixed inset-x-0 bottom-0 z-50 flex h-[85dvh] flex-col overflow-hidden rounded-t-2xl border border-line bg-card shadow-float transition-[translate,scale,opacity,visibility] duration-300 ease-out motion-reduce:transition-none sm:inset-x-auto sm:right-6 sm:bottom-28 sm:h-[32rem] sm:max-h-[calc(100dvh-9rem)] sm:w-96 sm:origin-bottom-right sm:rounded-2xl ${
        open
          ? "visible translate-y-0 opacity-100 sm:scale-100"
          : "invisible translate-y-full opacity-0 sm:translate-y-4 sm:scale-95"
      }`}
    >
      <header className="flex items-start justify-between gap-3 border-b border-line bg-surface px-5 py-4">
        <div>
          <h2 id="chat-panel-title" className="font-serif text-lg font-semibold text-ink">
            Asistente Oralvita
          </h2>
          <p className="text-xs text-muted">Respuestas automáticas · no sustituye una consulta</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar chat"
          className="flex size-10 shrink-0 items-center justify-center rounded-lg text-ink hover:bg-primary/5 focus-visible:outline-3 focus-visible:outline-focus"
        >
          <CloseIcon className="size-5" />
        </button>
      </header>

      <div
        ref={listRef}
        aria-live="polite"
        aria-busy={streaming}
        className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4"
      >
        <p className={assistantBubble}>
          <span className="sr-only">Asistente: </span>
          {GREETING}
        </p>

        {messages.map((message) =>
          message.role === "user" ? (
            <p key={message.id} className={userBubble}>
              <span className="sr-only">Tú: </span>
              {message.text}
            </p>
          ) : (
            <AssistantMessage key={message.id} message={message} />
          ),
        )}

        {waitingForReply && (
          <p className={`${assistantBubble} flex items-center gap-1`}>
            <span className="sr-only">El asistente está escribiendo…</span>
            {[0, 150, 300].map((delay) => (
              <span
                key={delay}
                aria-hidden="true"
                className="size-1.5 animate-bounce rounded-full bg-muted motion-reduce:animate-none"
                style={{ animationDelay: `${delay}ms` }}
              />
            ))}
          </p>
        )}

        {error && (
          <div role="alert" className="self-start text-sm text-body">
            <p>{error}</p>
            <button
              type="button"
              onClick={retry}
              className="mt-1 font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-focus"
            >
              Reintentar
            </button>
          </div>
        )}

        {messages.length === 0 && (
          <ul aria-label="Preguntas sugeridas" className="mt-1 flex flex-wrap gap-2">
            {QUICK_REPLIES.map((reply) => (
              <li key={reply}>
                <button
                  type="button"
                  onClick={() => submit(reply)}
                  className="rounded-full border border-primary/40 bg-card px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:border-primary hover:bg-primary/5 focus-visible:outline-3 focus-visible:outline-focus motion-reduce:transition-none"
                >
                  {reply}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex items-end gap-2 border-t border-line px-3 pt-3">
        <label htmlFor="chat-input" className="sr-only">
          Escribe tu mensaje
        </label>
        <textarea
          ref={inputRef}
          id="chat-input"
          rows={1}
          maxLength={MAX_CHARS}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Escribe tu mensaje…"
          // 16px on phones: iOS Safari zooms into any field with a smaller font
          className="max-h-32 min-h-12 min-w-0 flex-1 resize-none rounded-[10px] border border-line bg-card px-3 py-3 text-base text-ink sm:text-sm placeholder:text-muted focus-visible:outline-3 focus-visible:outline-focus"
        />
        <button
          type="submit"
          aria-label="Enviar mensaje"
          disabled={!draft.trim() || streaming}
          className="flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-primary text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
        >
          <SendIcon className="size-5" />
        </button>
      </form>

      <p className="flex flex-wrap items-center justify-between gap-x-3 px-4 pt-2 pb-3 text-xs text-muted">
        <span>
          Para urgencias llama al{" "}
          <a href={contact.phone.href} className="font-medium text-ink underline-offset-4 hover:underline">
            {contact.phone.label}
          </a>
        </span>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={reset}
            className="font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-focus"
          >
            Nueva conversación
          </button>
        )}
      </p>
    </div>
  );
}
