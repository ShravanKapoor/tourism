/* Thrill Tourism: trek finder, trail map, altitude chart, season planner,
   trek match and trek details for treks across the Indian Himalaya, Nepal
   and Tibet. Animations use Motion (motion.dev) when it has
   loaded and the visitor hasn't asked for reduced motion. */


const MONTH_NOTES = [
    'Deep winter. High trails are snowbound. Kedarkantha, Brahmatal and Dayara are the classic snow treks, and the Chadar ice walk opens in Zanskar.',
    'Still winter, with heavy snow above about 3,000 m. Chadar and the snow treks of Uttarakhand carry on; Poon Hill in Nepal stays clear and cold.',
    'Snow melts on the lower trails. Spring arrives in Nepal and Sikkim, and the rhododendron forests start to flower.',
    'Spring. Rhododendrons flower from Sikkim to the Annapurnas, and the Everest region gets busy. Mid-altitude Himalayan treks open.',
    'Peak spring season in Nepal and the eastern Himalaya. Most Indian trails are open, though high passes can still hold old snow.',
    'Long days and open passes. The monsoon reaches Sikkim, Nepal and Uttarakhand late in the month, so Ladakh and Kashmir open up.',
    'Monsoon. Landslides and swollen streams in Uttarakhand, Himachal, Sikkim and Nepal. Head for rain-shadow Ladakh, Zanskar, Spiti and Tibet, the Valley of Flowers in bloom, or the Amarnath yatra in Kashmir.',
    'Monsoon continues. Kashmir, Ladakh, Spiti and Tibet are at their best; check road conditions before you travel elsewhere.',
    'After the monsoon: clear skies and green meadows. The best month for high passes in India, and the autumn season begins in Nepal.',
    'Crisp, clear weather everywhere. Peak season in Nepal and Sikkim, and excellent for passes and lakes before the first snow.',
    'Cold nights and clear days. Lower trails and Nepal tea-house treks are still good; high passes start to close.',
    'Winter sets in. Keep to lower trails such as Kedarkantha, Brahmatal, Poon Hill and Sandakphu, and expect snow and short days.'
];
const DIFF_LEVEL = { easy: 1, moderate: 2, hard: 3 };
const DIFF_LABEL = { easy: 'Easy', moderate: 'Moderate', hard: 'Hard' };
const AMS_ALT = 2500;
const NOW_MONTH = new Date().getMonth() + 1;
const MAX_DAYS = Math.max(...TREKS.map(t => t.days));
const MAX_ALT = Math.max(...TREKS.map(t => t.maxAlt));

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

/* ======================================================================
   State
   ====================================================================== */

const state = {
    query: '',
    difficulty: 'all',
    maxDays: MAX_DAYS,
    month: 0,
    region: 'all',
    sort: 'alt-desc',
    savedOnly: false,
    shown: 0,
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
    locationMessage: $('#locationMessage'),
    more: $('#showMore')
};

// Cards are shown a page at a time; the map and count always cover the whole list.
const PAGE = 16;

function fillFinderOptions() {
    MONTH_NAMES.forEach((name, i) => els.month.add(new Option(name, i + 1)));
    AREA_ORDER.forEach(a => els.region.add(new Option(`${a} (${TREKS.filter(t => t.area === a).length})`, a)));
    els.maxDays.max = MAX_DAYS;
    els.maxDays.value = MAX_DAYS;
    els.maxDays.defaultValue = MAX_DAYS;
}

function filteredTreks() {
    const q = state.query.trim().toLowerCase();
    let list = TREKS.filter(t => {
        if (state.savedOnly && !state.favourites.has(t.id)) return false;
        if (state.difficulty !== 'all' && t.difficulty !== state.difficulty) return false;
        if (t.days > state.maxDays) return false;
        if (state.month && !t.months.includes(state.month)) return false;
        if (state.region !== 'all' && t.area !== state.region) return false;
        if (q && !`${t.name} ${t.region} ${t.area} ${t.country} ${t.base} ${t.route.join(' ')} ${t.tags.join(' ')}`.toLowerCase().includes(q)) return false;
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

const trekUrl = t => `../treks/${t.id}/`;
const photoFor = t => (typeof TREK_PHOTOS !== 'undefined' && TREK_PHOTOS[t.id]) || null;

function photoCredit(p) {
    const licence = p.licenceUrl ? `<a href="${escapeHtml(p.licenceUrl)}" target="_blank" rel="license noopener">${escapeHtml(p.licence)}</a>` : escapeHtml(p.licence);
    return `Photo: ${escapeHtml(p.artist || 'Unknown')}, ${licence}, via <a href="${escapeHtml(p.page)}" target="_blank" rel="noopener">${escapeHtml(p.source || 'Wikimedia Commons')}</a>`;
}

function cardHtml(t) {
    const fav = state.favourites.has(t.id);
    const distance = t.distance !== undefined
        ? `<span class="distance"><i class="bi bi-cursor-fill" aria-hidden="true"></i> ~${fmt(t.distance)} km away</span>` : '';
    return `
    <article class="trek-card" data-id="${t.id}">
        <div class="trek-art">
            ${trekArt(t)}
            ${photoFor(t) ? `<img class="trek-photo" src="${photoFor(t).small}" alt="" width="480" height="${Math.round(480 * photoFor(t).h / photoFor(t).w)}" loading="lazy" decoding="async" onerror="this.hidden = true">` : ''}
            <span class="pill ${t.difficulty}">${DIFF_LABEL[t.difficulty]}</span>
            <span class="trek-alt-badge">${fmt(t.maxAlt)}<small> m</small></span>
        </div>
        <button type="button" class="fav-btn" data-action="fav" aria-pressed="${fav}"
            aria-label="${fav ? 'Remove' : 'Save'} ${escapeHtml(t.name)}">
            <i class="bi bi-heart${fav ? '-fill' : ''}" aria-hidden="true"></i>
        </button>
        <div class="trek-body">
            <p class="trek-region"><i class="bi bi-geo-alt" aria-hidden="true"></i> ${escapeHtml(t.region)}, ${escapeHtml(t.area)}</p>
            <h3 class="trek-name"><a class="trek-open" href="${trekUrl(t)}" data-action="open">${escapeHtml(t.name)}</a></h3>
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
    state.shown = Math.max(state.shown, PAGE);
    els.grid.innerHTML = list.slice(0, state.shown).map(cardHtml).join('');
    updateShowMore(list.length);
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
    updateMap(list);
}

function updateShowMore(total) {
    const left = total - state.shown;
    els.more.hidden = left <= 0;
    if (left > 0) els.more.querySelector('span').textContent = `Show ${Math.min(left, PAGE)} more (${left} left)`;
}

function showMore() {
    const list = filteredTreks();
    const from = state.shown;
    state.shown += PAGE;
    els.grid.insertAdjacentHTML('beforeend', list.slice(from, state.shown).map(cardHtml).join(''));
    const cards = $$('.trek-card', els.grid).slice(from);
    if (M) animateIn(cards, { opacity: [0, 1], y: [24, 0] }, { delay: M.stagger(0.04), duration: 0.5 });
    cards.forEach(addTilt);
    updateShowMore(list.length);
    if (cards.length) cards[0].querySelector('.trek-open').focus({ preventScroll: true });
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
    state.shown = PAGE;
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
    els.savedOnly.addEventListener('click', () => { state.savedOnly = !state.savedOnly; state.shown = PAGE; renderFinder(); });
    els.more.addEventListener('click', showMore);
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
            // Let ctrl/cmd-click open the full trek page in a new tab.
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            openTrek(trek, btn);
        }
    });
}

/* ======================================================================
   Altitude chart
   ====================================================================== */

let chartArea = 'all';
let chartSeen = false;

function renderChartTabs() {
    const tabs = $('#chartTabs');
    tabs.innerHTML = ['all', ...AREA_ORDER].map(a => `
        <button type="button" class="chip" data-area="${escapeHtml(a)}" aria-pressed="${a === chartArea}">
            ${a === 'all' ? 'All regions' : escapeHtml(a)}</button>`).join('');
    tabs.addEventListener('click', e => {
        const b = e.target.closest('[data-area]');
        if (!b || b.dataset.area === chartArea) return;
        chartArea = b.dataset.area;
        $$('[data-area]', tabs).forEach(x => x.setAttribute('aria-pressed', x === b));
        renderChart(true);
    });
}

function renderChart(animate = false) {
    const svg = $('#altChart');
    const treks = TREKS.filter(t => chartArea === 'all' || t.area === chartArea).sort((a, b) => a.maxAlt - b.maxAlt);
    const top = 30, bottom = 380, left = 50, right = 20, maxY = Math.ceil(MAX_ALT / 1000) * 1000;
    // Wide enough that every peak stays readable; the chart scrolls sideways when needed.
    const step = Math.max((1000 - left - right) / treks.length, 46);
    const W = left + right + step * treks.length;
    const tilt = step < 90;
    const H = tilt ? 470 : 440;
    const y = alt => bottom - (alt / maxY) * (bottom - top);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.style.minWidth = W > 1000 ? `${W * 0.8}px` : '';
    svg.style.maxWidth = treks.length < 5 ? '720px' : '';
    svg.classList.toggle('dense', step < 62);

    const grid = Array.from({ length: maxY / 1000 + 1 }, (_, i) => i * 1000).map(v =>
        `<line x1="${left}" x2="${W - right}" y1="${y(v)}" y2="${y(v)}"/><text x="${left - 8}" y="${y(v) + 4}" text-anchor="end">${v ? fmt(v) : '0 m'}</text>`).join('');

    const peaks = treks.map((t, i) => {
        const cx = left + step * (i + 0.5);
        const half = Math.min(step * 0.62, 70);
        const py = y(t.maxAlt);
        const capY = py + (bottom - py) * 0.18;
        const capHalf = half * 0.18;
        const cap = t.maxAlt >= 4000
            ? `<path d="M${cx - capHalf} ${capY} L${cx} ${py} L${cx + capHalf} ${capY} Z" fill="#f4f8f8" class="cap"/>` : '';
        const label = tilt
            ? `<text class="label" x="${cx + 4}" y="${bottom + 30}" text-anchor="end" transform="rotate(-40 ${cx + 4} ${bottom + 30})">${escapeHtml(t.short)}</text>`
            : `<text class="label" x="${cx}" y="${bottom + 32}" text-anchor="middle">${escapeHtml(t.short)}</text>`;
        return `<g class="peak" data-id="${t.id}" tabindex="0" role="button"
                aria-label="${escapeHtml(t.name)}, ${escapeHtml(t.area)}, ${fmt(t.maxAlt)} metres, ${DIFF_LABEL[t.difficulty]}. Open details.">
            <path d="M${cx - half} ${bottom} L${cx} ${py} L${cx + half} ${bottom} Z" fill="${i % 2 ? '#3f6b61' : '#4c7b70'}"/>
            ${cap}
            <text class="peak-value" x="${cx}" y="${py - 8}" text-anchor="middle">${fmt(t.maxAlt)}</text>
            <circle cx="${cx}" cy="${bottom + 14}" r="4" style="fill:var(--${t.difficulty})"/>
            ${label}
        </g>`;
    }).join('');

    const where = chartArea === 'all' ? 'all regions' : chartArea;
    svg.innerHTML = `<title id="altChartTitle">Highest point of each trek in ${escapeHtml(where)}, from ${fmt(treks[0].maxAlt)} m to ${fmt(treks[treks.length - 1].maxAlt)} m</title>
        <g class="grid">${grid}</g>
        <g class="peaks">${peaks}</g>
        <g class="ams"><line x1="${left}" x2="${W - right}" y1="${y(AMS_ALT)}" y2="${y(AMS_ALT)}"/>
            <text x="${left + 8}" y="${y(AMS_ALT) - 8}">2,500 m · altitude sickness possible above</text></g>`;

    const tip = $('#chartTip');
    const wrap = svg.parentElement;
    tip.hidden = true;
    wrap.scrollLeft = 0;
    const show = g => {
        const t = byId(g.dataset.id);
        $$('.peak.active', svg).forEach(p => p.classList.remove('active'));
        g.classList.add('active');
        const r = g.querySelector('path').getBoundingClientRect();
        const wr = wrap.getBoundingClientRect();
        tip.innerHTML = `<b>${escapeHtml(t.name)}</b>${fmt(t.maxAlt)} m · ${t.days} day${t.days > 1 ? 's' : ''} · ${DIFF_LABEL[t.difficulty]}<br>${escapeHtml(t.area)}`;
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
        // Peaks rise from the ground when the chart scrolls into view, and
        // again whenever you switch region.
        const shapes = $$('.peak path', svg);
        shapes.forEach(p => { p.style.transformBox = 'fill-box'; p.style.transformOrigin = '50% 100%'; });
        const dense = svg.classList.contains('dense');
        const rise = (speed = 1) => {
            animateIn(shapes, { scaleY: [0, 1] }, { delay: M.stagger(0.06 / speed), duration: 0.9 / speed });
            if (!dense) animateIn($$('.peak-value', svg), { opacity: [0, 1] }, { delay: M.stagger(0.06 / speed, { startDelay: 0.5 / speed }) });
            animateIn($('.ams', svg), { opacity: [0, 1] }, { delay: 1.1 / speed, duration: 0.8 });
        };
        if (animate || chartSeen) {
            rise(treks.length > 16 ? 2.5 : 1.4);
        } else {
            if (!dense) $$('.peak-value', svg).forEach(v => { v.style.opacity = 0; });
            M.animate(shapes, { scaleY: 0 }, { duration: 0 }); // flat until the chart is in view
            M.inView(svg, () => { chartSeen = true; rise(treks.length > 16 ? 2 : 1); }, { amount: 0.2 });
        }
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
            { v: 7, icon: 'bi-calendar-week', t: 'About a week', s: '3 to 7 days' },
            { v: 28, icon: 'bi-calendar-range', t: 'Two weeks or more', s: 'Up to four weeks' }
        ]
    },
    {
        key: 'where', q: 'Where would you like to go?', options: [
            { v: 'India', icon: 'bi-geo-alt', t: 'Indian Himalaya', s: 'Kashmir and Ladakh to Sikkim and Arunachal' },
            { v: 'Nepal', icon: 'bi-geo-alt', t: 'Nepal', s: 'Everest, Annapurna, Langtang, Manaslu' },
            { v: 'Tibet', icon: 'bi-geo-alt', t: 'Tibet', s: 'Kailash, Everest north side, old monastery trails' },
            { v: 'Bhutan', icon: 'bi-geo-alt', t: 'Bhutan', s: 'Druk Path, Jomolhari, the Snowman' },
            { v: 'Pakistan', icon: 'bi-geo-alt', t: 'Pakistan', s: 'K2, Nanga Parbat, Hunza, Kaghan' },
            { v: 'any', icon: 'bi-globe-asia-australia', t: 'Anywhere', s: 'Surprise me' }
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
    if (a.where && a.where !== 'any' && t.country !== a.where) score -= 20;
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
                        <p>${escapeHtml(best.area)} · ${best.days} day${best.days > 1 ? 's' : ''} · up to ${fmt(best.maxAlt)} m · best ${monthRange(best.months)}</p>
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

/* Leaflet draws a zoomable terrain map with a pin for every trek. If
   Leaflet can't load, a simple drawn map of the same pins is shown instead. */

const mapState = {
    map: null,
    markers: new Map(),
    user: null,
    region: null,
    visible: TREKS,
    selected: null
};

function mapLinkUrl(query) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function setMapCaption(text) {
    $('#mapCaption').textContent = text;
}

function popupHtml(t) {
    return `<div class="map-popup">
        <span class="pill ${t.difficulty}">${DIFF_LABEL[t.difficulty]}</span>
        <b>${escapeHtml(t.name)}</b>
        <span>${escapeHtml(t.region)}, ${escapeHtml(t.area)}</span>
        <span class="mono">${fmt(t.maxAlt)} m · ${t.days} day${t.days > 1 ? 's' : ''} · ${monthRange(t.months)}</span>
        <button type="button" class="btn btn-signal btn-sm" data-open="${t.id}">View trek</button>
    </div>`;
}

function pinHtml(t) {
    return `<span class="pin-wrap"><span class="pin ${t.difficulty}"><i class="bi bi-triangle-fill" aria-hidden="true"></i></span></span>`;
}

function initMap() {
    const el = $('#trekMap');
    if (window.L) {
        initLeaflet(el);
    } else {
        el.classList.add('schematic');
        renderSchematic(el);
    }
    renderAreaChips();
    mapState.region = state.region;
    setMapCaption(`${TREKS.length} treks across ${AREA_ORDER.length} regions. Pick a region to zoom in, or click a pin for the trek.`);
    $('#mapList').addEventListener('click', e => {
        const b = e.target.closest('[data-id]');
        if (b) showTrekOnMap(byId(b.dataset.id), false);
    });
    // Buttons inside a map popup open the trek.
    el.addEventListener('click', e => {
        const b = e.target.closest('[data-open]');
        if (b) openTrek(byId(b.dataset.open), b);
    });
}

function initLeaflet(el) {
    const L = window.L;
    const map = L.map(el, { scrollWheelZoom: false, zoomSnap: 0.5, minZoom: 4, worldCopyJump: false });
    mapState.map = map;
    const terrain = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        maxZoom: 17,
        attribution: 'Map data &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, SRTM | Style &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)'
    }).addTo(map);
    const streets = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });
    L.control.layers({ Terrain: terrain, Streets: streets }, null, { position: 'topright' }).addTo(map);
    L.control.scale({ imperial: false }).addTo(map);

    // Scroll-wheel zoom only once you've clicked into the map, so the page
    // keeps scrolling normally. On touch screens one finger scrolls the page
    // until you tap the map; pinch-zoom always works.
    map.on('click focus', () => map.scrollWheelZoom.enable());
    map.on('mouseout blur', () => map.scrollWheelZoom.disable());
    if (window.matchMedia('(pointer: coarse)').matches) {
        map.dragging.disable();
        el.classList.add('locked');
        map.on('click', () => { map.dragging.enable(); el.classList.remove('locked'); });
    }

    TREKS.forEach(t => {
        const marker = L.marker([t.lat, t.lng], {
            icon: L.divIcon({ className: 'trek-pin', html: pinHtml(t), iconSize: [28, 28], iconAnchor: [14, 26], popupAnchor: [0, -24] }),
            title: t.name,
            alt: `${t.name}, ${DIFF_LABEL[t.difficulty]}`,
            riseOnHover: true
        });
        marker.bindPopup(popupHtml(t), { minWidth: 200 });
        marker.bindTooltip(t.name, { direction: 'top', offset: [0, -24] });
        marker.on('popupopen', () => selectTrekInList(t.id));
        marker.addTo(map);
        mapState.markers.set(t.id, marker);
    });
    // Smaller pins when zoomed out, so neighbouring treks don't hide each other.
    const sizePins = () => el.classList.toggle('far', map.getZoom() < 7);
    map.on('zoomend', sizePins);
    map.fitBounds(L.latLngBounds(TREKS.map(t => [t.lat, t.lng])), { padding: [30, 30] });
    sizePins();
}

/* ---------- Fallback: a drawn map without tiles ---------- */

const SCHEMATIC = { w: 1000, h: 520, lon: [71.2, 97.2], lat: [26.2, 37.6] };

function project(lat, lng) {
    const { w, h, lon, lat: la } = SCHEMATIC;
    return [((lng - lon[0]) / (lon[1] - lon[0])) * w, ((la[1] - lat) / (la[1] - la[0])) * h];
}

function renderSchematic(el) {
    const { w, h } = SCHEMATIC;
    // The main Himalayan crest, roughly, as a guide line.
    const crest = [[35.3, 73.6], [34.3, 75.4], [33.2, 76.6], [32.3, 77.7], [31.2, 78.6], [30.4, 79.9], [29.8, 81], [29.1, 82.5],
        [28.6, 84], [28.2, 85.6], [27.95, 86.9], [27.75, 88.2], [27.9, 89.6], [27.85, 91], [27.8, 92.5], [28.3, 94], [28.6, 95.5], [28.3, 96.8]];
    const line = crest.map(([la, lo], i) => `${i ? 'L' : 'M'}${project(la, lo).map(v => v.toFixed(1)).join(' ')}`).join(' ');
    const labels = [['TIBET (CHINA)', 32.4, 86], ['NEPAL', 29.35, 82.6], ['INDIA', 27.4, 78.5], ['BHUTAN', 26.75, 90.2], ['PAKISTAN', 31.2, 73.4], ['ARUNACHAL', 27.05, 94.4]]
        .map(([n, la, lo]) => { const [x, y] = project(la, lo); return `<text class="country" x="${x}" y="${y}">${n}</text>`; }).join('');
    const grid = [74, 78, 82, 86, 90, 94].map(lo => { const [x] = project(30, lo); return `<line x1="${x}" x2="${x}" y1="0" y2="${h}"/>`; }).join('')
        + [28, 30, 32, 34, 36].map(la => { const [, y] = project(la, 80); return `<line x1="0" x2="${w}" y1="${y}" y2="${y}"/>`; }).join('');
    const pins = TREKS.map(t => {
        const [x, y] = project(t.lat, t.lng);
        return `<g class="s-pin ${t.difficulty}" data-id="${t.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" tabindex="0" role="button"
            aria-label="${escapeHtml(t.name)}, ${escapeHtml(t.area)}, ${fmt(t.maxAlt)} metres. Open details.">
            <title>${escapeHtml(t.name)} · ${fmt(t.maxAlt)} m</title>
            <circle r="13" class="halo"/><circle r="7"/></g>`;
    }).join('');
    el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="group" aria-label="Simplified map of the treks">
        <rect width="${w}" height="${h}" class="land"/>
        <g class="s-grid">${grid}</g>
        <path d="${line}" class="crest"/>
        ${labels}
        <g class="s-pins">${pins}</g>
    </svg>
    <p class="schematic-note">Simplified map. Pins are approximate; open a trek for directions.</p>`;
    el.addEventListener('click', e => {
        const g = e.target.closest('.s-pin');
        if (g) openTrek(byId(g.dataset.id), g);
    });
    el.addEventListener('keydown', e => {
        const g = e.target.closest('.s-pin');
        if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openTrek(byId(g.dataset.id), g); }
    });
}

/* ---------- Keeping the map in step with the finder ---------- */

function renderAreaChips() {
    const wrap = $('#areaChips');
    wrap.innerHTML = ['all', ...AREA_ORDER].map(a => `
        <button type="button" class="chip" data-area="${escapeHtml(a)}" aria-pressed="${state.region === a}">
            ${a === 'all' ? 'All regions' : escapeHtml(a)}
            <small>${a === 'all' ? TREKS.length : TREKS.filter(t => t.area === a).length}</small></button>`).join('');
    wrap.addEventListener('click', e => {
        const b = e.target.closest('[data-area]');
        if (!b) return;
        els.region.value = b.dataset.area;
        readFinder();
        renderFinder();
    });
}

function updateMap(list) {
    if (!$('#mapList')) return;
    mapState.visible = list;
    const ids = new Set(list.map(t => t.id));

    if (mapState.map) {
        mapState.markers.forEach((marker, id) => {
            const on = ids.has(id);
            if (on && !mapState.map.hasLayer(marker)) marker.addTo(mapState.map);
            if (!on && mapState.map.hasLayer(marker)) marker.remove();
        });
    } else {
        $$('.s-pin').forEach(g => g.classList.toggle('off', !ids.has(g.dataset.id)));
    }

    $$('#areaChips [data-area]').forEach(b => b.setAttribute('aria-pressed', b.dataset.area === state.region));

    // Side list, grouped by region.
    const groups = AREA_ORDER.map(a => [a, list.filter(t => t.area === a).sort((x, y) => x.name.localeCompare(y.name))])
        .filter(([, items]) => items.length);
    $('#mapList').innerHTML = groups.map(([a, items]) => `
        <li class="map-group"><span>${escapeHtml(a)}</span></li>
        ${items.map(t => `<li><button type="button" data-id="${t.id}" aria-pressed="${t.id === mapState.selected}">
            <span class="dot ${t.difficulty}" aria-hidden="true"></span>${escapeHtml(t.name)}
            <span class="mono">${fmt(t.maxAlt)} m</span></button></li>`).join('')}`).join('')
        || '<li class="map-empty">No trek matches the finder\'s filters.</li>';
    $('#mapCount').textContent = `${list.length} trek${list.length === 1 ? '' : 's'} on the map`;

    if (state.region !== mapState.region) {
        mapState.region = state.region;
        const area = state.region === 'all' ? TREKS : TREKS.filter(t => t.area === state.region);
        fitMapTo(area);
        setMapCaption(state.region === 'all'
            ? `${TREKS.length} treks across ${AREA_ORDER.length} regions. Pick a region to zoom in, or click a pin for the trek.`
            : `${state.region}: ${AREAS[state.region]}`);
    }
}

function fitMapTo(treks, maxZoom = 9) {
    const map = mapState.map;
    if (!map || !treks.length) return;
    const bounds = window.L.latLngBounds(treks.map(t => [t.lat, t.lng]));
    if (mapState.user && state.sort === 'distance') bounds.extend(mapState.user.getLatLng());
    if (M) map.flyToBounds(bounds, { padding: [40, 40], maxZoom, duration: 1.1 });
    else map.fitBounds(bounds, { padding: [40, 40], maxZoom, animate: false });
}

function selectTrekInList(id) {
    mapState.selected = id;
    $$('#mapList button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
    const t = byId(id);
    setMapCaption(`${t.name}: ${t.days} day${t.days > 1 ? 's' : ''} from ${t.base}, ${t.region}, ${t.area}. Highest point ${fmt(t.maxAlt)} m.`);
}

function showTrekOnMap(trek, scroll = true) {
    selectTrekInList(trek.id);
    if (scroll) $('#map').scrollIntoView();
    const map = mapState.map;
    if (map) {
        const marker = mapState.markers.get(trek.id);
        if (!map.hasLayer(marker)) marker.addTo(map); // show it even if the filters hide it
        const go = () => marker.openPopup();
        if (M) {
            map.once('moveend', go);
            map.flyTo([trek.lat, trek.lng], 10, { duration: 1.4 });
        } else {
            map.setView([trek.lat, trek.lng], 10, { animate: false });
            go();
        }
    } else {
        $$('.s-pin').forEach(g => g.classList.toggle('active', g.dataset.id === trek.id));
        const pin = $(`.s-pin[data-id="${trek.id}"]`);
        pin?.parentNode.appendChild(pin); // draw on top
        if (M && pin) animateIn(pin.querySelector('.halo'), { scale: [1, 2.2, 1] }, { duration: 0.8 });
    }
}

function showUserOnMap(pos) {
    const map = mapState.map;
    if (!map) return;
    if (mapState.user) mapState.user.remove();
    mapState.user = window.L.circleMarker([pos.lat, pos.lng], {
        radius: 9, color: '#fff', weight: 3, fillColor: '#2c7be5', fillOpacity: 1
    }).bindTooltip('You are here', { direction: 'top', permanent: false }).addTo(map);
    const nearest = [...TREKS].sort((a, b) => distanceKm(pos, a) - distanceKm(pos, b)).slice(0, 4);
    fitMapTo(nearest, 8);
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
        showUserOnMap(state.userPos);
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

const packList = TT.packList;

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
    const photo = photoFor(t);
    $('#dlgArt').innerHTML = trekArt(t, { w: 760, h: 332 }) + (photo
        ? `<img src="${photo.file}" alt="${escapeHtml(photo.alt || t.name)}" onerror="this.parentNode.classList.add('no-photo')">
           <p class="photo-credit">${photoCredit(photo)}</p>` : '');
    const pill = $('#dlgDifficulty');
    pill.className = `pill ${t.difficulty}`;
    pill.textContent = DIFF_LABEL[t.difficulty];
    $('#dlgTitle').textContent = t.name;
    $('#dlgRegion').textContent = `${t.region}, ${t.area} · trailhead: ${t.base}`;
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
    $('#dlgPermit').textContent = `${AREAS[t.area]} Rules change, so check the latest before you travel.`;
    $('#dlgDirections').href = mapLinkUrl(t.mapQuery);
    $('#dlgPage').href = trekUrl(t);
    $('#dlgPrint').href = `${trekUrl(t)}?print=1`;
    TT.renderWeather($('#dlgWx'), t);
    const itin = typeof ITINERARIES !== 'undefined' && ITINERARIES[t.id];
    $('#dlgDaysBox').hidden = !itin;
    $('#dlgDaysBox').open = false;
    if (itin) {
        const check = TT.checkAcclim(itin);
        $('#dlgDaysHint').innerHTML = check.status === 'good'
            ? '<i class="bi bi-check-circle-fill" aria-hidden="true" style="color:var(--easy)"></i> Good pace'
            : '<i class="bi bi-exclamation-triangle-fill" aria-hidden="true" style="color:#b26b00"></i> Check the pace';
        $('#dlgDays').innerHTML = TT.itineraryHtml(t, itin);
        TT.bindProfile($('#dlgDays'));
    }
    try { history.replaceState(null, '', `?trek=${t.id}${location.hash}`); } catch (e) { /* file:// or sandboxed */ }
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
        try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) { /* file:// or sandboxed */ }
        if (returnFocus && document.contains(returnFocus)) returnFocus.focus({ preventScroll: true });
    });
    $('#dlgFav').addEventListener('click', () => {
        toggleFavourite(currentTrek.id);
        paintDialogFav(currentTrek);
        renderFinder();
    });
    $('#dlgShare').addEventListener('click', e => TT.share(e.currentTarget, {
        title: `${currentTrek.name} trek`,
        text: `${currentTrek.name} trek: day-by-day plan, altitude and weather`,
        url: new URL(trekUrl(currentTrek), location.href).href
    }));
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

function fillHeroStats() {
    const stats = { statTreks: TREKS.length, statHigh: MAX_ALT, statRegions: AREA_ORDER.length };
    Object.entries(stats).forEach(([id, value]) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.dataset.to = value;
        el.textContent = fmt(value);
    });
}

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
    M.inView('.section-head, .finder, .chart-tabs, .chart-wrap, .season-panel, .quiz, .note, .area-chips, .map-layout, .host-inner', el => {
        animateIn(el, { opacity: [0, 1], y: [36, 0] }, { duration: 0.8 });
    }, { amount: 0.15 });
}

function setupScrollProgress() {
    const bar = $('.scroll-progress');
    const value = $('#altimeterValue');
    const low = 1000, high = MAX_ALT;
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
initMap();
renderFinder();
renderChartTabs();
renderChart();
renderMonths();
bindQuiz();
bindDialog();
fillHeroStats();
setupHero();
setupReveals();
setupScrollProgress();
setupNav();
$$('.js-near-me').forEach(b => b.addEventListener('click', nearMe));

// Light / dark theme
TT.setupTheme($('#themeToggle'));

// Offline app
TT.registerSW('../sw.js');
TT.setupInstall($('#installApp'));

// Links from trek pages: ?trek=<id> opens the trek, ?map=<id> shows it on the map.
(() => {
    const params = new URLSearchParams(location.search);
    const onMap = byId(params.get('map'));
    const open = byId(params.get('trek'));
    if (onMap) setTimeout(() => showTrekOnMap(onMap), 300);
    else if (open) openTrek(open);
})();
