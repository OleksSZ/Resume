// UA text lives in index.html (default). Only EN translations are stored here.
const EN = {
  name: "Oleksandr Zhabitenko",
  role: "Junior Python Developer · Backend & Automation",
  intro: "I build Python backends with FastAPI, work with PostgreSQL, deploy services in Docker and set up CI/CD. I build Telegram bots, AI automation on top of LLM APIs and MCP, and Jira integrations. I work on commercial projects end to end: backend, database and server deployment.",
  loc: "📍 Kryvyi Rih, Ukraine",
  open: "● Open to work",
  remote: "Remote / Hybrid",
  btnProj: "View projects",
  btnContact: "Contact me",
  hAbout: "About me",
  about1: "I study Software Engineering at Kryvyi Rih Professional College (specialty 121). My main focus is <b>Python backend</b>: FastAPI, plain SQL, Docker, process automation and integrations with external APIs (Telegram, Jira, Binance, LLM providers).",
  about2: "Besides pet projects, I do <b>commercial development</b>: <b>Jira Auto</b>, an AI system that turns Telegram requests into Jira tasks (code on GitHub), and a contract project under NDA (server, database, CI/CD, Telegram bot with mass messaging). Happy to walk through the architecture and decisions in an interview.",
  dtGoal: "Goal", ddGoal: "Junior Python Developer (Backend / Automation)",
  dtExp: "Experience", ddExp: "2 commercial projects (ongoing) + pet projects on GitHub",
  dtEdu: "Education", ddEdu: "Professional Junior Bachelor, 2023 — 2027 (expected)",
  dtLang: "Languages", ddLang: "Ukrainian C1 · Russian C2 · English B1",
  hSkills: "Skills",
  sDb: "Databases", sAuto: "Automation", sData: "Data", sOther: "Other",
  soft: '<span class="tag">soft:</span> analytical thinking · fast learner · self-driven · attention to detail',
  hProj: "Projects",
  pJt: "🤖 Jira Auto — AI task automation from Telegram to Jira (commercial)",
  pJd: "A service for a company that works with its clients in Telegram. The manager dictates an assignment by voice: the bot transcribes it (Whisper), formats it into a task from a template and, after confirmation, creates it in Jira. Client messages from several Telegram accounts are collected automatically: an AI agent decides whether it's a new task, an update to an open one, or just a \"thanks\" that needs no action, and attaches the client's files. AI also reviews tasks \"In review\" against the template checklist, checks staff replies to clients against their tasks, and computes response-time stats.",
  pJh1: "Own MCP server with tools (files, audio, Jira) + a tool-calling loop over any OpenAI-compatible API, no vendor SDKs",
  pJh2: "Token optimization: a code-level filter for empty messages before the AI (15 → 4 calls per day of chat) and two-step routing via skills (2× fewer input tokens)",
  pJh3: "Parsing of PDF / DOCX / XLSX, voice and video (ru+en), SQLite, Docker Compose, ~7.5k lines of Python",
  pJn: "Telegram is read through my own MCP_TG core (one read-only session for multiple accounts, push delivery of new messages). The production version of the core isn't public yet.",
  p1t: "🔒 Commercial project — server platform + Telegram bot",
  p1n: "Built under contract, code is under NDA. Details available in an interview.",
  p1d: "Python server with an SQL database, Docker deployment on a server, CI/CD with automated deploys, a Telegram bot with flexible settings and mass messaging, and automation of the client's routine processes.",
  p2t: "⚡ Binance Trading Terminal — Futures trading platform",
  p2d: "A tool for my own manual trading: opening/closing positions with a risk/reward check, automatic position size and leverage calculation based on risk, a trade journal (PnL, entry/exit reasons), a live order book via WebSocket, and position/balance monitoring. Strategy backtesting on historical data using indicators; signals are sent to Telegram, with no automatic order entry. Architecture: Python backend + C# (WinForms) desktop UI connected via a JSON bridge.",
  p3t: "Web-table — an Excel-style mini CRM",
  p3d: "Sign-up/login; each user gets their own PostgreSQL schema with real SQL tables (not EAV/JSON). Tables and columns are created on the fly, cells are edited by double-click. Auth via httpOnly cookies with CSRF protection. Docker + devcontainer: runs in GitHub Codespaces with no manual setup.",
  p4t: "Tenlyx — message mailing from Excel templates",
  p4d: "Loads contacts from Excel, a message template engine, SMS sending; GitHub Actions workflow configured.",
  p5t: "Data parser & structurer",
  p5d: "Collects data via direct HTTP requests where possible and Selenium where browser emulation is needed; cleans and structures data for analysis.",
  hContact: "Contact",
  cText: "Open to Junior Python Developer offers (backend, automation, Telegram bots, AI integrations)."
};

const nodes = [...document.querySelectorAll("[data-i18n]")];
const UA = {};
nodes.forEach(n => (UA[n.dataset.i18n] = n.innerHTML));

const btn = document.getElementById("lang");
let lang = "uk";

function apply(l) {
  lang = l;
  const dict = l === "en" ? EN : UA;
  nodes.forEach(n => { n.innerHTML = dict[n.dataset.i18n]; });
  document.documentElement.lang = l === "en" ? "en" : "uk";
  document.title = l === "en"
    ? "Oleksandr Zhabitenko — Python Developer / Backend & Automation"
    : "Олександр Жабітенко — Python Developer / Backend & Automation";
  btn.textContent = l === "en" ? "UA" : "EN";
  try { localStorage.setItem("lang", l); } catch (e) {}
}

btn.addEventListener("click", () => apply(lang === "uk" ? "en" : "uk"));

let saved = null;
try { saved = localStorage.getItem("lang"); } catch (e) {}
const guess = (navigator.language || "").toLowerCase().startsWith("uk") || (navigator.language || "").toLowerCase().startsWith("ru") ? "uk" : "en";
apply(saved || guess);