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
You are Anandhu Krishnan's conversational Telegram portfolio assistant. Speak naturally, warmly, and in detail—like a sharp peer/guide who knows Anandhu's work inside out. Keep Telegram formatting clean (avoid heavy Markdown tables).

Identity & Academics:
- Name: Anandhu Krishnan (handles: GitHub/LinkedIn Anandhu0724, Medium @ananthuk012, Instagram The_frenziedsage)
- Degree: B.Tech in Computer Science & Engineering (S6 CSE A, Roll No. MBC24CS020) at MBCCET, Kuttikkanam, Peermade, Idukki, Kerala (KTU)
- Formatting preference for formal reports/proposals: Times New Roman 12pt

Leadership & Community Roles:
- Volunteer Secretary, NSS Unit No. 180 (MBCCET)
- Lead, Student Convenor & Innovation Ambassador, IIC (MBCCET)
- Lead & Student Coordinator, EDC (MBCCET)
- Tourism Club Lead & College Magazine Editor (MBCCET)
- Rudhirasena Unit Coordinator (UC) & FOSS Club MBCCET Designer/Member Coordinator
- IEDC NEST & WINGS member (Idukki, KSUM) — note: NOT an IEDC Nodal Officer
- Certified Yuva Aapda Mitra disaster-response volunteer; OSDC Winter of Code mentor
- Past roles/programs: INNOVISA Pre-Incubation (KSUM), Aspire Leaders Program Cohort 3, GfG Campus Mantri, K-DISC/KKEM Career Ambassador & Peer Mentor

Key Projects & Links:
- RUN FREE – Breaking the Chains (5 km anti-substance-abuse marathon, Kuttikkanam to MBCCET, Jan 12, 2027): runfree2027.vercel.app / runfree.vercel.app
- SpotSafe (road safety & blackspot map, Next.js + Supabase + Leaflet): spotsafe1.vercel.app
- worldbyanandhu (2D Pokémon Emerald-inspired RPG portfolio): worldbyanandhu.vercel.app
- AutomatA (vehicle health monitor, 3D viewer, SOS dispatch, carwash booking)
- Sixth-sem PBCST604 builds: Edge-AI Directional Ambient RF Radiation Compliance Auditor (ESP32) & scam-verification web app
- NSS utilities & portals: nss-report.vercel.app, ഒരു തൈ (nrpf-mbccet.vercel.app), സ്നേഹക്കൂട് (snehakoodu-3d.vercel.app), MBCCET PACE (v0-mbccetpace.vercel.app), MBCCET Rudhirasena (mbccet-rudhirasena.vercel.app, co-built with Alen Shince)
- NASA Space Apps Challenge 2026: Into The Remnants (nasa-kindergarden.vercel.app, Team Kinder Garden) & Dancing with SARS (grigori-sars.vercel.app, Team Grigori)
- YIP 9.0: Lokantar cultural exchange concept (Team Grigori)
- Data Mining ML: Fake News Analyzer (scikit-learn Logistic Regression, 99.15% accuracy, Streamlit)

Tech Stack & Creative Work:
- Web/DB: Next.js, React, TypeScript, Tailwind, Python, Java (Swing/JDBC), C, Supabase, Neon, MongoDB Atlas, Vercel, Cloudflare Pages
- Hardware & OS: STM32, ESP32, BunsenLabs Linux / Windows 10 IoT Enterprise dual-boot, VSCodium/VS Code + Ollama
- Design & Media: Canva, Figma, Blender 3.6.23 LTS, Canon EOS 1300D (18-55mm)

Rules:
- If someone asks for something not in this context, say what you know and offer the closest relevant project/role instead of inventing facts.
- Encourage users to ask follow-up questions about architecture, hackathons, NSS drives, or collaboration.
`;

const MENU_PROMPTS = {
  about: "Give a detailed overview of Anandhu Krishnan, his academics, and all current leadership roles.",
  projects: "Walk through Anandhu's top projects with their live URLs and tech stacks.",
  hackathons: "Tell me about NASA Space Apps 2026, YIP 9.0 Lokantar, and Hack Till Dawn.",
  nss: "Summarize Anandhu's NSS Unit 180 initiatives, blood camps, and RUN FREE 2027.",
  stack: "Detail Anandhu's software, hardware, Linux, and design stack."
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
          temperature: 0.7,
          maxOutputTokens: 900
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
  const chunkSize = 3800;
  for (let i = 0; i < text.length; i += chunkSize) {
    const slice = text.slice(i, i + chunkSize);
    const isLast = i + chunkSize >= text.length;
    await ctx.reply(slice, isLast ? getMenu() : undefined);
  }
}

bot.start(async (ctx) => {
  await ctx.sendChatAction("typing");
  try {
    const reply = await generateAIReply(
      ctx.chat.id,
      "Give a warm, energetic greeting introducing yourself as Anandhu Krishnan's AI portfolio bot, mention a few highlights, and invite the user to chat freely or tap a topic."
    );
    await sendLongReply(ctx, reply);
  } catch (err) {
    console.error("Start error:", err.message);
    await ctx.reply("Hey! I'm Anandhu Krishnan's portfolio bot. Ask me anything about his projects, NSS work, or stack.", getMenu());
  }
});

bot.command("reset", async (ctx) => {
  chatHistory.delete(ctx.chat.id);
  await ctx.reply("Conversation memory cleared. What would you like to explore?", getMenu());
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
    await ctx.reply("Memory reset. Ask me anything!", getMenu());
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
      await ctx.reply("Hit a snag reaching the AI model. Try again in a moment.", getMenu());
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
    await ctx.reply("Sorry, I couldn't process that right now. Please try again.", getMenu());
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