# Send birthday wishes to your Telegram (secure setup)

Your website is just files, so it can't hide a secret. If the bot token were in the
website's code, anyone could read it. So the wish goes:

    website  ->  your free Cloudflare Worker (holds the token)  ->  Telegram

The token lives only inside Cloudflare, as an encrypted secret.

## Step 1. Make your Telegram bot (2 minutes)

1. In Telegram, open **@BotFather** and send `/newbot`. Pick a name and a username.
2. BotFather replies with a **token** (looks like `123456789:AAF...`). Keep it private.
3. Open your new bot in Telegram and press **Start** (send it any message).
   The bot can only message you after you have written to it first.
4. Find your **chat id**: in your browser, open
   `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates`
   (replace `<YOUR_TOKEN>` with the token) and look for `"chat":{"id":123456789`.
   That number is your chat id. Only open this link on your own device.

## Step 2. Put the relay on Cloudflare (free)

1. Make a free account at https://dash.cloudflare.com and open **Workers & Pages**.
2. **Create** > **Create Worker**, name it e.g. `birthday-wish`, press **Deploy**.
3. Press **Edit code**, delete everything, paste in all of `worker.js` from this folder,
   press **Deploy**.
4. Go to the Worker's **Settings > Variables and Secrets** and add these four:

| Name | Type | Value |
|---|---|---|
| `TELEGRAM_BOT_TOKEN` | **Secret** | the token from BotFather |
| `TELEGRAM_CHAT_ID` | **Secret** | your chat id |
| `ALLOWED_ORIGIN` | Text | where your site lives, **no path and no slash at the end**, e.g. `https://yourname.github.io` |
| `FRIEND_NAME` | Text (optional) | e.g. `Kannuhh` |

5. Press **Deploy** again so the settings apply. Copy the Worker's address from the top of
   the page (looks like `https://birthday-wish.yourname.workers.dev`).

## Step 3. Tell the website where the relay is

Open **config.js** and fill in this one line (just the address, never the token):

    wishEndpoint: "https://birthday-wish.yourname.workers.dev",

Upload the updated files (index.html, main.html, password.html, config.js) to your host again.

## Step 4. Test it

Open the site, go to the last page, type a wish and press **Make a wish**.
You should get a Telegram message from your bot and see the shooting star.
If the star doesn't appear, the wish was not delivered; the page says so under the button.

Quick check without the website (replace the address):

    curl -X POST https://birthday-wish.yourname.workers.dev -H "Content-Type: application/json" -d '{"wish":"test"}'

(This only works if `ALLOWED_ORIGIN` is empty; with it set, only your website is accepted,
which is what you want once it works.)

## Good to know

- Testing from a file on your computer (`file://`) is blocked by `ALLOWED_ORIGIN`. Test on the live site.
- Protection built in: only your site's address is accepted, wishes are capped at 1000
  characters, a hidden bot-trap field, and a small per-visitor rate limit.
- If the token ever leaks, send `/revoke` to @BotFather, then update `TELEGRAM_BOT_TOKEN`.
- Prefer Netlify or Vercel? The logic in `worker.js` is one `fetch` call to Telegram and
  moves over easily; the token must still be stored as that host's environment variable.
