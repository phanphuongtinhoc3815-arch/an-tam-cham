/* ==========================================================================
   AN TÂM CHẠM - Logic vận hành WebApp (HTML/CSS/JS thuần, không dùng server)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "antamcham_cfg_v2";
  const PROGRESS_KEY = "antamcham_done_v2";
  const FONT_KEY = "antamcham_font_large_v1";

  const DEFAULT_CONFIG = {
    elderName: "Ông Bà",
    c1Name: "",
    c1Phone: "",
    c2Name: "",
    c2Phone: "",
    // Không đặt mật khẩu mặc định: mã nguồn công khai nên mật khẩu mặc định ai cũng biết
    secretQ: "",
    secretA: ""
  };

  // Các tham số nhạy cảm mà bản cũ từng đưa vào link thẻ NFC. Bản mới không nhận nữa.
  const SENSITIVE_PARAMS = ["e", "n", "p", "n2", "p2", "q", "a"];

  let state = {
    config: { ...DEFAULT_CONFIG },
    completedCards: [],
    fontLarge: false,
    currentView: "home",
    secretVisible: false,
    quizStep: 0,
    quizHasDanger: false,
    activeCard: null,
    activeGroupFilter: "core",
    recognition: null,
    isListening: false,
    ringInterval: null,
    audioCtx: null,
    currentAudioEl: null,
    linkWarning: false,
    voiceWarned: false
  };

  const PHONE_ICON_SVG = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`;

  const CHEVRON_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="color:var(--ink-muted); flex-shrink:0;"><polyline points="9 18 15 12 9 6"></polyline></svg>`;

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) state.config = { ...DEFAULT_CONFIG, ...JSON.parse(saved) };
      const prog = localStorage.getItem(PROGRESS_KEY);
      if (prog) state.completedCards = JSON.parse(prog);
      state.fontLarge = localStorage.getItem(FONT_KEY) === "1";
    } catch (e) {
      // Bỏ qua nếu trình duyệt chặn lưu cục bộ
    }

    // Bản cũ lưu mật khẩu mặc định "Mực": coi như chưa đặt để con cháu đặt lại
    if (state.config.secretA === "Mực" && /con cún/i.test(state.config.secretQ || "")) {
      state.config.secretQ = "";
      state.config.secretA = "";
    }

    // BẢO MẬT: Trang KHÔNG BAO GIỜ lấy số điện thoại hay mật khẩu từ đường link.
    // Trước đây kẻ gian có thể gửi link ?p=<số của chúng> để thay số con cháu đã lưu.
    // Nay mọi tham số nhạy cảm bị bỏ qua; nếu link chứa thông tin khác với máy thì cảnh báo ông bà.
    const params = new URLSearchParams(window.location.search);
    const found = SENSITIVE_PARAMS.filter((k) => params.has(k));
    if (found.length) {
      const c = state.config;
      const differs =
        (params.has("p") && sanitizePhone(params.get("p")) !== sanitizePhone(c.c1Phone)) ||
        (params.has("p2") && sanitizePhone(params.get("p2")) !== sanitizePhone(c.c2Phone)) ||
        (params.has("a") && (params.get("a") || "").trim() !== (c.secretA || "")) ||
        (params.has("q") && (params.get("q") || "").trim() !== (c.secretQ || ""));
      state.linkWarning = differs;
      // Xóa thông tin nhạy cảm khỏi thanh địa chỉ và lịch sử trình duyệt, chỉ giữ ?card= hoặc ?mode=
      found.forEach((k) => params.delete(k));
      const rest = params.toString();
      try {
        history.replaceState(null, "", window.location.pathname + (rest ? "?" + rest : "") + window.location.hash);
      } catch (e) {}
    }
  }

  function hasSecret() {
    return !!(state.config.secretQ && state.config.secretA);
  }

  function applyFontScale() {
    document.documentElement.classList.toggle("font-large", state.fontLarge);
    const btn = document.getElementById("btn-font-toggle");
    const label = document.getElementById("font-toggle-label");
    if (btn && label) {
      btn.classList.toggle("is-large", state.fontLarge);
      btn.setAttribute("aria-pressed", state.fontLarge ? "true" : "false");
      label.textContent = state.fontLarge ? "Chữ vừa" : "Chữ to";
    }
  }

  function saveConfig() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.config));
    } catch (e) {}
  }

  function markCardDone(cardId) {
    if (!state.completedCards.includes(cardId)) {
      state.completedCards.push(cardId);
      try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(state.completedCards));
      } catch (e) {}
      updateProgressUI();
    }
  }

  function showToast(msg) {
    const toast = document.getElementById("app-toast");
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function sanitizePhone(phone) {
    return (phone || "").replace(/[^0-9+]/g, "");
  }

  function formatPhoneDisplay(phone) {
    const clean = sanitizePhone(phone);
    if (clean.length === 10) {
      return clean.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3");
    }
    return phone || "";
  }

  function hasPrimaryPhone() {
    return sanitizePhone(state.config.c1Phone).length >= 8;
  }

  function stopAllAudio() {
    if (state.ringInterval) {
      clearInterval(state.ringInterval);
      state.ringInterval = null;
    }
    if (state.currentAudioEl) {
      state.currentAudioEl.pause();
      state.currentAudioEl.currentTime = 0;
      state.currentAudioEl = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speakVietnamese(text, rate = 0.9) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "vi-VN";
    utter.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const viVoice = voices.find((v) => v.lang && v.lang.toLowerCase().replace("_", "-").startsWith("vi"));
    if (viVoice) utter.voice = viVoice;
    else if (voices.length && !state.voiceWarned) {
      state.voiceWarned = true;
      showToast("Máy chưa có giọng đọc tiếng Việt, ông bà đọc chữ trên màn hình nhé");
    }
    window.speechSynthesis.speak(utter);
  }

  function playTone(type) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!state.audioCtx) state.audioCtx = new AC();
      const ctx = state.audioCtx;
      if (ctx.state === "suspended") ctx.resume();

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === "danger") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(620, now);
        osc.frequency.setValueAtTime(480, now + 0.16);
        osc.frequency.setValueAtTime(620, now + 0.32);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
        osc.start(now);
        osc.stop(now + 0.54);
      } else if (type === "ring") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(520, now + 0.14);
        osc.frequency.setValueAtTime(440, now + 0.28);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
        osc.start(now);
        osc.stop(now + 0.58);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.12);
        gain.gain.setValueAtTime(0.13, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.start(now);
        osc.stop(now + 0.36);
      }
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ========================================================================
  // ĐIỀU HƯỚNG MÀN HÌNH & THANH TAB DƯỚI CÙNG
  // ========================================================================
  function updateBottomTabs(viewName) {
    const activeTab =
      viewName === "cards" || viewName === "card-detail"
        ? "cards"
        : viewName === "setup"
        ? "setup"
        : "home";

    document.querySelectorAll(".bottom-tab").forEach((tab) => {
      const isCurrent = tab.getAttribute("data-tab") === activeTab;
      tab.classList.toggle("is-active", isCurrent);
      tab.setAttribute("aria-current", isCurrent ? "page" : "false");
    });
  }

  function showView(viewName) {
    stopAllAudio();
    if (state.isListening && state.recognition) state.recognition.stop();

    document.querySelectorAll(".view").forEach((v) => v.classList.remove("is-active"));
    const target = document.getElementById("view-" + viewName);
    if (target) target.classList.add("is-active");
    state.currentView = viewName;

    updateBottomTabs(viewName);

    if (viewName === "home") renderHome();
    if (viewName === "call") renderCallView();
    if (viewName === "quiz") startQuiz();
    if (viewName === "cards") renderCardsLibrary();
    if (viewName === "setup") renderSetupView();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateProgressUI() {
    const coreIds = window.ANTAM_DATA.cards.filter((c) => c.core).map((c) => c.id);
    const doneCore = coreIds.filter((id) => state.completedCards.includes(id)).length;
    const pill = document.getElementById("home-progress-pill");
    if (pill) pill.textContent = `${doneCore} / ${coreIds.length} thẻ`;
  }

  function renderHome() {
    const c = state.config;
    document.getElementById("home-greeting-title").textContent = `Chào ${c.elderName}`;
    if (hasPrimaryPhone()) {
      document.getElementById("home-call-subtitle").textContent = `Gọi ${c.c1Name || "người nhà"} (${formatPhoneDisplay(c.c1Phone)}) và xem mật khẩu nhà mình`;
    } else {
      document.getElementById("home-call-subtitle").textContent = "Xem mật khẩu nhà mình và gọi lại số thật của con cháu";
    }
    const direct = document.getElementById("home-direct-call");
    if (direct) {
      if (hasPrimaryPhone()) {
        direct.href = `tel:${sanitizePhone(c.c1Phone)}`;
        document.getElementById("home-direct-call-text").textContent = `Gọi thẳng ${c.c1Name || "con cháu"}`;
        direct.hidden = false;
      } else {
        direct.hidden = true;
      }
    }
    const warn = document.getElementById("link-warning");
    if (warn) warn.hidden = !state.linkWarning;
    updateProgressUI();
  }

  // ========================================================================
  // MÀN HÌNH 2: GỌI NGƯỜI NHÀ & MẬT KHẨU GIA ĐÌNH
  // ========================================================================
  function renderCallView() {
    const c = state.config;
    state.secretVisible = false;
    const hasS = hasSecret();
    document.getElementById("display-secret-q").textContent = hasS
      ? `“${c.secretQ}”`
      : "Chưa đặt mật khẩu nhà mình. Nhờ con cháu vào Cài đặt đặt một câu hỏi riêng.";
    document.getElementById("display-secret-a").textContent = hasS ? "Đáp án: ••••••" : "Chưa có";
    document.getElementById("btn-toggle-secret").textContent = "Xem đáp án";
    document.getElementById("btn-toggle-secret").hidden = !hasS;
    document.getElementById("btn-speak-secret").hidden = !hasS;

    const box = document.getElementById("contacts-container");
    if (!hasPrimaryPhone()) {
      box.innerHTML = `
        <div class="empty-phone-notice">
          Trên máy này chưa lưu số điện thoại của con cháu. Nhờ con cháu bấm nút bên dưới để lưu số một lần duy nhất nhé.
        </div>
      `;
      return;
    }

    let html = `
      <a href="tel:${sanitizePhone(c.c1Phone)}" class="call-card-link call-card-link--primary">
        <div>
          <span class="call-card-kicker">Bấm để gọi thẳng</span>
          <span class="call-card-name">${escapeHtml(c.c1Name || "Con cháu")}</span>
          <span class="call-card-phone">${escapeHtml(formatPhoneDisplay(c.c1Phone))}</span>
        </div>
        <span class="call-card-icon">${PHONE_ICON_SVG}</span>
      </a>
    `;

    if (c.c2Phone && sanitizePhone(c.c2Phone).length >= 8) {
      html += `
        <a href="tel:${sanitizePhone(c.c2Phone)}" class="call-card-link call-card-link--secondary">
          <div>
            <span class="call-card-kicker">Số dự phòng</span>
            <span class="call-card-name">${escapeHtml(c.c2Name || "Người nhà 2")}</span>
            <span class="call-card-phone">${escapeHtml(formatPhoneDisplay(c.c2Phone))}</span>
          </div>
          <span class="call-card-icon">${PHONE_ICON_SVG}</span>
        </a>
      `;
    }
    box.innerHTML = html;
  }

  // ========================================================================
  // MÀN HÌNH 3: KỂ LẠI CHUYỆN VỪA GẶP (GIỌNG NÓI)
  // ========================================================================
  function analyzeText(rawText) {
    const text = (rawText || "").trim();
    const container = document.getElementById("voice-result-container");
    if (!text) {
      showToast("Ông bà bấm nói hoặc chọn 1 tình huống bên dưới nhé");
      return;
    }

    // So khớp từ khóa (không phải AI): bỏ dấu để nhận cả câu gõ không dấu,
    // từ khóa mạnh tính 2 điểm, từ khóa phụ 1 điểm; từ 2 điểm trở lên mới báo lừa đảo.
    const norm = normalizeVi(text);
    // Cộng điểm của mọi nhóm để quyết định có báo lừa hay không; nhóm điểm cao nhất là loại lừa đảo.
    let bestMatch = null;
    let maxScore = 0;
    let totalScore = 0;
    for (const rule of window.ANTAM_DATA.riskRules) {
      const score =
        2 * rule.strong.filter((kw) => hasPhrase(norm, kw)).length +
        rule.weak.filter((kw) => hasPhrase(norm, kw)).length;
      totalScore += score;
      if (score > maxScore) {
        maxScore = score;
        bestMatch = rule;
      }
    }
    if (totalScore < 2) bestMatch = null;

    const callBtnHtml = hasPrimaryPhone()
      ? `<a href="tel:${sanitizePhone(state.config.c1Phone)}" class="soft-btn soft-btn--crimson">Gọi ngay ${escapeHtml(state.config.c1Name || "con cháu")}</a>`
      : `<button type="button" class="soft-btn soft-btn--crimson" id="btn-voice-open-call">Mở trang gọi người nhà</button>`;

    if (bestMatch) {
      playTone("danger");
      container.innerHTML = `
        <div class="result-alert result-alert--danger">
          <span class="result-badge">Cảnh báo lừa đảo</span>
          <h3 class="result-title">${escapeHtml(bestMatch.category)}</h3>
          <p class="result-text">${escapeHtml(bestMatch.advice)}</p>
          <div class="result-actions">
            ${callBtnHtml}
            <button type="button" class="soft-btn" id="btn-replay-advice">Nghe lại</button>
          </div>
        </div>
      `;
      document.getElementById("btn-replay-advice").addEventListener("click", () => {
        speakVietnamese(bestMatch.advice, 0.88);
      });
      const openCall = document.getElementById("btn-voice-open-call");
      if (openCall) openCall.addEventListener("click", () => showView("call"));
      speakVietnamese(bestMatch.advice, 0.88);
    } else {
      playTone("safe");
      const warnMsg =
        "Máy chưa nhận ra dấu hiệu quen thuộc, nhưng ông bà cứ gọi hỏi con cháu một câu cho chắc nhé. Tuyệt đối không bấm đường link lạ hay chuyển tiền khi chưa kiểm tra lại.";
      container.innerHTML = `
        <div class="result-alert result-alert--warning">
          <span class="result-badge">Nên hỏi lại người nhà</span>
          <h3 class="result-title">Cứ gọi kiểm tra một câu cho yên tâm</h3>
          <p class="result-text">${warnMsg}</p>
          <div class="result-actions">
            <button type="button" class="soft-btn" id="btn-voice-to-quiz">Kiểm tra 3 câu hỏi</button>
            ${callBtnHtml}
          </div>
        </div>
      `;
      document.getElementById("btn-voice-to-quiz").addEventListener("click", () => showView("quiz"));
      const openCall = document.getElementById("btn-voice-open-call");
      if (openCall) openCall.addEventListener("click", () => showView("call"));
      speakVietnamese(warnMsg, 0.9);
    }
    container.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function normalizeVi(str) {
    return " " + String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9]+/g, " ")
      .trim() + " ";
  }

  function hasPhrase(normText, phrase) {
    return normText.includes(normalizeVi(phrase));
  }

  function toggleSpeechRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const micBtn = document.getElementById("btn-mic-toggle");
    const micStatus = document.getElementById("mic-status");
    const micBtnText = document.getElementById("mic-btn-text");
    const input = document.getElementById("voice-text-input");

    if (!SpeechRec) {
      micStatus.textContent = "Trình duyệt này chưa hỗ trợ thu giọng, ông bà chọn tình huống bên dưới nhé";
      return;
    }

    if (state.isListening && state.recognition) {
      state.recognition.stop();
      return;
    }

    stopAllAudio();
    const rec = new SpeechRec();
    rec.lang = "vi-VN";
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    state.recognition = rec;

    rec.onstart = () => {
      state.isListening = true;
      micBtn.classList.add("is-listening");
      micBtnText.textContent = "Đang nghe...";
      micStatus.textContent = "Ông bà cứ nói bình thường vào điện thoại";
    };

    rec.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      input.value = transcript;
      if (event.results[event.results.length - 1].isFinal) {
        analyzeText(transcript);
      }
    };

    rec.onerror = (event) => {
      micStatus.textContent =
        event.error === "not-allowed"
          ? "Máy chưa mở quyền Micro, ông bà chọn tình huống bên dưới nhé"
          : "Nghe chưa rõ, ông bà bấm nói lại hoặc chọn tình huống bên dưới";
    };

    rec.onend = () => {
      state.isListening = false;
      micBtn.classList.remove("is-listening");
      micBtnText.textContent = "Bấm để nói";
    };

    rec.start();
  }

  // ========================================================================
  // MÀN HÌNH 4: KIỂM TRA NHANH 3 CÂU HỎI
  // ========================================================================
  function startQuiz() {
    state.quizStep = 0;
    state.quizHasDanger = false;
    renderQuizStep();
  }

  function renderQuizStep() {
    const body = document.getElementById("quiz-body");
    const questions = window.ANTAM_DATA.checklistQuestions;

    if (state.quizHasDanger) {
      playTone("danger");
      const msg =
        "Ông bà dừng lại ngay nhé! Đây là dấu hiệu lừa đảo rất rõ. Ông bà không chuyển tiền, không bấm link, cứ tắt máy rồi gọi cho con cháu ngay.";
      speakVietnamese(msg, 0.88);
      const callBlock = hasPrimaryPhone()
        ? `<a href="tel:${sanitizePhone(state.config.c1Phone)}" class="call-card-link call-card-link--primary" style="margin-bottom:10px;">
            <div>
              <span class="call-card-kicker">Bấm để gọi thẳng</span>
              <span class="call-card-name">${escapeHtml(state.config.c1Name || "Con cháu")}</span>
              <span class="call-card-phone">${escapeHtml(formatPhoneDisplay(state.config.c1Phone))}</span>
            </div>
            <span class="call-card-icon">${PHONE_ICON_SVG}</span>
          </a>`
        : `<button type="button" class="soft-btn soft-btn--crimson soft-btn--full" id="btn-quiz-go-call" style="margin-bottom:10px;">Mở trang gọi người nhà</button>`;

      body.innerHTML = `
        <div class="result-alert result-alert--danger" style="margin-top:0;">
          <span class="result-badge">Dừng lại ngay</span>
          <h3 class="result-title">Rất có thể đây là lừa đảo</h3>
          <p class="result-text">${msg}</p>
          ${callBlock}
          <button type="button" class="soft-btn soft-btn--full" id="btn-quiz-restart">Kiểm tra lại từ đầu</button>
        </div>
      `;
      const goCall = document.getElementById("btn-quiz-go-call");
      if (goCall) goCall.addEventListener("click", () => showView("call"));
      document.getElementById("btn-quiz-restart").addEventListener("click", startQuiz);
      return;
    }

    if (state.quizStep >= questions.length) {
      playTone("safe");
      const safeMsg =
        "Hiện chưa thấy dấu hiệu lừa đảo rõ ràng. Nhưng nếu ông bà vẫn còn phân vân, cứ gọi hỏi con cháu một tiếng cho thật yên tâm nhé.";
      speakVietnamese(safeMsg, 0.9);
      body.innerHTML = `
        <div class="result-alert result-alert--safe" style="margin-top:0;">
          <span class="result-badge">Chưa thấy dấu hiệu bất thường</span>
          <h3 class="result-title">Nhưng ông bà vẫn cứ cẩn thận nhé</h3>
          <p class="result-text">${safeMsg}</p>
          <div class="result-actions">
            <button type="button" class="soft-btn soft-btn--crimson" id="btn-quiz-call">Gọi hỏi người nhà</button>
            <button type="button" class="soft-btn" id="btn-quiz-restart">Kiểm tra chuyện khác</button>
          </div>
        </div>
      `;
      document.getElementById("btn-quiz-call").addEventListener("click", () => showView("call"));
      document.getElementById("btn-quiz-restart").addEventListener("click", startQuiz);
      return;
    }

    const barsHtml = questions
      .map((_, i) => `<span class="quiz-bar-seg ${i <= state.quizStep ? "is-filled" : ""}"></span>`)
      .join("");

    body.innerHTML = `
      <div class="quiz-progress-row">
        <span class="quiz-step-label">Câu ${state.quizStep + 1} trong ${questions.length}</span>
        <div class="quiz-bars" aria-hidden="true">${barsHtml}</div>
      </div>
      <div class="quiz-question-box">${escapeHtml(questions[state.quizStep])}</div>
      <div class="quiz-yn-grid">
        <button type="button" class="yn-btn yn-btn--yes" id="btn-quiz-yes">
          <strong>Có</strong>
          <span>Có chuyện này</span>
        </button>
        <button type="button" class="yn-btn yn-btn--no" id="btn-quiz-no">
          <strong>Không</strong>
          <span>Không có</span>
        </button>
      </div>
    `;
    document.getElementById("btn-quiz-yes").addEventListener("click", () => {
      state.quizHasDanger = true;
      renderQuizStep();
    });
    document.getElementById("btn-quiz-no").addEventListener("click", () => {
      state.quizStep += 1;
      renderQuizStep();
    });
  }

  // ========================================================================
  // MÀN HÌNH 5 & 6: BỘ THẺ TẬP PHÒNG LỪA ĐẢO & GIẢ LẬP CUỘC GỌI
  // ========================================================================
  function renderCardsLibrary() {
    const container = document.getElementById("cards-list-container");
    const filter = state.activeGroupFilter;
    let cards = window.ANTAM_DATA.cards;
    if (filter === "core") cards = cards.filter((c) => c.core);
    else if (filter !== "all") cards = cards.filter((c) => c.group === filter);

    container.innerHTML = cards
      .map((card) => {
        const isDone = state.completedCards.includes(card.id);
        const tag = card.core ? "Thẻ nhựa trong hộp" : "Tình huống đọc thêm";
        return `
          <button type="button" class="practice-card-item" data-card-id="${card.id}">
            <span class="card-num-badge cat-${card.group}">${card.id}</span>
            <span class="card-item-info">
              <span class="card-item-title">${escapeHtml(card.title)}</span>
              <span class="card-item-group">${escapeHtml(card.groupName)} · ${tag}</span>
            </span>
            ${isDone ? '<span class="done-tag">Đã tập</span>' : CHEVRON_SVG}
          </button>
        `;
      })
      .join("");

    container.querySelectorAll(".practice-card-item").forEach((btn) => {
      btn.addEventListener("click", () => openPracticeCard(btn.getAttribute("data-card-id")));
    });
  }

  function openPracticeCard(cardId) {
    const padded = String(cardId).padStart(2, "0");
    const card = window.ANTAM_DATA.cards.find((c) => c.id === padded);
    if (!card) {
      showView("cards");
      showToast("Không tìm thấy thẻ số " + String(cardId).slice(0, 4) + ", ông bà chọn thẻ trong danh sách nhé");
      return;
    }
    state.activeCard = card;
    showView("card-detail");
    renderSimRingingStage(card);
  }

  function renderSimRingingStage(card) {
    stopAllAudio();
    const stage = document.getElementById("sim-stage-container");
    stage.innerHTML = `
      <div class="sim-call-card">
        <div class="sim-caller-avatar" aria-hidden="true">${PHONE_ICON_SVG}</div>
        <div class="sim-caller-label">Thẻ số ${card.id} · Cuộc gọi giả lập</div>
        <h2 class="sim-caller-name">${escapeHtml(card.callerName)}</h2>
        <p class="sim-caller-phone">${escapeHtml(card.callerPhone)}</p>
        <p class="sim-prompt-note">Bấm nút xanh để nghe thử xem kẻ gian thường nói gì:</p>
        <div class="sim-btn-row">
          <button type="button" class="sim-btn sim-btn--answer" id="btn-sim-answer">${PHONE_ICON_SVG} Nghe thử</button>
          <button type="button" class="sim-btn sim-btn--hangup" id="btn-sim-hangup">Tắt máy</button>
        </div>
      </div>
    `;

    playTone("ring");
    state.ringInterval = setInterval(() => playTone("ring"), 1800);

    document.getElementById("btn-sim-answer").addEventListener("click", () => renderSimActiveCallStage(card));
    document.getElementById("btn-sim-hangup").addEventListener("click", () => {
      stopAllAudio();
      markCardDone(card.id);
      renderCardAnswerBack(card, true, "Tắt máy ngay khi thấy số lạ gọi dọa nạt là cách xử lý rất an toàn ông bà nhé.");
    });
  }

  function playCardAudioOrTTS(card) {
    stopAllAudio();
    if (!window.ANTAM_DATA.useCustomMp3) {
      speakVietnamese(card.script, 0.94);
      return;
    }
    const audio = new Audio(card.audioFile);
    state.currentAudioEl = audio;
    audio.onerror = () => {
      state.currentAudioEl = null;
      speakVietnamese(card.script, 0.94);
    };
    const p = audio.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        state.currentAudioEl = null;
        speakVietnamese(card.script, 0.94);
      });
    }
  }

  function renderSimActiveCallStage(card) {
    playCardAudioOrTTS(card);
    const stage = document.getElementById("sim-stage-container");

    const choices = Math.random() > 0.5
      ? [{ text: card.rightChoice, isRight: true }, { text: card.wrongChoice, isRight: false }]
      : [{ text: card.wrongChoice, isRight: false }, { text: card.rightChoice, isRight: true }];

    stage.innerHTML = `
      <div class="sim-call-card">
        <div class="sim-caller-label">Đang phát đoạn thoại tập thử · Thẻ ${card.id}</div>
        <h2 class="sim-caller-name" style="font-size:1.22rem;">${escapeHtml(card.callerName)}</h2>
        <div class="sim-script-bubble">“${escapeHtml(card.script)}”</div>
        <div class="sim-btn-row">
          <button type="button" class="sim-btn sim-btn--full" id="btn-sim-replay">Nghe lại đoạn thoại</button>
        </div>
      </div>

      <div class="panel">
        <h3 class="panel-heading" style="font-size:1.18rem; margin-bottom:12px;">Gặp chuyện này thật thì ông bà làm thế nào?</h3>
        ${choices
          .map(
            (ch, idx) => `
          <button type="button" class="choice-btn" data-right="${ch.isRight ? "1" : "0"}">
            ${idx === 0 ? "Cách 1:" : "Cách 2:"} ${escapeHtml(ch.text)}
          </button>
        `
          )
          .join("")}
      </div>
    `;

    document.getElementById("btn-sim-replay").addEventListener("click", () => playCardAudioOrTTS(card));
    stage.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopAllAudio();
        const isRight = btn.getAttribute("data-right") === "1";
        markCardDone(card.id);
        renderCardAnswerBack(
          card,
          isRight,
          isRight
            ? "Đúng rồi ông bà ơi! Xử lý như vậy là an toàn, kẻ gian không lừa được đâu."
            : "Khoan đã ông bà ơi, làm cách đó dễ bị mắc bẫy lắm. May mà mình đang tập thử thôi, ông bà xem 3 điểm đáng ngờ dưới đây nhé."
        );
      });
    });
  }

  function renderCardAnswerBack(card, isRight, feedbackText) {
    playTone(isRight ? "safe" : "danger");
    speakVietnamese(feedbackText + " Ông bà có thể nói thẳng: " + card.safeReply, 0.9);

    const nextNum = card.core
      ? (parseInt(card.id, 10) % window.ANTAM_DATA.coreCardCount) + 1
      : (parseInt(card.id, 10) % window.ANTAM_DATA.cards.length) + 1;
    const nextId = String(nextNum).padStart(2, "0");

    const stage = document.getElementById("sim-stage-container");
    stage.innerHTML = `
      <div class="panel">
        <div class="result-alert ${isRight ? "result-alert--safe" : "result-alert--danger"}" style="margin-top:0; margin-bottom:18px;">
          <span class="result-badge">${isRight ? "Xử lý an toàn" : "Cẩn thận mắc bẫy"}</span>
          <h3 class="result-title">${escapeHtml(card.title)}</h3>
          <p class="result-text" style="margin-bottom:0;">${escapeHtml(feedbackText)}</p>
        </div>

        <h3 class="panel-heading" style="font-size:1.12rem; color:var(--crimson-deep); margin-bottom:10px;">3 điểm đáng ngờ (Mặt sau thẻ ${card.id}):</h3>
        <ul class="red-flag-list">
          ${card.redFlags.map((flag, i) => `<li>${i + 1}. ${escapeHtml(flag)}</li>`).join("")}
        </ul>

        <div class="safe-script-box">
          <strong>Câu nói thẳng rồi tắt máy:</strong>
          <p>“${escapeHtml(card.safeReply)}”</p>
        </div>

        <div class="result-actions">
          <button type="button" class="soft-btn" id="btn-speak-reply">Nghe câu mẫu</button>
          <button type="button" class="soft-btn soft-btn--dark" id="btn-next-card">
            Tập tiếp Thẻ ${nextId}
          </button>
          <button type="button" class="soft-btn" id="btn-back-home-from-card">Về trang chính</button>
        </div>
      </div>
    `;

    document.getElementById("btn-speak-reply").addEventListener("click", () => speakVietnamese(card.safeReply, 0.88));
    document.getElementById("btn-next-card").addEventListener("click", () => openPracticeCard(nextId));
    document.getElementById("btn-back-home-from-card").addEventListener("click", () => showView("home"));
  }

  // ========================================================================
  // MÀN HÌNH 7: CÀI ĐẶT & SINH LINK NẠP THẺ NFC (GÓI 10 THẺ/BỘ)
  // ========================================================================
  function getBaseUrl() {
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      return window.location.origin + window.location.pathname;
    }
    return "https://phanphuongtinhoc3815-arch.github.io/an-tam-cham/";
  }

  // Link Thẻ Chạm giống nhau cho mọi gia đình, KHÔNG chứa số điện thoại hay mật khẩu.
  // Mất thẻ cũng không lộ thông tin; nhóm nạp sẵn hàng loạt và khóa thẻ được.
  function buildPersonalizedNfcUrl() {
    return getBaseUrl();
  }
  function renderSetupView() {
    const c = state.config;
    document.getElementById("input-elder-name").value = c.elderName || "";
    document.getElementById("input-c1-name").value = c.c1Name || "";
    document.getElementById("input-c1-phone").value = c.c1Phone || "";
    document.getElementById("input-c2-name").value = c.c2Name || "";
    document.getElementById("input-c2-phone").value = c.c2Phone || "";
    document.getElementById("input-secret-q").value = c.secretQ || "";
    document.getElementById("input-secret-a").value = c.secretA || "";
    document.getElementById("input-guard").value = "";
    document.getElementById("guard-group").hidden = !hasPrimaryPhone();

    const suggWrap = document.getElementById("secret-suggestion-pills");
    suggWrap.innerHTML = window.ANTAM_DATA.secretSuggestions
      .map(
        (item, i) => `
      <button type="button" class="quick-pill" data-sugg-idx="${i}" style="font-size:0.86rem;">
        ${escapeHtml(item.q)}
      </button>
    `
      )
      .join("");
    suggWrap.querySelectorAll(".quick-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = window.ANTAM_DATA.secretSuggestions[Number(btn.getAttribute("data-sugg-idx"))];
        document.getElementById("input-secret-q").value = item.q;
        const ans = document.getElementById("input-secret-a");
        ans.value = "";
        ans.focus();
      });
    });

    updateGeneratedNfcLinks();
  }

  function renderLinkRows(cards, base) {
    return cards
      .map((card) => {
        const cardUrl = `${base}?card=${card.id}`;
        return `
          <div class="nfc-link-row">
            <div style="min-width:0; flex:1;">
              <strong>Thẻ ${card.id}:</strong> ${escapeHtml(card.title)}<br />
              <span class="nfc-link-url">${escapeHtml(cardUrl)}</span>
            </div>
            <button type="button" class="soft-btn btn-copy-card-link" data-url="${escapeHtml(cardUrl)}" style="min-width:60px; font-size:0.86rem;">Chép</button>
          </div>
        `;
      })
      .join("");
  }

  function updateGeneratedNfcLinks() {
    const homeUrl = buildPersonalizedNfcUrl();
    const byteLen = new Blob([homeUrl]).size;
    document.getElementById("generated-home-nfc-url").textContent = homeUrl;
    document.getElementById("nfc-byte-count").textContent = `${byteLen} / 504 byte, không chứa thông tin cá nhân`;

    const base = getBaseUrl();
    const coreCards = window.ANTAM_DATA.cards.filter((c) => c.core);
    const extraCards = window.ANTAM_DATA.cards.filter((c) => !c.core);

    document.getElementById("generated-core-nfc-list").innerHTML = renderLinkRows(coreCards, base);
    document.getElementById("generated-extra-nfc-list").innerHTML = renderLinkRows(extraCards, base);

    document.querySelectorAll(".btn-copy-card-link").forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.getAttribute("data-url")));
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast("Đã chép đường link"));
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast("Đã chép đường link");
    }
  }

  function bindEvents() {
    document.getElementById("btn-home-logo").addEventListener("click", () => showView("home"));

    document.getElementById("btn-font-toggle").addEventListener("click", () => {
      state.fontLarge = !state.fontLarge;
      try {
        localStorage.setItem(FONT_KEY, state.fontLarge ? "1" : "0");
      } catch (e) {}
      applyFontScale();
      showToast(state.fontLarge ? "Đã bật chế độ chữ to" : "Đã về cỡ chữ vừa");
    });

    document.querySelectorAll(".bottom-tab").forEach((tab) => {
      tab.addEventListener("click", () => showView(tab.getAttribute("data-tab")));
    });

    document.getElementById("btn-open-call").addEventListener("click", () => showView("call"));
    document.getElementById("btn-open-voice").addEventListener("click", () => showView("voice"));
    document.getElementById("btn-open-quiz").addEventListener("click", () => showView("quiz"));
    document.getElementById("btn-home-cards-banner").addEventListener("click", () => showView("cards"));
    document.getElementById("btn-exit-sim").addEventListener("click", () => showView("cards"));

    document.querySelectorAll("[data-go]").forEach((el) => {
      el.addEventListener("click", () => showView(el.getAttribute("data-go")));
    });

    document.getElementById("btn-toggle-secret").addEventListener("click", () => {
      if (!hasSecret()) return;
      state.secretVisible = !state.secretVisible;
      document.getElementById("display-secret-a").textContent = state.secretVisible
        ? `Đáp án: ${state.config.secretA}`
        : "Đáp án: ••••••";
      document.getElementById("btn-toggle-secret").textContent = state.secretVisible ? "Ẩn đáp án" : "Xem đáp án";
    });
    document.getElementById("btn-speak-secret").addEventListener("click", () => {
      // Chỉ đọc câu hỏi, KHÔNG đọc đáp án: nếu đang bật loa ngoài, kẻ gian sẽ nghe được
      speakVietnamese(
        `Ông bà hỏi người gọi câu này: ${state.config.secretQ}. Người kia phải tự nói đúng đáp án. Ai không trả lời đúng thì tắt máy ngay ông bà nhé.`,
        0.88
      );
    });

    document.getElementById("btn-mic-toggle").addEventListener("click", toggleSpeechRecognition);
    document.getElementById("btn-voice-analyze").addEventListener("click", () => {
      analyzeText(document.getElementById("voice-text-input").value);
    });
    document.getElementById("voice-text-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        analyzeText(e.target.value);
      }
    });
    document.querySelectorAll("#quick-prompts-wrap .quick-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const phrase = pill.getAttribute("data-phrase");
        document.getElementById("voice-text-input").value = phrase;
        analyzeText(phrase);
      });
    });

    document.querySelectorAll("#card-group-tabs .group-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("#card-group-tabs .group-tab").forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        state.activeGroupFilter = tab.getAttribute("data-group");
        renderCardsLibrary();
      });
    });

    document.getElementById("setup-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const newC1 = sanitizePhone(document.getElementById("input-c1-phone").value);
      const newC2 = sanitizePhone(document.getElementById("input-c2-phone").value);
      const oldC1 = sanitizePhone(state.config.c1Phone);
      const oldC2 = sanitizePhone(state.config.c2Phone);
      if (oldC1.length >= 8 && (newC1 !== oldC1 || newC2 !== oldC2)) {
        const guard = sanitizePhone(document.getElementById("input-guard").value);
        if (guard !== oldC1.slice(-4)) {
          showToast("Muốn đổi số thì nhập đúng 4 số cuối của số người thân 1 đang lưu");
          document.getElementById("input-guard").focus();
          return;
        }
      }
      const secretA = document.getElementById("input-secret-a").value.trim();
      const secretQ = document.getElementById("input-secret-q").value.trim();
      if (!secretQ || !secretA) {
        showToast("Con cháu đặt câu hỏi và đáp án mật khẩu nhà mình nhé");
        return;
      }
      state.config = {
        elderName: document.getElementById("input-elder-name").value.trim() || "Ông Bà",
        c1Name: document.getElementById("input-c1-name").value.trim(),
        c1Phone: document.getElementById("input-c1-phone").value.trim(),
        c2Name: document.getElementById("input-c2-name").value.trim(),
        c2Phone: document.getElementById("input-c2-phone").value.trim(),
        secretQ,
        secretA
      };
      saveConfig();
      state.linkWarning = false;
      document.getElementById("guard-group").hidden = !hasPrimaryPhone();
      document.getElementById("input-guard").value = "";
      updateGeneratedNfcLinks();
      showToast("Đã lưu số điện thoại và mật khẩu");
    });

    document.getElementById("btn-copy-home-url").addEventListener("click", () => {
      copyText(document.getElementById("generated-home-nfc-url").textContent);
    });
  }

  function init() {
    loadState();
    applyFontScale();
    bindEvents();
    renderHome();
    if ("speechSynthesis" in window) window.speechSynthesis.getVoices();

    const params = new URLSearchParams(window.location.search);
    const cardParam = params.get("card");
    const modeParam = params.get("mode");
    const validModes = ["setup", "cards", "call", "voice", "quiz"];
    if (cardParam) openPracticeCard(cardParam);
    else if (validModes.includes(modeParam)) showView(modeParam);
    else showView("home");
  }

  document.addEventListener("DOMContentLoaded", init);

  // Lưu sẵn trang để mở được khi mất mạng (chỉ chạy khi trang đã đưa lên https)
  if ("serviceWorker" in navigator && window.location.protocol === "https:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }
})();
