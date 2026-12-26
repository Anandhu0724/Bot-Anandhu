# Azazel — Anandhu Krishnan's AI Telegram Portfolio Bot

**Live Bot:** [@Anandhu0724_bot](https://t.me/Anandhu0724_bot)  
**Hosted on:** Render (`https://azazel-hhwm.onrender.com`)

Azazel is a conversational AI Telegram buddy-bot built by **Anandhu Krishnan** (B.Tech CSE, MBCCET Peermade) to showcase his life story, campus leadership, projects, tech stack, and personality through a branching, tree-style interactive menu powered by Google's **Gemini API** (`gemini-3.5-flash-lite`).

---

## Tech Stack

- **Runtime:** Node.js (ES Modules)
- **Bot Framework:** [Telegraf](https://telegraf.js.org/) (`v4.16+`)
- **AI Model:** Google Gemini API (`gemini-3.5-flash-lite`) via native `fetch`
- **Config:** `dotenv`
- **Hosting:** Render Web Service

---

## Project Structure

```text
.
├── index.js        # Bot logic, tree menus, Gemini integration, HTTP health server
├── package.json    # Dependencies and start script
└── .env            # Local environment variables (gitignored)
