# Final version

Files: index.html, main.html, password.html. (config.js and the telegram-worker folder are gone; nothing else is needed.)

Where to edit
- main.html, top of the file: telegramBotToken, telegramChatId, plus the letter, names, photos and song (everything that used to be in config.js).
- password.html, top of the file: pin, pinTitle, pinHint.
- index.html, top of the script: password (the number the stars reveal). Keep the PIN the same in index.html and password.html.

Wishes: main.html sends the wish straight to Telegram (https://api.telegram.org/bot<token>/sendMessage) and the shooting star plays only after Telegram says the message was delivered. Empty wishes and failures show a message and play no star.

Note: the token is in the page's source, so anyone who views the source can read it. Use a bot made only for this site and /revoke it in @BotFather after the birthday.

Moon page (index.html): no password entry; stars gather and reveal the password as text, then "Next Page". Calm touch zoom that keeps the whole moon in view on phones, soft astronaut glow. Settings for these are at the top of the script.
