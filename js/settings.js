/* ==========================================================================
   Unknown — Settings page
   Handles language cards, theme selection, sound + desktop notification
   toggles, and resetting local preferences. All preferences are stored in
   localStorage on the visitor's device; nothing is sent to the server.
   ========================================================================== */
(function () {
  "use strict";

  var I18n = window.UnknownI18n;
  var UI = window.UnknownUI || {};
  var doc = document;
  var root = doc.documentElement;

  var KEYS = {
    lang: "unknown.lang",
    theme: "unknown.theme",
    sound: "unknown.sound",
    notifications: "unknown.notifications"
  };
  var THEMES = ["obsidian", "midnight", "violet"];
  var DEFAULT_THEME = "obsidian";

  var el = {};

  function $(selector, scope) {
    return (scope || doc).querySelector(selector);
  }

  function $$(selector, scope) {
    return Array.prototype.slice.call((scope || doc).querySelectorAll(selector));
  }

  function t(key, vars) {
    return I18n ? I18n.t(key, vars) : key;
  }

  function toast(message, type) {
    if (UI.toast) UI.toast(message, type || "info", 2600);
  }

  function read(key, fallback) {
    try {
      var value = window.localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      /* Storage may be blocked; the UI still reflects the choice. */
    }
  }

  function remove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      /* Ignore. */
    }
  }

  /* ------------------------------------------------------------------ Sound */

  var audioCtx = null;

  function playTone() {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var now = audioCtx.currentTime;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    } catch (error) {
      /* Audio is a nice-to-have; never break settings because of it. */
    }
  }

  /* --------------------------------------------------------------- Language */

  function currentLang() {
    return I18n ? I18n.getLanguage() : "en";
  }

  function syncLanguageCards() {
    var lang = currentLang();
    $$("[data-settings-lang]").forEach(function (card) {
      var active = card.getAttribute("data-settings-lang") === lang;
      card.classList.toggle("is-selected", active);
      card.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function bindLanguage() {
    $$("[data-settings-lang]").forEach(function (card) {
      card.addEventListener("click", function () {
        var lang = card.getAttribute("data-settings-lang");
        if (!I18n || lang === currentLang()) {
          syncLanguageCards();
          return;
        }
        I18n.setLanguage(lang);
        root.classList.add("has-language");
        syncLanguageCards();
        toast(t("toast.language_saved"), "success");
      });
    });
  }

  /* ------------------------------------------------------------------ Theme */

  function applyTheme(theme, persist) {
    var value = THEMES.indexOf(theme) === -1 ? DEFAULT_THEME : theme;
    root.setAttribute("data-theme", value);
    if (persist) write(KEYS.theme, value);
    $$("[data-theme-value]").forEach(function (option) {
      var active = option.getAttribute("data-theme-value") === value;
      option.classList.toggle("is-selected", active);
      option.setAttribute("aria-pressed", active ? "true" : "false");
    });
    return value;
  }

  function bindTheme() {
    $$("[data-theme-value]").forEach(function (option) {
      option.addEventListener("click", function () {
        var value = option.getAttribute("data-theme-value");
        if (root.getAttribute("data-theme") === value) return;
        applyTheme(value, true);
        toast(t("toast.settings_saved"), "success");
      });
    });
  }

  /* ------------------------------------------------------------------ Sound */

  function syncSound() {
    if (!el.sound) return;
    el.sound.checked = read(KEYS.sound, "1") !== "0";
  }

  function bindSound() {
    if (!el.sound) return;
    el.sound.addEventListener("change", function () {
      var on = el.sound.checked;
      write(KEYS.sound, on ? "1" : "0");
      if (on) {
        playTone();
        toast(t("toast.sound_on"), "success");
      } else {
        toast(t("toast.sound_off"), "info");
      }
    });
  }

  /* ---------------------------------------------------------- Notifications */

  function notificationsSupported() {
    return typeof window.Notification !== "undefined";
  }

  function permission() {
    if (!notificationsSupported()) return "unsupported";
    return window.Notification.permission;
  }

  function syncNotifications() {
    if (!el.notif) return;
    var supported = notificationsSupported();
    var perm = permission();
    var enabled = read(KEYS.notifications, "0") === "1";

    if (!supported) {
      el.notif.checked = false;
      el.notif.disabled = true;
    } else if (perm === "denied") {
      el.notif.checked = false;
      el.notif.disabled = true;
    } else {
      el.notif.disabled = false;
      el.notif.checked = enabled && perm === "granted";
    }

    if (el.desktopStatus) {
      var key = "settings.desktop_desc";
      if (!supported) key = "settings.desktop_unsupported";
      else if (perm === "denied") key = "settings.desktop_denied";
      else if (perm === "granted" && enabled) key = "settings.desktop_granted";
      el.desktopStatus.setAttribute("data-i18n", key);
      el.desktopStatus.textContent = t(key);
    }
  }

  function bindNotifications() {
    if (!el.notif) return;

    el.notif.addEventListener("change", function () {
      var wantOn = el.notif.checked;

      if (!wantOn) {
        write(KEYS.notifications, "0");
        syncNotifications();
        toast(t("toast.notifications_off"), "info");
        return;
      }

      if (!notificationsSupported()) {
        el.notif.checked = false;
        syncNotifications();
        toast(t("toast.permission_denied"), "error");
        return;
      }

      var perm = permission();
      if (perm === "granted") {
        write(KEYS.notifications, "1");
        syncNotifications();
        toast(t("toast.notifications_on"), "success");
        return;
      }

      if (perm === "denied") {
        el.notif.checked = false;
        syncNotifications();
        toast(t("toast.permission_denied"), "error");
        return;
      }

      /* Permission is "default": ask the browser. */
      el.notif.disabled = true;
      var finish = function (result) {
        el.notif.disabled = false;
        if (result === "granted") {
          write(KEYS.notifications, "1");
          syncNotifications();
          toast(t("toast.notifications_on"), "success");
        } else {
          write(KEYS.notifications, "0");
          el.notif.checked = false;
          syncNotifications();
          toast(t("toast.permission_denied"), "error");
        }
      };

      try {
        var request = window.Notification.requestPermission(finish);
        if (request && typeof request.then === "function") {
          request.then(finish).catch(function () {
            finish("denied");
          });
        }
      } catch (error) {
        finish("denied");
      }
    });
  }

  /* ------------------------------------------------------------------ Reset */

  function resetPreferences() {
    if (I18n) I18n.setLanguage("en");
    root.classList.add("has-language");
    applyTheme(DEFAULT_THEME, true);
    write(KEYS.sound, "1");
    write(KEYS.notifications, "0");
    syncLanguageCards();
    syncSound();
    syncNotifications();
    if (UI.closeAllModals) UI.closeAllModals();
    toast(t("toast.reset_done"), "success");
  }

  function bindReset() {
    if (el.resetBtn) {
      el.resetBtn.addEventListener("click", function () {
        if (UI.openModal) UI.openModal("resetModal");
      });
    }
    if (el.confirmReset) {
      el.confirmReset.addEventListener("click", resetPreferences);
    }
  }

  /* ------------------------------------------------------------------- Init */

  function cacheElements() {
    el.sound = $("#soundToggle");
    el.notif = $("#notifToggle");
    el.desktopStatus = $("#desktopStatus");
    el.resetBtn = $("#resetBtn");
    el.confirmReset = $("#confirmResetBtn");
  }

  function init() {
    cacheElements();
    bindLanguage();
    bindTheme();
    bindSound();
    bindNotifications();
    bindReset();

    syncLanguageCards();
    syncSound();
    syncNotifications();

    /* Keep the language cards in sync when the header switcher changes language. */
    window.addEventListener("unknown:languagechange", function () {
      syncLanguageCards();
      syncNotifications();
    });

    /* Re-check notification permission when returning to the tab (the visitor
       may have changed it in browser settings). */
    doc.addEventListener("visibilitychange", function () {
      if (!doc.hidden) syncNotifications();
    });
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
