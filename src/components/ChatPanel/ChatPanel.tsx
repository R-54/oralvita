import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from "react";

import { CloseIcon, SendIcon } from "../Icons/Icons";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const GREETING: Message = {
  id: "greeting",
  role: "assistant",
  text: "¡Hola! Soy el asistente de Oralvita. Puedo resolver dudas sobre nuestros servicios, horarios y ubicación, o ayudarte a agendar una cita.",
};

const QUICK_REPLIES = [
  "¿Qué servicios ofrecen?",
  "¿Cuál es su horario y ubicación?",
  "Quiero agendar una cita",
] as const;

// Phase 1 only: shown until the chat is connected to the assistant API
const PLACEHOLDER_REPLY =
  "Gracias por tu mensaje. El asistente estará disponible muy pronto; mientras tanto, puedes escribirnos desde la sección de contacto.";

interface ChatPanelProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Stays mounted while closed so it can animate out and keep the conversation.
 * When closed it is `inert` (no focus, no clicks, hidden from screen readers).
 */
export default function ChatPanel({ open, onClose }: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Focus the composer when the panel opens
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Keep the newest message in view
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((current) => [
      ...current,
      { id: crypto.randomUUID(), role: "user", text: trimmed },
      { id: crypto.randomUUID(), role: "assistant", text: PLACEHOLDER_REPLY },
    ]);
    setDraft("");
    inputRef.current?.focus();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(draft);
  }

  // Enter sends; Shift+Enter adds a new line
  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send(draft);
    }
  }

  const hasUserMessages = messages.some((message) => message.role === "user");

  return (
    <div
      id="chat-panel"
      role="dialog"
      aria-modal="false"
      aria-labelledby="chat-panel-title"
      inert={!open}
      // Phones: slides up as a sheet. sm+: fades and grows from the button's corner.
      // `visibility` is transitioned too, so the panel stays visible until it has faded out.
      className={`fixed inset-x-0 bottom-0 z-50 flex h-[85dvh] flex-col overflow-hidden rounded-t-2xl border border-line bg-card shadow-float transition-[translate,scale,opacity,visibility] duration-300 ease-out motion-reduce:transition-none sm:inset-x-auto sm:right-6 sm:bottom-24 sm:h-[32rem] sm:max-h-[calc(100dvh-8rem)] sm:w-96 sm:origin-bottom-right sm:rounded-2xl ${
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
        className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4"
      >
        {messages.map((message) => (
          <p
            key={message.id}
            className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
              message.role === "user"
                ? "self-end rounded-br-md bg-primary text-on-primary"
                : "self-start rounded-bl-md bg-surface text-body"
            }`}
          >
            <span className="sr-only">{message.role === "user" ? "Tú: " : "Asistente: "}</span>
            {message.text}
          </p>
        ))}

        {!hasUserMessages && (
          <ul aria-label="Preguntas sugeridas" className="mt-1 flex flex-wrap gap-2">
            {QUICK_REPLIES.map((reply) => (
              <li key={reply}>
                <button
                  type="button"
                  onClick={() => send(reply)}
                  className="rounded-full border border-primary/40 bg-card px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:border-primary hover:bg-primary/5 focus-visible:outline-3 focus-visible:outline-focus motion-reduce:transition-none"
                >
                  {reply}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex items-end gap-2 border-t border-line p-3">
        <label htmlFor="chat-input" className="sr-only">
          Escribe tu mensaje
        </label>
        <textarea
          ref={inputRef}
          id="chat-input"
          rows={1}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Escribe tu mensaje…"
          className="max-h-32 min-h-12 flex-1 resize-none rounded-[10px] border border-line bg-card px-3 py-3 text-sm text-ink placeholder:text-muted focus-visible:outline-3 focus-visible:outline-focus"
        />
        <button
          type="submit"
          aria-label="Enviar mensaje"
          disabled={!draft.trim()}
          className="flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-primary text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
        >
          <SendIcon className="size-5" />
        </button>
      </form>
    </div>
  );
}
