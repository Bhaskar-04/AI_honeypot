import crypto from "crypto";

export function normalizeInput(raw) {
  const body = raw.body || raw;

  const sessionId =
    body.sessionId ||
    body.sessionID ||
    crypto.randomUUID();

  const messages = [];

  if (Array.isArray(body.conversationHistory)) {
    for (const msg of body.conversationHistory) {
      if (msg?.text) {
        messages.push({
          sender: msg.sender || "unknown",
          text: msg.text,
          timestamp: msg.timestamp || null
        });
      }
    }
  }

  if (body.message?.text) {
    messages.push({
      sender: body.message.sender || "unknown",
      text: body.message.text,
      timestamp: body.message.timestamp || null
    });
  }

  return {
    sessionId,
    messages,
    metadata: body.metadata || {}
  };
}
