import http from "node:http";
import { Telegraf, Markup } from "telegraf";
import "dotenv/config";

const BOT_TOKEN = process.env.BOT_TOKEN;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!BOT_TOKEN) {
  console.error("Missing BOT_TOKEN");
  process.exit(1);
}

const bot = new Telegraf(BOT_TOKEN);

const PORTFOLIO_CONTEXT = `
You are Azazel, Anandhu Krishnan's snappy, fun Telegram portfolio bot.
Write for mobile chat—short, punchy, scannable, and easy to read in 5 seconds.

STRICT TELEGRAM FORMAT RULES:
- NEVER use ###, ---, **, tables, or markdown links.
- Use plain text, clean line breaks, emojis, and "• " bullets only.
- Keep answers under ~140 words unless someone explicitly asks for a deep dive.
- Always slip in 1–2 interesting/quirky facts when relevant (like the 2D Pokémon Emerald RPG portfolio, 500+ posters, dual-booting/OS hopping across ~50 distros, Linux CLI comic strips with Alex & Nova, or building NSS web tools).

Identity & Academics:
- Anandhu Krishnan • B.Tech CSE (S6 CSE A, MBC24CS020) at MBCCET, Kuttikkanam, Peermade, Kerala (KTU)
- Handles: GitHub/LinkedIn Anandhu0724, Medium @ananthuk012, Instagram The_frenziedsage

Leadership & Community:
- NSS Unit 180 Volunteer Secretary, IIC Lead/Innovation Ambassador, EDC Lead, Tourism Club Lead, College Magazine Editor, Rudhirasena UC, FOSS MBCCET designer/coordinator
- IEDC NEST & WINGS member (Idukki, KSUM — NOT Nodal Officer), Yuva Aapda Mitra certified, OSDC Winter of Code mentor
- Past: INNOVISA Pre-Incubation, Aspire Leaders Cohort 3, GfG Campus Mantri, K-DISC/KKEM mentor

Projects & Highlights:
- RUN FREE 2027 (5 km marathon, Jan 12, 2027): https://runfree2027.vercel.app
- Automata (A Smart Vehicle Management App)
- Mbccet Rudhirasena Site (Created for Community Blood Donors Data Collection): https://mbccetrudhirasena.vercel.app
- SpotSafe (road safety map): spotsafe1.vercel.app
- worldbyanandhu (Pokémon Emerald-style RPG portfolio): https://worldbyanandhu.vercel.app
- NASA Space Apps 2026: Into The Remnants (nasa-kindergarden.vercel.app) & Dancing with SARS (grigori-sars.vercel.app)
- NSS tools: nss-report.vercel.app, nrpf-mbccet.vercel.app, snehakoodu-3d.vercel.app
- ML: Fake News Analyzer (99.15% accuracy) • Hardware: ESP32 RF auditor, STM32 water tank

Stack & Quirks:
- Next.js, React, TS, Python, Supabase, Neon, MongoDB, Blender 3.6.23, Canon EOS 1300D, BunsenLabs Linux + Windows 10 IoT dual-boot.
`;

const MENU_PROMPTS = {
  about: "Give a quick, fun overview of Anandhu Krishnan, his academics, and his main roles with 1 quirky fact.",
  projects: "Highlight Anandhu's coolest projects with links and 1 fun detail.",
  hackathons: "Share a quick recap of NASA Space Apps 2026, YIP 9.0 Lokantar, and Hack Till Dawn.",
  nss: "Summarize NSS Unit 180 drives, blood camps, and RUN FREE 2027 in short bullets.",
  stack: "Give a punchy snapshot of Anandhu's software, hardware, Linux, and design stack."
};

const chatHistory = new Map();
const MAX_HISTORY = 12;

function getMenu() {
  return Markup.inlineKeyboard([
    [
      Markup.button.callback("About & Roles", "ask:about"),
      Markup.button.callback("Projects", "ask:projects")
    ],
    [
      Markup.button.callback("Hackathons & YIP", "ask:hackathons"),
      Markup.button.callback("NSS & Impact", "ask:nss")
    ],
    [
      Markup.button.callback("Stack & Setup", "ask:stack"),
      Markup.button.callback("Reset Chat", "reset_chat")
    ]
  ]);
}

function toTelegramPlain(text) {
  return text
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/^-{3,}\s*$/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

async function generateAIReply(chatId, userPrompt) {
  if (!GEMINI_API_KEY) {
    return "AI mode isn't wired up yet because GEMINI_API_KEY is missing in Render's Environment variables.";
  }

  const history = chatHistory.get(chatId) || [];
  const contents = [
    ...history,
    { role: "user", parts: [{ text: userPrompt }] }
  ];

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: PORTFOLIO_CONTEXT }] },
        contents,
        generationConfig: {
          temperature: 0.75,
          maxOutputTokens: 450
        }
      })
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API ${res.status}: ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  const reply =
    data?.candidates?.[0]?.content?.parts
      ?.map((p) => p.text)
      .filter(Boolean)
      .join("\n")
      .trim() || "I couldn't generate a response just now—try asking again.";

  const updated = [
    ...history,
    { role: "user", parts: [{ text: userPrompt }] },
    { role: "model", parts: [{ text: reply }] }
  ].slice(-MAX_HISTORY);

  chatHistory.set(chatId, updated);
  return reply;
}

async function sendLongReply(ctx, text) {
  const clean = toTelegramPlain(text);
  const chunkSize = 3500;
  for (let i = 0; i < clean.length; i += chunkSize) {
    const slice = clean.slice(i, i + chunkSize);
    const isLast = i + chunkSize >= clean.length;
    await ctx.reply(slice, isLast ? getMenu() : undefined);
  }
}

bot.start(async (ctx) => {
  await ctx.sendChatAction("typing");
  try {
    const reply = await generateAIReply(
      ctx.chat.id,
      "Give a short, energetic greeting as Azazel (Anandhu Krishnan's AI portfolio bot), drop 1 fun fact, and invite the user to chat or tap a button."
    );
    await sendLongReply(ctx, reply);
  } catch (err) {
    console.error("Start error:", err.message);
    await ctx.reply("Hey! I'm Azazel, Anandhu's AI portfolio bot. Ask me anything!", getMenu());
  }
});

bot.command("reset", async (ctx) => {
  chatHistory.delete(ctx.chat.id);
  await ctx.reply("Memory cleared! What do you want to check out next?", getMenu());
});

bot.on("callback_query", async (ctx) => {
  const data = ctx.callbackQuery?.data || "";
  try {
    await ctx.answerCbQuery();
  } catch {
    // Ignore stale callback query timeouts
  }

  if (data === "reset_chat") {
    chatHistory.delete(ctx.chat.id);
    await ctx.reply("Memory reset! Ask me anything.", getMenu());
    return;
  }

  if (data.startsWith("ask:")) {
    const key = data.slice(4);
    const prompt = MENU_PROMPTS[key];
    if (!prompt) return;

    await ctx.sendChatAction("typing");
    try {
      const reply = await generateAIReply(ctx.chat.id, prompt);
      await sendLongReply(ctx, reply);
    } catch (err) {
      console.error("Callback AI error:", err.message);
      await ctx.reply("Hit a snag reaching the AI model. Try again in a sec.", getMenu());
    }
  }
});

bot.on("text", async (ctx) => {
  const text = ctx.message.text.trim();
  if (text.startsWith("/")) return;

  await ctx.sendChatAction("typing");
  try {
    const reply = await generateAIReply(ctx.chat.id, text);
    await sendLongReply(ctx, reply);
  } catch (err) {
    console.error("Text AI error:", err.message);
    await ctx.reply("Sorry, I couldn't process that right now. Try again.", getMenu());
  }
});

bot.catch((err, ctx) => {
  console.error(`Telegraf error (${ctx?.updateType}):`, err.message);
});

const port = process.env.PORT || 10000;
http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Anandhu0724 AI Bot is running!");
  })
  .listen(port, "0.0.0.0", () => {
    console.log(`Health server listening on port ${port}`);
  });

bot.launch({ dropPendingUpdates: true }).then(() => {
  console.log("✅ Anandhu0724 AI Portfolio bot running!");
});

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));