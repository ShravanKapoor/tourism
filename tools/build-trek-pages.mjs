#!/usr/bin/env node
/* Builds a page for every trek, the trek index, the photo credits page and sitemap.xml.

   Run from anywhere:  node tools/build-trek-pages.mjs
   Re-run it whenever treks.js, itineraries.js or trek-photos.js change.
   No packages needed: it reads the same data files the main page uses. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP_DIR = path.join(ROOT, 'Thrill Tourism');
const SITE = 'https://shravankapoor.github.io/tourism/';
const APP_PATH = 'Thrill%20Tourism/';
const TODAY = new Date().toISOString().slice(0, 10);

/* ---------- Load the shared data and tools ---------- */

const files = ['treks.js', 'itineraries.js', 'trek-photos.js', 'trek-tools.js'];
const source = files.map(f => fs.readFileSync(path.join(APP_DIR, f), 'utf8')).join('\n;\n');
const { TREKS, AREAS, AREA_ORDER, ITINERARIES, TREK_PHOTOS, TT, monthRange, trekArt, MONTH_NAMES } =
    new Function('module', `${source}\nreturn { TREKS, AREAS, AREA_ORDER, ITINERARIES, TREK_PHOTOS, TT, monthRange, trekArt, MONTH_NAMES };`)(undefined);

const esc = TT.esc;
const fmt = TT.fmtNum;
const DIFF_LABEL = { easy: 'Easy', moderate: 'Moderate', hard: 'Hard' };
const slug = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const jsonForScript = value => JSON.stringify(value).replace(/</g, '\\u003c');

function distanceKm(a, b) {
    const rad = d => (d * Math.PI) / 180;
    const dLat = rad(b.lat - a.lat);
    const dLng = rad(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(h));
}

/* ---------- Checks ---------- */

const problems = [];
for (const t of TREKS) {
    if (!ITINERARIES[t.id]) problems.push(`${t.id}: no itinerary`);
    else if (ITINERARIES[t.id].days.length !== t.days) problems.push(`${t.id}: itinerary has ${ITINERARIES[t.id].days.length} days, trek has ${t.days}`);
    const photo = TREK_PHOTOS[t.id];
    if (photo && !fs.existsSync(path.join(APP_DIR, photo.file))) problems.push(`${t.id}: missing photo ${photo.file}`);
}
if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
}

/* ---------- Shared page parts ---------- */

function head({ title, description, canonical, base, image, imageAlt, jsonLd, extraCss = true }) {
    return `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}">
    <link rel="canonical" href="${canonical}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Thrill Tourism">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${image}">
    <meta property="og:image:alt" content="${esc(imageAlt)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="theme-color" content="#0b201c">
    <script>
        // Set light or dark before the page draws: saved choice, else the device setting.
        try { document.documentElement.dataset.theme = localStorage.getItem('tt-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); } catch (e) { }
    </script>
    <link rel="manifest" href="${base}../manifest.webmanifest">
    <link rel="icon" href="${base}images/favicon.svg" type="image/svg+xml">
    <link rel="icon" href="${base}images/favicon-32.png" sizes="32x32" type="image/png">
    <link rel="apple-touch-icon" href="${base}images/apple-touch-icon.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;700&display=swap">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
        integrity="sha384-XGjxtQfXaH2tnPFa9x+ruJTuLE3Aa6LhHSWRr1XeTyhezb4abCG4ccI5AkVDxqC+" crossorigin="anonymous">
    <link rel="stylesheet" href="${base}style.css">
    ${extraCss ? `<link rel="stylesheet" href="${base}trek-page.css">` : ''}
    ${jsonLd ? `<script type="application/ld+json">${jsonForScript(jsonLd)}</script>` : ''}
</head>
`;
}

function siteHeader(base, here) {
    const link = (href, label, key) => `<a href="${href}"${here === key ? ' aria-current="page"' : ''}>${label}</a>`;
    return `<header class="site-header" id="siteHeader">
        <div class="wrap header-inner">
            <a class="brand" href="${base}" aria-label="Thrill Tourism home">
                <img src="${base}images/logo.svg" alt="" width="163" height="32">
            </a>
            <nav class="main-nav" id="mainNav" aria-label="Main">
                ${link(`${base}#treks`, 'Find a trek', 'find')}
                ${link(`${base}../treks/`, 'All treks A–Z', 'all')}
                ${link(`${base}#map`, 'Map', 'map')}
                ${link(`${base}#match`, 'Trek match', 'match')}
            </nav>
            <div class="header-actions">
                <button type="button" class="theme-toggle" id="themeToggle" aria-pressed="false" aria-label="Switch to dark mode" hidden>
                    <i class="bi bi-moon-stars" aria-hidden="true"></i>
                </button>
                <button type="button" class="btn btn-ghost" id="installApp" hidden>
                    <i class="bi bi-download" aria-hidden="true"></i><span class="hide-sm"> Install app</span>
                </button>
                <a href="${base}#host" class="btn btn-signal hide-sm">List your trek</a>
                <button type="button" class="menu-toggle" id="menuToggle" aria-controls="mainNav"
                    aria-expanded="false" aria-label="Open menu">
                    <i class="bi bi-list" aria-hidden="true"></i>
                </button>
            </div>
        </div>
    </header>`;
}

function siteFooter(base) {
    return `<footer class="site-footer">
        <div class="wrap footer-inner">
            <img class="footer-logo" src="${base}images/logo-reversed.svg" alt="Thrill Tourism" width="163" height="32" loading="lazy">
            <p>© 2023 thrilltourism.com · <a href="${base}../treks/credits/">Photo credits</a> · Weather by <a href="https://open-meteo.com/" rel="noopener">Open-Meteo</a></p>
            <p class="beta">Beta version</p>
        </div>
    </footer>`;
}

function seasonStrip(months) {
    return MONTH_NAMES.map((name, i) => {
        const on = months.includes(i + 1);
        return `<span class="${on ? 'on' : ''}" title="${name}${on ? ': good' : ''}">${name[0]}</span>`;
    }).join('');
}

function photoCredit(p) {
    const licence = p.licenceUrl ? `<a href="${esc(p.licenceUrl)}" rel="license noopener">${esc(p.licence)}</a>` : esc(p.licence);
    return `Photo: ${esc(p.artist || 'Unknown')}, ${licence}, via <a href="${esc(p.page)}" rel="noopener">${esc(p.source || 'Wikimedia Commons')}</a>`;
}

const ogDefault = `${SITE}${APP_PATH}images/og-default.jpg`;

/* ---------- Trek page ---------- */

function trekPage(t) {
    const base = `../../${APP_PATH}`;
    const url = `${SITE}treks/${t.id}/`;
    const itin = ITINERARIES[t.id];
    const check = TT.checkAcclim(itin);
    const photo = TREK_PHOTOS[t.id];
    const season = monthRange(t.months);
    const diff = DIFF_LABEL[t.difficulty];
    const title = `${t.name} trek: ${t.days}-day itinerary, altitude and best season | Thrill Tourism`;
    const description = `${t.name}: a ${t.days}-day ${diff.toLowerCase()} trek in ${t.region}, ${t.area}, up to ${fmt(t.maxAlt)} m. Best ${season}. Day-by-day itinerary, altitude check, live weather and packing list.`;
    const image = photo ? `${SITE}${APP_PATH}${photo.file}` : ogDefault;
    const imageAlt = photo ? `${t.name}: ${photo.title}` : 'Thrill Tourism: Himalayan treks';
    const near = TREKS.filter(o => o.id !== t.id)
        .map(o => ({ o, d: distanceKm(t, o) }))
        .sort((a, b) => a.d - b.d).slice(0, 4);
    const pack = TT.packList(t);

    const jsonLd = [{
        '@context': 'https://schema.org',
        '@type': 'TouristAttraction',
        name: `${t.name} trek`,
        description: t.summary,
        url,
        image,
        touristType: 'Trekkers',
        geo: { '@type': 'GeoCoordinates', latitude: t.lat, longitude: t.lng, elevation: `${t.maxAlt} m` },
        address: { '@type': 'PostalAddress', addressRegion: `${t.region}, ${t.area}`, addressCountry: t.country }
    }, {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Thrill Tourism', item: `${SITE}${APP_PATH}` },
            { '@type': 'ListItem', position: 2, name: 'All treks', item: `${SITE}treks/` },
            { '@type': 'ListItem', position: 3, name: t.area, item: `${SITE}treks/#${slug(t.area)}` },
            { '@type': 'ListItem', position: 4, name: t.name, item: url }
        ]
    }];

    const hero = photo
        ? `<img src="${base}${photo.file}" srcset="${base}${photo.small} 480w, ${base}${photo.file} ${photo.w}w"
                sizes="(max-width: 1200px) 100vw, 1160px" width="${photo.w}" height="${photo.h}"
                alt="${esc(photo.alt || `${t.name} trek, ${t.region}`)}" fetchpriority="high">
            <figcaption class="photo-credit">${photoCredit(photo)}</figcaption>`
        : trekArt(t, { w: 1160, h: 440 });

    const data = { id: t.id, name: t.name, lat: t.lat, lng: t.lng, maxAlt: t.maxAlt, url, photo: photo ? `${base}${photo.file}` : null };

    return `${head({ title, description, canonical: url, base, image, imageAlt, jsonLd })}
<body class="trek-page">
    <a class="skip-link" href="#main">Skip to the trek</a>
    ${siteHeader(base)}

    <main id="main">
        <nav class="wrap crumbs" aria-label="Breadcrumb">
            <ol>
                <li><a href="${base}">Home</a></li>
                <li><a href="../">All treks</a></li>
                <li><a href="../#${slug(t.area)}">${esc(t.area)}</a></li>
                <li aria-current="page">${esc(t.name)}</li>
            </ol>
        </nav>

        <div class="wrap">
            <figure class="tp-hero${photo ? ' has-photo' : ''}">${hero}</figure>
        </div>

        <article class="wrap tp">
            <header class="tp-head">
                <span class="pill ${t.difficulty}">${diff}</span>
                <h1>${esc(t.name)}</h1>
                <p class="tp-region"><i class="bi bi-geo-alt" aria-hidden="true"></i>
                    ${esc(t.region)}, ${esc(t.area)}${t.area === t.country ? '' : `, ${esc(t.country)}`} · trailhead: ${esc(t.base)}</p>
            </header>

            <dl class="dlg-stats tp-stats">
                <div><dt>High point</dt><dd>${fmt(t.maxAlt)} m</dd></div>
                <div><dt>Days</dt><dd>${t.days}</dd></div>
                <div><dt>Distance</dt><dd>~${t.km} km</dd></div>
                <div><dt>Best</dt><dd>${season}</dd></div>
            </dl>

            <div class="tp-actions no-print">
                <button type="button" class="btn btn-signal" data-act="share"><i class="bi bi-share" aria-hidden="true"></i> Share</button>
                <button type="button" class="btn btn-ghost" data-act="print"><i class="bi bi-printer" aria-hidden="true"></i> Print trek sheet</button>
                <button type="button" class="btn btn-ghost" data-act="offline" hidden><i class="bi bi-cloud-download" aria-hidden="true"></i> Save for offline</button>
                <button type="button" class="btn btn-ghost" data-act="fav" aria-pressed="false"><i class="bi bi-heart" aria-hidden="true"></i> Save trek</button>
                <a class="btn btn-ghost" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(t.mapQuery)}" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right" aria-hidden="true"></i> Google Maps</a>
                <a class="btn btn-ghost" href="${base}?map=${t.id}#map"><i class="bi bi-map" aria-hidden="true"></i> See on our map</a>
            </div>

            <p class="tp-summary">${esc(t.summary)}</p>
            ${t.maxAlt >= 3000 ? `<p class="notice">This trek climbs to ${fmt(t.maxAlt)} m. Go up slowly, drink plenty of water and turn back if headache or nausea get worse.</p>` : ''}

            <section class="tp-section" id="weather" aria-labelledby="h-weather">
                <h2 id="h-weather">Weather this week</h2>
                <div class="wx" id="wx"><p class="wx-loading">The 7-day mountain forecast needs JavaScript and a connection.</p></div>
            </section>

            <section class="tp-section" id="days" aria-labelledby="h-days">
                <h2 id="h-days">Day by day</h2>
                ${TT.itineraryHtml(t, itin)}
            </section>

            <section class="tp-section" aria-labelledby="h-route">
                <h2 id="h-route">Route</h2>
                <ol class="route">${t.route.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
            </section>

            <section class="tp-section" aria-labelledby="h-season">
                <h2 id="h-season">Best months</h2>
                <div class="season-strip season-strip-lg" aria-label="Best months: ${season}">${seasonStrip(t.months)}</div>
                <p class="tp-note">Best from ${season}. Outside these months expect snow-blocked passes, monsoon rain or closed camps.</p>
            </section>

            <section class="tp-section" aria-labelledby="h-permit">
                <h2 id="h-permit">Permits and access</h2>
                <p>${esc(AREAS[t.area])} Rules change, so check the latest before you travel.</p>
            </section>

            <section class="tp-section" id="pack" aria-labelledby="h-pack">
                <h2 id="h-pack">Packing checklist <span class="pack-count" id="packCount">${pack.length} items</span></h2>
                <div class="pack-bar no-print" aria-hidden="true"><span id="packBar"></span></div>
                <ul class="pack" id="pack-list">${pack.map((item, i) => `
                    <li><label><input type="checkbox" id="pack-${i}" data-item="${esc(item)}"><span>${esc(item)}</span></label></li>`).join('')}
                </ul>
            </section>

            <section class="tp-section no-print" aria-labelledby="h-near">
                <h2 id="h-near">Nearby treks</h2>
                <ul class="near">${near.map(({ o, d }) => `
                    <li><a href="../${o.id}/">
                        <span class="pill ${o.difficulty}">${DIFF_LABEL[o.difficulty]}</span>
                        <b>${esc(o.name)}</b>
                        <span class="near-meta mono">${fmt(o.maxAlt)} m · ${o.days} day${o.days > 1 ? 's' : ''} · ~${fmt(d)} km away</span>
                    </a></li>`).join('')}
                </ul>
            </section>

            <p class="print-only print-foot">Trek sheet from Thrill Tourism · ${url} · Check permits and weather before you go.</p>
        </article>
    </main>

    ${siteFooter(base)}

    <script type="application/json" id="trekData">${jsonForScript(data)}</script>
    <script defer src="${base}trek-tools.js"></script>
    <script defer src="${base}trek-page.js"></script>
</body>

</html>
`;
}

/* ---------- Trek index ---------- */

function indexPage() {
    const base = `../${APP_PATH}`;
    const url = `${SITE}treks/`;
    const title = `All ${TREKS.length} Himalayan and Karakoram treks, A to Z | Thrill Tourism`;
    const description = `Every trek on Thrill Tourism, region by region: ${AREA_ORDER.join(', ')}. Each has a day-by-day itinerary, altitude check, live weather and packing list.`;
    const groups = AREA_ORDER.map(area => {
        const list = TREKS.filter(t => t.area === area).sort((a, b) => a.name.localeCompare(b.name));
        return `<section class="az-group" id="${slug(area)}" aria-labelledby="h-${slug(area)}">
            <h2 id="h-${slug(area)}">${esc(area)} <span class="az-count mono">${list.length}</span></h2>
            <ul class="az-list">${list.map(t => `
                <li><a href="${t.id}/">
                    <b>${esc(t.name)}</b>
                    <span class="az-meta"><span class="pill ${t.difficulty}">${DIFF_LABEL[t.difficulty]}</span>
                    <span class="mono">${fmt(t.maxAlt)} m · ${t.days} day${t.days > 1 ? 's' : ''}</span></span>
                </a></li>`).join('')}
            </ul>
        </section>`;
    }).join('\n');
    const jsonLd = {
        '@context': 'https://schema.org', '@type': 'ItemList', name: 'Himalayan and Karakoram treks',
        numberOfItems: TREKS.length,
        itemListElement: TREKS.map((t, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}treks/${t.id}/`, name: t.name }))
    };
    return `${head({ title, description, canonical: url, base, image: ogDefault, imageAlt: 'Thrill Tourism: Himalayan treks', jsonLd })}
<body class="trek-page">
    <a class="skip-link" href="#main">Skip to the list</a>
    ${siteHeader(base, 'all')}
    <main id="main" class="wrap az">
        <header class="tp-head">
            <p class="eyebrow">All treks A–Z</p>
            <h1>${TREKS.length} treks in ${AREA_ORDER.length} regions</h1>
            <p class="tp-summary">Every trek on the site, grouped by region. Open one for its day-by-day plan, altitude check, weather and packing list, or <a href="${base}#treks">filter them by difficulty and season</a>.</p>
        </header>
        <nav class="az-jump" aria-label="Regions">${AREA_ORDER.map(a => `<a class="chip" href="#${slug(a)}">${esc(a)}</a>`).join('')}</nav>
        ${groups}
    </main>
    ${siteFooter(base)}
    <script defer src="${base}trek-tools.js"></script>
    <script defer src="${base}trek-page.js"></script>
</body>

</html>
`;
}

/* ---------- Photo credits ---------- */

function creditsPage() {
    const base = `../../${APP_PATH}`;
    const url = `${SITE}treks/credits/`;
    const rows = TREKS.filter(t => TREK_PHOTOS[t.id]).map(t => {
        const p = TREK_PHOTOS[t.id];
        return `<li><a href="../${t.id}/"><b>${esc(t.name)}</b></a> · ${esc(p.title)}<br>${photoCredit(p)}</li>`;
    });
    return `${head({ title: 'Photo credits | Thrill Tourism', description: 'Credits and licences for the trek photos on Thrill Tourism, from Wikimedia Commons and Flickr.', canonical: url, base, image: ogDefault, imageAlt: 'Thrill Tourism' })}
<body class="trek-page">
    ${siteHeader(base)}
    <main id="main" class="wrap az">
        <header class="tp-head">
            <h1>Photo credits</h1>
            <p class="tp-summary">The trek photos come from Wikimedia Commons and Flickr (found through Openverse) under free licences. Thank you to every photographer. Click a licence to read its terms. Treks without a photo show a drawn mountain scene instead.</p>
        </header>
        ${rows.length ? `<ul class="credits">${rows.join('\n')}</ul>` : '<p>No photos yet.</p>'}
    </main>
    ${siteFooter(base)}
    <script defer src="${base}trek-tools.js"></script>
    <script defer src="${base}trek-page.js"></script>
</body>

</html>
`;
}

/* ---------- Write everything ---------- */

const outDir = path.join(ROOT, 'treks');
const keep = new Set(TREKS.map(t => t.id).concat('credits'));
if (fs.existsSync(outDir)) {
    for (const name of fs.readdirSync(outDir)) {
        const p = path.join(outDir, name);
        if (fs.statSync(p).isDirectory() && !keep.has(name)) fs.rmSync(p, { recursive: true });
    }
}
const write = (rel, text) => {
    const p = path.join(ROOT, rel);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, text);
};

for (const t of TREKS) write(`treks/${t.id}/index.html`, trekPage(t));
write('treks/index.html', indexPage());
write('treks/credits/index.html', creditsPage());

const urls = [`${SITE}${APP_PATH}`, `${SITE}treks/`, ...TREKS.map(t => `${SITE}treks/${t.id}/`), `${SITE}treks/credits/`];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}
</urlset>
`);

/* Give the offline app a new version whenever its files change, so phones pick up the update. */
const swPath = path.join(ROOT, 'sw.js');
const hash = createHash('sha256');
for (const f of ['index.html', 'style.css', 'trek-page.css', 'treks.js', 'itineraries.js', 'trek-photos.js', 'trek-tools.js', 'script.js', 'trek-page.js']) {
    hash.update(fs.readFileSync(path.join(APP_DIR, f)));
}
hash.update(fs.readFileSync(path.join(outDir, 'index.html')));
const version = hash.digest('hex').slice(0, 10);
fs.writeFileSync(swPath, fs.readFileSync(swPath, 'utf8').replace(/const VERSION = '[^']*';/, `const VERSION = 'tt-${version}';`));

const photos = TREKS.filter(t => TREK_PHOTOS[t.id]).length;
console.log(`Wrote ${TREKS.length} trek pages, the A–Z index, photo credits (${photos} photos) and sitemap.xml (${urls.length} URLs).`);
