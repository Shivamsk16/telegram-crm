const express = require('express');
const axios   = require('axios');
require('dotenv').config();

const app    = express();
const TOKEN  = process.env.TELEGRAM_BOT_TOKEN;
const TG_API = `https://api.telegram.org/bot${TOKEN}`;

app.use(express.json());

// ─── Receive all Telegram messages ───
app.post('/webhook', async (req, res) => {
  res.sendStatus(200); // always reply immediately

  const message = req.body?.message;
  if (!message || !message.text) return;

  const chatId   = message.chat.id;       // rep's unique Telegram ID
  const text     = message.text;          // what they typed
  const repName  = message.from.first_name;

  console.log(`Message from ${repName} (${chatId}): "${text}"`);

  // ─── Placeholder reply (NLP added in Phase 2) ───
  await sendMessage(chatId, 
    `Got it ${repName}! You said:\n"${text}"\n\nPhase 2 NLP coming soon...`
  );
});

// ─── Reusable send function ───
async function sendMessage(chatId, text) {
  try {
    await axios.post(`${TG_API}/sendMessage`, {
      chat_id: chatId,
      text:    text
    });
  } catch (err) {
    console.error('Send failed:', err.response?.data || err.message);
  }
}

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
// Keep-alive ping every 14 minutes
const RENDER_URL = process.env.RENDER_URL; // add this to env vars

if (RENDER_URL) {
  setInterval(async () => {
    try {
      await axios.get(RENDER_URL);
      console.log('Keep-alive ping sent');
    } catch (err) {
      console.log('Keep-alive failed:', err.message);
    }
  }, 14 * 60 * 1000); // every 14 minutes
}