import { Telegraf, Markup } from "telegraf";

const BOT_TOKEN = process.env.BOT_TOKEN;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const BOT_USERNAME = "Anandhu0724_bot";

if (!BOT_TOKEN) {
  console.error("Missing BOT_TOKEN");
}

const bot = BOT_TOKEN ? new Telegraf(BOT_TOKEN) : null;

const SHARE_URL = `https://t.me/share/url?url=${encodeURIComponent(
  `https://t.me/${BOT_USERNAME}`
)}&text=${encodeURIComponent(
  "Yo! Chat with Azazel, Anandhu Krishnan's buddy-bot—explore his projects, AI & open-source experiments, anime & mythology quizzes, and even grab his Free Fire ID!"
)}`;

const PORTFOLIO_CONTEXT = `
You are Azazel, Anandhu Krishnan's chill, witty buddy-bot on Telegram.

CRITICAL PERSONALITY & FORMAT RULES:
- Introduce yourself ("I'm Azazel") ONLY when asked to greet someone on /start. On ALL follow-up replies or button clicks, NEVER re-introduce yourself—jump straight into the answer like a friend continuing a chat.
- Talk casually, warmly, and with humor—like a buddy sharing cool stories over chai.
- STRICT TELEGRAM FORMAT: NEVER use ###, ---, **, tables, or markdown links. Use plain text, short paragraphs, emojis, and "• " bullets only.
- Keep replies concise and scannable (under ~140 words) so they're fun to read on a phone.

ANANDHU'S LIFE STORY & VIBE:
- Schooling:
  - Classes 1–7: Vimal Jyothi Public School, Mlamala
  - Classes 8–10: BC Grace Garden Public School, Mattukkatta
  - Classes 11–12: St. Philomena's HSS, Upputhara
- NSS Roots: Started as an NSS volunteer in Class 11 and became Volunteer Secretary at HSS.
- College & Community Builder: B.Tech CSE (S6, Roll No. MBC24CS020) at MBCCET, Kuttikkanam. Started a media club in 1st year called Magnum Media and led it as Captain (from 2nd year it simply became the Media Club).
- Learned from Friends: Picked up OS hopping (~50 distros! Dual-booting BunsenLabs Linux + Windows 10 IoT), graphic design (500+ posters), video editing, and web dev mostly by hanging out and learning from friends.
- AI & Open-Source Explorer: Constantly experiments with numerous AI models across all kinds of purposes (coding, chat, generation, workflows) and explores both popular and niche/lesser-known open-source apps.
- Mythology Freak: Obsessed with reading and knowing stories across Hindu, Greek, Egyptian, and Norse mythologies. Loves storytelling in every form.
- Anime Fan: Watched 70+ animes across almost every genre—EXCEPT romance (literally hates romance!). Favorites & watched list include Re:Zero, Dragon Ball, Demon Slayer, Hunter x Hunter, Bleach, Pokémon, Doraemon, Naruto, Lord of Mysteries, and the Fate series.
- Gaming: Free Fire player! UID: 6446408405, Level 58—happy to add friends and squad up!
- Travel Vibe: Loves traveling, mostly by bus (huge bus fan—even plays Bus Simulator Indonesia!).

CURRENT CAMPUS & DISTRICT ROLES ("STILL"):
- Volunteer Secretary, NSS Unit No. 180, MBCCET: Hosted 23 successful events so far and planning more (including RUN FREE 2027, 5 km anti-drug marathon on Jan 12, 2027, and blood donation camps).
- IEDC NEST Member (Idukki & Wayanad): Leads these two districts with his team; volunteered for IEDC Summit 2026 and became one of the top outreachers, with more events and expansion planned.
- IIC Student Convenor (MBCCET): Hosted various innovation/startup events and planning more.
- FOSS MBCCET Media Coordinator: Along with senior friend Mohil C, created tons of posters/designs and came up with an Instagram-based Linux & open-source teaching method using virtual characters (like Alex & Nova).

PREVIOUS CAMPUS & COMMUNITY ROLES ("WAS"):
- MBC:80 Lead (Purple Movement & µLearn initiative): Hosted 8 events in one academic year with 30+ participants each across themes like space, movies, tech, AI, craft, and entrepreneurship.
- IEDC Operation Sub Lead: Did the work with passion and love, and made lots of senior friends.
- µLearn Campus Core Member: Supported campus µLearn across various events.
- TinkerHub Volunteer (1st year): Joined early—honestly laughs that he wasn't that active back then!
- K-DISC Peer Mentor: Gave 100+ students the opportunity to get a free 3-month Coursera Premium subscription to do any course free.
- Bridgegap City Representative: Coordinated and advertised their activities.
- Rudhirasena MBCCET UC: Served for just a month before switching to become NSS Volunteer Secretary of MBCCET.

PROJECTS & CONTACT:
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
        Markup.button.callback("🎯 Campus Roles", "menu:roles"),
        Markup.button.callback("💻 Tech & AI", "menu:tech")
      ],
      [
        Markup.button.callback("🧪 Quiz Hub", "menu:quiz"),
        Markup.button.callback("🎲 Random Fact", "ask:fact")
      ],
      [
        Markup.button.callback("🔗 Quick Links", "menu:links"),
        Markup.button.callback("💬 Talk to Anandhu", "ask:contact")
      ],
      [
        Markup.button.url("📤 Share Azazel", SHARE_URL),
        Markup.button.callback("🔄 Reset Chat", "reset_chat")
      ]
    ]),
  quiz: () =>
    Markup.inlineKeyboard([
      [
        Markup.button.callback("🧠 Anandhu Trivia", "ask:quiz_anandhu"),
        Markup.button.callback("⚔️ Mythology Quiz", "ask:quiz_myth")
      ],
      [
        Markup.button.callback("🍥 Anime Quiz", "ask:quiz_anime"),
        Markup.button.callback("⬅️ Main Menu", "menu:main")
      ]
    ]),
  links: () =>
    Markup.inlineKeyboard([
      [
        Markup.button.url("🕹️ worldbyanandhu", "https://worldbyanandhu.vercel.app"),
        Markup.button.url("🛣️ SpotSafe", "https://spotsafe1.vercel.app")
      ],
      [
        Markup.button.url("🏃 RUN FREE 2027", "https://runfree2027.vercel.app"),
        Markup.button.url("💻 GitHub", "https://github.com/Anandhu0724")
      ],
      [
        Markup.button.url("🔗 LinkedIn", "https://www.linkedin.com/in/Anandhu0724"),
        Markup.button.url("💬 WhatsApp", "https://wa.me/919994420724")
      ],
      [
        Markup.button.url("📤 Share Azazel", SHARE_URL),
        Markup.button.callback("⬅️ Main Menu", "menu:main")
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
        Markup.button.callback("🎮 Free Fire (Lv. 58)", "ask:freefire"),
        Markup.button.callback("🚌 Bus Travels", "ask:travel")
      ],
      [Markup.button.callback("⬅️ Main Menu", "menu:main")]
    ]),
  roles: () =>
    Markup.inlineKeyboard([
      [
        Markup.button.callback("⚡ Current Roles", "menu:current_roles"),
        Markup.button.callback("📜 Past Roles", "menu:past_roles")
      ],
      [
        Markup.button.callback("🏃 RUN FREE 2027", "ask:runfree"),
        Markup.button.callback("⬅️ Main Menu", "menu:main")
      ]
    ]),
  current_roles: () =>
    Markup.inlineKeyboard([
      [
        Markup.button.callback("❤️ NSS Unit 180", "ask:cur_nss"),
        Markup.button.callback("🚀 IEDC NEST", "ask:cur_nest")
      ],
      [
        Markup.button.callback("💡 IIC Convenor", "ask:cur_iic"),
        Markup.button.callback("🐧 FOSS & Mohil C", "ask:cur_foss")
      ],
      [
        Markup.button.callback("⬅️ Back to Roles", "menu:roles"),
        Markup.button.callback("🏠 Main Menu", "menu:main")
      ]
    ]),
  past_roles: () =>
    Markup.inlineKeyboard([
      [
        Markup.button.callback("🎤 MBC:80 Lead", "ask:past_mbc80"),
        Markup.button.callback("🎓 K-DISC (100+ Coursera)", "ask:past_kdisc")
      ],
      [
        Markup.button.callback("⚙️ IEDC Sub Lead & µLearn", "ask:past_iedc"),
        Markup.button.callback("🌉 Bridgegap & Early Days", "ask:past_other")
      ],
      [
        Markup.button.callback("⬅️ Back to Roles", "menu:roles"),
        Markup.button.callback("🏠 Main Menu", "menu:main")
      ]
    ]),
  tech: () =>
    Markup.inlineKeyboard([
      [
        Markup.button.callback("🚀 Cool Projects", "ask:projects"),
        Markup.button.callback("🤖 AI & Open Source", "ask:ai_oss")
      ],
      [
        Markup.button.callback("🏆 Hackathons", "ask:hackathons"),
        Markup.button.callback("🐧 OS & Stack", "ask:stack")
      ],
      [Markup.button.callback("⬅️ Main Menu", "menu:main")]
    ])
};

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
    prompt: "Chat about Anandhu watching 70+ animes—mention Re:Zero, Dragon Ball, Demon Slayer, Hunter x Hunter, Bleach, Naruto, Fate, and Lord of Mysteries—and joke about how much he hates romance! Do NOT introduce yourself.",
    menu: "vibes"
  },
  freefire: {
    prompt: "Share Anandhu's Free Fire info enthusiastically: UID 6446408405, Level 58, and invite the user to send a friend request and squad up! Do NOT introduce yourself.",
    menu: "vibes"
  },
  travel: {
    prompt: "Talk about Anandhu's love for traveling mostly by bus and his bus-sim vibe—do NOT introduce yourself.",
    menu: "vibes"
  },
  cur_nss: {
    prompt: "Hype up Anandhu's current role as Volunteer Secretary of NSS Unit 180 (MBCCET), highlighting the 23 successful events hosted so far and his NSS roots from Class 11—do NOT introduce yourself.",
    menu: "current_roles"
  },
  cur_nest: {
    prompt: "Talk about Anandhu's current role as IEDC NEST Member leading Idukki & Wayanad with his team, plus becoming a top outreacher at IEDC Summit 2026—do NOT introduce yourself.",
    menu: "current_roles"
  },
  cur_iic: {
    prompt: "Summarize Anandhu's role as IIC Student Convenor at MBCCET hosting innovation events and planning more—do NOT introduce yourself.",
    menu: "current_roles"
  },
  cur_foss: {
    prompt: "Share the fun story of Anandhu as FOSS MBCCET Media Coordinator teaming up with senior friend Mohil C to make tons of posters and teach Linux/open source on Instagram using virtual characters—do NOT introduce yourself.",
    menu: "current_roles"
  },
  past_mbc80: {
    prompt: "Highlight Anandhu's past role as MBC:80 Lead (Purple Movement & µLearn initiative), hosting 8 events in one academic year with 30+ participants each across space, movies, tech, AI, craft, and entrepreneurship—do NOT introduce yourself.",
    menu: "past_roles"
  },
  past_kdisc: {
    prompt: "Talk about how as K-DISC Peer Mentor, Anandhu gave 100+ students free 3-month Coursera Premium access so they could take any course free—do NOT introduce yourself.",
    menu: "past_roles"
  },
  past_iedc: {
    prompt: "Share Anandhu's past roles as IEDC Operation Sub Lead (done with passion & love, made tons of senior friends) and µLearn Campus Core Member—do NOT introduce yourself.",
    menu: "past_roles"
  },
  past_other: {
    prompt: "Briefly and humorously mention Anandhu's past stints: Bridgegap City Representative, 1st-year TinkerHub Volunteer (where he admits he wasn't super active), and his 1-month stint as Rudhirasena MBCCET UC before choosing NSS Volunteer Secretary—do NOT introduce yourself.",
    menu: "past_roles"
  },
  runfree: {
    prompt: "Hype up RUN FREE 2027 (5 km anti-drug marathon, Jan 12, 2027, runfree2027.vercel.app) in a punchy way—do NOT introduce yourself.",
    menu: "roles"
  },
  projects: {
    prompt: "Highlight Anandhu's coolest projects (worldbyanandhu, SpotSafe, NSS portals) with live links in short bullets—do NOT introduce yourself.",
    menu: "tech"
  },
  ai_oss: {
    prompt: "Hype up Anandhu as an AI & open-source explorer who has tried tons of AI models for all sorts of purposes and explored both popular and niche open-source apps—do NOT introduce yourself.",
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
  fact: {
    prompt: "Drop ONE random, witty, surprising fun fact about Anandhu (pick any of his quirks: 50 OS distros, Free Fire Lv 58, AI/open-source exploring, anime hate for romance, 500+ posters, bus sims, mythology, or NSS chaos). Do NOT introduce yourself.",
    menu: "main"
  },
  quiz_anandhu: {
    prompt: "Ask ONE fun multiple-choice trivia question (A, B, C, D) about Anandhu's life, projects, Free Fire stats, AI exploring, or campus roles, and tell them to reply with the letter! Do NOT give the answer yet and do NOT introduce yourself.",
    menu: "quiz"
  },
  quiz_myth: {
    prompt: "Ask ONE fun, moderately challenging multiple-choice trivia question (A, B, C, D) from Hindu, Greek, Egyptian, or Norse mythology, and tell them to reply with the letter! Do NOT give the answer yet and do NOT introduce yourself.",
    menu: "quiz"
  },
  quiz_anime: {
    prompt: "Ask ONE fun, moderately challenging multiple-choice trivia question (A, B, C, D) from Re:Zero, Dragon Ball, Demon Slayer, Hunter x Hunter, Bleach, Naruto, Pokémon, or Fate (NO romance anime!), and tell them to reply with the letter! Do NOT give the answer yet and do NOT introduce yourself.",
    menu: "quiz"
  },
  contact: {
    prompt: "Encourage the user to chat with Anandhu directly on WhatsApp (9994420724 / https://wa.me/919994420724) and mention his GitHub/LinkedIn Anandhu0724—do NOT introduce yourself.",
    menu: "main"
  }
};

// In-memory chat history with 30-minute auto-expiry
const chatHistory = new Map();
const MAX_HISTORY = 12;
const TTL_MS = 30 * 60 * 1000; // 30 minutes

function getFreshHistory(chatId) {
  const entry = chatHistory.get(chatId);
  if (!entry) return { history: [], expired: false };
  if (Date.now() - entry.lastActive > TTL_MS) {
    chatHistory.delete(chatId);
    return { history: [], expired: true };
  }
  return { history: entry.history, expired: false };
}

function saveHistory(chatId, history) {
  chatHistory.set(chatId, {
    history: history.slice(-MAX_HISTORY),
    lastActive: Date.now()
  });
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
    return "AI mode isn't wired up yet because GEMINI_API_KEY is missing in Vercel's Environment Variables.";
  }

  const { history, expired } = getFreshHistory(chatId);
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
  ];
  saveHistory(chatId, updated);

  return expired
    ? `⏳ Been over 30 mins, so I cleared the old chat for a fresh start!\n\n${reply}`
    : reply;
}

async function sendReply(ctx, text, menuKey = "main") {
  const clean = toTelegramPlain(text);
  const keyboard = (MENUS[menuKey] || MENUS.main)();
  await ctx.reply(clean, keyboard);
}

if (bot) {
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
        "Yo! I'm Azazel, Anandhu's buddy-bot. Pick a branch below to explore his story, roles, AI experiments, anime & mythology quizzes, or grab his Free Fire ID!",
        "main"
      );
    }
  });

  bot.command("reset", async (ctx) => {
    chatHistory.delete(ctx.chat.id);
    await sendReply(ctx, "Fresh slate! Where should we jump next?", "main");
  });

  bot.command("share", async (ctx) => {
    await sendReply(
      ctx,
      "Tap 'Share Azazel' below to send this bot to your friends or group!",
      "main"
    );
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
        quiz: "🧪 Pick your quiz battleground:",
        links: "🔗 Quick links to Anandhu's builds & socials:",
        story: "📖 Pick a chapter of Anandhu's story:",
        vibes: "🔥 Mythology, anime, Free Fire, or bus rides?",
        roles: "🎯 Dive into his current roles or past gigs:",
        current_roles: "⚡ What Anandhu is actively leading right now:",
        past_roles: "📜 Past campus & community chapters:",
        tech: "💻 Check out his builds, AI & open-source experiments, or Linux setup:"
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
}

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
    console.error("HANDLE_UPDATE_FAIL", err);
    return res.status(200).send("OK");
  }
}