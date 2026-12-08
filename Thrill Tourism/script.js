/* Thrill Tourism: trek finder, altitude chart, season planner, trek match,
   map and trek details. Animations use Motion (motion.dev) when it has
   loaded and the visitor hasn't asked for reduced motion. */

/* ======================================================================
   Trek data. Add or edit a trek here and every section updates.
   Altitudes, distances and coordinates are approximate.
   months: 1 = January … 12 = December, the usual trekking window.
   ====================================================================== */
const TREKS = [
    {
        id: 'triund', name: 'Triund', short: 'Triund',
        region: 'Dharamshala', base: 'McLeod Ganj', mapQuery: 'Triund, Himachal Pradesh',
        lat: 32.259, lng: 76.355, maxAlt: 2850, days: 2, km: 18, difficulty: 'easy',
        months: [3, 4, 5, 6, 9, 10, 11, 12], tags: ['ridge', 'meadow'],
        route: ['McLeod Ganj', 'Galu Devi Temple', 'Magic View Café', 'Triund ridge'],
        summary: 'A short, steep climb to a grassy ridge facing the Dhauladhar range. The classic first overnight trek in Himachal.'
    },
    {
        id: 'kareri-lake', name: 'Kareri Lake', short: 'Kareri',
        region: 'Dharamshala', base: 'Kareri village', mapQuery: 'Kareri Lake, Himachal Pradesh',
        lat: 32.318, lng: 76.28, maxAlt: 2934, days: 3, km: 26, difficulty: 'easy',
        months: [4, 5, 6, 9, 10, 11], tags: ['lake', 'forest'],
        route: ['Kareri village', 'Reoti', 'Kareri Lake'],
        summary: 'Follows a mountain stream through oak and pine forest to a shallow lake fed by Dhauladhar snowmelt.'
    },
    {
        id: 'prashar-lake', name: 'Prashar Lake', short: 'Prashar',
        region: 'Mandi', base: 'Baggi', mapQuery: 'Prashar Lake, Mandi',
        lat: 31.754, lng: 77.101, maxAlt: 2730, days: 2, km: 16, difficulty: 'easy',
        months: [1, 2, 3, 4, 5, 6, 9, 10, 11, 12], tags: ['lake', 'temple'],
        route: ['Baggi', 'Forest trail', 'Prashar Lake'],
        summary: 'A meadow lake with a floating island and a three-tiered pagoda temple, with views over the Dhauladhar and Pir Panjal. Good in winter snow too.'
    },
    {
        id: 'serolsar-lake', name: 'Jalori Pass to Serolsar Lake', short: 'Serolsar',
        region: 'Tirthan & Banjar', base: 'Jalori Pass', mapQuery: 'Jalori Pass, Himachal Pradesh',
        lat: 31.53, lng: 77.37, maxAlt: 3120, days: 1, km: 10, difficulty: 'easy',
        months: [4, 5, 6, 9, 10, 11], tags: ['lake', 'forest'],
        route: ['Jalori Pass', 'Oak forest trail', 'Serolsar Lake'],
        summary: 'A gentle day walk from the top of Jalori Pass through oak forest to a small sacred lake.'
    },
    {
        id: 'kheerganga', name: 'Kheerganga', short: 'Kheerganga',
        region: 'Parvati Valley', base: 'Barshaini', mapQuery: 'Kheerganga, Himachal Pradesh',
        lat: 31.996, lng: 77.51, maxAlt: 2960, days: 2, km: 24, difficulty: 'easy',
        months: [4, 5, 6, 9, 10, 11], tags: ['hot-spring', 'meadow'],
        route: ['Barshaini', 'Nakthan', 'Rudranag waterfall', 'Kheerganga'],
        summary: 'Village and forest trails up the Parvati Valley to open meadows with a natural hot spring at the top.'
    },
    {
        id: 'churdhar', name: 'Churdhar Peak', short: 'Churdhar',
        region: 'Near Shimla', base: 'Nohradhar', mapQuery: 'Churdhar, Himachal Pradesh',
        lat: 30.87, lng: 77.46, maxAlt: 3647, days: 2, km: 36, difficulty: 'moderate',
        months: [4, 5, 6, 9, 10, 11], tags: ['summit', 'temple'],
        route: ['Nohradhar', 'Jamnala', 'Teesri', 'Churdhar summit'],
        summary: 'The highest peak of the outer Himalaya, topped by a Shirgul Maharaj shrine. The closest big summit to Shimla and Chandigarh.'
    },
    {
        id: 'chandrakhani-pass', name: 'Chandrakhani Pass', short: 'Chandrakhani',
        region: 'Kullu Valley', base: 'Rumsu', mapQuery: 'Chandrakhani Pass, Himachal Pradesh',
        lat: 32.09, lng: 77.24, maxAlt: 3660, days: 3, km: 22, difficulty: 'moderate',
        months: [5, 6, 9, 10], tags: ['pass', 'ridge'],
        route: ['Naggar', 'Rumsu', 'Chandrakhani Pass', 'Malana'],
        summary: 'A ridge walk above Naggar with wide views of the Pir Panjal and Parvati ranges, descending to the village of Malana.'
    },
    {
        id: 'beas-kund', name: 'Beas Kund', short: 'Beas Kund',
        region: 'Manali', base: 'Solang', mapQuery: 'Beas Kund, Himachal Pradesh',
        lat: 32.37, lng: 77.08, maxAlt: 3700, days: 3, km: 16, difficulty: 'moderate',
        months: [5, 6, 9, 10], tags: ['lake', 'glacier'],
        route: ['Solang', 'Dhundi', 'Bakarthach', 'Beas Kund'],
        summary: 'The glacial source of the Beas river, in a bowl beneath Hanuman Tibba and the Seven Sisters peaks.'
    },
    {
        id: 'bhrigu-lake', name: 'Bhrigu Lake', short: 'Bhrigu',
        region: 'Manali', base: 'Gulaba', mapQuery: 'Bhrigu Lake, Himachal Pradesh',
        lat: 32.285, lng: 77.226, maxAlt: 4235, days: 4, km: 26, difficulty: 'moderate',
        months: [5, 6, 9, 10], tags: ['lake', 'meadow'],
        route: ['Gulaba', 'Jonker Thatch', 'Rola Kholi', 'Bhrigu Lake'],
        summary: 'Wide alpine meadows climb to a high lake that often stays frozen into early summer.'
    },
    {
        id: 'hampta-pass', name: 'Hampta Pass', short: 'Hampta',
        region: 'Manali', base: 'Jobra', mapQuery: 'Hampta Pass, Himachal Pradesh',
        lat: 32.26, lng: 77.36, maxAlt: 4270, days: 5, km: 26, difficulty: 'moderate',
        months: [6, 7, 8, 9], tags: ['pass', 'valley'],
        route: ['Jobra', 'Chika', 'Balu ka Ghera', 'Hampta Pass', 'Shea Goru', 'Chatru'],
        summary: 'A crossover from the green Kullu valley into the stark rain-shadow desert of Lahaul. One of the few treks that works in the monsoon.'
    },
    {
        id: 'indrahar-pass', name: 'Indrahar Pass', short: 'Indrahar',
        region: 'Dharamshala', base: 'McLeod Ganj', mapQuery: 'Indrahar Pass, Himachal Pradesh',
        lat: 32.33, lng: 76.38, maxAlt: 4342, days: 4, km: 35, difficulty: 'hard',
        months: [5, 6, 9, 10], tags: ['pass', 'ridge'],
        route: ['McLeod Ganj', 'Triund', 'Lahesh Caves', 'Indrahar Pass'],
        summary: 'Carries on past Triund over boulder fields to a pass on the Dhauladhar crest, looking down into the Chamba valley.'
    },
    {
        id: 'pin-parvati-pass', name: 'Pin Parvati Pass', short: 'Pin Parvati',
        region: 'Parvati Valley', base: 'Barshaini', mapQuery: 'Pin Parvati Pass, Himachal Pradesh',
        lat: 31.95, lng: 77.83, maxAlt: 5319, days: 11, km: 110, difficulty: 'hard',
        months: [7, 8, 9], tags: ['pass', 'glacier'],
        route: ['Barshaini', 'Kheerganga', 'Tunda Bhuj', 'Thakur Kuan', 'Odi Thach', 'Mantalai Lake', 'Pin Parvati Pass', 'Mud'],
        summary: 'A long, expedition-style crossing from the Parvati Valley over glaciers into the Pin Valley of Spiti. For experienced trekkers with a guide.'
    }
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTH_NOTES = [
    'Deep winter. Most trails are under snow. Lower lakes such as Prashar make good snow treks with warm gear.',
    'Still winter. Short days and heavy snow above about 3,000 m.',
    'Snow melts on the lower trails and Triund opens up. Higher routes are still snowbound.',
    'Spring. Rhododendrons flower on the forest trails and the mid-altitude treks open.',
    'Pre-monsoon season starts. Most trails are open, though high passes can still hold old snow.',
    'The busiest month. Long days and open passes, with the monsoon arriving towards the end.',
    'Monsoon. Landslides and swollen streams on most routes. Rain-shadow crossings such as Hampta Pass are the usual choice.',
    'Monsoon continues. Stick to rain-shadow routes and check road conditions before you travel.',
    'After the monsoon: clear skies, green meadows and the best month for high passes.',
    'Crisp, clear weather. Excellent for passes and lakes before the first snow.',
    'Cold nights and clear days. Lower trails are still good, and high passes start to close.',
    'Winter sets in. Keep to lower trails and expect snow and short days.'
];
const PACK_BASE = [
    'Broken-in trekking boots', 'Rain shell jacket', 'Fleece or warm mid-layer', 'Down or synthetic jacket',
    'Headlamp and spare batteries', 'Water bottle and purification', 'Sunscreen and sunglasses',
    'First-aid kit and your medicines', 'Trail snacks', 'Bag to carry rubbish back down'
];
const PACK_HIGH = ['Warm hat and gloves', 'Trekking poles'];
const PACK_SNOW = ['Microspikes or gaiters for snow', 'Sleeping bag rated below freezing'];
const DIFF_LEVEL = { easy: 1, moderate: 2, hard: 3 };
const DIFF_LABEL = { easy: 'Easy', moderate: 'Moderate', hard: 'Hard' };
const AMS_ALT = 2500;
const NOW_MONTH = new Date().getMonth() + 1;

/* ---------- Motion ---------- */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const M = (!reduceMotion && window.Motion) ? window.Motion : null;
const EASE = [0.2, 0.8, 0.2, 1];

function animateIn(targets, keyframes, options = {}) {
    if (!M) return null;
    return M.animate(targets, keyframes, { duration: 0.6, ease: EASE, ...options });
}

/* ---------- Helpers ---------- */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const fmt = n => Math.round(n).toLocaleString('en-US');
const byId = id => TREKS.find(t => t.id === id);

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
}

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

function distanceKm(a, b) {
    const toRad = d => d * Math.PI / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(h));
}

function storageGet(key, fallback) {
    try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
    } catch (e) {
        return fallback;
    }
}

function storageSet(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        // Storage can be blocked (private mode). Choices then last for this visit only.
    }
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

/* ======================================================================
   State
   ====================================================================== */

const state = {
    query: '',
    difficulty: 'all',
    maxDays: 11,
    month: 0,
    region: 'all',
    sort: 'alt-desc',
    savedOnly: false,
    userPos: null,
    favourites: new Set(storageGet('tt-favourites', [])),
    packed: storageGet('tt-packed', {})
};

function saveFavourites() {
    storageSet('tt-favourites', [...state.favourites]);
}

function toggleFavourite(id) {
    if (state.favourites.has(id)) state.favourites.delete(id); else state.favourites.add(id);
    saveFavourites();
}

/* ======================================================================
   Trek finder
   ====================================================================== */

const els = {
    grid: $('#trekGrid'),
    search: $('#search'),
    maxDays: $('#maxDays'),
    maxDaysOut: $('#maxDaysOut'),
    month: $('#month'),
    region: $('#region'),
    sort: $('#sort'),
    resultCount: $('#resultCount'),
    empty: $('#emptyState'),
    savedOnly: $('#savedOnly'),
    savedCount: $('#savedCount'),
    locationMessage: $('#locationMessage')
};

function fillFinderOptions() {
    MONTH_NAMES.forEach((name, i) => els.month.add(new Option(name, i + 1)));
    [...new Set(TREKS.map(t => t.region))].sort().forEach(r => els.region.add(new Option(r, r)));
}

function filteredTreks() {
    const q = state.query.trim().toLowerCase();
    let list = TREKS.filter(t => {
        if (state.savedOnly && !state.favourites.has(t.id)) return false;
        if (state.difficulty !== 'all' && t.difficulty !== state.difficulty) return false;
        if (t.days > state.maxDays) return false;
        if (state.month && !t.months.includes(state.month)) return false;
        if (state.region !== 'all' && t.region !== state.region) return false;
        if (q && !`${t.name} ${t.region} ${t.base} ${t.route.join(' ')} ${t.tags.join(' ')}`.toLowerCase().includes(q)) return false;
        return true;
    }).map(t => ({ ...t, distance: state.userPos ? distanceKm(state.userPos, t) : undefined }));

    const sorters = {
        'alt-desc': (a, b) => b.maxAlt - a.maxAlt,
        'alt-asc': (a, b) => a.maxAlt - b.maxAlt,
        'days-asc': (a, b) => a.days - b.days || a.maxAlt - b.maxAlt,
        name: (a, b) => a.name.localeCompare(b.name),
        distance: (a, b) => (a.distance ?? 0) - (b.distance ?? 0)
    };
    return list.sort(sorters[state.sort] || sorters['alt-desc']);
}

function seasonStrip(months, large = false) {
    return MONTHS.map((m, i) => {
        const on = months.includes(i + 1);
        const now = i + 1 === NOW_MONTH;
        return `<span class="${on ? 'on' : ''}${now ? ' now' : ''}" title="${MONTH_NAMES[i]}${on ? ': good' : ''}">${large ? m[0] : ''}</span>`;
    }).join('');
}

function cardHtml(t) {
    const fav = state.favourites.has(t.id);
    const distance = t.distance !== undefined
        ? `<span class="distance"><i class="bi bi-cursor-fill" aria-hidden="true"></i> ~${fmt(t.distance)} km away</span>` : '';
    return `
    <article class="trek-card" data-id="${t.id}">
        <div class="trek-art">
            ${trekArt(t)}
            <span class="pill ${t.difficulty}">${DIFF_LABEL[t.difficulty]}</span>
            <span class="trek-alt-badge">${fmt(t.maxAlt)}<small> m</small></span>
        </div>
        <button type="button" class="fav-btn" data-action="fav" aria-pressed="${fav}"
            aria-label="${fav ? 'Remove' : 'Save'} ${escapeHtml(t.name)}">
            <i class="bi bi-heart${fav ? '-fill' : ''}" aria-hidden="true"></i>
        </button>
        <div class="trek-body">
            <p class="trek-region"><i class="bi bi-geo-alt" aria-hidden="true"></i> ${escapeHtml(t.region)} · from ${escapeHtml(t.base)}</p>
            <h3 class="trek-name"><button type="button" class="trek-open" data-action="open">${escapeHtml(t.name)}</button></h3>
            <p class="trek-facts">
                <span><b>${t.days}</b> day${t.days > 1 ? 's' : ''}</span>
                <span><b>~${t.km}</b> km</span>
                <span>${monthRange(t.months)}</span>
                ${distance}
            </p>
            <div class="season-strip" aria-label="Best months: ${monthRange(t.months)}">${seasonStrip(t.months)}</div>
        </div>
    </article>`;
}

let firstFinderRender = true;

function renderFinder() {
    const list = filteredTreks();
    els.grid.innerHTML = list.map(cardHtml).join('');
    els.empty.hidden = list.length > 0;
    els.savedCount.textContent = state.favourites.size;
    els.savedOnly.setAttribute('aria-pressed', state.savedOnly);
    const nearest = state.sort === 'distance' && state.userPos ? ', nearest first' : '';
    els.resultCount.textContent = `${list.length} of ${TREKS.length} treks${nearest}`;

    const cards = $$('.trek-card', els.grid);
    if (M && cards.length) {
        if (firstFinderRender) {
            // Hold the cards until the grid scrolls into view, then stagger them in.
            M.inView(els.grid, () => {
                animateIn($$('.trek-card', els.grid), { opacity: [0, 1], y: [40, 0] },
                    { delay: M.stagger(0.07), duration: 0.7 });
            }, { amount: 0.1 });
        } else {
            animateIn(cards, { opacity: [0, 1], y: [16, 0], scale: [0.97, 1] },
                { delay: M.stagger(0.035), duration: 0.45 });
        }
    }
    firstFinderRender = false;
    cards.forEach(addTilt);
}

function addTilt(card) {
    if (!M || !window.matchMedia('(hover: hover)').matches) return;
    card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        M.animate(card, { rotateY: x * 8, rotateX: -y * 8, transformPerspective: 900 },
            { type: 'spring', stiffness: 260, damping: 22 });
    });
    card.addEventListener('pointerleave', () => {
        M.animate(card, { rotateY: 0, rotateX: 0 }, { type: 'spring', stiffness: 200, damping: 20 });
    });
}

function readFinder() {
    state.query = els.search.value;
    state.difficulty = $('input[name="difficulty"]:checked').value;
    state.maxDays = Number(els.maxDays.value);
    state.month = Number(els.month.value);
    state.region = els.region.value;
    state.sort = els.sort.value;
    els.maxDaysOut.textContent = state.maxDays;
}

function resetFinder() {
    $('#finder').reset();
    state.savedOnly = false;
    if (state.userPos) els.sort.value = 'distance';
    readFinder();
    renderFinder();
}

function bindFinder() {
    $('#finder').addEventListener('input', () => { readFinder(); renderFinder(); });
    $('#finder').addEventListener('submit', e => e.preventDefault());
    els.savedOnly.addEventListener('click', () => { state.savedOnly = !state.savedOnly; renderFinder(); });
    $('#resetFilters').addEventListener('click', resetFinder);
    $('#emptyReset').addEventListener('click', resetFinder);

    els.grid.addEventListener('click', e => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const trek = byId(btn.closest('[data-id]').dataset.id);
        if (btn.dataset.action === 'fav') {
            toggleFavourite(trek.id);
            const fav = state.favourites.has(trek.id);
            btn.setAttribute('aria-pressed', fav);
            btn.setAttribute('aria-label', `${fav ? 'Remove' : 'Save'} ${trek.name}`);
            btn.innerHTML = `<i class="bi bi-heart${fav ? '-fill' : ''}" aria-hidden="true"></i>`;
            els.savedCount.textContent = state.favourites.size;
            if (M) M.animate(btn, { scale: [1, 1.35, 1] }, { duration: 0.35 });
            if (state.savedOnly) renderFinder();
        } else {
            openTrek(trek, btn);
        }
    });
}

/* ======================================================================
   Altitude chart
   ====================================================================== */

function renderChart() {
    const svg = $('#altChart');
    const W = 1000, H = 440, top = 30, bottom = 380, left = 50, right = 20, maxY = 6000;
    const y = alt => bottom - (alt / maxY) * (bottom - top);
    const treks = [...TREKS].sort((a, b) => a.maxAlt - b.maxAlt);
    const step = (W - left - right) / treks.length;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

    const grid = [0, 1000, 2000, 3000, 4000, 5000, 6000].map(v =>
        `<line x1="${left}" x2="${W - right}" y1="${y(v)}" y2="${y(v)}"/><text x="${left - 8}" y="${y(v) + 4}" text-anchor="end">${v ? fmt(v) : '0 m'}</text>`).join('');

    const peaks = treks.map((t, i) => {
        const cx = left + step * (i + 0.5);
        const half = step * 0.62;
        const py = y(t.maxAlt);
        const capY = py + (bottom - py) * 0.18;
        const capHalf = half * 0.18;
        const cap = t.maxAlt >= 4000
            ? `<path d="M${cx - capHalf} ${capY} L${cx} ${py} L${cx + capHalf} ${capY} Z" fill="#f4f8f8" class="cap"/>` : '';
        return `<g class="peak" data-id="${t.id}" tabindex="0" role="button"
                aria-label="${escapeHtml(t.name)}, ${fmt(t.maxAlt)} metres, ${DIFF_LABEL[t.difficulty]}. Open details.">
            <path d="M${cx - half} ${bottom} L${cx} ${py} L${cx + half} ${bottom} Z" fill="${i % 2 ? '#3f6b61' : '#4c7b70'}"/>
            ${cap}
            <text class="peak-value" x="${cx}" y="${py - 8}" text-anchor="middle">${fmt(t.maxAlt)}</text>
            <text class="label" x="${cx}" y="${bottom + 18}" text-anchor="middle">${escapeHtml(t.short)}</text>
            <circle cx="${cx}" cy="${bottom + 30}" r="4" style="fill:var(--${t.difficulty})"/>
        </g>`;
    }).join('');

    svg.innerHTML = `<title id="altChartTitle">Highest point of each trek, from ${fmt(treks[0].maxAlt)} m to ${fmt(treks[treks.length - 1].maxAlt)} m</title>
        <g class="grid">${grid}</g>
        <g class="peaks">${peaks}</g>
        <g class="ams"><line x1="${left}" x2="${W - right}" y1="${y(AMS_ALT)}" y2="${y(AMS_ALT)}"/>
            <text x="${W - right}" y="${y(AMS_ALT) - 8}" text-anchor="end">2,500 m · altitude sickness possible above</text></g>`;

    const tip = $('#chartTip');
    const wrap = svg.parentElement;
    const show = g => {
        const t = byId(g.dataset.id);
        $$('.peak.active', svg).forEach(p => p.classList.remove('active'));
        g.classList.add('active');
        const r = g.querySelector('path').getBoundingClientRect();
        const wr = wrap.getBoundingClientRect();
        tip.innerHTML = `<b>${escapeHtml(t.name)}</b>${fmt(t.maxAlt)} m · ${t.days} day${t.days > 1 ? 's' : ''} · ${DIFF_LABEL[t.difficulty]}`;
        tip.style.left = `${r.left + r.width / 2 - wr.left + wrap.scrollLeft}px`;
        tip.style.top = `${r.top - wr.top}px`;
        tip.hidden = false;
    };
    const hide = g => { g.classList.remove('active'); tip.hidden = true; };
    $$('.peak', svg).forEach(g => {
        g.addEventListener('pointerenter', () => show(g));
        g.addEventListener('pointerleave', () => hide(g));
        g.addEventListener('focus', () => show(g));
        g.addEventListener('blur', () => hide(g));
        g.addEventListener('click', () => openTrek(byId(g.dataset.id), g));
        g.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openTrek(byId(g.dataset.id), g); }
        });
    });

    if (M) {
        // Peaks rise from the ground when the chart scrolls into view.
        const shapes = $$('.peak path', svg);
        shapes.forEach(p => { p.style.transformBox = 'fill-box'; p.style.transformOrigin = '50% 100%'; });
        M.inView(svg, () => {
            animateIn(shapes, { scaleY: [0, 1] }, { delay: M.stagger(0.06), duration: 0.9 });
            animateIn($$('.peak-value', svg), { opacity: [0, 1] }, { delay: M.stagger(0.06, { startDelay: 0.5 }) });
            animateIn($('.ams', svg), { opacity: [0, 1] }, { delay: 1.1, duration: 0.8 });
        }, { amount: 0.3 });
    }
}

/* ======================================================================
   Season planner
   ====================================================================== */

function renderMonths() {
    const wrap = $('#months');
    const counts = MONTHS.map((_, i) => TREKS.filter(t => t.months.includes(i + 1)).length);
    const max = Math.max(...counts);
    wrap.innerHTML = MONTHS.map((m, i) => `
        <button type="button" class="month-btn" role="tab" id="month-${i + 1}" data-month="${i + 1}"
            aria-selected="false" aria-controls="seasonPanel" tabindex="-1">
            <span class="bar" style="height:${(counts[i] / max) * 100}%"></span>
            <span class="lbl">${m}</span><small>${counts[i]} trek${counts[i] === 1 ? '' : 's'}</small>
        </button>`).join('');
    wrap.addEventListener('click', e => {
        const b = e.target.closest('.month-btn');
        if (b) selectMonth(Number(b.dataset.month), true);
    });
    wrap.addEventListener('keydown', e => {
        const cur = Number($('.month-btn[aria-selected="true"]', wrap).dataset.month);
        const delta = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (delta) {
            e.preventDefault();
            selectMonth(((cur - 1 + delta + 12) % 12) + 1, true);
            $('.month-btn[aria-selected="true"]', wrap).focus();
        }
    });
    if (M) {
        M.inView(wrap, () => animateIn($$('.bar', wrap), { scaleY: [0, 1] }, { delay: M.stagger(0.04), duration: 0.8 }), { amount: 0.4 });
    }
    selectMonth(NOW_MONTH, false);

    $('#seasonList').addEventListener('click', e => {
        const b = e.target.closest('[data-id]');
        if (b) openTrek(byId(b.dataset.id), b);
    });
}

function selectMonth(month, animate) {
    $$('.month-btn').forEach(b => {
        const on = Number(b.dataset.month) === month;
        b.setAttribute('aria-selected', on);
        b.tabIndex = on ? 0 : -1;
    });
    $('#seasonPanel').setAttribute('aria-labelledby', `month-${month}`);
    const list = TREKS.filter(t => t.months.includes(month)).sort((a, b) => a.maxAlt - b.maxAlt);
    const now = month === NOW_MONTH ? ' (this month)' : '';
    $('#seasonNote').innerHTML = `<strong>${MONTH_NAMES[month - 1]}${now}.</strong> ${escapeHtml(MONTH_NOTES[month - 1])}`;
    $('#seasonList').innerHTML = list.length
        ? list.map(t => `<li><button type="button" data-id="${t.id}"><span class="dot ${t.difficulty}" aria-hidden="true"></span>${escapeHtml(t.name)} <span class="mono">${fmt(t.maxAlt)} m</span></button></li>`).join('')
        : '<li>No treks on this list are usually open this month.</li>';
    if (animate) animateIn($$('#seasonList li'), { opacity: [0, 1], x: [-12, 0] }, { delay: M ? M.stagger(0.04) : 0, duration: 0.35 });
}

/* ======================================================================
   Trek match quiz
   ====================================================================== */

const QUESTIONS = [
    {
        key: 'level', q: 'How much trekking have you done?', options: [
            { v: 1, icon: 'bi-emoji-smile', t: 'This would be my first trek', s: 'Happy walking, new to the mountains' },
            { v: 2, icon: 'bi-signpost-2', t: 'A few treks already', s: 'Comfortable with long, steep days' },
            { v: 3, icon: 'bi-snow2', t: 'I have crossed high passes', s: 'Fine with snow, boulders and altitude' }
        ]
    },
    {
        key: 'days', q: 'How many days can you spend on the trail?', options: [
            { v: 2, icon: 'bi-calendar-event', t: 'A weekend', s: '1 to 2 days' },
            { v: 5, icon: 'bi-calendar-week', t: 'Most of a week', s: '3 to 5 days' },
            { v: 11, icon: 'bi-calendar-range', t: 'A week or more', s: 'Up to 11 days' }
        ]
    },
    {
        key: 'want', q: 'What do you most want to reach?', options: [
            { v: 'lake', icon: 'bi-water', t: 'A mountain lake', s: 'Camp by still water' },
            { v: 'pass', icon: 'bi-flag', t: 'A high pass', s: 'Cross from one valley to the next' },
            { v: 'summit', icon: 'bi-triangle', t: 'A summit or ridge view', s: 'Big views in every direction' },
            { v: 'meadow', icon: 'bi-tree', t: 'Meadows and hot springs', s: 'Green slopes and easy camps' }
        ]
    }
];

const quiz = { step: 0, answers: {} };

function scoreTrek(t, a) {
    const diff = DIFF_LEVEL[t.difficulty];
    let score = 10 - 5 * Math.max(0, diff - a.level) - 1.5 * Math.max(0, a.level - diff);
    score += t.days <= a.days ? 4 - 0.4 * (a.days - t.days) : -6 * (t.days - a.days);
    const wants = { lake: ['lake'], pass: ['pass'], summit: ['summit', 'ridge'], meadow: ['meadow', 'hot-spring'] }[a.want];
    if (t.tags.some(tag => wants.includes(tag))) score += 5;
    if (t.months.includes(NOW_MONTH)) score += 0.5;
    return score;
}

function renderQuiz(direction = 1) {
    const stage = $('#quizStage');
    $('#quizBar').style.transform = `scaleX(${quiz.step / QUESTIONS.length})`;

    if (quiz.step < QUESTIONS.length) {
        const q = QUESTIONS[quiz.step];
        stage.innerHTML = `
            <p class="quiz-step">Question ${quiz.step + 1} of ${QUESTIONS.length}</p>
            <p class="quiz-q" id="quizQ">${q.q}</p>
            <div class="quiz-options" role="group" aria-labelledby="quizQ">
                ${q.options.map(o => `<button type="button" class="quiz-option" data-v="${o.v}">
                    <i class="bi ${o.icon}" aria-hidden="true"></i><span><b>${o.t}</b><small>${o.s}</small></span></button>`).join('')}
            </div>
            ${quiz.step ? '<button type="button" class="btn btn-ghost" id="quizBack" style="margin-top:1rem"><i class="bi bi-arrow-left" aria-hidden="true"></i> Back</button>' : ''}`;
    } else {
        const ranked = TREKS.map(t => ({ t, s: scoreTrek(t, quiz.answers) })).sort((a, b) => b.s - a.s);
        const best = ranked[0].t;
        const alts = ranked.slice(1, 3).map(r => r.t);
        stage.innerHTML = `
            <div class="quiz-result">
                <p class="quiz-step">Your match</p>
                <div class="quiz-pick">
                    <div class="mini-art">${trekArt(best, { w: 280, h: 175 })}</div>
                    <div>
                        <span class="pill ${best.difficulty}">${DIFF_LABEL[best.difficulty]}</span>
                        <h4>${escapeHtml(best.name)}</h4>
                        <p>${best.days} day${best.days > 1 ? 's' : ''} · up to ${fmt(best.maxAlt)} m · best ${monthRange(best.months)}</p>
                    </div>
                </div>
                <p class="quiz-alts">Also worth a look:
                    ${alts.map(t => `<button type="button" class="chip" data-id="${t.id}">${escapeHtml(t.name)}</button>`).join('')}</p>
                <div class="quiz-actions">
                    <button type="button" class="btn btn-signal" data-id="${best.id}">View ${escapeHtml(best.name)}</button>
                    <button type="button" class="btn btn-ghost" id="quizRestart"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Start over</button>
                </div>
            </div>`;
        if (M) animateIn($('.quiz-pick', stage), { scale: [0.92, 1], opacity: [0, 1] }, { type: 'spring', stiffness: 260, damping: 18 });
    }
    if (M) animateIn(stage, { opacity: [0, 1], x: [40 * direction, 0] }, { duration: 0.4 });
}

function bindQuiz() {
    $('#quizStage').addEventListener('click', e => {
        const opt = e.target.closest('.quiz-option');
        const open = e.target.closest('[data-id]');
        if (opt) {
            const q = QUESTIONS[quiz.step];
            quiz.answers[q.key] = isNaN(opt.dataset.v) ? opt.dataset.v : Number(opt.dataset.v);
            quiz.step++;
            renderQuiz(1);
            $('#quizStage button')?.focus({ preventScroll: true });
        } else if (e.target.closest('#quizBack')) {
            quiz.step--;
            renderQuiz(-1);
        } else if (e.target.closest('#quizRestart')) {
            quiz.step = 0;
            quiz.answers = {};
            renderQuiz(-1);
        } else if (open) {
            openTrek(byId(open.dataset.id), open);
        }
    });
    renderQuiz();
}

/* ======================================================================
   Map
   ====================================================================== */

function mapEmbedUrl(query, zoom = 11) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`;
}

function mapLinkUrl(query) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function setMap(query, caption, zoom) {
    const frame = $('#mapFrame');
    if (frame) frame.src = mapEmbedUrl(query, zoom);
    $('#mapCaption').textContent = caption;
}

function showTrekOnMap(trek, scroll = true) {
    setMap(trek.mapQuery, `${trek.name}: starts from ${trek.base}, ${trek.region}.`, 11);
    $$('#mapList button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === trek.id));
    if (scroll) $('#map').scrollIntoView();
}

function renderMapList() {
    const list = $('#mapList');
    list.innerHTML = [...TREKS].sort((a, b) => a.name.localeCompare(b.name)).map(t => `
        <li><button type="button" data-id="${t.id}" aria-pressed="false">
            <span class="dot ${t.difficulty}" aria-hidden="true"></span>${escapeHtml(t.name)}
            <span class="mono">${fmt(t.maxAlt)} m</span></button></li>`).join('');
    list.addEventListener('click', e => {
        const b = e.target.closest('[data-id]');
        if (b) showTrekOnMap(byId(b.dataset.id), false);
    });
}

/* ======================================================================
   Near me
   ====================================================================== */

function showLocationMessage(text) {
    els.locationMessage.textContent = text;
    els.locationMessage.hidden = !text;
}

function setNearMeBusy(busy) {
    $$('.js-near-me').forEach(btn => {
        btn.dataset.label ??= btn.innerHTML;
        btn.disabled = busy;
        btn.innerHTML = busy ? '<i class="bi bi-hourglass-split" aria-hidden="true"></i><span class="hide-sm"> Locating…</span>' : btn.dataset.label;
    });
}

function nearMe() {
    showLocationMessage('');
    if (!('geolocation' in navigator) || !window.isSecureContext) {
        showLocationMessage('Your browser can\'t share your location on this page. "Near me" needs a secure (https) address.');
        $('#treks').scrollIntoView();
        return;
    }
    setNearMeBusy(true);
    navigator.geolocation.getCurrentPosition(pos => {
        setNearMeBusy(false);
        state.userPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        const opt = $('option[value="distance"]', els.sort);
        opt.disabled = false;
        opt.textContent = 'Nearest first';
        els.sort.value = 'distance';
        readFinder();
        renderFinder();
        setMap(`${state.userPos.lat},${state.userPos.lng}`, 'Showing your location. Treks are sorted nearest first.', 9);
        $('#treks').scrollIntoView();
    }, err => {
        setNearMeBusy(false);
        showLocationMessage(err.code === err.PERMISSION_DENIED
            ? 'Location access is blocked. Allow it in your browser settings to sort treks by distance.'
            : 'We couldn\'t find your location. Please try again.');
        $('#treks').scrollIntoView();
    }, { timeout: 10000, maximumAge: 300000 });
}

/* ======================================================================
   Trek details dialog
   ====================================================================== */

const dlg = $('#trekDialog');
let returnFocus = null;
let currentTrek = null;

function packList(t) {
    let items = [...PACK_BASE];
    if (t.maxAlt >= 3600) items = items.concat(PACK_HIGH);
    if (t.maxAlt >= 4000 || t.difficulty === 'hard') items = items.concat(PACK_SNOW);
    return items;
}

function renderPack(t) {
    const done = new Set(state.packed[t.id] || []);
    const items = packList(t);
    $('#dlgPack').innerHTML = items.map((item, i) => `
        <li><label><input type="checkbox" id="pack-${t.id}-${i}" data-item="${escapeHtml(item)}" ${done.has(item) ? 'checked' : ''}>
        <span>${escapeHtml(item)}</span></label></li>`).join('');
    updatePackProgress(t);
}

function updatePackProgress(t) {
    const total = packList(t).length;
    const done = (state.packed[t.id] || []).length;
    $('#packCount').textContent = `${done} of ${total} packed`;
    $('#packBar').style.transform = `scaleX(${total ? done / total : 0})`;
}

function paintDialogFav(t) {
    const fav = state.favourites.has(t.id);
    const btn = $('#dlgFav');
    btn.innerHTML = `<i class="bi bi-heart${fav ? '-fill' : ''}" aria-hidden="true" style="color:var(--signal)"></i> ${fav ? 'Saved' : 'Save trek'}`;
    btn.setAttribute('aria-pressed', fav);
}

function openTrek(t, opener) {
    currentTrek = t;
    returnFocus = opener || document.activeElement;
    $('#dlgArt').innerHTML = trekArt(t, { w: 760, h: 332 });
    const pill = $('#dlgDifficulty');
    pill.className = `pill ${t.difficulty}`;
    pill.textContent = DIFF_LABEL[t.difficulty];
    $('#dlgTitle').textContent = t.name;
    $('#dlgRegion').textContent = `${t.region} · trailhead: ${t.base}`;
    $('#dlgStats').innerHTML = [
        ['High point', `${fmt(t.maxAlt)} m`],
        ['Days', t.days],
        ['Distance', `~${t.km} km`],
        ['Best', monthRange(t.months)]
    ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('#dlgSummary').textContent = t.summary;
    const ams = $('#dlgAms');
    ams.hidden = t.maxAlt < 3000;
    ams.textContent = `This trek climbs to ${fmt(t.maxAlt)} m. Go up slowly, drink plenty of water and turn back if headache or nausea get worse.`;
    $('#dlgRoute').innerHTML = t.route.map(s => `<li>${escapeHtml(s)}</li>`).join('');
    $('#dlgSeason').innerHTML = seasonStrip(t.months, true);
    $('#dlgDirections').href = mapLinkUrl(t.mapQuery);
    paintDialogFav(t);
    renderPack(t);

    dlg.showModal();
    dlg.scrollTop = 0;
    if (M) {
        animateIn(dlg, { opacity: [0, 1], scale: [0.94, 1], y: [24, 0] }, { type: 'spring', stiffness: 300, damping: 26 });
        animateIn($$('#dlgRoute li'), { opacity: [0, 1], x: [-14, 0] }, { delay: M.stagger(0.07, { startDelay: 0.2 }), duration: 0.35 });
        animateIn($$('#dlgStats div'), { opacity: [0, 1], y: [12, 0] }, { delay: M.stagger(0.05, { startDelay: 0.1 }), duration: 0.35 });
    }
}

function closeTrek() {
    if (!dlg.open) return;
    dlg.close();
}

function bindDialog() {
    $('#dlgClose').addEventListener('click', closeTrek);
    dlg.addEventListener('click', e => { if (e.target === dlg) closeTrek(); });
    dlg.addEventListener('close', () => {
        if (returnFocus && document.contains(returnFocus)) returnFocus.focus({ preventScroll: true });
    });
    $('#dlgFav').addEventListener('click', () => {
        toggleFavourite(currentTrek.id);
        paintDialogFav(currentTrek);
        renderFinder();
    });
    $('#dlgMap').addEventListener('click', () => {
        const t = currentTrek;
        returnFocus = null;
        closeTrek();
        showTrekOnMap(t);
    });
    $('#dlgPack').addEventListener('change', e => {
        const box = e.target;
        const t = currentTrek;
        const done = new Set(state.packed[t.id] || []);
        if (box.checked) done.add(box.dataset.item); else done.delete(box.dataset.item);
        state.packed[t.id] = [...done];
        storageSet('tt-packed', state.packed);
        updatePackProgress(t);
    });
}

/* ======================================================================
   Page motion: hero parallax, counters, reveals, scroll progress, altimeter
   ====================================================================== */

function setupHero() {
    const hero = $('#hero');
    const layers = $$('.hero-scene .layer');
    if (!M) return;

    let scrollY = 0, px = 0, py = 0;
    const apply = () => {
        layers.forEach(l => {
            const d = Number(l.dataset.depth);
            l.style.transform = `translate(${(px * d * 60).toFixed(1)}px, ${(scrollY * d * 260 + py * d * 20).toFixed(1)}px)`;
        });
    };
    M.scroll(progress => { scrollY = progress; apply(); }, { target: hero, offset: ['start start', 'end start'] });
    if (window.matchMedia('(hover: hover)').matches) {
        hero.addEventListener('pointermove', e => {
            const r = hero.getBoundingClientRect();
            const tx = (e.clientX - r.left) / r.width - 0.5;
            const ty = (e.clientY - r.top) / r.height - 0.5;
            M.animate(px, tx, { duration: 0.8, ease: 'easeOut', onUpdate: v => { px = v; apply(); } });
            M.animate(py, ty, { duration: 0.8, ease: 'easeOut', onUpdate: v => { py = v; apply(); } });
        });
    }

    // Count the hero stats up from zero.
    $$('.hero .count').forEach(el => {
        const to = Number(el.dataset.to);
        el.textContent = '0';
        M.animate(0, to, { duration: 1.8, delay: 1, ease: EASE, onUpdate: v => { el.textContent = fmt(v); } });
    });
}

function setupReveals() {
    if (!M) return;
    M.inView('.section-head, .finder, .chart-wrap, .season-panel, .quiz, .note, .map-layout, .host-inner', el => {
        animateIn(el, { opacity: [0, 1], y: [36, 0] }, { duration: 0.8 });
    }, { amount: 0.15 });
}

function setupScrollProgress() {
    const bar = $('.scroll-progress');
    const value = $('#altimeterValue');
    const low = 1000, high = Math.max(...TREKS.map(t => t.maxAlt));
    const update = p => {
        bar.style.transform = `scaleX(${p})`;
        value.textContent = fmt(low + (high - low) * p);
    };
    if (M) {
        M.scroll(update);
    } else {
        const onScroll = () => {
            const max = document.documentElement.scrollHeight - innerHeight;
            update(max > 0 ? scrollY / max : 0);
        };
        addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }
}

function setupNav() {
    const nav = $('#mainNav');
    const toggle = $('#menuToggle');
    const setOpen = open => {
        nav.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open);
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        toggle.innerHTML = `<i class="bi bi-${open ? 'x-lg' : 'list'}" aria-hidden="true"></i>`;
        if (open && M) animateIn($$('a', nav), { opacity: [0, 1], x: [-10, 0] }, { delay: M.stagger(0.04), duration: 0.3 });
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); toggle.focus(); } });

    // Highlight the section you're reading.
    const links = $$('a', nav);
    const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => io.observe(s));
}

/* ======================================================================
   Start
   ====================================================================== */

fillFinderOptions();
readFinder();
bindFinder();
renderFinder();
renderChart();
renderMonths();
bindQuiz();
renderMapList();
bindDialog();
setupHero();
setupReveals();
setupScrollProgress();
setupNav();
$$('.js-near-me').forEach(b => b.addEventListener('click', nearMe));
