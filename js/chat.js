/* ==========================================================================
   Unknown Chat — chat client
   Real Socket.IO connection, server-authoritative matchmaking, message
   rendering with textContent only, typing indicator, skip/end/report.
   ========================================================================== */
(function () {
  "use strict";

  var I18n = window.UnknownI18n;
  var UI = window.UnknownUI;
  var doc = document;
  var BACKEND_URL = (window.UNKNOWN_BACKEND_URL || "").replace(/\/$/, "");

  var TOKEN_KEY = "unknown.token";
  var MAX_LENGTH = 1000;

  var socket = null;
  var token = null;
  var state = "connecting"; // connecting | idle | searching | chatting | ended
  var roomId = null;
  var partnerNumber = null;
  var messageCount = 0;
  var typingTimer = null;
  var partnerTypingTimer = null;
  var lastTypingSent = 0;
  var isComposing = false;
  var hasConnectedOnce = false;

  function $(id) { return doc.getElementById(id); }
  function t(key, vars) { return I18n ? I18n.t(key, vars) : key; }

  var el = {};

  function cacheElements() {
    el.empty = $("stateEmpty");
    el.searching = $("stateSearching");
    el.active = $("stateActive");
    el.ended = $("stateEnded");
    el.peerName = $("peerName");
    el.peerStatus = $("peerStatus");
    el.peerDot = $("peerDot");
    el.peerAvatar = $("peerAvatar");
    el.skipBtn = $("skipBtn");
    el.endBtn = $("endBtn");
    el.reportBtn = $("reportBtn");
    el.banner = $("connectionBanner");
    el.messages = $("messages");
    el.typingRow = $("typingRow");
    el.partnerBanner = $("partnerBanner");
    el.form = $("messageForm");
    el.input = $("messageInput");
    el.sendBtn = $("sendBtn");
    el.charCount = $("charCount");
    el.attachImageBtn = $("attachImageBtn");
    el.imageInput = $("imageInput");
    el.imagePreview = $("imagePreview");
    el.imagePreviewImg = $("imagePreviewImg");
    el.imagePreviewName = $("imagePreviewName");
    el.clearImageBtn = $("clearImageBtn");
    el.stickerToggleBtn = $("stickerToggleBtn");
    el.stickerPicker = $("stickerPicker");
    el.composerFeatureNote = $("composerFeatureNote");
    el.queueText = $("queueText");
    el.infoStatus = $("infoStatus");
    el.infoMessages = $("infoMessages");
    el.endedTitle = $("endedTitle");
    el.endedDesc = $("endedDesc");
    el.endedIcon = $("endedIcon");
    el.findBtn = $("findBtn");
    el.findNewBtn = $("findNewBtn");
    el.cancelSearchBtn = $("cancelSearchBtn");
    el.confirmSkipBtn = $("confirmSkipBtn");
    el.confirmEndBtn = $("confirmEndBtn");
    el.reportForm = $("reportForm");
    el.reportReason = $("reportReason");
    el.reportDetails = $("reportDetails");
    el.reportBlock = $("reportBlock");
    el.reportSubmitBtn = $("reportSubmitBtn");
    el.skipModal = $("skipModal");
    el.endModal = $("endModal");
    el.reportModal = $("reportModal");
  }

  /* ------------------------------------------------------------------ Sound */
  var audioContext = null;

  function soundEnabled() {
    return UI.storageGet("unknown.sound", "1") !== "0";
  }

  function playTone() {
    if (!soundEnabled()) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioContext) audioContext = new Ctx();
      if (audioContext.state === "suspended") audioContext.resume();
      var now = audioContext.currentTime;
      var osc = audioContext.createOscillator();
      var gain = audioContext.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.connect(gain);
      gain.connect(audioContext.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    } catch (error) {
      /* audio is a nice-to-have */
    }
  }

  function notify(title, body) {
    if (UI.storageGet("unknown.notifications", "0") !== "1") return;
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    if (!doc.hidden) return;
    try {
      new Notification(title, { body: body, icon: "/Unknown-Chat-/assets/icon-192.png", tag: "unknown-chat" });
    } catch (error) {
      /* ignore */
    }
  }

  /* ------------------------------------------------------------- Rendering */
  function scrollToBottom() {
    if (!el.messages) return;
    window.requestAnimationFrame(function () {
      el.messages.scrollTop = el.messages.scrollHeight;
    });
  }

  function appendMessage(data) {
    var row = doc.createElement("div");
    row.className = "msg " + (data.self ? "self" : "stranger");

    var bubble = doc.createElement("div");
    bubble.className = "msg-bubble";
    bubble.textContent = data.text; // never innerHTML: messages are plain text

    var time = doc.createElement("span");
    time.className = "msg-time";
    time.textContent = I18n.formatTime(data.ts ? data.ts * 1000 : Date.now());

    row.appendChild(bubble);
    row.appendChild(time);
    el.messages.appendChild(row);

    messageCount += 1;
    if (el.infoMessages) el.infoMessages.textContent = I18n.formatNumber(messageCount);
    scrollToBottom();
  }

  function appendSystemNote(key, vars) {
    var note = doc.createElement("div");
    note.className = "system-note";
    note.setAttribute("data-note-key", key);
    if (vars && vars.number) note.setAttribute("data-note-number", vars.number);
    note.textContent = t(key, vars);
    el.messages.appendChild(note);
    scrollToBottom();
  }

  function refreshSystemNotes() {
    if (!el.messages) return;
    Array.prototype.forEach.call(el.messages.querySelectorAll("[data-note-key]"), function (note) {
      var key = note.getAttribute("data-note-key");
      var number = note.getAttribute("data-note-number");
      note.textContent = t(key, number ? { number: number } : undefined);
    });
  }

  function clearMessages() {
    if (el.messages) el.messages.textContent = "";
    messageCount = 0;
    if (el.infoMessages) el.infoMessages.textContent = "0";
    hideTyping();
  }

  function setTypingVisible(visible) {
    if (el.typingRow) el.typingRow.hidden = !visible;
  }

  function hideTyping() {
    window.clearTimeout(partnerTypingTimer);
    partnerTypingTimer = null;
    setTypingVisible(false);
  }

  function showPartnerTyping() {
    setTypingVisible(true);
    scrollToBottom();
    window.clearTimeout(partnerTypingTimer);
    partnerTypingTimer = window.setTimeout(hideTyping, 4000);
  }

  function setPeerStatus(textKey, dotClass, isWaiting) {
    if (el.peerStatus) el.peerStatus.textContent = t(textKey);
    if (el.peerDot) el.peerDot.className = "status-dot" + (dotClass ? " " + dotClass : "");
    if (el.peerAvatar) el.peerAvatar.classList.toggle("is-waiting", !!isWaiting);
  }

  function setInfoStatus(textKey) {
    if (el.infoStatus) el.infoStatus.textContent = t(textKey);
  }

  function showView(name) {
    if (el.empty) el.empty.hidden = name !== "empty";
    if (el.searching) el.searching.hidden = name !== "searching";
    if (el.active) el.active.hidden = name !== "active";
    if (el.ended) el.ended.hidden = name !== "ended";
  }

  function setActionButtons(visible) {
    [el.skipBtn, el.endBtn, el.reportBtn].forEach(function (button) {
      if (button) button.hidden = !visible;
    });
  }

  /* ----------------------------------------------------------- State changes */
  function showEmpty() {
    state = "idle";
    roomId = null;
    partnerNumber = null;
    setActionButtons(false);
    showView("empty");
    setPeerStatus("chat.status_idle", "", true);
    if (el.peerName) el.peerName.textContent = t("chat.ready");
    setInfoStatus("chat.status_idle");
    if (el.partnerBanner) el.partnerBanner.hidden = true;
    hideTyping();
  }

  function setSearching(position, waiting) {
    state = "searching";
    roomId = null;
    partnerNumber = null;
    setActionButtons(false);
    showView("searching");
    setPeerStatus("chat.status_searching", "reconnecting", true);
    if (el.peerName) el.peerName.textContent = t("chat.waiting_name");
    setInfoStatus("chat.status_searching");
    if (el.partnerBanner) el.partnerBanner.hidden = true;
    hideTyping();
    updateQueueText(position, waiting);
  }

  function updateQueueText(position, waiting) {
    if (!el.queueText) return;
    if (position && position > 0) {
      el.queueText.textContent = t("chat.searching_position", { position: I18n.formatNumber(position) });
    } else if (typeof waiting === "number") {
      el.queueText.textContent = t("chat.searching_online", { count: I18n.formatNumber(waiting) });
    } else {
      el.queueText.textContent = t("chat.searching_desc");
    }
  }

  function setChatting(newRoomId, number, history) {
    state = "chatting";
    roomId = newRoomId;
    partnerNumber = number;
    clearMessages();
    showView("active");
    setActionButtons(true);
    if (el.peerName) el.peerName.textContent = t("chat.stranger", { number: number });
    setPeerStatus("chat.online", "online", false);
    if (el.peerAvatar) el.peerAvatar.textContent = "#";
    setInfoStatus("chat.status_chatting");
    if (el.partnerBanner) el.partnerBanner.hidden = true;

    if (Array.isArray(history) && history.length) {
      history.forEach(function (message) {
        appendMessage({ text: message.text, ts: message.ts, self: !!message.self });
      });
    } else {
      appendSystemNote("chat.system_matched", { number: number });
    }

    if (el.input) {
      el.input.value = "";
      autoSize();
      updateCharCount();
      window.setTimeout(function () { el.input.focus(); }, 120);
    }
  }

  var ENDED_MAP = {
    skipped: ["chat.ended_title_skipped", "chat.ended_skipped"],
    left: ["chat.ended_title_left", "chat.ended_left"],
    disconnected: ["chat.ended_title_disconnected", "chat.ended_disconnected"],
    you_left: ["chat.ended_title_you_left", "chat.ended_you_left"],
    blocked: ["chat.ended_title_blocked", "chat.ended_blocked"]
  };

  var lastEndedReason = "generic";

  function showEnded(reason) {
    lastEndedReason = reason || "generic";
    state = "ended";
    roomId = null;
    partnerNumber = null;
    setActionButtons(false);
    showView("ended");
    setPeerStatus("chat.status_ended", "", true);
    if (el.peerName) el.peerName.textContent = t("chat.ready");
    setInfoStatus("chat.status_ended");
    if (el.partnerBanner) el.partnerBanner.hidden = true;
    hideTyping();
    renderEndedText();
  }

  function renderEndedText() {
    var pair = ENDED_MAP[lastEndedReason] || ["chat.ended_title_generic", "chat.ended_generic"];
    if (el.endedTitle) el.endedTitle.textContent = t(pair[0]);
    if (el.endedDesc) el.endedDesc.textContent = t(pair[1]);
  }

  function refreshLabels() {
    if (state === "chatting" && partnerNumber) {
      if (el.peerName) el.peerName.textContent = t("chat.stranger", { number: partnerNumber });
      setPeerStatus("chat.online", "online", false);
      refreshSystemNotes();
    } else if (state === "searching") {
      if (el.peerName) el.peerName.textContent = t("chat.waiting_name");
      setPeerStatus("chat.status_searching", "reconnecting", true);
    } else if (state === "ended") {
      renderEndedText();
    } else {
      if (el.peerName) el.peerName.textContent = t("chat.ready");
      setPeerStatus("chat.status_idle", "", true);
    }
    updateCharCount();
    if (el.infoMessages) el.infoMessages.textContent = I18n.formatNumber(messageCount);
  }

  /* ------------------------------------------------------------- Composer UI */
  function autoSize() {
    if (!el.input) return;
    el.input.style.height = "auto";
    el.input.style.height = Math.min(el.input.scrollHeight, 120) + "px";
  }

  function updateCharCount() {
    if (!el.charCount || !el.input) return;
    el.charCount.textContent = t("chat.char_count", {
      count: I18n.formatNumber(el.input.value.length),
      max: I18n.formatNumber(MAX_LENGTH)
    });
  }

  function emitTyping(isTyping) {
    if (!socket || !socket.connected || state !== "chatting") return;
    socket.emit("chat:typing", { isTyping: isTyping }, function () {});
  }

  function handleInput() {
    autoSize();
    updateCharCount();
    if (state !== "chatting") return;
    var now = Date.now();
    if (el.input.value.trim().length && now - lastTypingSent > 1500) {
      lastTypingSent = now;
      emitTyping(true);
    }
    window.clearTimeout(typingTimer);
    typingTimer = window.setTimeout(function () {
      lastTypingSent = 0;
      emitTyping(false);
    }, 2400);
  }

  function showError(code, extra) {
    var map = {
      rate_limited: function () {
        return t("chat.rate_limited", { seconds: Math.ceil((extra && extra.retry_after) || 3) });
      },
      message_too_long: function () {
        return t("chat.message_too_long", { max: (extra && extra.max) || MAX_LENGTH });
      },
      empty_message: function () { return t("chat.empty_message"); },
      not_connected: function () { return t("chat.not_connected"); },
      not_in_chat: function () { return t("chat.not_in_chat"); },
      no_partner: function () { return t("chat.no_partner"); },
      already_chatting: function () { return t("chat.already_chatting"); },
      invalid_reason: function () { return t("chat.invalid_reason"); },
      invalid_input: function () { return t("chat.invalid_input"); }
    };
    var message = map[code] ? map[code]() : t("chat.server_error");
    UI.toast(message, "error");
  }

  function sendMessage() {
    if (!el.input) return;
    var text = el.input.value.trim();
    if (!text) return;
    if (state !== "chatting") return;

    var clientId = "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    el.input.value = "";
    autoSize();
    updateCharCount();
    window.clearTimeout(typingTimer);
    lastTypingSent = 0;
    emitTyping(false);

    socket.emit("chat:message", { text: text, clientId: clientId }, function (response) {
      if (!response || !response.ok) {
        // Put the text back so nothing is lost.
        if (el.input && !el.input.value) {
          el.input.value = text;
          autoSize();
          updateCharCount();
        }
        if (response && response.error) showError(response.error, response);
      }
    });
  }

  function requestMatch() {
    if (!socket || !socket.connected) {
      UI.toast(t("chat.not_connected"), "error");
      return;
    }
    if (state === "searching" || state === "chatting") return;
    setSearching(0, null);
    socket.emit("queue:join", {}, function (response) {
      if (!response || !response.ok) {
        showEmpty();
        if (response && response.error) showError(response.error, response);
      }
    });
  }

  function cancelSearch() {
    if (!socket) return;
    socket.emit("queue:leave", {}, function (response) {
      if (response && response.ok) {
        showEmpty();
        UI.toast(t("chat.left_toast"), "info", 2400);
      }
    });
  }

  /* --------------------------------------------------------------- Socket.IO */
  function connect() {
    if (typeof window.io !== "function") {
      UI.toast(t("chat.server_error"), "error");
      return;
    }

    socket = window.io(BACKEND_URL, {
      auth: function (cb) {
        cb({ token: token, lang: I18n.getLanguage() });
      },
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 700,
      reconnectionDelayMax: 5000,
      timeout: 15000
    });

    socket.on("connect", function () {
      if (el.banner) el.banner.hidden = true;
      if (hasConnectedOnce) UI.toast(t("chat.connection_restored"), "success", 2400);
      hasConnectedOnce = true;
    });

    socket.on("disconnect", function () {
      if (el.banner) el.banner.hidden = false;
    });

    socket.on("connect_error", function () {
      if (el.banner) el.banner.hidden = false;
    });

    socket.on("session:ready", function (payload) {
      if (!payload) return;
      if (payload.token) {
        token = payload.token;
        try { window.sessionStorage.setItem(TOKEN_KEY, token); } catch (error) { /* ignore */ }
      }
      if (payload.limits && payload.limits.message) {
        MAX_LENGTH = Math.max(1, Number(payload.limits.message) * 100) || MAX_LENGTH;
      }
      if (payload.state === "chatting" && payload.room_id) {
        setChatting(payload.room_id, payload.partner ? payload.partner.number : "----", payload.history || []);
      } else if (payload.state === "waiting") {
        setSearching(payload.position || 0, payload.waiting);
      } else if (state === "chatting" || state === "searching") {
        // We were in a conversation but the room is gone (grace period expired).
        showEnded("disconnected");
      } else if (state === "connecting") {
        showEmpty();
      }
    });

    socket.on("match:searching", function (payload) {
      var data = payload || {};
      setSearching(data.position || 0, data.waiting);
    });

    socket.on("match:found", function (payload) {
      if (!payload) return;
      setChatting(payload.room_id, payload.partner ? payload.partner.number : "----", []);
      UI.toast(t("chat.connected_toast"), "success", 2800);
      playTone();
    });

    socket.on("queue:left", function () {
      if (state === "searching") showEmpty();
    });

    socket.on("chat:message", function (payload) {
      if (!payload || state !== "chatting") return;
      appendMessage({ text: payload.text, ts: payload.ts, self: !!payload.self });
      if (!payload.self) {
        hideTyping();
        playTone();
        notify(t("brand.name"), payload.text.slice(0, 120));
      }
    });

    socket.on("chat:typing", function (payload) {
      if (state !== "chatting") return;
      if (payload && payload.isTyping) showPartnerTyping();
      else hideTyping();
    });

    socket.on("chat:ended", function (payload) {
      showEnded(payload && payload.reason ? payload.reason : "generic");
    });

    socket.on("partner:connection", function (payload) {
      if (state !== "chatting") return;
      var status = payload && payload.status;
      if (status === "reconnecting") {
        if (el.partnerBanner) el.partnerBanner.hidden = false;
        setPeerStatus("chat.reconnecting", "reconnecting", false);
      } else {
        if (el.partnerBanner) el.partnerBanner.hidden = true;
        setPeerStatus("chat.online", "online", false);
      }
    });

    socket.on("stats:update", function (payload) {
      if (state === "searching" && payload && typeof payload.online === "number") {
        updateQueueText(0, payload.online);
      }
    });

    socket.on("session:replaced", function () {
      UI.toast(t("chat.session_replaced"), "warning");
    });
  }

  /* ------------------------------------------------------------------- Bind */
  function bindEvents() {
    if (el.attachImageBtn && el.imageInput) {
      el.attachImageBtn.addEventListener("click", function () {
        if (state !== "chatting") return;
        el.imageInput.click();
      });
      el.imageInput.addEventListener("change", function () {
        var file = el.imageInput.files && el.imageInput.files[0];
        if (!file) return;
        if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type) || file.size > 5 * 1024 * 1024) {
          UI.toast(I18n.getLanguage() === "ar" ? "اختر صورة JPG أو PNG أو WEBP أو GIF بحجم أقل من 5MB." : "Choose a JPG, PNG, WEBP or GIF image under 5MB.", "warning");
          el.imageInput.value = "";
          return;
        }
        var previewUrl = URL.createObjectURL(file);
        if (el.imagePreviewImg) el.imagePreviewImg.src = previewUrl;
        if (el.imagePreviewName) el.imagePreviewName.textContent = file.name;
        if (el.imagePreview) el.imagePreview.hidden = false;
        UI.toast(I18n.getLanguage() === "ar" ? "معاينة الصورة جاهزة. إرسال الصور يحتاج تحديث الباك إند." : "Image preview ready. Sending images requires a backend update.", "info", 4000);
      });
    }
    if (el.clearImageBtn) el.clearImageBtn.addEventListener("click", function () {
      if (el.imagePreviewImg && el.imagePreviewImg.src.indexOf("blob:") === 0) URL.revokeObjectURL(el.imagePreviewImg.src);
      if (el.imagePreviewImg) el.imagePreviewImg.removeAttribute("src");
      if (el.imagePreview) el.imagePreview.hidden = true;
      if (el.imageInput) el.imageInput.value = "";
    });
    if (el.stickerToggleBtn && el.stickerPicker) {
      el.stickerToggleBtn.addEventListener("click", function () {
        if (state !== "chatting") return;
        el.stickerPicker.hidden = !el.stickerPicker.hidden;
      });
      el.stickerPicker.addEventListener("click", function (event) {
        var sticker = event.target.closest("[data-sticker]");
        if (!sticker || !el.input) return;
        el.input.value += sticker.getAttribute("data-sticker");
        el.input.dispatchEvent(new Event("input", { bubbles: true }));
        el.input.focus();
        el.stickerPicker.hidden = true;
        UI.toast(I18n.getLanguage() === "ar" ? "هذه رموز تعبيرية مؤقتاً؛ إرسال الملصقات يحتاج تحديث الباك إند." : "These are temporary emoji stickers; sticker delivery needs a backend update.", "info", 4000);
      });
    }
    if (el.findBtn) el.findBtn.addEventListener("click", requestMatch);
    if (el.findNewBtn) el.findNewBtn.addEventListener("click", requestMatch);
    if (el.cancelSearchBtn) el.cancelSearchBtn.addEventListener("click", cancelSearch);

    if (el.skipBtn) {
      el.skipBtn.addEventListener("click", function () {
        UI.openModal("skipModal");
      });
    }
    if (el.confirmSkipBtn) {
      el.confirmSkipBtn.addEventListener("click", function () {
        UI.closeModal(el.skipModal);
        socket.emit("chat:skip", {}, function (response) {
          if (response && !response.ok && response.error) showError(response.error, response);
        });
      });
    }

    if (el.endBtn) {
      el.endBtn.addEventListener("click", function () {
        UI.openModal("endModal");
      });
    }
    if (el.confirmEndBtn) {
      el.confirmEndBtn.addEventListener("click", function () {
        UI.closeModal(el.endModal);
        socket.emit("chat:end", {}, function (response) {
          if (response && !response.ok && response.error) showError(response.error, response);
        });
      });
    }

    if (el.reportBtn) {
      el.reportBtn.addEventListener("click", function () {
        if (el.reportReason) el.reportReason.value = "";
        if (el.reportDetails) el.reportDetails.value = "";
        if (el.reportBlock) el.reportBlock.checked = true;
        UI.openModal("reportModal");
      });
    }

    if (el.reportForm) {
      el.reportForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var reason = el.reportReason ? el.reportReason.value : "";
        if (!reason) {
          UI.toast(t("chat.report_required"), "warning");
          if (el.reportReason) el.reportReason.focus();
          return;
        }
        var details = el.reportDetails ? el.reportDetails.value.trim() : "";
        if (details.length > 500) {
          UI.toast(t("chat.report_details_too_long", { max: 500 }), "warning");
          return;
        }
        var block = !!(el.reportBlock && el.reportBlock.checked);
        if (el.reportSubmitBtn) el.reportSubmitBtn.disabled = true;
        socket.emit("chat:report", { reason: reason, details: details, block: block }, function (response) {
          if (el.reportSubmitBtn) el.reportSubmitBtn.disabled = false;
          if (response && response.ok) {
            UI.closeModal(el.reportModal);
            UI.toast(t(block ? "chat.report_blocked" : "chat.report_success"), "success");
          } else if (response && response.error) {
            showError(response.error, response);
          }
        });
      });
    }

    if (el.form) {
      el.form.addEventListener("submit", function (event) {
        event.preventDefault();
        sendMessage();
      });
    }

    if (el.input) {
      el.input.addEventListener("input", handleInput);
      el.input.addEventListener("compositionstart", function () { isComposing = true; });
      el.input.addEventListener("compositionend", function () { isComposing = false; });
      el.input.addEventListener("keydown", function (event) {
        if (event.key === "Enter" && !event.shiftKey && !isComposing) {
          event.preventDefault();
          sendMessage();
        }
      });
      el.input.addEventListener("blur", function () {
        if (lastTypingSent) {
          lastTypingSent = 0;
          window.clearTimeout(typingTimer);
          emitTyping(false);
        }
      });
    }

    window.addEventListener("unknown:languagechange", refreshLabels);

    doc.addEventListener("visibilitychange", function () {
      if (!doc.hidden && state === "chatting") scrollToBottom();
    });
  }

  function init() {
    cacheElements();
    bindEvents();

    try { token = window.sessionStorage.getItem(TOKEN_KEY); } catch (error) { token = null; }

    fetch(BACKEND_URL + "/api/config", { headers: { Accept: "application/json" }, cache: "no-store" })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (config) {
        if (config && config.maxMessageLength) {
          MAX_LENGTH = config.maxMessageLength;
          if (el.input) el.input.maxLength = MAX_LENGTH;
          updateCharCount();
        }
      })
      .catch(function () {});

    showEmpty();
    updateCharCount();
    connect();
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
