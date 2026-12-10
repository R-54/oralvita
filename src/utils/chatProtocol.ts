/**
 * Wire format between the chat widget and the `/api/chat` server.
 * Shared by browser and server code, so it must not import DOM or Node APIs.
 */

/** One message of the conversation, as plain text. */
export interface ChatTurn {
  role: "user" | "assistant";
  text: string;
}

/** Appointment details the assistant collected, used to prefill a WhatsApp message. */
export interface AppointmentRequest {
  name: string;
  reason: string;
  preferredTime: string;
}

/** One line of the server's newline-delimited JSON response. */
export type ChatEvent =
  | { type: "text"; text: string }
  | ({ type: "whatsapp" } & AppointmentRequest)
  | { type: "error"; message: string }
  | { type: "done" };

/** Request body for `POST /api/chat`. */
export interface ChatRequest {
  turns: ChatTurn[];
}

/** Most turns one request may carry (older turns are dropped by the client). */
export const MAX_TURNS = 20;

/** Longest single message, in characters. */
export const MAX_CHARS = 1000;
