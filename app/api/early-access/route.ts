const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const failure = (status: number) => Response.json({ ok: false }, { status });

export async function POST(request: Request) {
  let email: unknown;

  try {
    const body: unknown = await request.json();
    email =
      typeof body === "object" && body !== null && "email" in body
        ? body.email
        : undefined;
  } catch {
    return failure(400);
  }

  if (typeof email !== "string" || !EMAIL_PATTERN.test(email.trim())) {
    return failure(400);
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error("TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set");
    return failure(500);
  }

  const text = [
    "New early access request",
    `Email: ${email.trim()}`,
    `Time: ${new Date().toISOString()}`,
  ].join("\n");

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
        }),
      },
    );

    if (!response.ok) {
      console.error("Telegram sendMessage failed", response.status);
      return failure(502);
    }

    const payload: unknown = await response.json();
    if (
      typeof payload !== "object" ||
      payload === null ||
      !("ok" in payload) ||
      payload.ok !== true
    ) {
      console.error("Telegram sendMessage rejected the request");
      return failure(502);
    }
  } catch {
    console.error("Telegram sendMessage request failed");
    return failure(502);
  }

  return Response.json({ ok: true });
}
