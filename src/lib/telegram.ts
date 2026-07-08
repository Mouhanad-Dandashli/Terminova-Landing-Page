export function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

/**
 * Sends a message via the Telegram Bot API. When the bot isn't configured
 * yet (no env vars), the inquiry is logged server-side and the caller
 * still reports success to the visitor.
 */
export async function sendTelegramMessage(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.warn(
      "[contact] TELEGRAM_BOT_TOKEN/TELEGRAM_CHAT_ID not set — logging inquiry instead of sending.",
    );
    console.info("[contact]", text);
    return { delivered: false as const };
  }

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
  });

  if (!res.ok) {
    console.error(
      "[contact] Telegram send failed:",
      res.status,
      await res.text(),
    );
  }
  return { delivered: res.ok };
}
