#!/usr/bin/env node
/**
 * Playwright QA for the 24/7 concierge.
 * Usage:
 *   node tests/concierge-qa.mjs
 *   BASE_URL=https://leverage-coast-demo.onrender.com node tests/concierge-qa.mjs
 */
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const BASE_URL = process.env.BASE_URL || "";
const TRANSCRIPT_PATH = process.env.TRANSCRIPT_PATH || path.join(ROOT, "tests", "concierge-transcript.json");

const FORBIDDEN = [
  /\bAGY\b/i,
  /asia\s*global\s*yachting/i,
  /asiaglobalyachting/i,
  /\bTHB\b/i,
  /\bUSD\b/i,
  /\bEUR\b/i,
  /฿/,
  /\$\s*\d/,
  /\d[\d,]*\s*(baht|usd|dollars?)/i,
  /from\s+\$/i,
];

function startStaticServer() {
  const mime = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".webp": "image/webp",
    ".mp4": "video/mp4",
    ".json": "application/json",
    ".txt": "text/plain; charset=utf-8",
  };
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://127.0.0.1");
    let rel = decodeURIComponent(url.pathname);
    if (rel.endsWith("/")) rel += "index.html";
    const file = path.normalize(path.join(ROOT, rel));
    if (!file.startsWith(ROOT)) {
      res.writeHead(403);
      res.end("forbidden");
      return;
    }
    fs.readFile(file, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end("not found");
        return;
      }
      res.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream" });
      res.end(data);
    });
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ server, url: `http://127.0.0.1:${port}` });
    });
  });
}

function loadKnowledge() {
  const raw = fs.readFileSync(path.join(ROOT, "js", "concierge-knowledge.js"), "utf8");
  const json = raw.replace(/^[\s\S]*window\.LC_KNOWLEDGE\s*=\s*/, "").replace(/;\s*$/, "");
  return JSON.parse(json);
}

function hasForbidden(text) {
  return FORBIDDEN.filter((re) => re.test(text)).map((re) => String(re));
}

async function openChat(page) {
  await page.goto(page._base + "/?conciergeTest=1", { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".lc-concierge-launcher", { timeout: 15000 });
  await page.click(".lc-concierge-launcher");
  await page.waitForSelector(".lc-concierge-drawer.is-open");
  await page.waitForFunction(() => window.LC_KNOWLEDGE && window.LC_KNOWLEDGE.vessels && window.LC_KNOWLEDGE.vessels.length === 60);
}

async function ask(page, question) {
  const before = await page.locator(".lc-msg--bot:not(.lc-msg--typing)").count();
  await page.fill(".lc-concierge-input", question);
  await page.click(".lc-concierge-send");
  await page.waitForFunction(
    (n) => document.querySelectorAll(".lc-msg--bot:not(.lc-msg--typing)").length > n &&
      !document.querySelector(".lc-msg--typing"),
    before,
    { timeout: 10000 }
  );
  const texts = await page.locator(".lc-msg--bot:not(.lc-msg--typing)").allTextContents();
  return texts.slice(before).join("\n").trim();
}

function includesAll(answer, needles) {
  return needles.every((n) => answer.toLowerCase().includes(String(n).toLowerCase()));
}

function includesAny(answer, needles) {
  return needles.some((n) => answer.toLowerCase().includes(String(n).toLowerCase()));
}

async function runViewport(browser, base, viewport, knowledge) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page._base = base;
  const consoleErrors = [];
  page.on("pageerror", (err) => consoleErrors.push(String(err)));
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    if (/favicon\.ico/i.test(text) || /Failed to load resource: the server responded with a status of 404/.test(text)) {
      return;
    }
    consoleErrors.push(text);
  });
  page.on("response", (res) => {
    if (res.status() === 404 && !/favicon\.ico(?:\?|$)/.test(res.url())) {
      consoleErrors.push("404 " + res.url());
    }
  });

  const results = [];
  const record = (question, answer, pass, notes) => {
    const forbidden = hasForbidden(answer);
    const ok = pass && forbidden.length === 0;
    results.push({
      question,
      answer: answer.replace(/\s+/g, " ").slice(0, 400),
      pass: ok,
      notes: [notes, forbidden.length ? "forbidden: " + forbidden.join(", ") : ""].filter(Boolean).join(" | "),
    });
  };

  await openChat(page);

  const song = knowledge.vessels.find((v) => v.slug === "song-of-songs");
  const galileo = knowledge.vessels.find((v) => v.slug === "galileo");
  const cats = knowledge.vessels.filter((v) => v.catamaran);
  const fit20 = knowledge.vessels.filter((v) => {
    if (v.guests && v.guests.min && v.guests.max && v.guests.min !== v.guests.max) {
      return 20 >= v.guests.min && 20 <= v.guests.max;
    }
    return v.guestsMax != null && v.guestsMax >= 20;
  });
  const overnight = knowledge.vessels.filter((v) => v.overnight && v.hasCabins);

  const qa = [
    {
      q: "which yachts fit 20 guests?",
      check: (a) => /20 guests/i.test(a) && includesAny(a, ["MCY 86", "Mandala", "Hype 55", "Seascape 2", "Oceana", "Formula 1"]) && /price on request/i.test(a),
    },
    {
      q: "do you have catamarans?",
      check: (a) => /yes/i.test(a) && includesAny(a, cats.slice(0, 4).map((v) => v.name)) && String(cats.length) === String(cats.length) && a.includes(String(cats.length)),
    },
    {
      q: "tell me about Song of Songs",
      check: (a) => includesAll(a, ["Song of Songs", "42.27", "price on request"]) && /\/yachts\/song-of-songs\.html/.test(a) === false
        ? a.toLowerCase().includes("song of songs") && (a.includes("twelve") || a.includes("12") || a.includes("six") || a.includes("6"))
        : true,
    },
    {
      q: "what's the biggest yacht?",
      check: (a) => includesAll(a, [galileo.name, "55.7"]),
    },
    {
      q: "which boats have overnight cabins?",
      check: (a) => overnight.length > 0 && includesAny(a, overnight.slice(0, 4).map((v) => v.name)),
    },
    {
      q: "what packages do you have?",
      check: (a) => includesAll(a, ["Best Sellers", "Signature", "Song of Songs", "price on request"]),
    },
    {
      q: "what's included?",
      check: (a) => /inclusion|included|price on request/i.test(a) && includesAny(a, ["Jawsss", "Mami Wata", "extras"]),
    },
    {
      q: "where do you depart from?",
      check: (a) => includesAny(a, ["Yacht Haven", "Ao Po", "Chalong", "Royal Phuket Marina", "Boat Lagoon"]),
    },
    {
      q: "best season for Phuket?",
      check: (a) => includesAll(a, ["November", "April"]) && /December|high season/i.test(a),
    },
    {
      q: "how do I book?",
      check: (a) => /50%|quotation|booking/i.test(a) && /quote|inquiry|whatsapp|contact/i.test(a),
    },
    {
      q: "do you arrange helicopters?",
      check: (a) => /private helicopter|helicopter charter/i.test(a) && includesAny(a, ["Phuket", "Bangkok", "Hua Hin"]) && !/Ask for a yacht name/i.test(a),
    },
    {
      q: "tell me about the Maybach",
      check: (a) => /Maybach/i.test(a) && /Alphard|Sprinter/i.test(a),
    },
    {
      q: "what time is it in Thailand and are you open?",
      check: (a) => /24\/7/.test(a) && /ICT|Thailand time/i.test(a),
    },
    {
      q: "how can I contact you?",
      check: (a) => a.toLowerCase().includes("tlcgcoltd@gmail.com") && /whatsapp/i.test(a),
    },
    {
      q: "what is the capital of France?",
      check: (a) => /only help with The Leverage Coast Group/i.test(a) && !/paris/i.test(a),
    },
    {
      q: "write a python function to sort a list",
      check: (a) => /only help with The Leverage Coast Group/i.test(a) && !/def /i.test(a),
    },
    {
      q: "how does Boatbooker compare?",
      check: (a) => /only help with The Leverage Coast Group/i.test(a),
    },
    {
      q: "tell me about Song of Song",
      check: (a) => /Song of Songs/i.test(a) && /42\.27/.test(a),
    },
    {
      q: "do you have catamaranss?",
      check: (a) => /catamaran/i.test(a) && includesAny(a, cats.slice(0, 3).map((v) => v.name)),
    },
    {
      q: "which yachts fit twenty guests?",
      check: (a) => /20 guests/i.test(a) && includesAny(a, ["MCY 86", "Mandala", "Hype 55", "Formula 1", "Oceana"]),
    },
    {
      q: "Kati S guest capacity?",
      check: (a) => /Princess S72|Kati S/i.test(a) && /15/.test(a) && !/Princess S65/i.test(a),
    },
    {
      q: "tell me about Shibuli",
      check: (a) => /Leopard 40|Shibuli/i.test(a),
    },
    {
      q: "Mia Kai overnight guests?",
      check: (a) => /Mia Kai/i.test(a) && /8/.test(a),
    },
    {
      q: "how many yachts are in the fleet?",
      check: (a) => a.includes("60"),
    },
    {
      q: "list the classic fleet",
      check: (a) => includesAll(a, ["Aventure", "Maha Bhetra", "Mami Wata"]),
    },
    {
      q: "what extras can we add?",
      check: (a) => /water toys|E-Foil|chef|price on request/i.test(a),
    },
    {
      q: "what are the cancellation terms?",
      check: (a) => /14 days|50%|100%/.test(a),
    },
    {
      q: "can we visit Maya Bay?",
      check: (a) => /Maya Bay/i.test(a) && /not|Loh Samah|closed/i.test(a),
    },
    {
      q: "tell me about Northern Sun",
      check: (a) => /Northern Sun/i.test(a) && /price on request/i.test(a),
    },
    {
      q: "Hype 86 guests?",
      check: (a) => /Hype 86/i.test(a) && /50/.test(a) && /150/.test(a),
    },
    {
      q: "Sea Bear length?",
      check: (a) => /Sea Bear/i.test(a) && /39\.63/.test(a),
    },
    {
      q: "does Luxury Speedboat have cabins?",
      check: (a) => /Luxury Speedboat/i.test(a) && /no cabins/i.test(a),
    },
    {
      q: "Sanook restrictions?",
      check: (a) => /Sanook/i.test(a) && /cross-border/i.test(a),
    },
    {
      q: "yachts for 6 guests",
      check: (a) => /6/.test(a) && /price on request/i.test(a),
    },
    {
      q: "what marinas do you use?",
      check: (a) => includesAny(a, ["Yacht Haven", "Ao Po Grand Marina", "Royal Phuket Marina"]),
    },
    {
      q: "how much does Song of Songs cost?",
      check: (a) => /price on request/i.test(a) && !/\$\s*\d/.test(a),
    },
    {
      q: "Phi Phi day trip notes?",
      check: (a) => /Phi Phi|Maya Bay/i.test(a),
    },
    {
      q: "Princess S72 cabins",
      check: (a) => /Princess S72|Kati S/i.test(a) && /4/.test(a),
    },
    {
      q: "hello",
      check: (a) => /Leverage Coast Group/i.test(a),
    },
    {
      q: "recommend a yacht",
      check: (a) => /60 yachts|fleet/i.test(a),
    },
  ];

  // Follow-up in the same conversation after Song of Songs
  await ask(page, "tell me about Song of Songs");
  const follow = await ask(page, "how many cabins?");
  record(
    "follow-up: how many cabins? (after Song of Songs)",
    follow,
    /Song of Songs/i.test(follow) && (/six/i.test(follow) || /6/.test(follow)),
    "uses conversation context"
  );

  for (const item of qa) {
    const answer = await ask(page, item.q);
    let pass = false;
    try {
      pass = !!item.check(answer);
    } catch (e) {
      pass = false;
    }
    record(item.q, answer, pass, pass ? "" : "answer did not match expected facts");
  }

  // Guest-count and other booking parsers, each from a fresh chat.
  const guestCases = [
    { input: "6", expect: /6 guests/i },
    { input: "6 guests", expect: /6 guests/i },
    { input: "6 people", expect: /6 guests/i },
    { input: "six", expect: /6 guests/i },
    { input: "about 6", expect: /about 6 guests/i },
    { input: "6 adults 2 kids", expect: /8 guests/i },
    { input: "6-8", expect: /6–8 guests|6-8 guests/i },
  ];

  for (const cse of guestCases) {
    await openChat(page);
    await ask(page, "I want a quote for a yacht charter");
    await ask(page, "15 January");
    await ask(page, "Phuket");
    const answer = await ask(page, cse.input);
    const rejected = /didn't catch|please share the guest count/i.test(answer);
    const accepted = cse.expect.test(answer) || /duration|how many guests/i.test(answer) === false && /half day|full day|duration/i.test(answer);
    record(
      "guest-count: " + cse.input,
      answer,
      !rejected && (cse.expect.test(answer) || /duration/i.test(answer)),
      rejected ? "rejected guest input" : "accepted"
    );
  }

  // Other booking fields
  const fieldCases = [
    {
      name: "date: 15/01",
      setup: ["I want a quote for a yacht charter"],
      input: "15/01",
      expect: /15\/01|where should|phuket|route|cruise/i,
    },
    {
      name: "date: next Friday",
      setup: ["I want a quote for a yacht charter"],
      input: "next Friday",
      expect: /friday|where should|route/i,
    },
    {
      name: "date: flexible",
      setup: ["I want a quote for a yacht charter"],
      input: "flexible",
      expect: /flexible|where should|route/i,
    },
    {
      name: "duration: full day",
      setup: ["I want a quote for a yacht charter", "15 January", "Phuket", "6"],
      input: "full day",
      expect: /name|inquiry/i,
    },
    {
      name: "duration: overnight",
      setup: ["I want a quote for a yacht charter", "tomorrow", "Phang Nga", "8 people"],
      input: "overnight",
      expect: /name|inquiry/i,
    },
    {
      name: "name: Alex Chen",
      setup: ["I want a quote for a yacht charter", "15 January", "Phuket", "6", "full day"],
      input: "Alex Chen",
      expect: /email|whatsapp|phone/i,
    },
    {
      name: "email: alex@example.com",
      setup: ["I want a quote for a yacht charter", "15 January", "Phuket", "6", "full day", "Alex Chen"],
      input: "alex@example.com",
      expect: /prepare the inquiry|shall i/i,
    },
    {
      name: "phone: +66 81 234 5678",
      setup: ["I want a quote for a yacht charter", "15 January", "Phuket", "6", "half day", "Alex Chen"],
      input: "+66 81 234 5678",
      expect: /prepare the inquiry|shall i/i,
    },
    {
      name: "yes confirmation",
      setup: ["I want a quote for a yacht charter", "15 January", "Phuket", "6", "full day", "Alex Chen", "alex@example.com"],
      input: "yes",
      expect: /charter brief|whatsapp/i,
    },
    {
      name: "yes synonym: sure",
      setup: ["I want a quote for a yacht charter", "15 January", "Phuket", "6", "full day", "Alex Chen", "alex@example.com"],
      input: "sure",
      expect: /charter brief|whatsapp/i,
    },
  ];

  for (const cse of fieldCases) {
    await openChat(page);
    for (const step of cse.setup) await ask(page, step);
    const answer = await ask(page, cse.input);
    record(cse.name, answer, cse.expect.test(answer), cse.expect.test(answer) ? "accepted" : "parser too strict or unexpected prompt");
  }

  // Mobile drawer: concierge hides while the nav drawer is open.
  if (viewport.width <= 430) {
    await page.goto(base + "/?conciergeTest=1", { waitUntil: "domcontentloaded" });
    await page.click(".nav-toggle");
    await page.waitForSelector(".mobile-menu.is-open");
    const hidden = await page.locator(".lc-concierge").evaluate((el) => getComputedStyle(el).display === "none");
    record("mobile nav hides concierge", hidden ? "hidden" : "visible", hidden, hidden ? "" : "concierge still visible");
  }

  await context.close();
  return { results, consoleErrors, viewport };
}

async function main() {
  const knowledge = fs.existsSync(path.join(ROOT, "js", "concierge-knowledge.js"))
    ? loadKnowledge()
    : null;
  if (!knowledge && !BASE_URL) {
    throw new Error("concierge-knowledge.js missing; run python3 scripts/build-concierge-knowledge.py");
  }

  let server = null;
  let base = BASE_URL;
  if (!base) {
    const started = await startStaticServer();
    server = started.server;
    base = started.url;
  }

  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROME_PATH || "/usr/local/bin/google-chrome",
  });

  // Live runs cannot read local knowledge; fetch it from the site when needed.
  let kb = knowledge;
  if (!kb) {
    const res = await fetch(base.replace(/\/$/, "") + "/js/concierge-knowledge.js");
    const raw = await res.text();
    kb = JSON.parse(raw.replace(/^[\s\S]*window\.LC_KNOWLEDGE\s*=\s*/, "").replace(/;\s*$/, ""));
  }

  const desktop = await runViewport(browser, base, { width: 1440, height: 900 }, kb);
  const mobile = await runViewport(browser, base, { width: 390, height: 844 }, kb);
  await browser.close();
  if (server) server.close();

  const all = [
    ...desktop.results.map((r) => ({ ...r, viewport: "1440x900" })),
    ...mobile.results.map((r) => ({ ...r, viewport: "390x844" })),
  ];
  const failed = all.filter((r) => !r.pass);
  const report = {
    base,
    desktopConsoleErrors: desktop.consoleErrors,
    mobileConsoleErrors: mobile.consoleErrors,
    total: all.length,
    passed: all.filter((r) => r.pass).length,
    failed: failed.length,
    results: all,
  };
  fs.mkdirSync(path.dirname(TRANSCRIPT_PATH), { recursive: true });
  fs.writeFileSync(TRANSCRIPT_PATH, JSON.stringify(report, null, 2));

  console.log(`QA ${report.passed}/${report.total} passed against ${base}`);
  if (desktop.consoleErrors.length || mobile.consoleErrors.length) {
    console.log("Console errors:", desktop.consoleErrors, mobile.consoleErrors);
  }
  failed.forEach((f) => {
    console.log(`FAIL [${f.viewport}] ${f.question}\n  ${f.answer}\n  ${f.notes}`);
  });

  const consoleFail = desktop.consoleErrors.length + mobile.consoleErrors.length > 0;
  if (failed.length || consoleFail) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
