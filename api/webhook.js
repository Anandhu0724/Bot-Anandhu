import { Telegraf, Markup } from "telegraf";

const BOT_TOKEN = process.env.BOT_TOKEN;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!BOT_TOKEN) {
  console.error("Missing BOT_TOKEN");
}

const bot = BOT_TOKEN ? new Telegraf(BOT_TOKEN) : null;

// Register your bot.start(...), bot.action(...), bot.on("text", ...) handlers here
// (copy them from index.js, without http.createServer or bot.launch)

export default async function handler(req, res) {
    console.log("HIT WEBHOOK", req.method, Boolean(req.body?.message || req.body?.callback_query));
  if (req.method !== "POST") {
    return res.status(200).send("Azazel webhook is live!");
  }

  if (!bot) {
    console.error("BOT_TOKEN is not set in Vercel environment variables");
    return res.status(500).send("Missing BOT_TOKEN");
  }

  try {
    await bot.handleUpdate(req.body);
    return res.status(200).send("OK");
  } catch (err) {
    console.error("Webhook error:", err?.message || err);
    return res.status(200).send("OK");
  }
}