"use strict";

const CACHE = "civicshield-shell-v3";
const CORE = [
  "/",
  "/index.html",
  "/manifest.webmanifest",
  "/css/app.css",
  "/js/app.js",
  "/js/leaflet.js",
  "/js/pwa.js",
  "/js/privacy.js",
  "/privacy.html",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png"
];
const TILE_PACKS = ["/sat-bbsr.json", "/map-bbsr.json"];
const FONT_STYLESHEET = "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..100,500..800&family=Plus+Jakarta+Sans:wght@600;700;800&family=Source+Sans+3:wght@400;600;700&family=JetBrains+Mono:wght@400;600&family=Noto+Sans+Devanagari:wght@400;600&family=Noto+Sans+Oriya:wght@400;600&display=swap";

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(CORE.map(url => cacheAsset(cache, url)));
    await Promise.all(TILE_PACKS.map(url => cacheAsset(cache, url)));
    await cacheExternal(cache, FONT_STYLESHEET);
    await cacheFonts(cache);
    await self.skipWaiting();
  })());
});

async function cacheAsset(cache, url) {
  try {
    const response = await fetch(url, { cache: "reload" });
    if (response.ok) await cache.put(url, response);
  } catch (_) {}
}

async function cacheExternal(cache, url) {
  try {
    const request = new Request(url, { mode: "cors", credentials: "omit" });
    const response = await fetch(request);
    if (response.ok || response.type === "opaque") await cache.put(request, response);
  } catch (_) {
    // The app still works with system fonts and its non-map screens if a CDN is unavailable.
  }
}

async function cacheFonts(cache) {
  try {
    const request = new Request(FONT_STYLESHEET, { mode: "cors", credentials: "omit" });
    const response = await fetch(request);
    if (!response.ok) return;
    await cache.put(request, response.clone());
    const css = await response.text();
    const urls = [...new Set([...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.woff2[^)]*)\)/g)].map(match => match[1]))];
    await Promise.all(urls.map(async url => {
      try {
        const fontRequest = new Request(url, { mode: "cors", credentials: "omit" });
        const font = await fetch(fontRequest);
        if (font.ok) await cache.put(fontRequest, font);
      } catch (_) {}
    }));
  } catch (_) {}
}

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith("civicshield-shell-") && name !== CACHE).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  if (url.origin === self.location.origin && url.pathname.startsWith("/api/")) {
    event.respondWith(fetch(request).catch(() => new Response(
      JSON.stringify({ error: "offline" }),
      { status: 503, headers: { "content-type": "application/json", "cache-control": "no-store", "x-civicshield-offline": "true" } }
    )));
    return;
  }

  if (request.method !== "GET") return;
  if (request.mode === "navigate" && url.origin === self.location.origin) {
    event.respondWith(fetch(request).catch(async () =>
      (await caches.match("/") || await caches.match("/index.html") || Response.error())));
    return;
  }

  const isFontOrLibrary = url.hostname === "fonts.googleapis.com"
    || url.hostname === "fonts.gstatic.com"
    || url.hostname === "cdnjs.cloudflare.com";
  if (isFontOrLibrary) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok || response.type === "opaque") await cache.put(request, response.clone());
      return response;
    })());
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    })());
  }
});

self.addEventListener("sync", event => {
  if (event.tag === "civicshield-outbox") event.waitUntil(syncOutbox());
});

async function syncOutbox() {
  const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  if (clients.length) {
    clients.forEach(client => client.postMessage({ type: "civicshield-sync-needed" }));
    return;
  }

  const db = await openOutboxDb();
  const [savedProfile, entries] = await Promise.all([
    readMeta(db, "profile"),
    readOutbox(db)
  ]);
  if (!savedProfile || !savedProfile.owner || !entries.length) return;

  const response = await fetch("/api/session", { credentials: "include", cache: "no-store" });
  if (!response.ok) return;
  const profile = await response.json();
  if (!profile || !profile.role || await profileKey(profile) !== savedProfile.owner) return;

  for (const item of entries.filter(entry => entry.owner === savedProfile.owner)) {
    const created = [];
    const refs = [];
    let failed = false;
    for (const payload of item.payloads || []) {
      try {
        const result = await fetch("/api/complaints", {
          method: "POST",
          credentials: "include",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ ...payload, clientId: payload.clientId, linked: refs.slice() })
        });
        if (!result.ok) { failed = true; break; }
        const complaint = await result.json();
        refs.push(complaint.ref);
        created.push(complaint);
      } catch (_) {
        failed = true;
        break;
      }
    }
    if (failed || !created.length) break;

    if (refs.length > 1) {
      try {
        const linked = await fetch(`/api/complaints/${encodeURIComponent(refs[0])}/status`, {
          method: "PATCH",
          credentials: "include",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            linked: refs.slice(1),
            note: `Filed together with ${refs.slice(1).join(", ")} as problems named in one report`
          })
        });
        if (!linked.ok) break;
        created[0] = await linked.json();
      } catch (_) {
        break;
      }
    }

    await deleteOutbox(db, item.id);
    const openClients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    openClients.forEach(client => client.postMessage({
      type: "civicshield-complaint-synced",
      detail: { pendingRef: item.localComplaint && item.localComplaint.ref, complaints: created }
    }));
  }
}

function openOutboxDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("civicshield-pwa", 1);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Outbox database unavailable"));
  });
}

function readMeta(db, key) {
  return new Promise((resolve, reject) => {
    const request = db.transaction("meta", "readonly").objectStore("meta").get(key);
    request.onsuccess = () => resolve(request.result && request.result.value);
    request.onerror = () => reject(request.error);
  });
}

function readOutbox(db) {
  return new Promise((resolve, reject) => {
    const request = db.transaction("outbox", "readonly").objectStore("outbox").getAll();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

function deleteOutbox(db, id) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("outbox", "readwrite");
    transaction.objectStore("outbox").delete(id);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

async function profileKey(profile) {
  const identity = profile && profile.phone
    ? `citizen:${String(profile.phone).replace(/\D/g, "")}`
    : [profile && profile.role, profile && profile.name, profile && profile.ward, profile && profile.body, profile && profile.zone, profile && profile.loginId].join(":");
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(identity));
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, "0")).join("");
}
