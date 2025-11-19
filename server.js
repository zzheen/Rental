const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const BOT_TOKEN = "7467099341:AAGMK7E1nO7pOwuL5QcOyQaa0ACSiqI0TaE";
const ADMIN_CHAT_ID = "1020481652";

// === Получение вопроса с сайта ===
app.post("/ask", async (req, res) => {
    const { user_id, question } = req.body;

    await axios.post(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
            chat_id: ADMIN_CHAT_ID,
            text: `❓ Новый вопрос от пользователя ${user_id}:

${question}`
        }
    );

    res.json({ ok: true });
});

// === Получение ответа администратора ===
app.post("/webhook", async (req, res) => {
    const body = req.body;

    if (body.message && body.message.reply_to_message) {
        const answer = body.message.text;
        const original = body.message.reply_to_message.text;

        const userId = original.split(" ")[4];

        await axios.post(
            `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
            {
                chat_id: userId,
                text: `✉ Вам ответили:

${answer}`
            }
        );
    }

    res.sendStatus(200);
});

app.listen(3000, () => console.log("Backend работает на порту 3000"));
