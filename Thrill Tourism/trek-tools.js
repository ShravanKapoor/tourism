/* Thrill Tourism shared tools, used by the main page and the trek pages:
   - acclimatisation check and altitude profile for the day-by-day itineraries
   - live mountain weather from Open-Meteo
   - share button and offline helpers
   The pure parts (no DOM) also run in Node, in tools/build-trek-pages.mjs. */

/* ---------- Shared helpers (also used by script.js) ---------- */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function monthRange(months) {
    // Turn [3,4,5,6,9,10] into "Mar–Jun, Sep–Oct" (wrapping round the year).
    const set = new Set(months);
    if (set.size === 12) return 'All year';
    let start = 1;
    while (set.has(start) && start <= 12) start++;
    const parts = [];
    let run = null;
    for (let i = 0; i < 12; i++) {
        const m = ((start - 1 + i) % 12) + 1;
        if (set.has(m)) {
            if (!run) run = [m, m]; else run[1] = m;
        } else if (run) {
            parts.push(run); run = null;
        }
    }
    if (run) parts.push(run);
    return parts.map(([a, b]) => a === b ? MONTHS[a - 1] : `${MONTHS[a - 1]}–${MONTHS[b - 1]}`).join(', ');
}

/* ---------- Generated trek artwork ----------
   Each trek gets its own mountain scene, seeded by its id, so cards look
   different without needing a photo for every trail. Higher treks get
   snow caps; lakes, hot springs and passes get a small detail. */

let artCount = 0;

function seeded(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) {
        h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
        h = (h << 13) | (h >>> 19);
    }
    return () => {
        h = Math.imul(h ^ (h >>> 16), 2246822507);
        h = Math.imul(h ^ (h >>> 13), 3266489909);
        h ^= h >>> 16;
        return (h >>> 0) / 4294967296;
    };
}

const SKIES = [
    ['#0f2b33', '#3f7480', '#f2c08f'], // dawn
    ['#123a4a', '#5f98a8', '#d9ecef'], // clear day
    ['#1a2433', '#5a5a7a', '#f0a27a'], // dusk
    ['#0b201c', '#2f6157', '#cfe3d6']  // valley morning
];

function ridgePoints(rand, w, base, amp, rough, steps = 6) {
    let pts = [base + (rand() - 0.5) * amp, base + (rand() - 0.5) * amp];
    let disp = amp;
    for (let s = 0; s < steps; s++) {
        const next = [];
        for (let i = 0; i < pts.length - 1; i++) {
            next.push(pts[i], (pts[i] + pts[i + 1]) / 2 + (rand() - 0.5) * disp);
        }
        next.push(pts[pts.length - 1]);
        pts = next;
        disp *= rough;
    }
    const step = w / (pts.length - 1);
    return pts.map((y, i) => [i * step, y]);
}

function pathFrom(points, w, h) {
    return `M0 ${h} ` + points.map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ` L${w} ${h} Z`;
}

function trekArt(trek, { w = 320, h = 180 } = {}) {
    const rand = seeded(trek.id);
    const uid = `a${++artCount}`;
    const sky = SKIES[Math.floor(rand() * SKIES.length)];
    const high = trek.maxAlt >= 3600;
    const snowLine = h * (high ? 0.42 : 0.3);

    // The tallest ridge peaks higher for higher treks.
    const peakLift = Math.min(1, (trek.maxAlt - 2500) / 2800);
    const far = ridgePoints(rand, w, h * (0.5 - peakLift * 0.18), h * 0.5, 0.55);
    const mid = ridgePoints(rand, w, h * 0.66, h * 0.28, 0.5);
    const near = ridgePoints(rand, w, h * 0.82, h * 0.14, 0.55);

    // Snow caps: a ragged band that hugs the far ridge wherever it rises
    // above the snow line.
    let snow = '';
    if (high) {
        const depth = h * 0.1;
        const lower = far.map(([x, y]) => [x, y < snowLine ? Math.min(y + depth * (0.5 + rand() * 0.8), snowLine + depth * 0.4) : y]);
        snow = `<path d="M${far.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')} L${lower.reverse().map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')} Z" fill="#f4f8f8"/>`;
    }

    let detail = '';
    if (trek.tags.includes('lake')) {
        detail = `<ellipse cx="${(w * 0.64).toFixed(0)}" cy="${(h * 0.9).toFixed(0)}" rx="${(w * 0.2).toFixed(0)}" ry="${(h * 0.045).toFixed(1)}" fill="#9fd3e0" opacity=".9"/>`;
    } else if (trek.tags.includes('hot-spring')) {
        detail = [0, 1, 2].map(i => `<path d="M${w * 0.46 + i * 12} ${h * 0.92} q6 -10 0 -20 q-6 -10 0 -20" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>`).join('');
    }

    // A flag on the highest point of the far ridge.
    const top = far.reduce((a, b) => (b[1] < a[1] ? b : a));
    const flag = `<g transform="translate(${top[0].toFixed(1)} ${top[1].toFixed(1)})">
        <line x1="0" y1="0" x2="0" y2="-14" stroke="#13201c" stroke-width="1.5"/>
        <path d="M0 -14 L10 -11 L0 -8 Z" fill="#ff5b1f"/></g>`;

    return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <defs><linearGradient id="${uid}s" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="${sky[0]}"/><stop offset=".55" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/>
        </linearGradient></defs>
        <rect width="${w}" height="${h}" fill="url(#${uid}s)"/>
        <circle cx="${(w * (0.2 + rand() * 0.6)).toFixed(0)}" cy="${(h * 0.28).toFixed(0)}" r="${(h * 0.09).toFixed(1)}" fill="#fff3dc" opacity=".85"/>
        <path d="${pathFrom(far, w, h)}" fill="#9fb9b8"/>
        ${snow}
        ${flag}
        <path d="${pathFrom(mid, w, h)}" fill="#557a72"/>
        <path d="${pathFrom(near, w, h)}" fill="#1f4239"/>
        ${detail}
    </svg>`;
}

const TT = (() => {
    const fmtNum = n => Math.round(n).toLocaleString('en-US');
    const esc = value => String(value).replace(/[&<>"']/g, c =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

    /* ---------- Packing list ---------- */

    function packList(t) {
        let items = [...PACK_BASE];
        if (t.maxAlt >= 3600) items = items.concat(PACK_HIGH);
        if (t.maxAlt >= 4000 || t.difficulty === 'hard') items = items.concat(PACK_SNOW);
        return items;
    }

    /* ---------- Acclimatisation check ----------
       The common mountain-medicine guideline: once you sleep above 3,000 m,
       sleep no more than 500 m higher than the night before, and take a rest
       night (no higher than the last) every 3 to 4 days. */

    const RULE = { from: 3000, maxGain: 500, restAfter: 3, flatGain: 100 };

    function checkAcclim(itin) {
        let prev = itin.start;
        let run = 0;
        const nights = itin.days.map(([title, sleep, high], i) => {
            const gain = sleep - prev;
            prev = sleep;
            const above = sleep > RULE.from;
            if (!above || gain < RULE.flatGain) run = 0; else run++;
            const jump = above && gain > RULE.maxGain;
            const noRest = above && run > RULE.restAfter;
            return { day: i + 1, title, sleep, high: high || null, gain, jump, noRest, flag: jump || noRest };
        });
        const jumps = nights.filter(n => n.jump);
        const noRest = nights.filter(n => n.noRest && !n.jump);
        const highNights = nights.filter(n => n.sleep > RULE.from).length;
        const maxSleep = Math.max(itin.start, ...nights.map(n => n.sleep));
        let status, headline, advice;
        if (!highNights) {
            status = 'good';
            headline = 'Every night is below 3,000 m';
            advice = 'The usual acclimatisation limits start above 3,000 m, so this pace is fine for most fit walkers.';
        } else if (!jumps.length && !noRest.length) {
            status = 'good';
            headline = 'Follows the acclimatisation guideline';
            advice = `Above 3,000 m you never sleep more than 500 m higher than the night before, and rest nights come in time. Highest night: ${fmtNum(maxSleep)} m.`;
        } else {
            status = 'warning';
            const parts = [];
            if (jumps.length) parts.push(`${plural(jumps.length, 'night')} ${jumps.length === 1 ? 'climbs' : 'climb'} more than 500 m`);
            if (noRest.length) parts.push(`${plural(noRest.length, 'night')} ${noRest.length === 1 ? 'comes' : 'come'} after 3 days of climbing with no rest`);
            headline = `Faster than advised: ${parts.join(', ')}`;
            const first = nights.find(n => n.flag);
            advice = `Many groups still do this, but it raises the risk of altitude sickness. A spare night before day ${first.day}, or a slower start, would make it safer. Highest night: ${fmtNum(maxSleep)} m.`;
        }
        return { nights, status, headline, advice, highNights, maxSleep };
    }

    function nightNote(n) {
        if (n.jump) return `${fmtNum(n.gain)} m higher than the night before, more than the advised 500 m`;
        if (n.noRest) return 'Fourth night of climbing in a row without a rest night';
        return '';
    }

    /* ---------- Altitude profile (inline SVG) ----------
       One line for where you sleep, dotted climbs to each day's high point,
       a hairline at 3,000 m and a warning triangle on nights that go too fast. */

    const C = {
        line: '#2d5148', area: 'rgba(45,81,72,.09)', high: '#56665f', grid: '#d3ddd9',
        text: '#56665f', ink: '#13201c', warn: '#b26b00', surface: '#ffffff'
    };

    function profileSvg(trek, itin, { w = 720, h = 300 } = {}) {
        const check = checkAcclim(itin);
        const nights = check.nights;
        const n = nights.length;
        const pad = { l: 58, r: 18, t: 26, b: 34 };
        const values = [itin.start, ...nights.map(d => d.sleep), ...nights.map(d => d.high || 0), trek.maxAlt].filter(Boolean);
        const lo = Math.max(0, Math.floor((Math.min(...values) - 250) / 500) * 500);
        const hi = Math.ceil((Math.max(...values) + 250) / 500) * 500;
        const span = hi - lo;
        const stepY = span > 3000 ? 1000 : 500;
        const pw = w - pad.l - pad.r;
        const ph = h - pad.t - pad.b;
        const x = i => pad.l + (n ? (i / n) * pw : 0);
        const y = alt => pad.t + ph - ((alt - lo) / span) * ph;
        const r1 = v => Math.round(v * 10) / 10;

        const out = [];
        out.push(`<svg class="profile-svg" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="profTitle-${trek.id}" xmlns="http://www.w3.org/2000/svg">`);
        out.push(`<title id="profTitle-${trek.id}">Sleeping altitude for each night of the ${esc(trek.name)} trek, from ${fmtNum(itin.start)} m at the start to a highest night of ${fmtNum(check.maxSleep)} m. ${esc(check.headline)}.</title>`);

        // Grid and axis labels
        for (let a = lo; a <= hi; a += stepY) {
            out.push(`<line class="pf-grid" x1="${pad.l}" x2="${w - pad.r}" y1="${r1(y(a))}" y2="${r1(y(a))}" stroke="${C.grid}" stroke-width="1"/>`);
            out.push(`<text x="${pad.l - 8}" y="${r1(y(a) + 4)}" text-anchor="end" class="prof-axis">${fmtNum(a)} m</text>`);
        }
        // 3,000 m reference
        if (RULE.from > lo && RULE.from < hi) {
            const yr = r1(y(RULE.from));
            out.push(`<line class="pf-ref" x1="${pad.l}" x2="${w - pad.r}" y1="${yr}" y2="${yr}" stroke="${C.ink}" stroke-width="1" stroke-dasharray="4 4" opacity=".55"/>`);
            out.push(`<text x="${w - pad.r}" y="${yr - 6}" text-anchor="end" class="prof-ref">3,000 m: go slower above this</text>`);
        }
        // X labels
        const every = n > 24 ? 3 : n > 14 ? 2 : 1;
        out.push(`<text x="${pad.l}" y="${h - 10}" text-anchor="middle" class="prof-axis">Start</text>`);
        nights.forEach((d, i) => {
            if ((i + 1) % every === 0 || i === n - 1) {
                out.push(`<text x="${r1(x(i + 1))}" y="${h - 10}" text-anchor="middle" class="prof-axis">${d.day}</text>`);
            }
        });

        // Area and line for sleeping altitude
        const pts = [[x(0), y(itin.start)], ...nights.map((d, i) => [x(i + 1), y(d.sleep)])];
        const linePath = pts.map(([px, py], i) => `${i ? 'L' : 'M'}${r1(px)} ${r1(py)}`).join(' ');
        out.push(`<path class="pf-area" d="${linePath} L${r1(x(n))} ${pad.t + ph} L${pad.l} ${pad.t + ph} Z" fill="${C.area}"/>`);

        // Dotted climbs to the day's high point
        nights.forEach((d, i) => {
            const prevSleep = i ? nights[i - 1].sleep : itin.start;
            if (d.high && d.high > Math.max(d.sleep, prevSleep) + 40) {
                const hx = r1((x(i) + x(i + 1)) / 2);
                const hy = r1(y(d.high));
                out.push(`<path class="pf-high" d="M${r1(pts[i][0])} ${r1(pts[i][1])} L${hx} ${hy} L${r1(pts[i + 1][0])} ${r1(pts[i + 1][1])}" fill="none" stroke="${C.high}" stroke-width="1.5" stroke-dasharray="2 3"/>`);
                out.push(`<circle class="pf-high-dot" cx="${hx}" cy="${hy}" r="4" fill="${C.surface}" stroke="${C.high}" stroke-width="2"/>`);
            }
        });

        out.push(`<path class="pf-line" d="${linePath}" fill="none" stroke="${C.line}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`);

        // Night markers: dot, or a warning triangle with its gain
        out.push(`<circle class="pf-dot" cx="${r1(pts[0][0])}" cy="${r1(pts[0][1])}" r="4.5" fill="${C.line}" stroke="${C.surface}" stroke-width="2"/>`);
        nights.forEach((d, i) => {
            const [px, py] = pts[i + 1];
            if (d.flag) {
                const s = 7;
                out.push(`<path class="pf-warn" d="M${r1(px)} ${r1(py - s)} L${r1(px + s)} ${r1(py + s * 0.75)} L${r1(px - s)} ${r1(py + s * 0.75)} Z" fill="${C.warn}" stroke="${C.surface}" stroke-width="2" stroke-linejoin="round"/>`);
                if (d.jump) {
                    out.push(`<text x="${r1(px)}" y="${r1(py - s - 6)}" text-anchor="middle" class="prof-flag">+${fmtNum(d.gain)}</text>`);
                }
            } else {
                out.push(`<circle class="pf-dot" cx="${r1(px)}" cy="${r1(py)}" r="4.5" fill="${C.line}" stroke="${C.surface}" stroke-width="2"/>`);
            }
        });

        // Hover targets, wider than the marks
        const colW = n ? pw / n : pw;
        nights.forEach((d, i) => {
            const tip = [`Day ${d.day}: ${d.title}`, `Sleep at ${fmtNum(d.sleep)} m (${d.gain >= 0 ? '+' : '−'}${fmtNum(Math.abs(d.gain))} m)`];
            if (d.high && d.high > d.sleep) tip.push(`High point ${fmtNum(d.high)} m`);
            if (d.flag) tip.push(`⚠ ${nightNote(d)}`);
            out.push(`<rect class="prof-hit" x="${r1(x(i + 1) - colW / 2)}" y="${pad.t}" width="${r1(colW)}" height="${ph}" fill="transparent" data-tip="${esc(tip.join('\n'))}" data-x="${r1(x(i + 1))}"/>`);
        });

        out.push('</svg>');
        return out.join('');
    }

    function legendHtml(check) {
        return `<ul class="prof-legend">
            <li><span class="lg-line" aria-hidden="true"></span>Where you sleep</li>
            <li><span class="lg-high" aria-hidden="true"></span>Day's high point</li>
            ${check.status === 'warning' ? '<li><span class="lg-warn" aria-hidden="true"></span>Faster than advised</li>' : ''}
        </ul>`;
    }

    function verdictHtml(check) {
        const icon = check.status === 'good' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill';
        return `<div class="acclim acclim-${check.status}">
            <i class="bi ${icon}" aria-hidden="true"></i>
            <div><p class="acclim-head"><span class="acclim-label">${check.status === 'good' ? 'Good pace' : 'Check the pace'}</span> ${esc(check.headline)}</p>
            <p>${esc(check.advice)}</p></div>
        </div>`;
    }

    function daysHtml(itin) {
        const check = checkAcclim(itin);
        return `<ol class="itin">${check.nights.map(d => `
            <li class="${d.flag ? 'is-flag' : ''}">
                <span class="itin-day">Day ${d.day}</span>
                <span class="itin-title">${esc(d.title)}</span>
                <span class="itin-alt mono">${fmtNum(d.sleep)} m <small>${d.gain >= 0 ? '+' : '−'}${fmtNum(Math.abs(d.gain))}</small>${d.high && d.high > d.sleep ? `<small class="itin-high">high ${fmtNum(d.high)} m</small>` : ''}</span>
                ${d.flag ? `<span class="itin-flag"><i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i> ${esc(nightNote(d))}</span>` : ''}
            </li>`).join('')}</ol>`;
    }

    /* Full day-by-day block: verdict, legend, chart, then the list (the table view). */
    function itineraryHtml(trek, itin) {
        const check = checkAcclim(itin);
        return `${verdictHtml(check)}
            <figure class="profile">
                ${legendHtml(check)}
                <div class="profile-plot">${profileSvg(trek, itin)}<div class="prof-tip" role="status" hidden></div></div>
                <figcaption>Sleeping altitude by night. The guideline: above 3,000 m, sleep no more than 500 m higher each night and rest every 3 to 4 days. Altitudes are approximate.</figcaption>
            </figure>
            ${daysHtml(itin)}`;
    }

    /* Tooltip for the profile chart (browser only). */
    function bindProfile(root) {
        const plot = root.querySelector('.profile-plot');
        if (!plot || plot.dataset.bound) return;
        plot.dataset.bound = '1';
        const tip = plot.querySelector('.prof-tip');
        const svg = plot.querySelector('svg');
        const show = rect => {
            const lines = rect.dataset.tip.split('\n');
            tip.innerHTML = lines.map((l, i) => i ? `<span>${esc(l)}</span>` : `<b>${esc(l)}</b>`).join('');
            tip.hidden = false;
            const box = svg.getBoundingClientRect();
            const vb = svg.viewBox.baseVal;
            const px = (parseFloat(rect.dataset.x) / vb.width) * box.width;
            const tw = tip.offsetWidth;
            tip.style.left = `${Math.max(0, Math.min(box.width - tw, px - tw / 2))}px`;
            plot.querySelectorAll('.prof-hit.on').forEach(r => r.classList.remove('on'));
            rect.classList.add('on');
        };
        const hide = () => { tip.hidden = true; plot.querySelectorAll('.prof-hit.on').forEach(r => r.classList.remove('on')); };
        plot.addEventListener('pointerover', e => { if (e.target.classList.contains('prof-hit')) show(e.target); });
        plot.addEventListener('pointerleave', hide);
        plot.addEventListener('click', e => { if (e.target.classList.contains('prof-hit')) show(e.target); });
    }

    /* ---------- Weather (Open-Meteo, free, no key) ---------- */

    const WX = [
        [[0], 'Clear', 'bi-sun'], [[1], 'Mostly clear', 'bi-sun'], [[2], 'Partly cloudy', 'bi-cloud-sun'],
        [[3], 'Cloudy', 'bi-clouds'], [[45, 48], 'Fog', 'bi-cloud-fog2'],
        [[51, 53, 55], 'Drizzle', 'bi-cloud-drizzle'], [[56, 57, 66, 67], 'Freezing rain', 'bi-cloud-sleet'],
        [[61, 63], 'Rain', 'bi-cloud-rain'], [[65], 'Heavy rain', 'bi-cloud-rain-heavy'],
        [[71, 73], 'Snow', 'bi-cloud-snow'], [[75], 'Heavy snow', 'bi-snow'], [[77], 'Snow grains', 'bi-snow2'],
        [[80, 81, 82], 'Showers', 'bi-cloud-rain'], [[85, 86], 'Snow showers', 'bi-cloud-snow'],
        [[95], 'Thunder', 'bi-cloud-lightning-rain'], [[96, 99], 'Hail storms', 'bi-cloud-hail']
    ];
    const wxFor = code => {
        const hit = WX.find(([codes]) => codes.includes(code));
        return hit ? { label: hit[1], icon: hit[2] } : { label: 'Mixed', icon: 'bi-cloud' };
    };
    const WX_TTL = 3 * 60 * 60 * 1000;

    function weatherUrl(t) {
        const q = new URLSearchParams({
            latitude: t.lat, longitude: t.lng, elevation: t.maxAlt,
            daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,snowfall_sum,wind_speed_10m_max',
            timezone: 'auto', forecast_days: 7
        });
        return `https://api.open-meteo.com/v1/forecast?${q}`;
    }

    function readCache(key) {
        try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
    }
    function writeCache(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage full or blocked */ }
    }

    async function getWeather(t) {
        const key = `tt-wx-${t.id}`;
        const cached = readCache(key);
        if (cached && Date.now() - cached.at < WX_TTL) return cached;
        try {
            const res = await fetch(weatherUrl(t));
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            if (!data.daily || !data.daily.time) throw new Error('No forecast');
            const fresh = { at: Date.now(), daily: data.daily };
            writeCache(key, fresh);
            return fresh;
        } catch (err) {
            if (cached) return { ...cached, stale: true };
            throw err;
        }
    }

    function weatherHtml(t, wx) {
        const d = wx.daily;
        const day = (iso, i) => i === 0 ? 'Today' : new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'short' });
        const deg = v => `${Math.round(v) < 0 ? '−' : ''}${Math.abs(Math.round(v))}°`;
        const tiles = d.time.map((iso, i) => {
            const w = wxFor(d.weather_code[i]);
            const snow = d.snowfall_sum[i] || 0;
            const rain = d.precipitation_sum[i] || 0;
            const wet = snow >= 0.5 ? `${Math.round(snow)} cm snow` : rain >= 0.5 ? `${Math.round(rain)} mm rain` : 'Dry';
            const wind = d.wind_speed_10m_max[i] >= 40 ? `<span class="wx-wind"><i class="bi bi-wind" aria-hidden="true"></i> ${Math.round(d.wind_speed_10m_max[i])} km/h</span>` : '';
            return `<li>
                <span class="wx-day">${day(iso, i)}</span>
                <i class="bi ${w.icon} wx-icon" aria-hidden="true"></i>
                <span class="wx-label">${w.label}</span>
                <span class="wx-temp mono"><b>${deg(d.temperature_2m_max[i])}</b> / ${deg(d.temperature_2m_min[i])}</span>
                <span class="wx-wet">${wet}</span>${wind}
            </li>`;
        }).join('');
        const when = new Date(wx.at).toLocaleString('en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit' });
        return `<ul class="wx-days">${tiles}</ul>
            <p class="wx-note">Forecast for about ${fmtNum(t.maxAlt)} m, the trek's high point. Valleys will be warmer.
            ${wx.stale ? `<b>You're offline: this is the forecast saved ${when}.</b>` : `Updated ${when}.`}
            Mountain weather changes fast, so check again before you set out.
            Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a> (CC BY 4.0).</p>`;
    }

    async function renderWeather(el, t) {
        if (!el) return;
        el.dataset.trek = t.id;
        el.innerHTML = '<p class="wx-loading"><i class="bi bi-cloud" aria-hidden="true"></i> Loading the 7-day forecast…</p>';
        try {
            const wx = await getWeather(t);
            if (el.dataset.trek !== t.id) return;
            el.innerHTML = weatherHtml(t, wx);
        } catch {
            if (el.dataset.trek !== t.id) return;
            el.innerHTML = `<p class="wx-loading"><i class="bi bi-wifi-off" aria-hidden="true"></i> The forecast couldn't load. ${navigator.onLine === false ? 'You seem to be offline.' : 'Please try again later.'}</p>`;
        }
    }

    /* ---------- Share ---------- */

    function closeShareMenus() {
        document.querySelectorAll('.share-menu').forEach(m => m.remove());
    }

    async function share(anchor, { title, text, url }) {
        if (navigator.share) {
            try { await navigator.share({ title, text, url }); return; } catch (err) {
                if (err && err.name === 'AbortError') return;
            }
        }
        const open = anchor.parentElement.querySelector('.share-menu');
        closeShareMenus();
        if (open) return;
        const msg = `${text} ${url}`;
        const menu = document.createElement('div');
        menu.className = 'share-menu';
        menu.setAttribute('role', 'menu');
        menu.innerHTML = `
            <button type="button" role="menuitem" data-share="copy"><i class="bi bi-link-45deg" aria-hidden="true"></i> Copy link</button>
            <a role="menuitem" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> WhatsApp</a>
            <a role="menuitem" href="mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(msg)}"><i class="bi bi-envelope" aria-hidden="true"></i> Email</a>`;
        const host = anchor.parentElement;
        if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
        host.appendChild(menu);
        const left = Math.min(anchor.offsetLeft, host.clientWidth - menu.offsetWidth);
        menu.style.left = `${Math.max(0, left)}px`;
        menu.style.top = `${anchor.offsetTop + anchor.offsetHeight + 6}px`;
        menu.querySelector('[data-share="copy"]').addEventListener('click', async e => {
            const btn = e.currentTarget;
            try { await navigator.clipboard.writeText(url); btn.innerHTML = '<i class="bi bi-check2" aria-hidden="true"></i> Link copied'; } catch {
                window.prompt('Copy this link', url);
            }
            setTimeout(closeShareMenus, 1200);
        });
        menu.querySelector('button').focus();
        setTimeout(() => {
            const away = e => { if (!menu.contains(e.target) && e.target !== anchor) { closeShareMenus(); off(); } };
            const esc = e => { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); closeShareMenus(); anchor.focus(); off(); } };
            const off = () => { document.removeEventListener('click', away, true); document.removeEventListener('keydown', esc, true); };
            document.addEventListener('click', away, true);
            document.addEventListener('keydown', esc, true);
        });
    }

    /* ---------- Offline app ---------- */

    function registerSW(path) {
        if (!('serviceWorker' in navigator)) return;
        if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
        window.addEventListener('load', () => navigator.serviceWorker.register(path).catch(() => { }));
    }

    function setupInstall(btn) {
        if (!btn) return;
        let prompt = null;
        window.addEventListener('beforeinstallprompt', e => {
            e.preventDefault();
            prompt = e;
            btn.hidden = false;
        });
        btn.addEventListener('click', async () => {
            if (!prompt) return;
            prompt.prompt();
            await prompt.userChoice.catch(() => null);
            prompt = null;
            btn.hidden = true;
        });
        window.addEventListener('appinstalled', () => { btn.hidden = true; });
    }

    /* ---------- Light / dark theme ----------
       The page's <head> sets data-theme before it draws (no flash). This wires the
       button: a saved choice wins; with no choice the device setting is followed. */

    function setupTheme(btn) {
        const root = document.documentElement;
        const media = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
        const saved = () => { try { return localStorage.getItem('tt-theme'); } catch { return null; } };
        const paint = () => {
            const dark = root.dataset.theme === 'dark';
            document.querySelectorAll('.brand img').forEach(img => {
                img.src = img.src.replace(dark ? /logo\.svg$/ : /logo-reversed\.svg$/, dark ? 'logo-reversed.svg' : 'logo.svg');
            });
            const meta = document.querySelector('meta[name="theme-color"]');
            if (meta) meta.content = dark ? '#0f1816' : '#0b201c';
            if (!btn) return;
            btn.setAttribute('aria-pressed', dark);
            btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
            btn.title = btn.getAttribute('aria-label');
            btn.innerHTML = `<i class="bi bi-${dark ? 'sun' : 'moon-stars'}" aria-hidden="true"></i>`;
        };
        const set = theme => { root.dataset.theme = theme; paint(); };
        if (!root.dataset.theme) set(saved() || (media && media.matches ? 'dark' : 'light'));
        paint();
        if (btn) {
            btn.hidden = false;
            btn.addEventListener('click', () => {
                const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
                try { localStorage.setItem('tt-theme', next); } catch { /* not saved: this visit only */ }
                set(next);
            });
        }
        if (media && media.addEventListener) {
            media.addEventListener('change', e => { if (!saved()) set(e.matches ? 'dark' : 'light'); });
        }
    }

    return {
        setupTheme, packList, checkAcclim, profileSvg, itineraryHtml, bindProfile, nightNote,
        weatherUrl, renderWeather, share, registerSW, setupInstall, esc, fmtNum
    };
})();

if (typeof module !== 'undefined') module.exports = { TT };
