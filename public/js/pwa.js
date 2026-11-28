"use strict";

(function () {
  const DB_NAME = "civicshield-pwa";
  const DB_VERSION = 1;
  let dbPromise;
  let activeProfile = null;
  let activeKey = null;
  let installPrompt = null;
  let flushing = false;

  function openDb() {
    if (!("indexedDB" in window)) return Promise.reject(new Error("IndexedDB unavailable"));
    if (!dbPromise) dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains("meta")) db.createObjectStore("meta", { keyPath: "key" });
        if (!db.objectStoreNames.contains("outbox")) db.createObjectStore("outbox", { keyPath: "id" });
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("IndexedDB open failed"));
    });
    return dbPromise;
  }

  function storeRequest(storeName, mode, action) {
    return openDb().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, mode);
      let result;
      action(tx.objectStore(storeName), value => { result = value; });
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error || new Error("IndexedDB transaction failed"));
      tx.onabort = () => reject(tx.error || new Error("IndexedDB transaction aborted"));
    }));
  }

  function getMeta(key) {
    return storeRequest("meta", "readonly", (store, set) => {
      const req = store.get(key);
      req.onsuccess = () => set(req.result && req.result.value);
    });
  }

  function putMeta(key, value) {
    return storeRequest("meta", "readwrite", (store) => store.put({ key, value }));
  }

  function identityKey(profile) {
    const identity = profile && profile.phone
      ? `citizen:${String(profile.phone).replace(/\D/g, "")}`
      : [profile && profile.role, profile && profile.name, profile && profile.ward, profile && profile.body, profile && profile.zone, profile && profile.loginId].join(":");
    if (window.crypto && crypto.subtle) {
      return crypto.subtle.digest("SHA-256", new TextEncoder().encode(identity)).then(bytes =>
        [...new Uint8Array(bytes)].map(byte => byte.toString(16).padStart(2, "0")).join(""));
    }
    return Promise.resolve(identity);
  }

  function cachedProfile(profile) {
    return {
      role: profile.role,
      guest: !!profile.guest,
      name: profile.name || "",
      ward: profile.ward || null,
      body: profile.body || null,
      zone: profile.zone || null,
      area: profile.area || "",
      wards: Array.isArray(profile.wards) ? profile.wards.slice() : [],
      home: profile.home || null,
      designation: profile.designation || ""
    };
  }

  async function saveProfile(profile) {
    activeProfile = profile;
    activeKey = await identityKey(profile);
    await putMeta("profile", { profile: cachedProfile(profile), owner: activeKey });
    return profile;
  }

  async function restoreProfile() {
    const saved = await getMeta("profile");
    if (!saved || !saved.profile) return null;
    activeProfile = saved.profile;
    activeKey = saved.owner || await identityKey(saved.profile);
    return activeProfile;
  }

  async function clearProfile() {
    activeProfile = null;
    activeKey = null;
    await storeRequest("meta", "readwrite", store => store.delete("profile"));
  }

  async function enqueue(payloads, complaint) {
    if (!activeProfile || !activeKey) throw new Error("Sign in before saving an offline complaint");
    const id = (crypto.randomUUID ? crypto.randomUUID() : `cs-${Date.now()}-${Math.random().toString(16).slice(2)}`);
    const localRef = `PENDING-${id.slice(-8).toUpperCase()}`;
    const savedComplaint = { ...complaint, ref: localRef, pendingOffline: true };
    const identifiedPayloads = payloads.map(payload => ({
      ...payload,
      clientId: payload.clientId || (crypto.randomUUID ? crypto.randomUUID() : `cs-${Date.now()}-${Math.random().toString(16).slice(2)}`)
    }));
    await storeRequest("outbox", "readwrite", store => store.put({
      id, owner: activeKey, createdAt: Date.now(), payloads: identifiedPayloads, localComplaint: savedComplaint
    }));
    if (navigator.serviceWorker && navigator.serviceWorker.ready) {
      navigator.serviceWorker.ready.then(reg => reg.sync && reg.sync.register("civicshield-outbox")).catch(() => {});
    }
    return { id, localRef, complaint: savedComplaint };
  }

  async function pendingFor(profile) {
    const sameProfile = activeProfile && ["role", "name", "ward", "body", "zone", "loginId"]
      .every(key => (profile && profile[key] || null) === (activeProfile[key] || null));
    const owner = sameProfile && activeKey ? activeKey : await identityKey(profile);
    return storeRequest("outbox", "readonly", (store, set) => {
      const req = store.getAll();
      req.onsuccess = () => set((req.result || []).filter(item => item.owner === owner));
    });
  }

  function makeEvent(name, detail) {
    window.dispatchEvent(new CustomEvent(name, { detail }));
  }

  async function flush() {
    if (flushing || !activeProfile || !navigator.onLine) return;
    flushing = true;
    try {
      const session = await fetch("/api/session", { cache: "no-store", credentials: "same-origin" });
      if (!session.ok) return;
      const profile = await session.json();
      if (!profile || !profile.role) return;
      const owner = await identityKey(profile);
      if (owner !== activeKey) return;
      const items = await pendingFor(profile);
      for (const item of items) {
        const created = [];
        const refs = [];
        let failed = false;
        for (const payload of item.payloads) {
          try {
            const response = await fetch("/api/complaints", {
              method: "POST",
              credentials: "same-origin",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ ...payload, clientId: payload.clientId, linked: refs.slice() })
            });
            if (!response.ok) { failed = true; break; }
            const complaint = await response.json();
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
            const response = await fetch(`/api/complaints/${encodeURIComponent(refs[0])}/status`, {
              method: "PATCH",
              credentials: "same-origin",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({
                linked: refs.slice(1),
                note: `Filed together with ${refs.slice(1).join(", ")} as problems named in one report`
              })
            });
            if (!response.ok) break;
            created[0] = await response.json();
          } catch (_) {
            break;
          }
        }

        await storeRequest("outbox", "readwrite", store => store.delete(item.id));
        makeEvent("civicshield-complaint-synced", {
          pendingRef: item.localComplaint.ref,
          complaints: created
        });
      }
      const remaining = await pendingFor(profile);
      makeEvent("civicshield-outbox-state", { pending: remaining.length });
    } finally {
      flushing = false;
    }
  }

  window.CivicPWA = { saveProfile, restoreProfile, clearProfile, enqueue, pendingFor, flush };

  window.addEventListener("online", () => flush());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") flush();
  });
  if (navigator.serviceWorker) {
    navigator.serviceWorker.addEventListener("message", event => {
      if (!event.data) return;
      if (event.data.type === "civicshield-sync-needed") flush();
      if (event.data.type === "civicshield-complaint-synced") {
        makeEvent("civicshield-complaint-synced", event.data.detail || {});
      }
    });
  }

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    const button = document.getElementById("lg-install");
    if (button) button.hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    const button = document.getElementById("lg-install");
    if (button) button.hidden = true;
  });

  document.addEventListener("DOMContentLoaded", () => {
    const install = document.getElementById("lg-install");
    const iosTip = document.getElementById("lg-ios-tip");
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const isStandalone = navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
    if (iosTip) iosTip.hidden = !(isIos && !isStandalone);
    if (install) install.addEventListener("click", async () => {
      if (!installPrompt) return;
      install.hidden = true;
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
    });
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).then(reg => {
        reg.update().catch(() => {});
      }).catch(() => {});
    });
  }
})();
