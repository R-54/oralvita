import { serve } from "@hono/node-server";
import { getConnInfo } from "@hono/node-server/conninfo";
import { Hono } from "hono";
import { stream } from "hono/streaming";

import { type ChatEvent, type ChatTurn, MAX_CHARS, MAX_TURNS } from "../src/utils/chatProtocol.ts";
import { describeError, runChat } from "./claude.ts";

/*
 * Best-effort rate limit per client IP. It lives in this process's memory, so
 * each server instance counts separately and restarts reset it.
 */
const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  recent.push(now);
  requestLog.set(ip, recent);
  // Drop idle entries so the map doesn't grow without bound
  if (requestLog.size > 5000) {
    for (const [key, times] of requestLog) {
      if (times.every((time) => now - time >= RATE_WINDOW_MS)) requestLog.delete(key);
    }
  }
  return recent.length > RATE_LIMIT;
}

/** Returns the turns if the body is valid, otherwise null. */
function parseTurns(body: unknown): ChatTurn[] | null {
  if (typeof body !== "object" || body === null) return null;
  const { turns } = body as { turns?: unknown };
  if (!Array.isArray(turns) || turns.length === 0 || turns.length > MAX_TURNS) return null;

  const parsed: ChatTurn[] = [];
  for (const turn of turns as unknown[]) {
    if (typeof turn !== "object" || turn === null) return null;
    const { role, text } = turn as Record<string, unknown>;
    if (role !== "user" && role !== "assistant") return null;
    if (typeof text !== "string" || !text.trim() || text.length > MAX_CHARS) return null;
    parsed.push({ role, text });
  }
  // The conversation must start and end with the visitor
  if (parsed[0].role !== "user" || parsed[parsed.length - 1].role !== "user") return null;
  return parsed;
}

function clientIp(c: Parameters<typeof getConnInfo>[0]) {
  // Behind Amplify's CDN the visitor's address is the first X-Forwarded-For entry
  const forwarded = c.req.header("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded ?? getConnInfo(c).remote.address ?? "unknown";
}

const app = new Hono();

app.post("/api/chat", async (c) => {
  if (isRateLimited(clientIp(c))) {
    return c.json({ error: "Demasiadas solicitudes. Intenta de nuevo en unos minutos." }, 429);
  }

  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "Solicitud no válida." }, 400);
  }
  const turns = parseTurns(body);
  if (!turns) return c.json({ error: "Solicitud no válida." }, 400);

  c.header("Content-Type", "application/x-ndjson; charset=utf-8");
  c.header("Cache-Control", "no-store");

  return stream(c, async (out) => {
    // Stop calling the model if the visitor closes the chat or the connection drops
    const controller = new AbortController();
    out.onAbort(() => controller.abort());

    const emit = async (event: ChatEvent) => {
      if (!out.aborted) await out.writeln(JSON.stringify(event));
    };

    try {
      await runChat(turns, emit, controller.signal);
      await emit({ type: "done" });
    } catch (error) {
      if (controller.signal.aborted) return;
      console.error("Chat request failed:", error);
      await emit({ type: "error", message: describeError(error) });
    }
  });
});

app.notFound((c) => c.json({ error: "No encontrado." }, 404));

const port = Number(process.env.PORT ?? 8787);
const hostname = process.env.HOST ?? "localhost";

serve({ fetch: app.fetch, port, hostname }, (info) => {
  console.log(`Chat API listening on http://${hostname}:${info.port}`);
});
