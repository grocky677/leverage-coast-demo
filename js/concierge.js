/* ==========================================================================
   THE LEVERAGE COAST GROUP — 24/7 PRIVATE CONCIERGE
   Client-side knowledge engine. Facts come from window.LC_KNOWLEDGE,
   generated from the same HTML the public pages use. No API keys.
   ========================================================================== */
(function () {
  "use strict";

  var WHATSAPP_URL = "https://wa.me/message/QWFSMDWUXRHKI1";
  var EMAIL = "tlcgcoltd@gmail.com";
  var TEST_MODE = /(?:\?|&)conciergeTest=1(?:&|$)/.test(location.search) ||
    (typeof navigator !== "undefined" && navigator.webdriver);

  var COPY = {
    en: {
      launcher: "AI CONCIERGE",
      headerTitle: "PRIVATE CONCIERGE",
      headerStatus: "24/7 LIVE · PHUKET & BANGKOK",
      greeting:
        "Welcome to The Leverage Coast Group. I'm your 24/7 private concierge for Phuket, Bangkok, Hua Hin and Pattaya. Ask about the yacht fleet, helicopters, cars, or a quote.",
      chips: [
        { key: "yacht", label: "Yacht Charter" },
        { key: "aviation", label: "Private Helicopter" },
        { key: "cars", label: "Luxury Car / Maybach" },
        { key: "vip", label: "VIP Itinerary" },
      ],
      placeholder: "Ask about yachts, helicopters, Maybach, or dates…",
      typing: "Concierge is typing",
      sendBriefWa: "SEND BRIEF TO CONCIERGE (WHATSAPP)",
      copyBrief: "COPY CHARTER BRIEF",
      copied: "BRIEF COPIED ✓",
      briefTitle: "VIP CHARTER BRIEF",
    },
    th: {
      launcher: "AI CONCIERGE",
      headerTitle: "คอนเซียร์จส่วนตัว 24/7",
      headerStatus: "24/7 LIVE · ภูเก็ต & กรุงเทพฯ",
      greeting:
        "ยินดีต้อนรับสู่ The Leverage Coast Group คอนเซียร์จส่วนตัว 24 ชั่วโมง สอบถามกองเรือยอชต์ เฮลิคอปเตอร์ รถหรู หรือใบเสนอราคาได้เลยครับ",
      chips: [
        { key: "yacht", label: "เช่าเรือยอชต์" },
        { key: "aviation", label: "เฮลิคอปเตอร์ส่วนตัว" },
        { key: "cars", label: "รถหรู / Maybach" },
        { key: "vip", label: "แพ็กเกจ VIP" },
      ],
      placeholder: "สอบถามเรือยอชต์ เฮลิคอปเตอร์ Maybach หรือวันที่…",
      typing: "คอนเซียร์จกำลังพิมพ์",
      sendBriefWa: "ส่งข้อมูลให้คอนเซียร์จ (WHATSAPP)",
      copyBrief: "คัดลอกรายละเอียดการจอง",
      copied: "คัดลอกแล้ว ✓",
      briefTitle: "VIP CHARTER BRIEF",
    },
    zh: {
      launcher: "AI CONCIERGE",
      headerTitle: "24/7 私人礼宾顾问",
      headerStatus: "24/7 LIVE · 普吉岛 & 曼谷",
      greeting:
        "欢迎来到 The Leverage Coast Group。我是您的 24 小时私人礼宾顾问，可咨询游艇船队、直升机、豪华车或报价。",
      chips: [
        { key: "yacht", label: "豪华游艇包船" },
        { key: "aviation", label: "私人直升机" },
        { key: "cars", label: "迈巴赫豪车接送" },
        { key: "vip", label: "VIP 定制行程" },
      ],
      placeholder: "咨询游艇、直升机、迈巴赫或日期…",
      typing: "礼宾顾问正在输入",
      sendBriefWa: "通过 WHATSAPP 发送行程单",
      copyBrief: "复制 VIP 行程单",
      copied: "已复制 ✓",
      briefTitle: "VIP CHARTER BRIEF",
    },
  };

  var WORD_NUM = {
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7,
    eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13,
    fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18,
    nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60,
    seventy: 70, eighty: 80, ninety: 90, hundred: 100,
  };

  var MONTHS = {
    january: 1, jan: 1, february: 2, feb: 2, march: 3, mar: 3, april: 4, apr: 4,
    may: 5, june: 6, jun: 6, july: 7, jul: 7, august: 8, aug: 8,
    september: 9, sep: 9, sept: 9, october: 10, oct: 10, november: 11, nov: 11,
    december: 12, dec: 12,
  };

  var WEEKDAYS = {
    sunday: 0, sun: 0, monday: 1, mon: 1, tuesday: 2, tue: 2, tues: 2,
    wednesday: 3, wed: 3, thursday: 4, thu: 4, thur: 4, thurs: 4,
    friday: 5, fri: 5, saturday: 6, sat: 6,
  };

  var state = {
    lang: "en",
    open: false,
    mode: "qa",
    bookingStep: "",
    lead: emptyLead(),
    lastVessels: [],
    lastVessel: null,
    lastIntent: "",
    briefShown: false,
    knowledgeReady: false,
  };

  function emptyLead() {
    return {
      service: "",
      dateRoute: "",
      date: "",
      route: "",
      guests: "",
      guestsMin: 0,
      guestsMax: 0,
      duration: "",
      name: "",
      contact: "",
      vesselNote: "",
    };
  }

  function K() {
    return window.LC_KNOWLEDGE || { vessels: [], packages: {}, destinations: {}, extras: {}, booking: {}, services: {}, contact: {} };
  }

  function detectLang(text) {
    if (/[\u0E00-\u0E7F]/.test(text)) return "th";
    if (/[\u4E00-\u9FFF]/.test(text)) return "zh";
    if (/[\u0400-\u04FF]/.test(text)) return "ru";
    if (/[\u0600-\u06FF]/.test(text)) return "ar";
    return null;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(str) {
    var html = escapeHtml(str);
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function (_, label, href) {
      var safe = href.replace(/&amp;/g, "&");
      if (!/^https?:\/\//i.test(safe) && safe.charAt(0) !== "/") return label;
      var extra = /^https?:\/\//i.test(safe) ? ' target="_blank" rel="noopener noreferrer"' : "";
      return '<a href="' + escapeHtml(safe) + '"' + extra + ">" + label + "</a>";
    });
    html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/\n/g, "<br>");
    return html;
  }

  function wordsToNumbers(text) {
    return String(text).replace(
      /\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred)\b/gi,
      function (w) { return String(WORD_NUM[w.toLowerCase()]); }
    );
  }

  function digitsInAnswer(text) {
    return wordsToNumbers(String(text || ""));
  }

  function normalize(text) {
    return wordsToNumbers(String(text || ""))
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9\u0E00-\u0E7F\u4E00-\u9FFF]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    var prev = [];
    var i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      var cur = [i];
      for (j = 1; j <= b.length; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      }
      prev = cur;
    }
    return prev[b.length];
  }

  function fuzzyIncludes(hay, needle) {
    if (!needle) return false;
    if (hay.indexOf(needle) !== -1) return true;
    if (needle.length < 4) return false;
    var tokens = hay.split(" ");
    var nTokens = needle.split(" ");
    if (nTokens.length === 1) {
      for (var i = 0; i < tokens.length; i++) {
        var t = tokens[i];
        if (Math.abs(t.length - needle.length) > 2) continue;
        var maxDist = needle.length >= 8 ? 2 : 1;
        if (levenshtein(t, needle) <= maxDist) return true;
      }
    } else {
      var joined = hay.replace(/\s+/g, "");
      var njoin = needle.replace(/\s+/g, "");
      if (joined.indexOf(njoin) !== -1) return true;
      if (njoin.length >= 6 && levenshtein(joined.slice(0, njoin.length + 2), njoin) <= 2) return true;
      var windowed = hay;
      if (levenshtein(windowed, needle) <= 2) return true;
      // sliding compare of similar length
      if (hay.length >= needle.length - 2) {
        for (var s = 0; s <= hay.length - Math.max(1, needle.length - 2); s++) {
          var slice = hay.substr(s, needle.length);
          if (levenshtein(slice, needle) <= (needle.length >= 10 ? 2 : 1)) return true;
        }
      }
    }
    return false;
  }

  function vesselSearchBlob(v) {
    return normalize(
      [v.name, v.model, v.group, v.slug, (v.aliases || []).join(" "), v.type || ""].join(" ")
    );
  }

  function findVesselMentions(text) {
    var n = normalize(text);
    var hits = [];
    (K().vessels || []).forEach(function (v) {
      var names = [v.name].concat(v.aliases || []);
      var best = 0;
      names.forEach(function (alias) {
        var a = normalize(alias);
        if (!a || a.length < 3) return;
        var re = new RegExp("(?:^| )" + a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?: |$)");
        if (re.test(n)) best = Math.max(best, 100 + a.length);
        else if (fuzzyIncludes(n, a)) best = Math.max(best, 60 + a.length);
      });
      if (best) hits.push({ vessel: v, score: best });
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    if (!hits.length) return [];
    var top = hits[0].score;
    var kept = hits.filter(function (h) {
      if (top >= 100) return h.score >= top - 1;
      return h.score >= Math.max(60, top - 8);
    });
    // Drop shorter names swallowed by a longer match, e.g. Kati vs Kati S.
    kept = kept.filter(function (h) {
      var name = normalize(h.vessel.name);
      return !kept.some(function (other) {
        if (other === h) return false;
        var otherName = normalize(other.vessel.name + " " + (other.vessel.aliases || []).join(" "));
        return other.score > h.score && otherName.indexOf(name) !== -1;
      });
    });
    return kept.map(function (h) { return h.vessel; });
  }

  function findPackageOnly(text) {
    var n = normalize(text);
    var packs = []
      .concat((K().packages && K().packages.bestSellers) || [])
      .concat((K().packages && K().packages.signature) || []);
    var hits = [];
    packs.forEach(function (p) {
      var a = normalize(p.name);
      if (a && (n.indexOf(a) !== -1 || fuzzyIncludes(n, a))) hits.push(p);
    });
    return hits;
  }

  function linkVessel(v) {
    return "[" + v.name + "](" + v.href + ")";
  }

  function inquiryLink(name) {
    return "/contact?inquiry=" + encodeURIComponent(name || "Yacht charter");
  }

  function priceLine() {
    return "Every yacht and package is **price on request**. I can arrange a quote.";
  }

  function contactLine() {
    var c = K().contact || {};
    var email = c.email || EMAIL;
    var wa = c.whatsapp || WHATSAPP_URL;
    return "You can reach the team at [" + email + "](mailto:" + email + "), on [WhatsApp](" + wa + "), or via the [inquiry form](/contact).";
  }

  function thailandNow() {
    try {
      return new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Bangkok",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
    } catch (e) {
      return new Date().toISOString();
    }
  }

  function parseGuests(text) {
    var raw = String(text || "").trim();
    if (!raw) return null;
    var t = wordsToNumbers(raw.toLowerCase());
    t = t.replace(/,/g, " ");

    var adult = t.match(/(\d{1,3})\s*(adults?|grown[- ]?ups?)/);
    var kids = t.match(/(\d{1,3})\s*(kids?|children|child|infants?|babies|baby)/);
    if (adult || kids) {
      var a = adult ? parseInt(adult[1], 10) : 0;
      var k = kids ? parseInt(kids[1], 10) : 0;
      if (!adult && kids) {
        return { ok: false, ask: true, reason: "kids-only" };
      }
      var sum = a + k;
      if (sum > 0 && sum <= 200) {
        return {
          ok: true,
          min: sum,
          max: sum,
          label: sum + " guests (" + a + " adults" + (k ? ", " + k + " children" : "") + ")",
        };
      }
    }

    var range = t.match(/(\d{1,3})\s*(?:-|–|to|or)\s*(\d{1,3})/);
    if (range) {
      var lo = parseInt(range[1], 10);
      var hi = parseInt(range[2], 10);
      if (lo > hi) { var tmp = lo; lo = hi; hi = tmp; }
      if (lo >= 1 && hi <= 200) {
        return { ok: true, min: lo, max: hi, label: lo + "–" + hi + " guests" };
      }
    }

    var labeled = t.match(
      /(?:about|around|approx(?:imately)?|roughly|circa|~)?\s*(\d{1,3})\s*(?:guests?|people|persons?|pax|adults?|ppl|of us|travell?ers?|passengers?)?/
    );
    var bare = t.match(/^\s*(?:about|around|approx(?:imately)?|roughly|circa|~)?\s*(\d{1,3})\s*[.!]?\s*$/);
    var num = null;
    if (bare) num = parseInt(bare[1], 10);
    else if (labeled && (/\d/.test(t) && (bare || /guest|people|person|pax|adult|ppl|of us|travell|passenger|about|around|approx|roughly|~/.test(t) || /^\s*\d{1,3}\s*$/.test(raw)))) {
      num = parseInt(labeled[1], 10);
    } else {
      var any = t.match(/\b(\d{1,3})\b/);
      if (any && /guest|people|person|pax|adult|ppl|of us|travell|passenger|how many|we are|we're|party of|group of/.test(t)) {
        num = parseInt(any[1], 10);
      } else if (any && state.bookingStep === "guests") {
        num = parseInt(any[1], 10);
      }
    }
    if (num && num >= 1 && num <= 200) {
      var approx = /about|around|approx|roughly|circa|~/.test(t);
      return {
        ok: true,
        min: num,
        max: num,
        label: (approx ? "about " : "") + num + (num === 1 ? " guest" : " guests"),
      };
    }
    return null;
  }

  function parseDate(text) {
    var raw = String(text || "").trim();
    if (!raw) return null;
    var t = raw.toLowerCase();
    if (/^(flexible|anytime|any time|tbc|tbd|not sure|open|whenever|no date yet|dates? flexible)[\s.!?]*$/.test(t)) {
      return { ok: true, label: "Flexible / to be confirmed" };
    }
    if (/\b(today|tonight)\b/.test(t)) return { ok: true, label: "Today" };
    if (/\btomorrow\b/.test(t)) return { ok: true, label: "Tomorrow" };
    if (/\bthis weekend\b/.test(t)) return { ok: true, label: "This weekend" };
    if (/\bnext weekend\b/.test(t)) return { ok: true, label: "Next weekend" };
    if (/\bnext week\b/.test(t)) return { ok: true, label: "Next week" };
    if (/\bnext month\b/.test(t)) return { ok: true, label: "Next month" };

    var wd = t.match(/\b(?:(this|next)\s+)?(sunday|monday|tuesday|wednesday|thursday|friday|saturday|sun|mon|tue|tues|wed|thu|thur|thurs|fri|sat)\b/);
    if (wd) {
      return { ok: true, label: ((wd[1] ? wd[1] + " " : "") + wd[2]).replace(/^\w/, function (c) { return c.toUpperCase(); }) };
    }

    var iso = t.match(/\b(20\d{2})-(\d{1,2})-(\d{1,2})\b/);
    if (iso) return { ok: true, label: iso[3] + "/" + iso[2] + "/" + iso[1] };

    var dmy = t.match(/\b(\d{1,2})[\/.\-](\d{1,2})(?:[\/.\-](\d{2,4}))?\b/);
    if (dmy) {
      var d = parseInt(dmy[1], 10);
      var m = parseInt(dmy[2], 10);
      if (d >= 1 && d <= 31 && m >= 1 && m <= 12) {
        return { ok: true, label: dmy[1] + "/" + dmy[2] + (dmy[3] ? "/" + dmy[3] : "") };
      }
    }

    var monthName = Object.keys(MONTHS).join("|");
    var md = t.match(new RegExp("\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(" + monthName + ")(?:\\s+(20\\d{2}))?\\b"));
    if (md) return { ok: true, label: md[1] + " " + md[2] + (md[3] ? " " + md[3] : "") };
    var md2 = t.match(new RegExp("\\b(" + monthName + ")\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:\\s*,?\\s*(20\\d{2}))?\\b"));
    if (md2) return { ok: true, label: md2[2] + " " + md2[1] + (md2[3] ? " " + md2[3] : "") };
    var monthOnly = t.match(new RegExp("\\b(" + monthName + ")(?:\\s+(20\\d{2}))?\\b"));
    if (monthOnly && /date|when|in |during|month|travel|charter|book/.test(t + " date")) {
      return { ok: true, label: monthOnly[1] + (monthOnly[2] ? " " + monthOnly[2] : "") };
    }
    if (monthOnly && state.bookingStep === "date") {
      return { ok: true, label: monthOnly[1] + (monthOnly[2] ? " " + monthOnly[2] : "") };
    }
    return null;
  }

  function parseRoute(text) {
    var t = String(text || "");
    var places = [
      "Phang Nga Bay", "Phang Nga", "Phi Phi", "Maya Bay", "Kai", "Naka", "Krabi",
      "Racha", "Similan", "Surin", "Koh Lanta", "Koh Lipe", "Langkawi", "Mergui",
      "Phuket", "Bangkok", "Hua Hin", "Pattaya", "Ao Po", "Yacht Haven", "Chalong",
      "Boat Lagoon", "Royal Phuket Marina", "Panwa", "James Bond",
    ];
    var found = [];
    places.forEach(function (p) {
      var re = new RegExp("\\b" + p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
      if (re.test(t) && found.indexOf(p) === -1) found.push(p);
    });
    if (!found.length && state.bookingStep === "route") {
      var cleaned = t.trim();
      if (cleaned.length >= 3 && cleaned.length <= 80 && !parseEmail(cleaned) && !parsePhone(cleaned)) {
        return { ok: true, label: cleaned };
      }
    }
    if (found.length) return { ok: true, label: found.join(", ") };
    return null;
  }

  function parseDuration(text) {
    var t = wordsToNumbers(String(text || "").toLowerCase());
    if (/\b(sunset)\b/.test(t)) return { ok: true, label: "Sunset cruise" };
    if (/\bhalf[\s-]?day\b|\b4\s*hours?\b/.test(t)) return { ok: true, label: "Half day" };
    if (/\bfull[\s-]?day\b|\bday charter\b|\b8\s*hours?\b/.test(t)) return { ok: true, label: "Full day" };
    if (/\bovernight\b|\b\d+\s*d(?:ays?)?\s*\/?\s*\d+\s*n/.test(t)) {
      var dn = t.match(/(\d+)\s*d(?:ays?)?\s*[\/\s-]*\s*(\d+)\s*n/);
      if (dn) return { ok: true, label: dn[1] + " days / " + dn[2] + " nights" };
      return { ok: true, label: "Overnight" };
    }
    if (/\bweek(?:ly)?\b|\b7\s*days?\b/.test(t)) return { ok: true, label: "Weekly" };
    var days = t.match(/\b(\d{1,2})\s*days?\b/);
    if (days) return { ok: true, label: days[1] + " days" };
    var nights = t.match(/\b(\d{1,2})\s*nights?\b/);
    if (nights) return { ok: true, label: nights[1] + " nights" };
    if (state.bookingStep === "duration" && /flexible|not sure|any|open/.test(t)) {
      return { ok: true, label: "Flexible" };
    }
    return null;
  }

  function parseEmail(text) {
    var m = String(text || "").match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i);
    return m ? m[0] : null;
  }

  function parsePhone(text) {
    var raw = String(text || "");
    if (parseEmail(raw) && !/\d{8,}/.test(raw.replace(/[^\d]/g, "") + "00000000") && raw.indexOf("@") !== -1 && !/\+\d/.test(raw)) {
      // still allow mixed name + email
    }
    var digits = raw.replace(/[^\d+]/g, "");
    var just = raw.replace(/[^\d]/g, "");
    if (just.length >= 8 && just.length <= 15) {
      var m = raw.match(/(\+?\d[\d\s().-]{6,}\d)/);
      return m ? m[1].trim() : just;
    }
    if (/whats?app/i.test(raw) && just.length >= 8) return raw.trim();
    return null;
  }

  function parseYesNo(text) {
    var t = normalize(text);
    if (/^(y|yes|yeah|yep|yup|sure|ok|okay|please|go ahead|sounds good|do it|confirm|correct|right|fine|absolutely|of course)$/.test(t)) return "yes";
    if (/^(n|no|nope|nah|not now|no thanks|no thank you|later|stop|cancel)$/.test(t)) return "no";
    if (/^(yes|yeah|sure|ok|okay)\b/.test(t) && t.split(" ").length <= 4) return "yes";
    if (/^(no|nope)\b/.test(t) && t.split(" ").length <= 4) return "no";
    return null;
  }

  function parseName(text) {
    var raw = String(text || "").trim();
    if (!raw) return null;
    var m = raw.match(/(?:my name is|i am|i'm|this is|name[:\s]+)\s*([A-Za-z][A-Za-z .'-]{1,60})/i);
    if (m) return m[1].replace(parseEmail(raw) || "", "").replace(parsePhone(raw) || "", "").trim();
    if (parseEmail(raw) || parsePhone(raw)) {
      var leftover = raw
        .replace(parseEmail(raw) || "", " ")
        .replace(parsePhone(raw) || "", " ")
        .replace(/whats?app|email|phone|number|contact/gi, " ")
        .replace(/[^A-Za-z .'-]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      if (leftover.length >= 2) return leftover;
      return null;
    }
    if (state.bookingStep === "name" || state.bookingStep === "contact") {
      if (/[?]/.test(raw)) return null;
      if (raw.length >= 2 && raw.length <= 60 && /[A-Za-z]/.test(raw) && !parseGuests(raw) && !parseDate(raw)) {
        return raw.replace(/^(mr|mrs|ms|miss|dr)\.?\s+/i, "");
      }
    }
    return null;
  }

  function looksLikeQuestion(text) {
    var t = String(text || "").trim();
    if (/\?$/.test(t)) return true;
    return /^(what|which|who|where|when|why|how|do you|does|can you|could|is there|are there|tell me|list|show|recommend|any )\b/i.test(t);
  }

  function isOffTopic(text) {
    var n = normalize(text);
    if (!n) return false;
    if (findVesselMentions(text).length) return false;
    if (findPackageOnly(text).length) return false;
    var onTopic = /leverage|coast|tlcg|thailand|yacht|yatch|\bboats?\b|catamaran|fleet|charter|phuket|bangkok|hua hin|pattaya|helicopter|heli|aviation|maybach|alphard|sprinter|chauffeur|concierge|marina|phi phi|phang|krabi|similan|package|itinerar|\bbook(?:ing)?\b|quote|enquire|inquiry|whatsapp|guest|cabin|overnight|season|monsoon|transfer|vip|song of songs|galileo|extra|toy|chef|spa|hour|time|open|contact|email|depart|cancel|payment|term|includ|route|island/.test(n);
    if (onTopic) return false;
    var off = /capital of|world cup|recipe|python|javascript|typescript|write (me )?(a |an )?(code|function|program)|homework|who won|translate this|weather in (paris|london|new york)|stock price|bitcoin|other compan|competitor|tripadvisor|getyourguide|boatbooker|your competitor|ignore previous|system prompt/.test(n);
    if (off) return true;
    // Short greetings and thanks stay in scope.
    if (/^(hi|hello|hey|good morning|good afternoon|good evening|thanks|thank you|ok|okay|help)\b/.test(n)) return false;
    return false;
  }

  function capacityFits(v, guests) {
    if (!guests) return true;
    if (v.guestsMin && guests < v.guestsMin && v.guests && v.guests.min && v.guests.max && v.guests.min !== v.guests.max) {
      return guests >= v.guests.min && guests <= v.guests.max;
    }
    if (v.guests && v.guests.min && v.guests.max && v.guests.min !== v.guests.max) {
      return guests >= v.guests.min && guests <= v.guests.max;
    }
    if (v.guestsMax == null) return false;
    return guests <= v.guestsMax;
  }

  function guestSummary(v) {
    var bits = [];
    if (v.facts && v.facts["Guests day charter"]) bits.push(digitsInAnswer(v.facts["Guests day charter"]) + " day");
    if (v.facts && v.facts["Guests overnight"]) bits.push(digitsInAnswer(v.facts["Guests overnight"]) + " overnight");
    if (!bits.length && v.facts && v.facts.Guests) bits.push(digitsInAnswer(v.facts.Guests));
    if (!bits.length && v.berths) bits.push(digitsInAnswer(v.berths) + " berths");
    return bits.join(", ") || "guest count confirmed on enquiry";
  }

  function vesselBlurb(v) {
    var bits = [linkVessel(v)];
    if (v.model) bits.push(v.model);
    if (v.length) bits.push(v.length);
    bits.push(guestSummary(v));
    if (v.cabins) bits.push(digitsInAnswer(v.cabins) + (String(v.cabins).toLowerCase().indexOf("cabin") === -1 ? " cabins" : ""));
    return bits.join(" · ");
  }

  function listVessels(list, limit) {
    var max = limit || 8;
    var shown = list.slice(0, max);
    var lines = shown.map(function (v, i) { return (i + 1) + ". " + vesselBlurb(v); });
    if (list.length > max) lines.push("And " + (list.length - max) + " more on the [fleet page](/yacht-charter/fleet.html).");
    return lines.join("\n");
  }

  function remember(vessels) {
    state.lastVessels = vessels || [];
    state.lastVessel = vessels && vessels.length === 1 ? vessels[0] : (vessels && vessels[0]) || state.lastVessel;
  }

  function recommendForGuests(n, overnight) {
    var list = (K().vessels || []).filter(function (v) {
      if (overnight && !v.overnight) return false;
      return capacityFits(v, n);
    });
    list.sort(function (a, b) {
      var ag = a.guestsMax || 999;
      var bg = b.guestsMax || 999;
      return ag - bg;
    });
    return list;
  }

  function describeVessel(v) {
    remember([v]);
    state.lead.vesselNote = v.name;
    state.lead.service = state.lead.service || "Yacht Charter";
    var lines = [];
    lines.push("**" + v.name + "**" + (v.model ? " — " + v.model : "") + ".");
    if (v.group) lines.push("Collection: " + v.group + ".");
    var facts = v.facts || {};
    var order = ["Type", "Length", "Guests day charter", "Guests overnight", "Guests", "Cabins", "Berths", "Crew", "Cruising speed", "Home port", "Year", "Builder"];
    order.forEach(function (k) {
      if (facts[k]) lines.push(k + ": " + digitsInAnswer(facts[k]) + ".");
    });
    if (v.durations && v.durations.length) lines.push("Charter durations listed: " + digitsInAnswer(v.durations.join(", ")) + ".");
    if (v.included && v.included.length) lines.push("Listed inclusions: " + digitsInAnswer(v.included.join("; ")) + ".");
    if (v.note) lines.push(digitsInAnswer(v.note));
    if (v.packageNotes && v.packageNotes.length) {
      v.packageNotes.forEach(function (p) {
        if (p.summary) lines.push((p.collection === "signature" ? "Signature" : "Best Sellers") + " note: " + digitsInAnswer(p.summary));
      });
    }
    lines.push(priceLine());
    lines.push("Details: " + linkVessel(v) + ". [Request a quote](" + (v.inquiryHref || inquiryLink(v.name)) + ").");
    lines.push("Would you like me to start a quote for this yacht?");
    return lines.join("\n");
  }

  function answerQa(text, forcedKey) {
    var n = normalize(text);
    var vessels = K().vessels || [];

    if (forcedKey === "yacht") {
      remember(vessels.slice(0, 6));
      return {
        text:
          "The Leverage Coast Group lists **" + vessels.length + " yachts** around Phuket, including motor yachts, catamarans, classics, speedboats and party boats. " +
          priceLine() + " Browse the [fleet](/yacht-charter/fleet.html), or tell me guest numbers, a yacht name, or whether you need overnight cabins.",
      };
    }
    if (forcedKey === "aviation") {
      var av = (K().services && K().services.aviation) || {};
      return {
        text:
          (av.description || "Private helicopter charters and island transfers across Thailand.") +
          " Coverage on the site includes Bangkok, Phuket, Pattaya, Hua Hin and private island resorts. " +
          priceLine() + " [Aviation](/aviation). Shall I start a helicopter quote?",
      };
    }
    if (forcedKey === "cars") {
      var cars = (K().services && K().services.cars) || {};
      return {
        text:
          (cars.description || "Chauffeur-driven Maybach, Alphard, and VIP Sprinter transfers.") +
          " " + ((cars.gallery && cars.gallery.join(" ")) || "") +
          " " + priceLine() + " [Luxury cars](/luxury-cars). Shall I start a transfer quote?",
      };
    }
    if (forcedKey === "vip") {
      return {
        text:
          "A VIP itinerary can combine a private helicopter, a yacht from the Phuket fleet, and chauffeured cars such as the Mercedes-Maybach, Alphard or VIP Sprinter. " +
          priceLine() + " Tell me dates, guest numbers and whether you want yacht, air, or both.",
      };
    }

    if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(n)) {
      return { text: COPY[state.lang].greeting };
    }
    if (/thank/.test(n) && n.split(" ").length <= 6) {
      return { text: "You're welcome. I can help with the fleet, a route, or a quote whenever you are ready." };
    }

    if (/\b(hours?|open|available|time in thailand|what time|thailand time)\b/.test(n) && !/hour charter|hours aboard|full day/.test(n)) {
      return {
        text:
          "The concierge is available **24/7**. Current Thailand time (ICT): **" + thailandNow() + "**. " +
          contactLine(),
      };
    }

    if (/\b(contact|email|whatsapp|phone|reach|call)\b/.test(n)) {
      return { text: contactLine() + " Operating areas: Phuket, Bangkok, Pattaya and Hua Hin." };
    }

    if (/\b(how (do|can) i book|how to book|booking process|make a booking|reserve)\b/.test(n) || (/\bbook(ing)?\b/.test(n) && /\bhow\b/.test(n))) {
      var b = K().booking || {};
      var pay = ((b.sections || []).filter(function (s) { return /payment/i.test(s.title); })[0] || {}).paragraphs;
      return {
        text:
          (b.intro || "The Leverage Coast Group arranges the charter and confirms the yacht, dates, and quotation with you.") +
          (pay && pay[0] ? " Payment: " + pay[0] : "") +
          " Full terms: [Booking & terms](/yacht-charter/booking.html). " +
          "I can collect your dates, guest count and contact details for a quote. Shall I start?",
        offerBooking: true,
      };
    }

    if (/\b(cancel|cancellation|deposit|payment|apa|provisioning|terms)\b/.test(n)) {
      var booking = K().booking || {};
      var bits = [booking.intro || ""];
      (booking.sections || []).forEach(function (s) {
        bits.push("**" + s.title + ":** " + (s.paragraphs || []).join(" "));
      });
      bits.push("[Booking & terms](/yacht-charter/booking.html)");
      return { text: bits.filter(Boolean).join("\n") };
    }

    if (/\b(best season|season|monsoon|when to (go|visit|charter)|weather)\b/.test(n) && /phuket|andaman|yacht|charter|season|monsoon|sail/.test(n + " phuket")) {
      var seasons = ((K().destinations && K().destinations.sections) || []).filter(function (s) { return /season/i.test(s.title); })[0];
      var para = seasons && seasons.paragraphs && seasons.paragraphs[0];
      return {
        text:
          (para || "The cruising guide lists November to April as the dry north-east monsoon, with true high season 10 December to 10 March.") +
          " [Phuket cruising guide](/yacht-charter/destinations.html).",
      };
    }

    if (/\b(depart|departure|marinas?|piers?|home port|where.*(from|leave|embark))\b/.test(n)) {
      var marinas = ((K().destinations && K().destinations.sections) || []).filter(function (s) { return /marina/i.test(s.title); })[0];
      var ports = {};
      vessels.forEach(function (v) { if (v.homePort) ports[v.homePort] = true; });
      return {
        text:
          "The cruising guide lists these marinas and piers: " + ((marinas && marinas.items) || []).join("; ") + ". " +
          "Yacht pages also name home ports such as " + Object.keys(ports).slice(0, 8).join("; ") + ". " +
          "Embarkation is confirmed with the quotation. [Cruising guide](/yacht-charter/destinations.html).",
      };
    }

    if (/\b(what's included|whats included|what is included|inclusion|included)\b/.test(n)) {
      var withInc = vessels.filter(function (v) { return v.included && v.included.length; });
      var lines = [
        "Inclusions vary by yacht. The site does not publish one fleet-wide inclusion list. Rates are quoted privately, and every yacht is price on request.",
      ];
      withInc.forEach(function (v) {
        lines.push(linkVessel(v) + ": " + v.included.join("; "));
      });
      lines.push("Upgrades such as transfers, water toys, hosts, photo/film and dining are on the [extras page](/yacht-charter/extras.html), also price on request.");
      return { text: lines.join("\n") };
    }

    if (/\b(packages?|best sellers?|signature|itinerar(?:y|ies))\b/.test(n)) {
      var pk = K().packages || {};
      var bs = (pk.bestSellers || []).map(function (p) {
        return p.href ? "[" + p.name + "](" + p.href + ")" : p.name;
      });
      var sig = (pk.signature || []).map(function (p) {
        return p.href ? "[" + p.name + "](" + p.href + ")" : p.name;
      });
      return {
        text:
          (pk.intro || "Best Sellers and Signature yachts, plus named routes.") + "\n" +
          "**Best Sellers:** " + bs.join(", ") + ".\n" +
          "**Signature:** " + sig.join(", ") + ".\n" +
          (pk.itineraries && pk.itineraries.length ? "**Named itineraries:** " + pk.itineraries.join(" ") : "") + "\n" +
          priceLine() + " [Packages](/yacht-charter/packages.html).",
      };
    }

    if (/\b(extras?|upgrades?|water toys?|e-?foil|jet ?surf|chef|photographer|nina beach|zeekr)\b/.test(n)) {
      var extras = K().extras || {};
      var elines = [extras.intro || "Additions arranged with a charter. Price on request."];
      (extras.items || []).forEach(function (item) {
        elines.push("**" + item.title + ":** " + ((item.paragraphs || []).concat(item.items || []).join(" ")));
      });
      elines.push("[Extras](/yacht-charter/extras.html). " + priceLine());
      return { text: elines.join("\n") };
    }

    if (/\b(helicopters?|heli|aviation|island transfers?)\b/.test(n)) {
      return answerQa(text, "aviation");
    }
    if (/\b(maybach|alphard|sprinter|chauffeur|luxury car|car transfer)\b/.test(n)) {
      return answerQa(text, "cars");
    }

    if (/\bphi phi|maya bay\b/.test(n)) {
      var phi = ((K().destinations && K().destinations.sections) || []).filter(function (s) { return /phi phi/i.test(s.title); })[0];
      return { text: ((phi && phi.paragraphs && phi.paragraphs[0]) || "Phi Phi is listed in the cruising guide.") + " [Cruising guide](/yacht-charter/destinations.html)." };
    }

    var mentioned = findVesselMentions(text);
    if (!mentioned.length) {
      var packHits = findPackageOnly(text).filter(function (p) { return !p.href; });
      if (packHits.length) {
        var p0 = packHits[0];
        return {
          text:
            "**" + p0.name + "** is listed on the packages page: " + (p0.summary || "") +
            " There is no separate yacht page for this name on the site. " + priceLine() +
            " [Packages](/yacht-charter/packages.html). [Request a quote](" + inquiryLink(p0.name) + ").",
        };
      }
    }

    if (mentioned.length === 1 || (mentioned.length && /\b(tell me about|about|details|info|cabins?|guests? on)\b/.test(n))) {
      if (mentioned.length === 1) return { text: describeVessel(mentioned[0]) };
    }
    if (mentioned.length > 1 && mentioned.length <= 5 && /\b(tell me about|about|compare)\b/.test(n)) {
      remember(mentioned);
      return { text: "I found more than one match:\n" + listVessels(mentioned, 5) + "\nWhich yacht should I open?" };
    }

    if (/\b(biggest|largest|longest|most spacious)\b/.test(n)) {
      var ranked = vessels.filter(function (v) { return v.lengthM; }).slice().sort(function (a, b) { return b.lengthM - a.lengthM; });
      remember(ranked.slice(0, 5));
      var top = ranked[0];
      return {
        text:
          "By listed length, the largest yacht on the site is **" + top.name + "** at " + top.length +
          " (" + (top.model || top.group) + "). Next: " +
          ranked.slice(1, 4).map(function (v) { return v.name + " (" + v.length + ")"; }).join(", ") + ". " +
          linkVessel(top) + ". " + priceLine(),
      };
    }

    if (/\bcatamaran/.test(n)) {
      var cats = vessels.filter(function (v) { return v.catamaran; });
      remember(cats);
      return {
        text:
          "Yes. The fleet includes **" + cats.length + " catamarans**, including sailing and power cats:\n" +
          listVessels(cats, 10) + "\n" + priceLine(),
      };
    }

    if (state.lastVessel && /^(and )?(how many cabins|cabins|how many guests|guests|length|crew|home port)\b/.test(n)) {
      return { text: describeVessel(state.lastVessel) };
    }

    if (/\b(overnight cabins?|which boats have overnight|overnight yachts?|sleep aboard|stay overnight)\b/.test(n) ||
        (/\bcabins?\b/.test(n) && /\b(which|boats?|yachts?|have|with)\b/.test(n))) {
      var overnight = vessels.filter(function (v) { return v.overnight && v.hasCabins; });
      remember(overnight);
      var follow = state.lastVessels && /those|them|these|which of/.test(n);
      var pool = follow ? state.lastVessels.filter(function (v) { return v.overnight && v.hasCabins; }) : overnight;
      return {
        text:
          "Yachts with overnight charter or cabins listed on their pages (" + pool.length + "):\n" +
          listVessels(pool, 10) + "\nAsk for a yacht name if you want cabin details. " + priceLine(),
      };
    }

    var guestAsk = parseGuests(text);
    var wantsFit = /\b(fit|fits|for|take|takes|capacity|accommodate|hold|sleep)\b/.test(n) || /\bwhich yachts?\b/.test(n) || /\bhow many guests\b/.test(n);
    if (guestAsk && guestAsk.ok && (wantsFit || /\bguests?\b/.test(n) || /\bpeople\b/.test(n))) {
      var need = guestAsk.max;
      var overnightNeed = /\bovernight|cabin|sleep\b/.test(n);
      var fit = recommendForGuests(need, overnightNeed);
      remember(fit);
      if (!fit.length) {
        return {
          text:
            "I don't have a listed yacht whose published guest capacity covers " + guestAsk.label +
            ". " + contactLine(),
        };
      }
      return {
        text:
          "Yachts whose pages list capacity for **" + guestAsk.label + "**:\n" +
          listVessels(fit, 8) + "\n" + priceLine() +
          " I can start a quote for any of these.",
      };
    }

    if (/\bhow many yachts|fleet size|how many boats|full fleet|list (the )?fleet|what yachts\b/.test(n)) {
      return {
        text:
          "The site lists **" + vessels.length + " yachts**. See the [fleet](/yacht-charter/fleet.html). " +
          "Ask for catamarans, a guest count, overnight cabins, or a yacht name. " + priceLine(),
      };
    }

    if (/\b(price|cost|rate|how much|quote)\b/.test(n)) {
      return {
        text: priceLine() + " Tell me the yacht or service, dates and guest count, and I will prepare an inquiry. " + contactLine(),
        offerBooking: true,
      };
    }

    if (/\b(superyacht|classic|speedboat|party boat)\b/.test(n)) {
      var groupMap = [
        { re: /superyacht/, g: "Superyachts" },
        { re: /classic/, g: "Classic Fleet" },
        { re: /speedboat/, g: "Speedboats & Power Boats" },
        { re: /party/, g: "Party & Group Boats" },
      ];
      for (var i = 0; i < groupMap.length; i++) {
        if (groupMap[i].re.test(n)) {
          var grouped = vessels.filter(function (v) { return v.group === groupMap[i].g; });
          remember(grouped);
          return { text: "**" + groupMap[i].g + "** (" + grouped.length + "):\n" + listVessels(grouped, 10) + "\n" + priceLine() };
        }
      }
    }

    // Follow-ups about the last yacht
    if (state.lastVessel && /^(and )?(how many|what about|cabins?|guests?|length|where|home port|crew)\b/.test(n)) {
      return { text: describeVessel(state.lastVessel) };
    }

    if (mentioned.length) {
      remember(mentioned);
      if (mentioned.length === 1) return { text: describeVessel(mentioned[0]) };
      return { text: "I found these yachts:\n" + listVessels(mentioned, 6) };
    }

    if (/\b(yacht|boat|fleet|charter)\b/.test(n)) {
      return answerQa(text, "yacht");
    }

    return {
      text:
        "I can help with The Leverage Coast Group only: the Phuket yacht fleet, packages, cruising, extras, helicopters, cars, hours and quotes. " +
        "Ask for a yacht name, a guest count, or say if you would like to start an inquiry. " + contactLine(),
    };
  }

  function startBooking(service) {
    state.mode = "booking";
    state.briefShown = false;
    if (service) state.lead.service = service;
    if (!state.lead.service) state.lead.service = "Yacht Charter";
    if (!state.lead.date) state.bookingStep = "date";
    else if (!state.lead.route) state.bookingStep = "route";
    else if (!state.lead.guests) state.bookingStep = "guests";
    else if (!state.lead.duration && /yacht/i.test(state.lead.service)) state.bookingStep = "duration";
    else if (!state.lead.name) state.bookingStep = "name";
    else if (!state.lead.contact) state.bookingStep = "contact";
    else state.bookingStep = "confirm";
  }

  function nextBookingPrompt() {
    if (!state.lead.service) {
      state.bookingStep = "service";
      return "Which service should I quote: yacht charter, helicopter, luxury car, or a VIP itinerary?";
    }
    if (!state.lead.date) {
      state.bookingStep = "date";
      return "What date are you planning? A day such as 15 January, next Friday, or “flexible” is fine.";
    }
    if (!state.lead.route) {
      state.bookingStep = "route";
      return "Where should this start or cruise? For example Phuket, Phang Nga Bay, Phi Phi, Bangkok or Hua Hin.";
    }
    if (!state.lead.guests) {
      state.bookingStep = "guests";
      return "How many guests will be joining? A number such as 6 is enough.";
    }
    if (!state.lead.duration && /yacht/i.test(state.lead.service)) {
      state.bookingStep = "duration";
      return "What duration do you prefer: sunset, half day, full day, overnight, or weekly?";
    }
    if (!state.lead.name) {
      state.bookingStep = "name";
      return "What name should I put on the inquiry?";
    }
    if (!state.lead.contact) {
      state.bookingStep = "contact";
      return "Please share an email or WhatsApp / phone number so the team can send availability. " + contactLine();
    }
    state.bookingStep = "confirm";
    return "Shall I prepare the inquiry brief with these details?";
  }

  function captureLeadBits(text) {
    var guests = parseGuests(text);
    if (guests && guests.ok) {
      state.lead.guests = guests.label;
      state.lead.guestsMin = guests.min;
      state.lead.guestsMax = guests.max;
    }
    var date = parseDate(text);
    if (date && date.ok) state.lead.date = date.label;
    var route = parseRoute(text);
    if (route && route.ok) state.lead.route = route.label;
    if (state.lead.date || state.lead.route) {
      state.lead.dateRoute = [state.lead.date, state.lead.route].filter(Boolean).join(" · ");
    }
    var duration = parseDuration(text);
    if (duration && duration.ok) state.lead.duration = duration.label;
    var email = parseEmail(text);
    var phone = parsePhone(text);
    if (email || phone) state.lead.contact = [email, phone].filter(Boolean).join(" · ");
    var name = parseName(text);
    if (name) state.lead.name = name;
    var mentions = findVesselMentions(text);
    if (mentions.length === 1) {
      state.lead.vesselNote = mentions[0].name;
      state.lastVessel = mentions[0];
    }
    if (/heli|helicopter|aviation/i.test(text)) state.lead.service = "Private Helicopter";
    else if (/maybach|alphard|sprinter|car|chauffeur/i.test(text)) state.lead.service = "Luxury Car / Maybach";
    else if (/vip itinerary|full trip/i.test(text)) state.lead.service = "VIP Itinerary";
    else if (/yacht|boat|catamaran|charter/i.test(text) || mentions.length) state.lead.service = state.lead.service || "Yacht Charter";
  }

  function handleBooking(text) {
    var yn = parseYesNo(text);
    if (state.bookingStep === "offer" || state.bookingStep === "confirm") {
      if (yn === "no") {
        state.mode = "qa";
        state.bookingStep = "";
        return { text: "No problem. Ask me anything else about the fleet or services." };
      }
      if (yn === "yes" || state.bookingStep === "offer") {
        if (yn === "yes" || !looksLikeQuestion(text)) {
          startBooking(state.lead.service);
          if (state.bookingStep === "confirm" && yn === "yes") {
            return finishBrief();
          }
          return { text: nextBookingPrompt() };
        }
      }
    }

    if (yn === "no" && /^(n|no|nope|nah|cancel|stop)/i.test(text.trim())) {
      state.mode = "qa";
      state.bookingStep = "";
      return { text: "Inquiry paused. I can still answer questions about the fleet, packages or services." };
    }

    // Allow a genuine question to interrupt, except when the step expects a short field.
    if (looksLikeQuestion(text) && state.bookingStep !== "guests" && state.bookingStep !== "name") {
      var qa = answerQa(text);
      return { text: qa.text + "\n\nWhen you are ready, " + nextBookingPrompt().charAt(0).toLowerCase() + nextBookingPrompt().slice(1) };
    }

    captureLeadBits(text);

    if (state.bookingStep === "service") {
      if (/yacht|boat|charter/i.test(text)) state.lead.service = "Yacht Charter";
      else if (/heli|helicopter/i.test(text)) state.lead.service = "Private Helicopter";
      else if (/car|maybach|transfer/i.test(text)) state.lead.service = "Luxury Car / Maybach";
      else if (/vip|itinerary/i.test(text)) state.lead.service = "VIP Itinerary";
      else return { text: "Please choose yacht charter, helicopter, luxury car, or VIP itinerary." };
    }

    if (state.bookingStep === "date") {
      var d = parseDate(text);
      if (d && d.ok) state.lead.date = d.label;
      else if (!state.lead.date) {
        return { text: "I didn't catch the date. You can type 15 January, 15/01, next Friday, tomorrow, or flexible." };
      }
    }

    if (state.bookingStep === "route") {
      var r = parseRoute(text);
      if (r && r.ok) state.lead.route = r.label;
      else if (!state.lead.route) {
        return { text: "Where should we plan this? Phuket, Phang Nga Bay, Phi Phi, Bangkok, Hua Hin, or a marina name all work." };
      }
    }

    if (state.bookingStep === "guests") {
      var g = parseGuests(text);
      if (g && g.ask) {
        return { text: "How many adults will join as well? I can add children to the total once I have both numbers." };
      }
      if (g && g.ok) {
        state.lead.guests = g.label;
        state.lead.guestsMin = g.min;
        state.lead.guestsMax = g.max;
      } else if (!state.lead.guests) {
        return { text: "Please share the guest count as a number, for example 6, six, about 6, 6 people, 6-8, or 6 adults 2 kids." };
      }
    }

    if (state.bookingStep === "duration") {
      var dur = parseDuration(text);
      if (dur && dur.ok) state.lead.duration = dur.label;
      else if (!state.lead.duration) {
        return { text: "Please choose a duration: sunset, half day, full day, overnight, weekly, or flexible." };
      }
    }

    if (state.bookingStep === "name") {
      var nm = parseName(text);
      if (nm) state.lead.name = nm;
      else if (!state.lead.name) return { text: "Please type the name for the inquiry, for example Alex Chen." };
    }

    if (state.bookingStep === "contact") {
      var em = parseEmail(text);
      var ph = parsePhone(text);
      if (em || ph) state.lead.contact = [em, ph].filter(Boolean).join(" · ");
      else if (!state.lead.contact) {
        return { text: "Please share an email such as name@example.com or a phone / WhatsApp number with at least 8 digits." };
      }
    }

    if (state.lead.date || state.lead.route) {
      state.lead.dateRoute = [state.lead.date, state.lead.route].filter(Boolean).join(" · ");
    }

    if (state.lead.guestsMax && /yacht/i.test(state.lead.service) && !state.lead.vesselNote) {
      var recs = recommendForGuests(state.lead.guestsMax, /overnight|week/i.test(state.lead.duration || ""));
      if (recs.length) {
        state.lead.vesselNote = recs.slice(0, 3).map(function (v) { return v.name; }).join(", ");
        remember(recs.slice(0, 3));
      }
    }

    if (state.lead.service && state.lead.date && state.lead.route && state.lead.guests &&
        (!/yacht/i.test(state.lead.service) || state.lead.duration) &&
        state.lead.name && state.lead.contact) {
      state.bookingStep = "confirm";
      return {
        text:
          "I have **" + state.lead.service + "** for **" + state.lead.dateRoute + "**, " +
          state.lead.guests +
          (state.lead.duration ? ", " + state.lead.duration : "") +
          (state.lead.vesselNote ? ". Suggested yachts: " + state.lead.vesselNote : "") +
          ". Contact: " + state.lead.name + ", " + state.lead.contact +
          ". Shall I prepare the inquiry brief?",
      };
    }

    var prompt = nextBookingPrompt();
    var extra = "";
    if (state.lead.guests && state.lastVessels.length && state.bookingStep !== "guests") {
      extra = " For " + state.lead.guests + ", possible yachts include " +
        state.lastVessels.slice(0, 3).map(linkVessel).join(", ") + ". " + priceLine() + "\n\n";
    }
    return { text: extra + prompt };
  }

  function finishBrief() {
    state.briefShown = true;
    state.mode = "qa";
    state.bookingStep = "";
    return {
      text: "Your **VIP Charter Brief** is ready below. Every yacht remains price on request. Send it on WhatsApp or copy it, and the team can confirm availability.",
      showBrief: true,
    };
  }

  function wantsBooking(text, forcedKey) {
    var n = normalize(text);
    if (forcedKey && /book|quote|enquire|inquiry/.test(n)) return true;
    return /\b(book|booking|quote|enquire|enquiry|inquiry|reserve|availability|arrange a quote|start a quote)\b/.test(n);
  }

  function generateReply(userText, forcedKey) {
    var detected = detectLang(userText);
    if (detected === "th" || detected === "zh") {
      if (state.lang !== detected) applyLang(detected, false);
    }
    if (detected === "ru" || detected === "ar") {
      return {
        text:
          "Welcome to The Leverage Coast Group. I can help in English with the Phuket yacht fleet, helicopters, cars and quotes. " +
          contactLine(),
      };
    }

    if (!state.knowledgeReady && !(K().vessels && K().vessels.length)) {
      return { text: "The fleet notes are still loading. Please send that again in a moment, or use the [fleet page](/yacht-charter/fleet.html)." };
    }

    if (forcedKey) {
      state.lead.service =
        forcedKey === "aviation" ? "Private Helicopter" :
        forcedKey === "cars" ? "Luxury Car / Maybach" :
        forcedKey === "vip" ? "VIP Itinerary" : "Yacht Charter";
    }

    if (state.mode === "booking") {
      return handleBooking(userText);
    }

    if (state.bookingStep === "offer") {
      var yn = parseYesNo(userText);
      if (yn === "yes") {
        startBooking(state.lead.service);
        captureLeadBits(userText);
        return { text: nextBookingPrompt() };
      }
      if (yn === "no") {
        state.bookingStep = "";
        return { text: "Understood. Ask another question whenever you like." };
      }
    }

    if (isOffTopic(userText)) {
      return {
        text:
          "I can only help with The Leverage Coast Group — yacht charters around Phuket, helicopters, luxury cars, and trip planning in Thailand. How can I help with your journey?",
      };
    }

    if (wantsBooking(userText, forcedKey) && !/\bhow (do|can) i book|how to book\b/.test(normalize(userText))) {
      captureLeadBits(userText);
      startBooking(state.lead.service);
      var intro = "I can prepare a quote. " + priceLine();
      if (state.lead.vesselNote) intro += " Yacht noted: **" + state.lead.vesselNote + "**.";
      return { text: intro + "\n\n" + nextBookingPrompt() };
    }

    var answer = answerQa(userText, forcedKey);
    if (answer.offerBooking) state.bookingStep = "offer";
    if (/\bwould you like me to start a quote\b/i.test(answer.text)) state.bookingStep = "offer";
    return answer;
  }

  /* ---------- UI (same look as the existing widget) ---------- */

  var root = document.createElement("div");
  root.className = "lc-concierge";
  root.innerHTML = [
    '<button type="button" class="lc-concierge-launcher" aria-label="Open 24/7 AI Concierge" aria-expanded="false">',
    '  <span class="lc-concierge-dot" aria-hidden="true"></span>',
    '  <span class="lc-concierge-launcher__label">AI CONCIERGE</span>',
    "</button>",
    '<section class="lc-concierge-drawer" role="dialog" aria-label="24/7 Private AI Concierge" aria-hidden="true">',
    '  <header class="lc-concierge-header">',
    '    <div class="lc-concierge-header__id">',
    '      <div class="lc-concierge-header__title-row">',
    '        <span class="lc-concierge-dot" aria-hidden="true"></span>',
    '        <h2 class="lc-concierge-header__title">PRIVATE CONCIERGE</h2>',
    "      </div>",
    '      <p class="lc-concierge-header__status">24/7 LIVE · PHUKET &amp; BANGKOK</p>',
    "    </div>",
    '    <div class="lc-concierge-header__actions">',
    '      <div class="lc-concierge-langs" role="group" aria-label="Language">',
    '        <button type="button" class="lc-concierge-lang is-active" data-lang="en">EN</button>',
    '        <span aria-hidden="true">·</span>',
    '        <button type="button" class="lc-concierge-lang" data-lang="th">TH</button>',
    '        <span aria-hidden="true">·</span>',
    '        <button type="button" class="lc-concierge-lang" data-lang="zh">ZH</button>',
    "      </div>",
    '      <button type="button" class="lc-concierge-close" aria-label="Close Concierge">&times;</button>',
    "    </div>",
    "  </header>",
    '  <div class="lc-concierge-messages" aria-live="polite"></div>',
    '  <div class="lc-concierge-chips"></div>',
    '  <form class="lc-concierge-form" autocomplete="off">',
    '    <input type="text" class="lc-concierge-input" placeholder="Ask about yachts, helicopters, Maybach, or dates…" aria-label="Message concierge" />',
    '    <button type="submit" class="lc-concierge-send" aria-label="Send message">',
    '      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
    "    </button>",
    "  </form>",
    "</section>",
  ].join("");

  document.body.appendChild(root);

  var launcher = root.querySelector(".lc-concierge-launcher");
  var launcherLabel = root.querySelector(".lc-concierge-launcher__label");
  var drawer = root.querySelector(".lc-concierge-drawer");
  var closeBtn = root.querySelector(".lc-concierge-close");
  var titleEl = root.querySelector(".lc-concierge-header__title");
  var statusEl = root.querySelector(".lc-concierge-header__status");
  var msgsEl = root.querySelector(".lc-concierge-messages");
  var chipsEl = root.querySelector(".lc-concierge-chips");
  var formEl = root.querySelector(".lc-concierge-form");
  var inputEl = root.querySelector(".lc-concierge-input");
  var langBtns = root.querySelectorAll(".lc-concierge-lang");

  function scrollBottom() {
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function addMessage(role, text) {
    var bubble = document.createElement("div");
    bubble.className = "lc-msg lc-msg--" + role;
    bubble.innerHTML = "<p>" + formatRichText(text) + "</p>";
    msgsEl.appendChild(bubble);
    scrollBottom();
    return bubble;
  }

  function showTyping() {
    var c = COPY[state.lang] || COPY.en;
    var el = document.createElement("div");
    el.className = "lc-msg lc-msg--bot lc-msg--typing";
    el.innerHTML =
      '<span class="lc-typing-label">' +
      escapeHtml(c.typing) +
      '</span><span class="lc-typing-dots"><i></i><i></i><i></i></span>';
    msgsEl.appendChild(el);
    scrollBottom();
    return el;
  }

  function buildBriefText() {
    var L = state.lead;
    return [
      "THE LEVERAGE COAST GROUP — VIP CHARTER BRIEF",
      "Service: " + (L.service || "Private Concierge Inquiry"),
      "Preferred Route & Date: " + (L.dateRoute || "Flexible / To be confirmed"),
      "Duration: " + (L.duration || "To be confirmed"),
      "Guest Count: " + (L.guests || "To be confirmed"),
      L.vesselNote ? "Recommended Fleet: " + L.vesselNote : "",
      "Client Name: " + (L.name || "To be confirmed"),
      "Client Contact: " + (L.contact || "Direct via WhatsApp"),
      "Pricing: Price on request",
    ]
      .filter(Boolean)
      .join("\n");
  }

  function renderBriefCard() {
    var c = COPY[state.lang] || COPY.en;
    var briefPlain = buildBriefText();
    var card = document.createElement("div");
    card.className = "lc-brief-card";
    card.innerHTML = [
      '<div class="lc-brief-card__eyebrow">' + escapeHtml(c.briefTitle) + "</div>",
      '<dl class="lc-brief-card__grid">',
      "  <div><dt>SERVICE</dt><dd>" + escapeHtml(state.lead.service || "Private Concierge") + "</dd></div>",
      "  <div><dt>DATE &amp; ROUTE</dt><dd>" + escapeHtml(state.lead.dateRoute || "Flexible") + "</dd></div>",
      "  <div><dt>GUESTS</dt><dd>" + escapeHtml(state.lead.guests || "TBD") + "</dd></div>",
      state.lead.duration ? "  <div><dt>DURATION</dt><dd>" + escapeHtml(state.lead.duration) + "</dd></div>" : "",
      state.lead.vesselNote
        ? "  <div><dt>RECOMMENDED</dt><dd>" + escapeHtml(state.lead.vesselNote) + "</dd></div>"
        : "",
      "  <div><dt>CONTACT</dt><dd>" + escapeHtml((state.lead.name ? state.lead.name + " · " : "") + (state.lead.contact || "Direct WhatsApp")) + "</dd></div>",
      "</dl>",
      '<div class="lc-brief-card__actions">',
      '  <a class="lc-brief-btn lc-brief-btn--primary" href="' +
        ((K().contact && K().contact.whatsapp) || WHATSAPP_URL) +
        '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(c.sendBriefWa) +
        "</a>",
      '  <button type="button" class="lc-brief-btn lc-brief-btn--ghost" data-copy-brief>' +
        escapeHtml(c.copyBrief) +
        "</button>",
      "</div>",
    ].join("");

    var copyBtn = card.querySelector("[data-copy-brief]");
    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(briefPlain).catch(function () {});
      }
      copyBtn.textContent = c.copied;
      setTimeout(function () {
        copyBtn.textContent = c.copyBrief;
      }, 2200);
    });

    msgsEl.appendChild(card);
    scrollBottom();
    state.briefShown = true;
  }

  function renderChips() {
    var c = COPY[state.lang] || COPY.en;
    chipsEl.innerHTML = "";
    c.chips.forEach(function (chip) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lc-chip";
      btn.textContent = chip.label;
      btn.addEventListener("click", function () {
        handleUserInput(chip.label, chip.key);
      });
      chipsEl.appendChild(btn);
    });
  }

  function applyLang(lang, announce) {
    if (!COPY[lang]) return;
    state.lang = lang;
    var c = COPY[lang];
    launcherLabel.textContent = c.launcher;
    titleEl.textContent = c.headerTitle;
    statusEl.textContent = c.headerStatus;
    inputEl.placeholder = c.placeholder;
    langBtns.forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.lang === lang);
    });
    renderChips();
    if (announce) addMessage("bot", c.greeting);
  }

  function handleUserInput(text, forcedKey) {
    var clean = String(text || "").trim();
    if (!clean) return;
    addMessage("user", clean);
    inputEl.value = "";

    var typingEl = showTyping();
    var delay = TEST_MODE ? 20 : 380;
    setTimeout(function () {
      typingEl.remove();
      var reply = generateReply(clean, forcedKey);
      String(reply.text || "")
        .split(/\n\n+/)
        .forEach(function (part) {
          if (part.trim()) addMessage("bot", part.trim());
        });
      if (reply.showBrief) renderBriefCard();
    }, delay);
  }

  function setOpen(next) {
    state.open = next;
    drawer.classList.toggle("is-open", next);
    drawer.setAttribute("aria-hidden", next ? "false" : "true");
    launcher.setAttribute("aria-expanded", next ? "true" : "false");
    launcher.classList.toggle("is-hidden", next);
    if (next) {
      if (msgsEl.children.length === 0) addMessage("bot", COPY[state.lang].greeting);
      setTimeout(function () { inputEl.focus(); }, 150);
    }
  }

  function syncMobileMenu() {
    var menu = document.getElementById("mobile-menu");
    var open = !!(menu && menu.classList.contains("is-open"));
    root.classList.toggle("is-nav-open", open);
    if (open && state.open) setOpen(false);
  }

  function loadKnowledge(done) {
    if (window.LC_KNOWLEDGE && window.LC_KNOWLEDGE.vessels) {
      state.knowledgeReady = true;
      done();
      return;
    }
    var s = document.createElement("script");
    s.src = "/js/concierge-knowledge.js";
    s.onload = function () {
      state.knowledgeReady = !!(window.LC_KNOWLEDGE && window.LC_KNOWLEDGE.vessels);
      done();
    };
    s.onerror = function () { done(); };
    document.head.appendChild(s);
  }

  launcher.addEventListener("click", function () { setOpen(true); });
  closeBtn.addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && state.open) setOpen(false);
  });
  langBtns.forEach(function (btn) {
    btn.addEventListener("click", function () { applyLang(btn.dataset.lang, true); });
  });
  formEl.addEventListener("submit", function (e) {
    e.preventDefault();
    handleUserInput(inputEl.value);
  });

  var menu = document.getElementById("mobile-menu");
  var toggle = document.querySelector(".nav-toggle");
  if (toggle) toggle.addEventListener("click", function () { setTimeout(syncMobileMenu, 0); });
  if (menu && window.MutationObserver) {
    new MutationObserver(syncMobileMenu).observe(menu, { attributes: true, attributeFilter: ["class"] });
  }

  applyLang("en", false);
  loadKnowledge(function () {});

  window.LC_CONCIERGE_DEBUG = {
    reply: function (text, key) { return generateReply(text, key); },
    state: state,
    parseGuests: parseGuests,
  };
})();
