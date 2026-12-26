import http from "node:http";
import "dotenv/config";
import { Telegraf, Markup } from "telegraf";

const token = process.env.BOT_TOKEN?.trim();
if (!token) {
  console.error("Missing BOT_TOKEN in .env");
  process.exit(1);
}

const bot = new Telegraf(token);

const mainMenu = Markup.inlineKeyboard([
  [
    Markup.button.callback("👤 About Me", "about"),
    Markup.button.callback("🏆 Achievements", "achievements"),
  ],
  [
    Markup.button.callback("🚀 Projects", "projects"),
    Markup.button.callback("🎯 Leadership", "leadership"),
  ],
  [
    Markup.button.callback("🛠️ Tech Stack", "skills"),
    Markup.button.callback("🔗 Links & Contact", "contact"),
  ],
  [
    Markup.button.url("🎮 Play RPG Portfolio", "https://worldbyanandhu.vercel.app"),
  ],
]);

const backBtn = Markup.inlineKeyboard([
  [Markup.button.callback("⬅️ Back to Menu", "menu")],
]);

const welcomeText =
  "Konnichiwa! 👋 I'm *Anandhu Krishnan*'s portfolio assistant.\n\n" +
  "*B.Tech CSE (S6)* at MBCCET Peermade, Kerala\n" +
  "Developer • Designer • Open-Source & Community Builder\n\n" +
  "Tap a button below to explore my work, achievements, and roles:";

bot.start((ctx) => ctx.reply(welcomeText, { parse_mode: "Markdown", ...mainMenu }));
bot.hears(/^(hi|hello|hey|menu|start|help)$/i, (ctx) =>
  ctx.reply(welcomeText, { parse_mode: "Markdown", ...mainMenu })
);

bot.action("menu", async (ctx) => {
  await ctx.answerCbQuery();
  await ctx.editMessageText(welcomeText, { parse_mode: "Markdown", ...mainMenu });
});

bot.action("about", async (ctx) => {
  await ctx.answerCbQuery();
  await ctx.editMessageText(
    "👤 *About Anandhu Krishnan*\n\n" +
      "CSE undergrad (MBC24CS020) at *MBCCET*, Kuttikkanam, Peermade (KTU). Full-stack web apps, embedded IoT, 500+ designs, Blender 3.6 LTS, and Linux customization.",
    { parse_mode: "Markdown", ...backBtn }
  );
});

bot.action("achievements", async (ctx) => {
  await ctx.answerCbQuery();
  await ctx.editMessageText(
    "🏆 *Achievements*\n\n" +
      "• *NASA Space Apps 2026:* Into The Remnants & Dancing with SARS\n" +
      "• *IEDC Summit 2026:* Best Outreach Volunteer\n" +
      "• *IEDC-KSUM INNOVISA:* Pre-Incubation & Startup Handholding\n" +
      "• *Aspire Leaders Program:* Cohort 3\n" +
      "• *OSDC Winter of Code:* Official Mentor\n" +
      "• *Yuva Aapda Mitra:* Certified Disaster-Response Volunteer\n" +
      "• *YIP 9.0:* Lokantar concept",
    { parse_mode: "Markdown", ...backBtn }
  );
});

bot.action("projects", async (ctx) => {
  await ctx.answerCbQuery();
  await ctx.editMessageText(
    "🚀 *Projects*\n\n" +
      "• *SpotSafe* — spotsafe1.vercel.app\n" +
      "• *RUN FREE 2027* — runfree.vercel.app\n" +
      "• *worldbyanandhu* — worldbyanandhu.vercel.app\n" +
      "• *MBCCET Rudhirasena* — mbccet-rudhirasena.vercel.app\n" +
      "• *NSS Report Generator* — nss-report.vercel.app\n" +
      "• *Snehakoodu* — snehakoodu-3d.vercel.app",
    {
      parse_mode: "Markdown",
      ...Markup.inlineKeyboard([
        [
          Markup.button.url("🌐 SpotSafe", "https://spotsafe1.vercel.app"),
          Markup.button.url("🎮 RPG", "https://worldbyanandhu.vercel.app"),
        ],
        [Markup.button.callback("⬅️ Back to Menu", "menu")],
      ]),
    }
  );
});

bot.action("leadership", async (ctx) => {
  await ctx.answerCbQuery();
  await ctx.editMessageText(
    "🎯 *Leadership*\n\n" +
      "• Volunteer Secretary — NSS Unit No. 180, MBCCET\n" +
      "• Lead & Innovation Ambassador — IIC MBCCET\n" +
      "• Lead — EDC MBCCET\n" +
      "• Member — IEDC NEST & WINGS (Idukki, KSUM)\n" +
      "• Unit Coordinator — Rudhirasena MBCCET\n" +
      "• Designer & Member Coordinator — FOSS Club MBCCET\n" +
      "• College Magazine Editor & Tourism Club Lead",
    { parse_mode: "Markdown", ...backBtn }
  );
});

bot.action("skills", async (ctx) => {
  await ctx.answerCbQuery();
  await ctx.editMessageText(
    "🛠️ *Tech Stack*\n\n" +
      "• *Web:* Next.js, React, TypeScript, Tailwind, Node.js, Express\n" +
      "• *Data:* Supabase, Neon, MongoDB Atlas\n" +
      "• *Hardware:* STM32, ESP32\n" +
      "• *Creative:* Figma, Canva, Blender 3.6 LTS, Kdenlive",
    { parse_mode: "Markdown", ...backBtn }
  );
});

bot.action("contact", async (ctx) => {
  await ctx.answerCbQuery();
  await ctx.editMessageText(
    "🔗 *Links*\n\n" +
      "• GitHub: github.com/Anandhu0724\n" +
      "• LinkedIn: linkedin.com/in/Anandhu0724\n" +
      "• Medium: medium.com/@ananthuk012",
    {
      parse_mode: "Markdown",
      ...Markup.inlineKeyboard([
        [
          Markup.button.url("GitHub ↗", "https://github.com/Anandhu0724"),
          Markup.button.url("LinkedIn ↗", "https://linkedin.com/in/Anandhu0724"),
        ],
        [Markup.button.callback("⬅️ Back to Menu", "menu")],
      ]),
    }
  );
});

bot.on("text", (ctx) => ctx.reply("Tap any button below:", mainMenu));

bot.launch();
const port = process.env.PORT || 3000;
http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Bot is running!");
  })
  .listen(port, "0.0.0.0", () => {
    console.log(`Health server listening on port ${port}`);
  });
console.log("✅ Portfolio bot running!");

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));