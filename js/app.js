/* ==========================================================================
   Unknown Chat — shared UI layer
   Loaded on every page: language gate, header, mobile nav, language switcher,
   reveal animations, toasts, modals, live stats and service worker.
   ========================================================================== */
(function () {
  "use strict";

  var I18n = window.UnknownI18n;
  var doc = document;
  var root = doc.documentElement;
  var BACKEND_URL = (window.UNKNOWN_BACKEND_URL || "").replace(/\\/$/, "");

  function $(selector, scope) {
    return (scope || doc).querySelector(selector);
  }

  function $$(selector, scope) {
    return Array.prototype.slice.call((scope || doc).querySelectorAll(selector));
  }

  function t(key, vars) {
    return I18n ? I18n.t(key, vars) : key;
  }

  function storageGet(key, fallback) {
    try {
      var value = window.localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      /* ignore */
    }
  }

  /* ------------------------------------------------------------------ Toasts */
  var TOAST_ICONS = {
    success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 8v5"/><path d="M12 17h.01"/></svg>',
    warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 11v5"/><path d="M12 8h.01"/></svg>'
  };

  function toast(message, type, timeout) {
    var stack = $("#toastStack");
    if (!stack || !message) return null;
    var kind = type || "info";
    var node = doc.createElement("div");
    node.className = "toast " + kind;
    node.setAttribute("role", kind === "error" ? "alert" : "status");

    var icon = doc.createElement("span");
    icon.className = "toast-icon";
    icon.innerHTML = TOAST_ICONS[kind] || TOAST_ICONS.info;

    var text = doc.createElement("span");
    text.className = "toast-message";
    text.textContent = message;

    var close = doc.createElement("button");
    close.className = "toast-close";
    close.type = "button";
    close.setAttribute("aria-label", t("common.close"));
    close.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

    node.appendChild(icon);
    node.appendChild(text);
    node.appendChild(close);
    stack.appendChild(node);

    var timer = null;
    function remove() {
      if (!node.parentNode) return;
      window.clearTimeout(timer);
      node.classList.add("is-leaving");
      window.setTimeout(function () {
        if (node.parentNode) node.parentNode.removeChild(node);
      }, 260);
    }
    close.addEventListener("click", remove);
    timer = window.setTimeout(remove, timeout || 4200);
    return node;
  }

  /* ------------------------------------------------------------------ Modals */
  function openModal(id) {
    var modal = doc.getElementById(id);
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    var focusable = modal.querySelector("select, textarea, input, button:not([data-modal-close])");
    if (focusable) window.setTimeout(function () { focusable.focus(); }, 60);
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  function closeAllModals() {
    $$(".modal-backdrop.is-open").forEach(closeModal);
  }

  function bindModals() {
    doc.addEventListener("click", function (event) {
      var target = event.target;
      if (!(target instanceof Element)) return;
      var closeTrigger = target.closest("[data-modal-close]");
      if (closeTrigger) {
        closeModal(closeTrigger.closest(".modal-backdrop"));
        return;
      }
      if (target.classList && target.classList.contains("modal-backdrop")) {
        closeModal(target);
      }
    });
    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeAllModals();
    });
  }

  /* -------------------------------------------------------------- Language UI */
  /* The homepage ships the language gate in its markup so it paints immediately.
     Every other page injects the same gate on a first visit (no stored language),
     so a visitor arriving directly at /chat or /settings still picks a language. */
  var GATE_TEMPLATE = [
    '<div class="language-gate" id="languageGate" role="dialog" aria-modal="true" aria-labelledby="gateTitle">',
    '  <div class="gate-card glass">',
    '    <div class="gate-brand">',
    '      <span class="brand">',
    '        <img class="brand-mark" src="/Unknown-Chat-/assets/logo-mark.svg" alt="" width="48" height="48">',
    '        <span class="brand-copy">',
    '          <span class="brand-name" data-i18n="brand.name">Unknown</span>',
    '          <span class="brand-tagline" data-i18n="brand.tagline">Talk to a stranger</span>',
    '        </span>',
    '      </span>',
    '    </div>',
    '    <span class="eyebrow"><span class="eyebrow-dot"></span><span data-i18n="lang.eyebrow">Welcome</span></span>',
    '    <h1 id="gateTitle" data-i18n="lang.choose_title">Choose your language</h1>',
    '    <p data-i18n="lang.choose_subtitle">Pick the language you want to use. You can change it at any time from the settings.</p>',
    '    <div class="lang-options">',
    '      <button class="lang-card" type="button" data-gate-lang="en">',
    '        <span class="lang-flag" aria-hidden="true">\uD83C\uDDEC\uD83C\uDDE7</span>',
    '        <span class="lang-info">',
    '          <strong>English</strong>',
    '          <small data-i18n="lang.english_native">Continue in English</small>',
    '        </span>',
    '        <span class="lang-arrow" aria-hidden="true">',
    '          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    '        </span>',
    '        <span class="selected-check" aria-hidden="true">',
    '          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    '        </span>',
    '      </button>',
    '      <button class="lang-card" type="button" data-gate-lang="ar">',
    '        <span class="lang-flag" aria-hidden="true">\uD83C\uDDEE\uD83C\uDDF6</span>',
    '        <span class="lang-info">',
    '          <strong>\u0627\u0644\u0639\u0631\u0628\u064A\u0629</strong>',
    '          <small data-i18n="lang.arabic_native">\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629</small>',
    '        </span>',
    '        <span class="lang-arrow" aria-hidden="true">',
    '          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    '        </span>',
    '        <span class="selected-check" aria-hidden="true">',
    '          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    '        </span>',
    '      </button>',
    '    </div>',
    '    <p class="gate-note">',
    '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    '      <span data-i18n="lang.note">No account, no e-mail, no name. Just a conversation.</span>',
    '    </p>',
    '  </div>',
    '</div>'
  ].join("\n");

  function ensureLanguageGate() {
    if ($("#languageGate")) return;
    if (I18n && I18n.hasLanguage && I18n.hasLanguage()) return;
    var holder = doc.createElement("div");
    holder.innerHTML = GATE_TEMPLATE;
    var gate = holder.firstElementChild;
    if (!gate) return;
    doc.body.appendChild(gate);
    if (I18n) I18n.apply(gate);
  }

  function bindLanguageGate() {
    var gate = $("#languageGate");
    if (!gate) return;

    $$("[data-gate-lang]", gate).forEach(function (card) {
      card.addEventListener("click", function () {
        var lang = card.getAttribute("data-gate-lang");
        $$("[data-gate-lang]", gate).forEach(function (other) {
          other.classList.toggle("is-selected", other === card);
        });
        I18n.setLanguage(lang);
        root.classList.add("has-language");
        window.setTimeout(function () {
          toast(t("toast.language_saved"), "success");
        }, 420);
      });
    });
  }

  function bindLanguageSwitchers() {
    $$("[data-lang-switcher]").forEach(function (switcher) {
      var trigger = $(".lang-trigger", switcher);
      if (!trigger) return;

      trigger.addEventListener("click", function (event) {
        event.stopPropagation();
        var isOpen = switcher.classList.toggle("is-open");
        trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      $$("[data-set-lang]", switcher).forEach(function (option) {
        option.addEventListener("click", function () {
          var lang = option.getAttribute("data-set-lang");
          I18n.setLanguage(lang);
          root.classList.add("has-language");
          switcher.classList.remove("is-open");
          trigger.setAttribute("aria-expanded", "false");
          toast(t("toast.language_saved"), "success", 2600);
        });
      });
    });

    doc.addEventListener("click", function (event) {
      var target = event.target;
      if (!(target instanceof Element)) return;
      $$("[data-lang-switcher].is-open").forEach(function (switcher) {
        if (!switcher.contains(target)) {
          switcher.classList.remove("is-open");
          var trigger = $(".lang-trigger", switcher);
          if (trigger) trigger.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  /* ------------------------------------------------------------- Header & nav */
  function bindHeader() {
    var header = $("#siteHeader");
    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    var toggle = $("[data-menu-toggle]");
    var mobileNav = $("#mobileNav");
    if (toggle && mobileNav) {
      var setOpen = function (open) {
        mobileNav.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", t(open ? "aria.close_menu" : "aria.open_menu"));
      };
      toggle.addEventListener("click", function (event) {
        event.stopPropagation();
        setOpen(!mobileNav.classList.contains("is-open"));
      });
      $$("a", mobileNav).forEach(function (link) {
        link.addEventListener("click", function () { setOpen(false); });
      });
      doc.addEventListener("click", function (event) {
        var target = event.target;
        if (!(target instanceof Element)) return;
        if (!mobileNav.contains(target) && !toggle.contains(target)) setOpen(false);
      });
      doc.addEventListener("keydown", function (event) {
        if (event.key === "Escape") setOpen(false);
      });
    }
  }

  /* ----------------------------------------------------------- Reveal on scroll */
  function bindReveal() {
    var items = $$(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach(function (item) { observer.observe(item); });
  }

  /* ------------------------------------------------------------------- Stats */
  function renderStats(stats) {
    if (!stats) return;
    $$("[data-stat]").forEach(function (node) {
      var key = node.getAttribute("data-stat");
      if (key === "accounts") {
        node.textContent = "0";
        return;
      }
      if (typeof stats[key] === "number") {
        node.textContent = I18n.formatNumber(stats[key]);
      }
    });
  }

  function bindStats() {
    if (!$("[data-stat]")) return;
    var apply = function (data) { renderStats(data); };
    fetch(BACKEND_URL + "/api/stats", { headers: { Accept: "application/json" }, cache: "no-store" })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(apply)
      .catch(function () { /* stats are non-critical */ });
    window.setInterval(function () {
      if (doc.hidden) return;
      fetch(BACKEND_URL + "/api/stats", { headers: { Accept: "application/json" }, cache: "no-store" })
        .then(function (response) { return response.ok ? response.json() : null; })
        .then(apply)
        .catch(function () {});
    }, 6000);
  }

  /* ------------------------------------------------------------ Service worker */
  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    if (location.protocol !== "https:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") return;
    window.addEventListener("load", function () {
  navigator.serviceWorker.register("/Unknown-Chat-/sw.js", {
    scope: "/Unknown-Chat-/"
  }).catch(function () { /* optional */ });
});
  }

  /* -------------------------------------------------------------------- Init */
  function init() {
    if (I18n) I18n.init();
    ensureLanguageGate();
    bindLanguageGate();
    bindLanguageSwitchers();
    bindHeader();
    bindReveal();
    bindModals();
    bindStats();
    registerServiceWorker();
  }

  window.UnknownUI = {
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    closeAllModals: closeAllModals,
    storageGet: storageGet,
    storageSet: storageSet,
    t: t
  };

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
