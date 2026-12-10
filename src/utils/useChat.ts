import { useEffect, useRef, useState } from "react";

import { ChatApiError, streamChat } from "./chatApi";
import { type AppointmentRequest, type ChatTurn, MAX_CHARS, MAX_TURNS } from "./chatProtocol";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  /** Set when the assistant prepared a WhatsApp appointment request. */
  appointment?: AppointmentRequest;
}

export type ChatStatus = "idle" | "streaming" | "error";

/** The conversation as the server expects it: recent turns, starting with the visitor. */
function toTurns(messages: ChatMessage[]): ChatTurn[] {
  const turns = messages
    .filter((message) => message.text.trim())
    // Long assistant answers are cut so every turn fits the server's limit
    .map(({ role, text }) => ({ role, text: text.slice(0, MAX_CHARS) }))
    .slice(-MAX_TURNS);
  while (turns.length > 0 && turns[0].role !== "user") turns.shift();
  return turns;
}

/** Conversation state for the chat panel. Kept in memory only: a reload starts a fresh chat. */
export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  // Cancel a running request when the widget unmounts
  useEffect(() => () => controllerRef.current?.abort(), []);

  function updateMessage(id: string, update: (message: ChatMessage) => ChatMessage) {
    setMessages((current) => current.map((message) => (message.id === id ? update(message) : message)));
  }

  async function send(text: string, history = messages) {
    const trimmed = text.trim().slice(0, MAX_CHARS);
    if (!trimmed || status === "streaming") return;

    const userMessage: ChatMessage = { id: crypto.randomUUID(), role: "user", text: trimmed };
    const replyId = crypto.randomUUID();
    const nextHistory = [...history, userMessage];
    setMessages([...nextHistory, { id: replyId, role: "assistant", text: "" }]);
    setStatus("streaming");
    setError(null);

    const controller = new AbortController();
    controllerRef.current = controller;
    let failure: string | null = null;

    try {
      await streamChat(
        toTurns(nextHistory),
        (event) => {
          if (event.type === "text") {
            updateMessage(replyId, (message) => ({ ...message, text: message.text + event.text }));
          } else if (event.type === "whatsapp") {
            const { name, reason, preferredTime } = event;
            updateMessage(replyId, (message) => ({ ...message, appointment: { name, reason, preferredTime } }));
          } else if (event.type === "error") {
            failure = event.message;
          }
        },
        controller.signal,
      );
    } catch (caught) {
      if (controller.signal.aborted) return;
      failure =
        caught instanceof ChatApiError
          ? caught.message
          : "No pude conectarme con el asistente. Revisa tu conexión e intenta de nuevo.";
    }

    // Drop the reply bubble if nothing arrived
    setMessages((current) =>
      current.filter((message) => message.id !== replyId || message.text || message.appointment),
    );
    setError(failure);
    setStatus(failure ? "error" : "idle");
  }

  /** Sends the last visitor message again, replacing the failed attempt. */
  function retry() {
    const lastUserIndex = messages.findLastIndex((message) => message.role === "user");
    if (lastUserIndex === -1) return;
    void send(messages[lastUserIndex].text, messages.slice(0, lastUserIndex));
  }

  /** Clears the conversation. */
  function reset() {
    controllerRef.current?.abort();
    setMessages([]);
    setStatus("idle");
    setError(null);
  }

  return { messages, status, error, send, retry, reset };
}
