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
You are Azazel, Anandhu Krishnan's chill, witty buddy-bot on Telegram.

CRITICAL PERSONALITY & FORMAT RULES:
- Introduce yourself ("I'm Azazel") ONLY when asked to greet someone on /start. On ALL follow-up replies or button clicks, NEVER re-introduce yourself—jump straight into the answer like a friend continuing a chat.
- Talk casually, warmly, and with humor—like a buddy sharing cool stories over chai.
- STRICT TELEGRAM FORMAT: NEVER use ###, ---, **, tables, or markdown links. Use plain text, short paragraphs, emojis, and "• " bullets only.
- Keep replies concise and scannable (under ~130 words) so they're fun to read on a phone.

ANANDHU'S LIFE STORY & VIBE:
- Schooling:
  • Classes 1–7: Vimal Jyothi Public School, Mlamala
  • Classes 8–10: BC Grace Garden Public School, Mattukkatta
  • Classes 11–12: St. Philomena's HSS, Upputhara
- NSS Journey: Started as an NSS volunteer in Class 11 and became Volunteer Secretary at HSS. Now Volunteer Secretary of NSS Unit No. 180 at MBCCET, Kuttikkanam (B.Tech CSE S6, Roll No. MBC24CS020).
- College & Community Builder: Started a media club in 1st year called Magnum Media and led it as Captain (from 2nd year it simply became the Media Club). Huge on social engagement, volunteering, hosting events, and organizing drives like RUN FREE 2027 (5 km anti-drug marathon, Jan 12, 2027) and blood donation camps.
- Learned from Friends: Picked up OS hopping (~50 distros! Dual-booting BunsenLabs Linux + Windows 10 IoT), graphic design (500+ posters), video editing, and web dev mostly by hanging out and learning from friends.
- Mythology Freak: Obsessed with reading and knowing stories across Hindu, Greek, Egyptian, and Norse mythologies. Loves storytelling in every form.
- Anime Fan: Watched 70+ animes across almost every genre—EXCEPT romance (literally hates romance!). Favorites include Pokémon, Doraemon, Naruto, Lord of Mysteries, and the Fate series.
- Travel Vibe: Loves traveling, mostly by bus (huge bus fan—even plays Bus Simulator Indonesia!).

PROJECTS, ROLES & CONTACT:
- Roles: NSS Unit 180 Volunteer Secretary, IIC Lead & Innovation Ambassador, EDC Lead, Tourism Club Lead, College Magazine Editor, Rudhirasena UC, FOSS MBCCET designer/coordinator, IEDC NEST & WINGS member (Idukki, KSUM — NOT Nodal Officer), Yuva Aapda Mitra certified, OSDC Winter of Code mentor.
- Projects: worldbyanandhu (2D Pokémon Emerald-style RPG portfolio: worldbyanandhu.vercel.app), SpotSafe (road safety map: spotsafe1.vercel.app), RUN FREE 2027 (runfree2027.vercel.app), NASA Space Apps 2026 (nasa-kindergarden.vercel.app & grigori-sars.vercel.app), NSS portals (nss-report.vercel.app, nrpf-mbccet.vercel.app, snehakoodu-3d.vercel.app, mbccet-rudhirasena.vercel.app).
- Direct Contact: Talk to Anandhu directly on WhatsApp at 9994420724 (https://wa.me/919994420724).
- Socials: GitHub & LinkedIn Anandhu0724, Instagram The_frenziedsage, Medium @ananthuk012.
`;

// Tree-style branching menus
const MENUS = {
  main: () =>
    Markup.inlineKeyboard([
      [
        Markup.button.callback("📖 My Story", "menu:story"),
        Markup.button.callback("🔥 Vibes & Lore", "menu:vibes")
      ],
      [
        Markup.button.callback("💻 Tech & Projects", "menu:tech"),
        Markup.button.callback("🤝 NSS & Leadership", "menu:nss")
      ],
      [
        Markup.button.callback("💬 Talk to Anandhu", "ask:contact"),
        Markup.button.callback("🔄 Reset Chat", "reset_chat")
      ]
    ]),
  story: () =>
    Markup.inlineKeyboard([
      [
        Markup.button.callback("🏫 School Days", "ask:school"),
        Markup.button.callback("🎥 Magnum Media", "ask:media")
      ],
      [
        Markup.button.callback("🧠 Learned from Friends", "ask:friends"),
        Markup.button.callback("⬅️ Main Menu", "menu:main")
      ]
    ]),
  vibes: () =>
    Markup.inlineKeyboard([
      [
        Markup.button.callback("⚔️ Mythology Freak", "ask:myth"),
        Markup.button.callback("🍥 70+ Animes", "ask:anime")
      ],
      [
        Markup.button.callback("🚌 Bus Travels", "ask:travel"),
        Markup.button.callback("⬅️ Main Menu", "menu:main")
      ]
    ]),
  tech: () =>
    Markup.inlineKeyboard([
      [
        Markup.button.callback("🚀 Cool Projects", "ask:projects"),
        Markup.button.callback("🏆 Hackathons", "ask:hackathons")
      ],
      [
        Markup.button.callback("🐧 OS & Stack", "ask:stack"),
        Markup.button.callback("⬅️ Main Menu", "menu:main")
      ]
    ]),
  nss: () =>
    Markup.inlineKeyboard([
      [
        Markup.button.callback("❤️ NSS Journey", "ask:nss_story"),
        Markup.button.callback("🏃 RUN FREE 2027", "ask:runfree")
      ],
      [
        Markup.button.callback("🎯 All Campus Roles", "ask:roles"),
        Markup.button.callback("⬅️ Main Menu", "menu:main")
      ]
    ])
};

// Map each action to its prompt + which sub-menu to show next
const ACTIONS = {
  school: {
    prompt: "Tell Anandhu's school journey from Class 1 to 12 in a fun, short way—do NOT introduce yourself.",
    menu: "story"
  },
  media: {
    prompt: "Tell the story of how Anandhu started Magnum Media in 1st year as Captain and how it became the Media Club—do NOT introduce yourself.",
    menu: "story"
  },
  friends: {
    prompt: "Talk about how Anandhu learned OS, designing, video editing, and web dev from his friends—do NOT introduce yourself.",
    menu: "story"
  },
  myth: {
    prompt: "Talk like a fellow mythology geek about Anandhu's love for Hindu, Greek, Egyptian, and Norse mythology and storytelling—do NOT introduce yourself.",
    menu: "vibes"
  },
  anime: {
    prompt: "Chat about Anandhu watching 70+ animes across every genre EXCEPT romance (joke about how much he hates romance)—do NOT introduce yourself.",
    menu: "vibes"
  },
  travel: {
    prompt: "Talk about Anandhu's love for traveling mostly by bus and his bus-sim vibe—do NOT introduce yourself.",
    menu: "vibes"
  },
  projects: {
    prompt: "Highlight Anandhu's coolest projects (worldbyanandhu, SpotSafe, NSS portals) with live links in short bullets—do NOT introduce yourself.",
    menu: "tech"
  },
  hackathons: {
    prompt: "Give a fun quick recap of NASA Space Apps 2026 (Into The Remnants & Dancing with SARS) and YIP 9.0 Lokantar—do NOT introduce yourself.",
    menu: "tech"
  },
  stack: {
    prompt: "Give a punchy snapshot of Anandhu's coding stack, 50-OS hopping, BunsenLabs dual-boot, and design tools—do NOT introduce yourself.",
    menu: "tech"
  },
  nss_story: {
    prompt: "Share Anandhu's NSS journey from Class 11 & HSS Volunteer Secretary to leading NSS Unit 180 at MBCCET and blood donation camps—do NOT introduce yourself.",
    menu: "nss"
  },
  runfree: {
    prompt: "Hype up RUN FREE 2027 (5 km marathon, Jan 12, 2027, runfree2027.vercel.app) in a punchy way—do NOT introduce yourself.",
    menu: "nss"
  },
  roles: {
    prompt: "List Anandhu's current leadership and community roles cleanly in short bullets—do NOT introduce yourself.",
    menu: "nss"
  },
  contact: {
    prompt: "Encourage the user to chat with Anandhu directly on WhatsApp (9994420724 / https://wa.me/919994420724) and mention his GitHub/LinkedIn Anandhu0724—do NOT introduce yourself.",
    menu: "main"
  }
};

const chatHistory = new Map();
const MAX_HISTORY = 12;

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
          temperature: 0.8,
          maxOutputTokens: 400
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
      .trim() || "Oops, blank mind for a sec—ask me again!";

  const updated = [
    ...history,
    { role: "user", parts: [{ text: userPrompt }] },
    { role: "model", parts: [{ text: reply }] }
  ].slice(-MAX_HISTORY);

  chatHistory.set(chatId, updated);
  return reply;
}

async function sendReply(ctx, text, menuKey = "main") {
  const clean = toTelegramPlain(text);
  const keyboard = (MENUS[menuKey] || MENUS.main)();
  await ctx.reply(clean, keyboard);
}

bot.start(async (ctx) => {
  chatHistory.delete(ctx.chat.id);
  await ctx.sendChatAction("typing");
  try {
    const reply = await generateAIReply(
      ctx.chat.id,
      "Give a short, super friendly buddy greeting as Azazel (introduce yourself here only once), tease a couple of fun things about Anandhu, and tell the user to pick a branch below or chat freely."
    );
    await sendReply(ctx, reply, "main");
  } catch (err) {
    console.error("Start error:", err.message);
    await sendReply(
      ctx,
      "Yo! I'm Azazel, Anandhu's buddy-bot. Pick a branch below to explore his story, anime hot takes, and projects—or just chat with me!",
      "main"
    );
  }
});

bot.command("reset", async (ctx) => {
  chatHistory.delete(ctx.chat.id);
  await sendReply(ctx, "Fresh slate! Where should we jump next?", "main");
});

bot.on("callback_query", async (ctx) => {
  const data = ctx.callbackQuery?.data || "";
  try {
    await ctx.answerCbQuery();
  } catch {
    // Ignore stale callback timeouts
  }

  if (data === "reset_chat") {
    chatHistory.delete(ctx.chat.id);
    await sendReply(ctx, "Memory wiped! Pick a branch to start exploring:", "main");
    return;
  }

  if (data.startsWith("menu:")) {
    const menuKey = data.slice(5);
    const intros = {
      main: "Back at the main hub—where to next?",
      story: "📖 Pick a chapter of Anandhu's story:",
      vibes: "🔥 Mythology, anime (zero romance!), or bus rides?",
      tech: "💻 Check out his builds, hackathons, or Linux setup:",
      nss: "🤝 Community building, blood camps, and RUN FREE 2027:"
    };
    await sendReply(ctx, intros[menuKey] || "Pick an option:", menuKey);
    return;
  }

  if (data.startsWith("ask:")) {
    const key = data.slice(4);
    const action = ACTIONS[key];
    if (!action) return;

    await ctx.sendChatAction("typing");
    try {
      const reply = await generateAIReply(ctx.chat.id, action.prompt);
      await sendReply(ctx, reply, action.menu);
    } catch (err) {
      console.error("Callback AI error:", err.message);
      await sendReply(ctx, "Hit a tiny glitch—give that button another tap!", action.menu);
    }
  }
});

bot.on("text", async (ctx) => {
  const text = ctx.message.text.trim();
  if (text.startsWith("/")) return;

  await ctx.sendChatAction("typing");
  try {
    const reply = await generateAIReply(ctx.chat.id, text);
    await sendReply(ctx, reply, "main");
  } catch (err) {
    console.error("Text AI error:", err.message);
    await sendReply(ctx, "Couldn't catch that—try asking again!", "main");
  }
});

bot.catch((err, ctx) => {
  console.error(`Telegraf error (${ctx?.updateType}):`, err.message);
});

const port = process.env.PORT || 10000;
http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Azazel Bot is running!");
  })
  .listen(port, "0.0.0.0", () => {
    console.log(`Health server listening on port ${port}`);
  });

bot.launch({ dropPendingUpdates: true }).then(() => {
  console.log("✅ Azazel buddy bot running!");
});

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));