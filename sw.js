/* Thrill Tourism offline app (service worker).
   - The app's own files are kept so the site opens with no signal.
   - Pages: try the network first, fall back to the saved copy after a few seconds.
   - "Save for offline" on a trek page keeps that page in the 'tt-saved' cache.
   - Map tiles and the weather forecast always come from the network.
   VERSION is rewritten by tools/build-trek-pages.mjs whenever the app files change. */

const VERSION = 'tt-ea3ccd7ef0';
const CORE = `core-${VERSION}`;
const PAGES = 'tt-pages';
const LIBS = 'tt-libs';
const SAVED = 'tt-saved';
const APP = 'Thrill%20Tourism/';

const CORE_FILES = [
    APP, `${APP}style.css`, `${APP}trek-page.css`, `${APP}treks.js`, `${APP}itineraries.js`,
    `${APP}trek-photos.js`, `${APP}trek-tools.js`, `${APP}script.js`, `${APP}trek-page.js`,
    `${APP}images/logo.svg`, `${APP}images/logo-reversed.svg`, `${APP}images/favicon.svg`,
    `${APP}images/app/icon-192.png`, 'treks/', 'manifest.webmanifest'
].map(p => new URL(p, self.registration.scope).href);

const LIB_HOSTS = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com', 'unpkg.com'];
const WAIT_MS = 4000;

self.addEventListener('install', event => {
    event.waitUntil(caches.open(CORE).then(c => c.addAll(CORE_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
    const keep = new Set([CORE, PAGES, LIBS, SAVED]);
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys.filter(k => !keep.has(k)).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

function offlinePage() {
    return new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
        <title>Offline | Thrill Tourism</title>
        <body style="font-family:system-ui,sans-serif;background:#f6f8f6;color:#13201c;padding:2rem;max-width:36rem;margin:auto">
        <h1>You're offline</h1>
        <p>This page isn't saved on your device yet. Open a trek page while you have signal and press <b>Save for offline</b> to keep it for the trail.</p>
        <p><a href="${new URL(APP, self.registration.scope).href}" style="color:#c63d0b">Go to the trek finder</a></p></body>`,
        { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

/* Network first; if it's slow or fails, use the cached copy. Successful responses refresh the cache. */
async function networkFirst(request, cacheName, ignoreSearch) {
    const cache = await caches.open(cacheName);
    const network = fetch(request).then(res => {
        if (res.ok) cache.put(request, res.clone());
        return res;
    });
    network.catch(() => { });
    const cached = () => caches.match(request, { ignoreSearch });
    try {
        return await Promise.race([
            network,
            new Promise((resolve, reject) => setTimeout(async () => {
                const hit = await cached();
                hit ? resolve(hit) : reject(new Error('slow'));
            }, WAIT_MS))
        ]);
    } catch {
        try { return await network; } catch {
            const hit = await cached();
            if (hit) return hit;
            if (request.mode === 'navigate') return offlinePage();
            return Response.error();
        }
    }
}

async function cacheFirst(request) {
    const hit = await caches.match(request);
    if (hit) return hit;
    const res = await fetch(request);
    if (res.ok || res.type === 'opaque') (await caches.open(LIBS)).put(request, res.clone());
    return res;
}

self.addEventListener('fetch', event => {
    const { request } = event;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);

    if (url.origin === self.location.origin) {
        if (!url.href.startsWith(self.registration.scope)) return;
        const isPage = request.mode === 'navigate';
        event.respondWith(networkFirst(request, isPage ? PAGES : CORE, isPage));
        return;
    }
    if (LIB_HOSTS.includes(url.hostname)) {
        event.respondWith(cacheFirst(request));
    }
    // Everything else (map tiles, Open-Meteo, Wikimedia, Google Maps) goes straight to the network.
});
