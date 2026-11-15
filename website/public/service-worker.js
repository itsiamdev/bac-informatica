const CACHE_NAME = "bac-informatica-v1";
const APP_SHELL_URL = new URL("./", self.registration.scope).href;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const shellResponse = await fetch(APP_SHELL_URL, { cache: "reload" });
      if (!shellResponse.ok) {
        throw new Error(`Nu s-a putut descărca aplicația: ${shellResponse.status}`);
      }

      const shellHtml = await shellResponse.clone().text();
      const assetUrls = Array.from(
        shellHtml.matchAll(/(?:src|href)="([^"]+\.(?:js|css)(?:\?[^"]*)?)"/g),
        (match) => new URL(match[1], APP_SHELL_URL).href,
      );
      const requiredUrls = [
        new URL("./manifest.webmanifest", APP_SHELL_URL).href,
        new URL("./icons/app-192.png", APP_SHELL_URL).href,
        new URL("./icons/app-512.png", APP_SHELL_URL).href,
      ];
      const cache = await caches.open(CACHE_NAME);

      await cache.put(APP_SHELL_URL, shellResponse);
      await Promise.all(
        [...new Set([...assetUrls, ...requiredUrls])].map(async (url) => {
          const response = await fetch(url);
          if (!response.ok) {
            throw new Error(`Nu s-a putut salva resursa aplicației: ${url}`);
          }
          await cache.put(url, response);
        }),
      );

      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter((name) => name.startsWith("bac-informatica-") && name !== CACHE_NAME)
          .map((name) => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const requestUrl = new URL(request.url);
  if (request.method !== "GET" || requestUrl.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    (async () => {
      if (request.mode !== "navigate") {
        const cachedAsset = await caches.match(request);
        if (cachedAsset) {
          return cachedAsset;
        }
      }

      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
          return response;
        }
      } catch {
        // Use the cached app shell when the device is offline.
      }

      const cachedResponse = await caches.match(request);
      if (cachedResponse) {
        return cachedResponse;
      }
      if (request.mode === "navigate") {
        const appShell = await caches.match(APP_SHELL_URL);
        if (appShell) {
          return appShell;
        }
      }
      return Response.error();
    })(),
  );
});
