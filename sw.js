
/* ==========================================================================
   Unknown — Service Worker
   A small app-shell cache so the interface loads instantly and still opens
   when the network drops. Live chat traffic (/api, /socket.io) is never
   cached: real-time messaging must always go straight to the server.
   ========================================================================== */
"use strict";

var VERSION = "unknown-v3";
var SHELL_CACHE = VERSION + "-shell";
var ASSET_CACHE = VERSION + "-assets";

var BASE_PATH = "/Unknown-Chat-";

/* Pages and static files that make up the interface shell. */
var SHELL_FILES = [
  BASE_PATH + "/",
  BASE_PATH + "/chat.html",
  BASE_PATH + "/settings.html",
  BASE_PATH + "/privacy.html",
  BASE_PATH + "/404.html",
  BASE_PATH + "/manifest.json",
  BASE_PATH + "/css/base.css",
  BASE_PATH + "/css/components.css",
  BASE_PATH + "/css/pages.css",
  BASE_PATH + "/js/boot.js",
  BASE_PATH + "/js/i18n.js",
  BASE_PATH + "/js/app.js",
  BASE_PATH + "/js/chat.js",
  BASE_PATH + "/js/settings.js",
  BASE_PATH + "/vendor/socket.io.min.js",
  BASE_PATH + "/assets/logo-mark.svg",
  BASE_PATH + "/assets/icon-192.png",
  BASE_PATH + "/assets/icon-512.png",
  BASE_PATH + "/assets/icon-maskable-512.png",
  BASE_PATH + "/assets/fonts/manrope-latin.woff2",
  BASE_PATH + "/assets/fonts/plex-arabic-400.woff2",
  BASE_PATH + "/assets/fonts/plex-arabic-500.woff2",
  BASE_PATH + "/assets/fonts/plex-arabic-600.woff2",
  BASE_PATH + "/assets/fonts/plex-arabic-700.woff2",
  BASE_PATH + "/assets/fonts/plex-latin-400.woff2",
  BASE_PATH + "/assets/fonts/plex-latin-500.woff2",
  BASE_PATH + "/assets/fonts/plex-latin-600.woff2",
  BASE_PATH + "/assets/fonts/plex-latin-700.woff2"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then(function (cache) {
        return Promise.all(
          SHELL_FILES.map(function (url) {
            return cache.add(new Request(url, { cache: "reload" })).catch(function () {
              /* A missing optional file must not block installation. */
            });
          })
        );
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (keys) {
        return Promise.all(
          keys
            .filter(function (key) {
              return key.indexOf("unknown-") === 0 && key.indexOf(VERSION) !== 0;
            })
            .map(function (key) {
              return caches.delete(key);
            })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

function isLiveRequest(url) {
  return (
    url.pathname.indexOf("/api/") === 0 ||
    url.pathname.indexOf("/socket.io") === 0 ||
    url.pathname === BASE_PATH + "/sw.js"
  );
}

function isStaticAsset(url) {
  return /\.(?:css|js|woff2?|png|jpe?g|svg|gif|webp|ico|json)$/i.test(url.pathname);
}

/* Network-first for pages: always try to get the freshest HTML, fall back to
   the cached copy (or the cached home page) when offline. */
function handleNavigation(request) {
  return fetch(request)
    .then(function (response) {
      if (response && response.ok) {
        var copy = response.clone();
        caches.open(SHELL_CACHE).then(function (cache) {
          cache.put(request, copy);
        });
      }
      return response;
    })
    .catch(function () {
      return caches.match(request).then(function (cached) {
        return cached ||
          caches.match(BASE_PATH + "/") ||
          caches.match(BASE_PATH + "/404.html");
      });
    });
}

/* Cache-first for static assets, refreshing the cache in the background. */
function handleAsset(request) {
  return caches.match(request).then(function (cached) {
    var network = fetch(request)
      .then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(ASSET_CACHE).then(function (cache) {
            cache.put(request, copy);
          });
        }
        return response;
      })
      .catch(function () {
        return cached;
      });

    return cached || network;
  });
}

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;

  var url;
  try {
    url = new URL(request.url);
  } catch (error) {
    return;
  }

  /* Only handle same-origin requests; never touch live chat traffic. */
  if (url.origin !== self.location.origin) return;
  if (isLiveRequest(url)) return;

  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(request));
    return;
  }

  if (isStaticAsset(url)) {
    event.respondWith(handleAsset(request));
  }
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
