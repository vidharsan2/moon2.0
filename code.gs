// Receives a wish from the birthday website and forwards it to Telegram.
// BOT_TOKEN and CHAT_ID are stored in Project Settings → Script Properties,
// so they never appear in the website or on GitHub.

function doPost(e) {
  try {
    const props = PropertiesService.getScriptProperties();

    const token = props.getProperty("BOT_TOKEN");
    const chatId = props.getProperty("CHAT_ID");

    if (!token || !chatId) {
      throw new Error("Bot Token or Chat ID missing");
    }

    if (!e || !e.postData || !e.postData.contents) {
      throw new Error("No message received");
    }

    const data = JSON.parse(e.postData.contents);

    // Hidden "website" box on the page: real people leave it empty, spam bots fill it.
    // Pretend it worked so the bot goes away, but don't send anything.
    if (data.website) {
      return reply({ ok: true });
    }

    // The website sends the text as "wish" ("message" still accepted, just in case)
    let message = String(data.wish || data.message || "").trim();

    if (!message) {
      throw new Error("Message is empty");
    }

    // Same limit as the text box on the page
    message = message.slice(0, 1000);

    const telegramUrl =
      "https://api.telegram.org/bot" +
      token + "/sendMessage";

    const response = UrlFetchApp.fetch(telegramUrl, {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify({
        chat_id: chatId,
        text: "🎂 New Birthday Wish!\n\n" + message
      }),
      muteHttpExceptions: true
    });

    const result = JSON.parse(response.getContentText());

    if (!result.ok) {
      throw new Error("Telegram: " + result.description);
    }

    return reply({ ok: true });

  } catch (error) {
    return reply({ ok: false, error: error.message });
  }
}

// Sends a JSON answer back to the website
function reply(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}


// Chat ID check function (run it by hand from the editor, not used by the website)
function getChatId() {
  const token = PropertiesService
    .getScriptProperties()
    .getProperty("BOT_TOKEN");

  const url =
    "https://api.telegram.org/bot" +
    token + "/getUpdates";

  const response = UrlFetchApp.fetch(url);

  Logger.log(response.getContentText());
}
