/* ==========================================================================
   THE LEVERAGE COAST GROUP — 24/7 PRIVATE AI CONCIERGE
   Zero-secret client-side luxury concierge with EN / TH / ZH + auto-detect
   ========================================================================== */
(function () {
  "use strict";

  const WHATSAPP_URL = "https://wa.me/message/QWFSMDWUXRHKI1";

  const COPY = {
    en: {
      launcher: "AI CONCIERGE",
      headerTitle: "PRIVATE CONCIERGE",
      headerStatus: "24/7 LIVE · PHUKET & BANGKOK",
      greeting:
        "Welcome to The Leverage Coast Group. I'm your 24/7 private concierge for Phuket & Bangkok. How may we arrange your journey?",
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
      newRequest: "Start New Request",
      askDateRoute:
        "What preferred date, route (e.g., Phuket, Phang Nga Bay, Phi Phi, or Bangkok), and guest count are you planning?",
      askGuests: "How many guests will be joining?",
      askContact:
        "Noted. Please share your name and preferred WhatsApp number or email so our senior concierge can send live availability and tailored rates.",
      yachtIntro:
        "For private yacht charters out of Phuket, our flagship vessels include **MIA KAI (Bilgin 98 · 97 ft)** and **Monte Carlo Yacht 86' (BAYC ASIA — 4 cabins, up to 8 overnight / 20 day guests)**, alongside **Song of Songs**, **Hype 55**, **Mayavee**, **Mahabhetra**, and luxury catamarans for Phang Nga Bay & Phi Phi Islands.",
      aviationIntro:
        "We arrange private helicopter charters and direct island transfers across **Phuket, Bangkok, Hua Hin, and Pattaya**, coordinated door-to-door with your villa, resort, or yacht.",
      carsIntro:
        "Our chauffeured fleet in Phuket & Bangkok features the **two-tone Mercedes-Maybach**, **Mercedes Sprinter VIP**, and **Toyota Alphard** for airport tarmac-to-villa transfers and full-day standby.",
      vipIntro:
        "Our senior concierge coordinates seamless end-to-end **VIP Itineraries** combining private helicopter arrivals, **MIA KAI (Bilgin 98)** or **MCY 86' (BAYC ASIA)** superyacht charters, and chauffeured **Mercedes-Maybach** ground transfers.",
      pricingNote:
        "All charters are quoted privately based on vessel, season, and route duration (half-day, full-day, or multi-day overnight). ",
    },
    th: {
      launcher: "AI CONCIERGE",
      headerTitle: "คอนเซียร์จส่วนตัว 24/7",
      headerStatus: "24/7 LIVE · ภูเก็ต & กรุงเทพฯ",
      greeting:
        "ยินดีต้อนรับสู่ The Leverage Coast Group คอนเซียร์จส่วนตัว 24 ชั่วโมงสำหรับภูเก็ตและกรุงเทพฯ ให้เราดูแลการเดินทางของคุณอย่างไรดีครับ?",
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
      newRequest: "เริ่มคำขอใหม่",
      askDateRoute:
        "คุณต้องการเดินทางวันที่เท่าไหร่ เส้นทางใด (เช่น ภูเก็ต อ่าวพังงา เกาะพีพี หรือกรุงเทพฯ) และจำนวนผู้โดยสารกี่ท่านครับ?",
      askGuests: "มีผู้ร่วมเดินทางทั้งหมดกี่ท่านครับ?",
      askContact:
        "รับทราบครับ รบกวนแจ้งชื่อและเบอร์ WhatsApp หรืออีเมล เพื่อให้ทีมคอนเซียร์จส่งตารางเรือว่างและราคาพิเศษให้ทันทีครับ",
      yachtIntro:
        "สำหรับเรือยอชต์ส่วนตัวในภูเก็ต เรามีเรือระดับเรือธง **MIA KAI (Bilgin 98 · 97 ฟุต)** และ **Monte Carlo Yacht 86' (BAYC ASIA — 4 ห้องนอน รับได้สูงสุด 8 ท่านค้างคืน / 20 ท่านแบบไปเช้าเย็นกลับ)** รวมถึง **Song of Songs**, **Hype 55**, **Mayavee**, **Mahabhetra** และเรือคาตามารันสุดหรูสำหรับอ่าวพังงาและเกาะพีพีครับ",
      aviationIntro:
        "เราให้บริการเช่าเฮลิคอปเตอร์ส่วนตัวและรับส่งระหว่างเกาะ ครอบคลุม **ภูเก็ต กรุงเทพฯ หัวหิน และพัทยา** พร้อมประสานงานต่อถึงวิลล่าหรือเรือยอชต์ครับ",
      carsIntro:
        "บริการรถหรูพร้อมคนขับส่วนตัวในภูเก็ตและกรุงเทพฯ ได้แก่ **Mercedes-Maybach ทูโทน**, **Mercedes Sprinter VIP** และ **Toyota Alphard** ครับ",
      vipIntro:
        "ทีมคอนเซียร์จของเราจัดทริป **VIP Itinerary** แบบครบวงจร ผสานเฮลิคอปเตอร์ส่วนตัว เรือยอชต์ **MIA KAI (Bilgin 98)** หรือ **MCY 86' (BAYC ASIA)** และรถ **Mercedes-Maybach** พร้อมคนขับครับ",
      pricingNote:
        "ราคาขึ้นอยู่กับรุ่นเรือ ช่วงฤดูกาล และระยะเวลาเดินทาง (ครึ่งวัน เต็มวัน หรือค้างคืน) ",
    },
    zh: {
      launcher: "AI CONCIERGE",
      headerTitle: "24/7 私人礼宾顾问",
      headerStatus: "24/7 LIVE · 普吉岛 & 曼谷",
      greeting:
        "欢迎来到 The Leverage Coast Group。我是您的普吉岛与曼谷 24 小时私人礼宾顾问，请问今天希望为您安排哪项尊享行程？",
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
      newRequest: "新建咨询",
      askDateRoute:
        "请问您计划的日期、航线/目的地（如普吉岛、攀牙湾、皮皮岛或曼谷）以及同行人数是多少？",
      askGuests: "请问同行共有几位宾客？",
      askContact:
        "已为您记录。请留下您的姓名以及 WhatsApp 号码或电子邮箱，我们的资深礼宾团队将立即为您提供实时档期与专属报价。",
      yachtIntro:
        "普吉岛私人游艇旗舰阵容包括 **MIA KAI (Bilgin 98 · 97英尺)** 与 **Monte Carlo Yacht 86' (BAYC ASIA — 4间客舱，过夜最多8位 / 日间航行最多20位宾客)**，以及 **Song of Songs**、**Hype 55**、**Mayavee**、**Mahabhetra** 与豪华双体船，畅游攀牙湾与皮皮岛。",
      aviationIntro:
        "我们提供覆盖 **普吉岛、曼谷、华欣及芭堤雅** 的私人直升机包机与海岛直飞接驳服务，无缝衔接您的别墅、度假村或游艇。",
      carsIntro:
        "我们在普吉岛与曼谷配备专属司机车队，提供 **双色梅赛德斯-迈巴赫 (Mercedes-Maybach)**、**Mercedes Sprinter VIP** 及 **Toyota Alphard** 尊享接送。",
      vipIntro:
        "我们的资深礼宾团队可为您一站式统筹 **VIP 定制行程**，完美衔接私人直升机、**MIA KAI (Bilgin 98)** 或 **MCY 86' (BAYC ASIA)** 游艇包船及迈巴赫专车。",
      pricingNote:
        "所有包船及专享服务均根据船型、季节及航程时长（半日、全日或过夜）提供一对一私密报价。",
    },
  };

  const state = {
    lang: "en",
    open: false,
    lead: {
      service: "",
      dateRoute: "",
      guests: "",
      contact: "",
      vesselNote: "",
    },
    briefShown: false,
  };

  function detectLang(text) {
    if (/[฀-๿]/.test(text)) return "th";
    if (/[一-鿿]/.test(text)) return "zh";
    if (/[Ѐ-ӿ]/.test(text)) return "ru";
    if (/[؀-ۿ]/.test(text)) return "ar";
    return null;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(str) {
    return escapeHtml(str).replace(/**(.+?)**/g, "<strong>$1</strong>");
  }

  function parseDetails(text) {
    const t = text.toLowerCase();

    // Service detection
    if (
      /yacht|boat|catamaran|bilgin|mia kai|monte carlo|mcy|bayc|song of songs|hype 55|mayavee|mahabhetra|เรือ|ยอชต์|游艇/.test(
        t
      )
    ) {
      state.lead.service = "Yacht Charter";
    } else if (/heli|helicopter|aviation|flight|air|เฮลิคอปเตอร์|直升机/.test(t)) {
      state.lead.service = "Private Helicopter";
    } else if (/car|maybach|sprinter|alphard|chauffeur|transfer|รถ|迈巴赫|豪车/.test(t)) {
      state.lead.service = "Luxury Car / Maybach";
    } else if (/itinerary|vip|package|full trip|แพ็กเกจ|定制/.test(t)) {
      state.lead.service = "VIP Itinerary";
    }

    // Guests detection
    const guestMatch = text.match(/(d{1,2})s*(guests?|people|pax|persons?|adults?|ท่าน|คน|位|人)/i);
    if (guestMatch) {
      state.lead.guests = guestMatch[1] + " guests";
    }

    // Route / Date detection
    const hasRoute =
      /phuket|phang nga|phi phi|bangkok|hua hin|pattaya|racha|coral|similan|ภูเก็ต|พังงา|พีพี|กรุงเทพ|普吉|攀牙|皮皮|曼谷/i.test(
        text
      );
    const hasDate =
      /today|tomorrow|tonight|nexts+w+|thiss+w+|monday|tuesday|wednesday|thursday|friday|saturday|sunday|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|d{1,2}[/-]d{1,2}|พรุ่งนี้|ศุกร์|เสาร์|อาทิตย์|明天|周五|周六|周日|下周/i.test(
        text
      );
    if (hasRoute || hasDate) {
      const cleaned = text
        .replace(/(d{1,2})s*(guests?|people|pax|persons?|adults?|ท่าน|คน|位|人)/gi, "")
        .replace(/^[,s]+|[,s]+$/g, "")
        .replace(/s{2,}/g, " ");
      if (cleaned.length >= 3) {
        state.lead.dateRoute = state.lead.dateRoute
          ? state.lead.dateRoute + " · " + cleaned
          : cleaned;
      }
    }

    // Contact detection (email, phone/WhatsApp, or explicit name when awaiting contact)
    const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+.[a-z]{2,}/i.test(text);
    const hasPhone = /(?:+?d[ds-()]{6,}d)/.test(text);
    if (hasEmail || hasPhone) {
      state.lead.contact = text.trim();
    } else if (
      state.lead.service &&
      state.lead.dateRoute &&
      state.lead.guests &&
      !state.lead.contact &&
      text.trim().length >= 2 &&
      !hasRoute &&
      !hasDate &&
      !guestMatch
    ) {
      state.lead.contact = text.trim();
    }
  }

  function buildBriefText() {
    const L = state.lead;
    return [
      "THE LEVERAGE COAST GROUP — VIP CHARTER BRIEF",
      "Service: " + (L.service || "Private Concierge Inquiry"),
      "Preferred Route & Date: " + (L.dateRoute || "Flexible / To be confirmed"),
      "Guest Count: " + (L.guests || "To be confirmed"),
      L.vesselNote ? "Recommended Fleet: " + L.vesselNote : "",
      "Client Contact: " + (L.contact || "Direct via WhatsApp"),
    ]
      .filter(Boolean)
      .join("\n");
  }

  // DOM creation
  const root = document.createElement("div");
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

  const launcher = root.querySelector(".lc-concierge-launcher");
  const launcherLabel = root.querySelector(".lc-concierge-launcher__label");
  const drawer = root.querySelector(".lc-concierge-drawer");
  const closeBtn = root.querySelector(".lc-concierge-close");
  const titleEl = root.querySelector(".lc-concierge-header__title");
  const statusEl = root.querySelector(".lc-concierge-header__status");
  const msgsEl = root.querySelector(".lc-concierge-messages");
  const chipsEl = root.querySelector(".lc-concierge-chips");
  const formEl = root.querySelector(".lc-concierge-form");
  const inputEl = root.querySelector(".lc-concierge-input");
  const langBtns = root.querySelectorAll(".lc-concierge-lang");

  function scrollBottom() {
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function addMessage(role, text) {
    const bubble = document.createElement("div");
    bubble.className = "lc-msg lc-msg--" + role;
    bubble.innerHTML = "<p>" + formatRichText(text) + "</p>";
    msgsEl.appendChild(bubble);
    scrollBottom();
    return bubble;
  }

  function showTyping() {
    const c = COPY[state.lang] || COPY.en;
    const el = document.createElement("div");
    el.className = "lc-msg lc-msg--bot lc-msg--typing";
    el.innerHTML =
      '<span class="lc-typing-label">' +
      escapeHtml(c.typing) +
      '</span><span class="lc-typing-dots"><i></i><i></i><i></i></span>';
    msgsEl.appendChild(el);
    scrollBottom();
    return el;
  }

  function renderBriefCard() {
    const c = COPY[state.lang] || COPY.en;
    const briefPlain = buildBriefText();
    const card = document.createElement("div");
    card.className = "lc-brief-card";
    card.innerHTML = [
      '<div class="lc-brief-card__eyebrow">' + escapeHtml(c.briefTitle) + "</div>",
      '<dl class="lc-brief-card__grid">',
      "  <div><dt>SERVICE</dt><dd>" + escapeHtml(state.lead.service || "Private Concierge") + "</dd></div>",
      "  <div><dt>DATE &amp; ROUTE</dt><dd>" + escapeHtml(state.lead.dateRoute || "Flexible") + "</dd></div>",
      "  <div><dt>GUESTS</dt><dd>" + escapeHtml(state.lead.guests || "TBD") + "</dd></div>",
      state.lead.vesselNote
        ? "  <div><dt>RECOMMENDED</dt><dd>" + escapeHtml(state.lead.vesselNote) + "</dd></div>"
        : "",
      "  <div><dt>CONTACT</dt><dd>" + escapeHtml(state.lead.contact || "Direct WhatsApp") + "</dd></div>",
      "</dl>",
      '<div class="lc-brief-card__actions">',
      '  <a class="lc-brief-btn lc-brief-btn--primary" href="' +
        WHATSAPP_URL +
        '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(c.sendBriefWa) +
        "</a>",
      '  <button type="button" class="lc-brief-btn lc-brief-btn--ghost" data-copy-brief>' +
        escapeHtml(c.copyBrief) +
        "</button>",
      "</div>",
    ].join("");

    const copyBtn = card.querySelector("[data-copy-brief]");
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
    const c = COPY[state.lang] || COPY.en;
    chipsEl.innerHTML = "";
    c.chips.forEach(function (chip) {
      const btn = document.createElement("button");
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
    const c = COPY[lang];
    launcherLabel.textContent = c.launcher;
    titleEl.textContent = c.headerTitle;
    statusEl.textContent = c.headerStatus;
    inputEl.placeholder = c.placeholder;
    langBtns.forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.lang === lang);
    });
    renderChips();
    if (announce) {
      addMessage("bot", c.greeting);
    }
  }

  function generateReply(userText, forcedKey) {
    const detected = detectLang(userText);
    if (detected === "th" || detected === "zh") {
      if (state.lang !== detected) applyLang(detected, false);
    }

    const c = COPY[state.lang] || COPY.en;
    const lower = userText.toLowerCase();

    // Multilingual greeting acknowledgment for Russian / Arabic
    if (detected === "ru") {
      parseDetails(userText);
      return {
        text:
          "Добро пожаловать в The Leverage Coast Group (Пхукет и Бангкок). Наш круглосуточный консьерж организует чартер яхт **MIA KAI (Bilgin 98 · 97 ft)** и **Monte Carlo Yacht 86' (BAYC ASIA)**, частные вертолеты и автомобили **Mercedes-Maybach**. Подскажите дату, маршрут и количество гостей?",
        showBrief: false,
      };
    }
    if (detected === "ar") {
      parseDetails(userText);
      return {
        text:
          "أهلاً بكم في The Leverage Coast Group في بوكيت وبانكوك. يسرنا ترتيب استئجار يخوت **MIA KAI (Bilgin 98)** و **Monte Carlo Yacht 86' (BAYC ASIA)**، والمروحيات الخاصة، وسيارات **Mercedes-Maybach** بسائق خاص. ما هو التاريخ والوجهة وعدد الضيوف المفضل لديكم؟",
        showBrief: false,
      };
    }

    if (forcedKey === "yacht") state.lead.service = "Yacht Charter";
    if (forcedKey === "aviation") state.lead.service = "Private Helicopter";
    if (forcedKey === "cars") state.lead.service = "Luxury Car / Maybach";
    if (forcedKey === "vip") state.lead.service = "VIP Itinerary";

    parseDetails(userText);

    const asksPrice = /price|cost|rate|how much|quote|book|reserve|availability|ราคา|จอง|价格|报价|预订/.test(
      lower
    );

    // Assign smart recommended vessel/vehicle note
    if (state.lead.service === "Yacht Charter") {
      const gNum = parseInt(state.lead.guests, 10) || 0;
      if (gNum > 0 && gNum <= 8) {
        state.lead.vesselNote =
          "MIA KAI (Bilgin 98 · 97 ft) or Monte Carlo Yacht 86' (BAYC ASIA · 4 cabins, up to 8 overnight / 20 day)";
      } else if (gNum > 8) {
        state.lead.vesselNote =
          "Monte Carlo Yacht 86' (BAYC ASIA · up to 20 day guests), MIA KAI (Bilgin 98), or Hype 55 / Luxury Catamaran";
      } else {
        state.lead.vesselNote = "MIA KAI (Bilgin 98 · 97 ft) & Monte Carlo Yacht 86' (BAYC ASIA)";
      }
    } else if (state.lead.service === "Private Helicopter") {
      state.lead.vesselNote = "Private Twin-Engine Helicopter (Phuket · Bangkok · Hua Hin · Pattaya)";
    } else if (state.lead.service === "Luxury Car / Maybach") {
      state.lead.vesselNote = "Chauffeured Two-Tone Mercedes-Maybach / Sprinter VIP / Toyota Alphard";
    } else if (state.lead.service === "VIP Itinerary") {
      state.lead.vesselNote = "Private Helicopter + MIA KAI / MCY 86' + Chauffeured Mercedes-Maybach";
    }

    // If all 4 key fields collected -> generate VIP Charter Brief card!
    if (state.lead.service && state.lead.dateRoute && state.lead.guests && state.lead.contact) {
      return {
        text:
          state.lang === "th"
            ? "เรียบร้อยครับ ผมจัดทำ **VIP Charter Brief** ให้คุณด้านล่างนี้แล้ว สามารถกดส่งให้ทีมคอนเซียร์จทาง WhatsApp หรือคัดลอกรายละเอียดได้ทันทีครับ"
            : state.lang === "zh"
            ? "已为您整理好专属 **VIP 行程单 (Charter Brief)**。您可直接一键发送至 WhatsApp 礼宾团队，或复制行程单立即发送。"
            : "Your **VIP Charter Brief** is ready below. Tap to send it directly to our senior concierge on WhatsApp, or copy the brief in one click.",
        showBrief: true,
      };
    }

    // Service-specific response + next missing question
    let intro = "";
    if (forcedKey === "yacht" || (!state.lead.dateRoute && state.lead.service === "Yacht Charter")) {
      intro = c.yachtIntro;
    } else if (forcedKey === "aviation" || (!state.lead.dateRoute && state.lead.service === "Private Helicopter")) {
      intro = c.aviationIntro;
    } else if (forcedKey === "cars" || (!state.lead.dateRoute && state.lead.service === "Luxury Car / Maybach")) {
      intro = c.carsIntro;
    } else if (forcedKey === "vip" || (!state.lead.dateRoute && state.lead.service === "VIP Itinerary")) {
      intro = c.vipIntro;
    } else if (state.lead.service === "Yacht Charter" && state.lead.dateRoute && state.lead.guests) {
      intro =
        state.lang === "th"
          ? "สำหรับ **" +
            state.lead.dateRoute +
            "** (" +
            state.lead.guests +
            ") ขอแนะนำ **MIA KAI (Bilgin 98 · 97 ฟุต)** หรือ **Monte Carlo Yacht 86' (BAYC ASIA — 4 ห้องนอน รับได้ถึง 8 ท่านค้างคืน / 20 ท่านแบบวันเดย์ทริป)** ครับ"
          : state.lang === "zh"
          ? "针对您的 **" +
            state.lead.dateRoute +
            "**（" +
            state.lead.guests +
            "）行程，重点推荐 **MIA KAI (Bilgin 98 · 97英尺)** 与 **Monte Carlo Yacht 86' (BAYC ASIA — 4客舱，过夜8位/日间20位)**。"
          : "For **" +
            state.lead.dateRoute +
            "** (" +
            state.lead.guests +
            "), we strongly recommend **MIA KAI (Bilgin 98 · 97 ft)** or **Monte Carlo Yacht 86' (BAYC ASIA — 4 cabins, up to 8 overnight / 20 day guests)**, with Song of Songs, Hype 55, Mayavee & Mahabhetra also available.";
    } else if (state.lead.service) {
      intro =
        (asksPrice ? c.pricingNote : "") +
        "Excellent — we have **" +
        state.lead.service +
        "** noted" +
        (state.lead.dateRoute ? " for **" + state.lead.dateRoute + "**" : "") +
        (state.lead.guests ? " (" + state.lead.guests + ")" : "") +
        ".";
    } else {
      intro = (asksPrice ? c.pricingNote : "") + c.yachtIntro;
    }

    let nextQ = "";
    if (!state.lead.dateRoute) {
      nextQ = c.askDateRoute;
    } else if (!state.lead.guests) {
      nextQ = c.askGuests;
    } else if (!state.lead.contact) {
      nextQ = c.askContact;
    }

    return {
      text: intro + (nextQ ? "\n\n" + nextQ : ""),
      showBrief: false,
    };
  }

  function handleUserInput(text, forcedKey) {
    const clean = text.trim();
    if (!clean) return;
    addMessage("user", clean);
    inputEl.value = "";

    const typingEl = showTyping();
    setTimeout(function () {
      typingEl.remove();
      const reply = generateReply(clean, forcedKey);
      reply.text.split("\n\n").forEach(function (part) {
        if (part.trim()) addMessage("bot", part.trim());
      });
      if (reply.showBrief) {
        renderBriefCard();
      }
    }, 380);
  }

  function setOpen(next) {
    state.open = next;
    drawer.classList.toggle("is-open", next);
    drawer.setAttribute("aria-hidden", next ? "false" : "true");
    launcher.setAttribute("aria-expanded", next ? "true" : "false");
    launcher.classList.toggle("is-hidden", next);
    if (next) {
      if (msgsEl.children.length === 0) {
        addMessage("bot", COPY[state.lang].greeting);
      }
      setTimeout(function () {
        inputEl.focus();
      }, 150);
    }
  }

  launcher.addEventListener("click", function () {
    setOpen(true);
  });

  closeBtn.addEventListener("click", function () {
    setOpen(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && state.open) setOpen(false);
  });

  langBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.dataset.lang, true);
    });
  });

  formEl.addEventListener("submit", function (e) {
    e.preventDefault();
    handleUserInput(inputEl.value);
  });

  applyLang("en", false);
})();
