/**
 * Birthday wish relay: website  ->  this Worker  ->  Telegram Bot API  ->  your Telegram.
 *
 * The bot token lives ONLY here, as an encrypted Cloudflare secret. It is never
 * in the website's HTML or JavaScript, so visitors can never see it.
 *
 * Settings (set in the Cloudflare dashboard, see README.md):
 *   TELEGRAM_BOT_TOKEN  (secret)  token from @BotFather
 *   TELEGRAM_CHAT_ID    (secret)  your own chat id
 *   ALLOWED_ORIGIN      (text)    your site address, e.g. https://yourname.github.io
 *                                 (several allowed: separate with commas)
 *   FRIEND_NAME         (text, optional) shown in the Telegram message
 */

const MAX_WISH = 1000;                 // characters
const WINDOW_MS = 60 * 1000;           // simple per-visitor limit: 5 wishes per minute
const MAX_PER_WINDOW = 5;
const recent = new Map();              // best-effort, resets whenever the Worker restarts

function corsHeaders(origin, env) {
  const allowed = (env.ALLOWED_ORIGIN || "").split(",").map((s) => s.trim()).filter(Boolean);
  const ok = allowed.length === 0 || allowed.includes(origin);
  return {
    ok,
    headers: {
      "Access-Control-Allow-Origin": ok && origin ? origin : allowed[0] || "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin",
    },
  };
}

function reply(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, "Content-Type": "application/json" },
  });
}

function tooMany(ip) {
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > MAX_PER_WINDOW;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(origin, env);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors.headers });
    if (request.method !== "POST") return reply({ ok: false, error: "POST only" }, 405, cors.headers);
    if (!cors.ok) return reply({ ok: false, error: "origin not allowed" }, 403, cors.headers);

    if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
      return reply({ ok: false, error: "server not configured" }, 500, cors.headers);
    }

    let data;
    try { data = await request.json(); } catch (e) { return reply({ ok: false, error: "bad request" }, 400, cors.headers); }

    // Hidden "website" field: real people leave it empty, bots fill it in. Pretend it worked.
    if (data && data.website) return reply({ ok: true }, 200, cors.headers);

    const wish = typeof (data && data.wish) === "string" ? data.wish.trim() : "";
    if (!wish) return reply({ ok: false, error: "empty wish" }, 400, cors.headers);
    if (wish.length > MAX_WISH) return reply({ ok: false, error: "wish too long" }, 413, cors.headers);

    if (tooMany(request.headers.get("CF-Connecting-IP") || "unknown")) {
      return reply({ ok: false, error: "slow down" }, 429, cors.headers);
    }

    const who = env.FRIEND_NAME ? " from " + env.FRIEND_NAME : "";
    const text = "\u{1F320} New birthday wish" + who + "\n\n" + wish;   // plain text, no formatting tricks possible

    let tg;
    try {
      tg = await fetch("https://api.telegram.org/bot" + env.TELEGRAM_BOT_TOKEN + "/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text, disable_web_page_preview: true }),
      });
    } catch (e) {
      return reply({ ok: false, error: "telegram unreachable" }, 502, cors.headers);
    }

    // Only report success if Telegram itself accepted the message.
    let result = {};
    try { result = await tg.json(); } catch (e) {}
    if (!tg.ok || !result.ok) return reply({ ok: false, error: "telegram rejected" }, 502, cors.headers);

    return reply({ ok: true }, 200, cors.headers);
  },
};
