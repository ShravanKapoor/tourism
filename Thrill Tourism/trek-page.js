/* Trek pages (/treks/<id>/), the A–Z index and the credits page:
   menu, offline app, weather, altitude tooltip, share, print, save and packing list. */
(() => {
    const $ = (sel, root = document) => root.querySelector(sel);
    const store = {
        get(key, fallback) {
            try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); } catch { return fallback; }
        },
        set(key, value) {
            try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* blocked: lasts for this visit */ }
        }
    };

    const me = document.currentScript && document.currentScript.src;
    if (me) TT.registerSW(new URL('../sw.js', me).href);
    TT.setupInstall($('#installApp'));
    TT.setupTheme($('#themeToggle'));

    /* Mobile menu */
    const nav = $('#mainNav');
    const toggle = $('#menuToggle');
    if (nav && toggle) {
        const setOpen = open => {
            nav.classList.toggle('open', open);
            toggle.setAttribute('aria-expanded', open);
            toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            toggle.innerHTML = `<i class="bi bi-${open ? 'x-lg' : 'list'}" aria-hidden="true"></i>`;
        };
        toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
        document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); toggle.focus(); } });
    }

    const dataEl = $('#trekData');
    if (!dataEl) return;
    const t = JSON.parse(dataEl.textContent);

    TT.renderWeather($('#wx'), t);
    TT.bindProfile($('#days'));

    /* Save trek: shares the favourites list with the main page */
    const favBtn = $('[data-act="fav"]');
    const paintFav = () => {
        const on = store.get('tt-favourites', []).includes(t.id);
        favBtn.setAttribute('aria-pressed', on);
        favBtn.innerHTML = `<i class="bi bi-heart${on ? '-fill' : ''}" aria-hidden="true" style="color:var(--signal)"></i> ${on ? 'Saved' : 'Save trek'}`;
    };
    favBtn.addEventListener('click', () => {
        const list = new Set(store.get('tt-favourites', []));
        if (list.has(t.id)) list.delete(t.id); else list.add(t.id);
        store.set('tt-favourites', [...list]);
        paintFav();
    });
    paintFav();

    /* Share and print */
    $('[data-act="share"]').addEventListener('click', e => TT.share(e.currentTarget, {
        title: `${t.name} trek`,
        text: `${t.name} trek: day-by-day plan, altitude and weather`,
        url: t.url
    }));
    $('[data-act="print"]').addEventListener('click', () => window.print());

    /* Save for offline: keeps this page (and its photo) in the app's cache */
    const offBtn = $('[data-act="offline"]');
    if ('caches' in window && 'serviceWorker' in navigator && window.isSecureContext) {
        const here = location.origin + location.pathname;
        const urls = [here, t.photo && new URL(t.photo, location.href).href].filter(Boolean);
        const paintOff = saved => {
            offBtn.innerHTML = saved
                ? '<i class="bi bi-cloud-check-fill" aria-hidden="true" style="color:var(--easy)"></i> Saved offline'
                : '<i class="bi bi-cloud-download" aria-hidden="true"></i> Save for offline';
            offBtn.setAttribute('aria-pressed', saved);
            offBtn.title = saved ? 'Saved on this device. Click to remove.' : 'Keep this trek on this device for when you have no signal';
        };
        offBtn.hidden = false;
        caches.open('tt-saved').then(c => c.match(here)).then(hit => paintOff(Boolean(hit))).catch(() => paintOff(false));
        offBtn.addEventListener('click', async () => {
            const cache = await caches.open('tt-saved');
            if (await cache.match(here)) {
                await Promise.all(urls.map(u => cache.delete(u)));
                paintOff(false);
            } else {
                offBtn.disabled = true;
                try { await cache.addAll(urls); paintOff(true); } catch {
                    offBtn.textContent = 'Could not save, try again';
                }
                offBtn.disabled = false;
            }
        });
    }

    /* Packing checklist: shares progress with the main page */
    const list = $('#pack-list');
    const boxes = [...list.querySelectorAll('input')];
    const paintPack = () => {
        const done = boxes.filter(b => b.checked).length;
        $('#packCount').textContent = `${done} of ${boxes.length} packed`;
        $('#packBar').style.transform = `scaleX(${boxes.length ? done / boxes.length : 0})`;
    };
    const packed = new Set((store.get('tt-packed', {})[t.id]) || []);
    boxes.forEach(b => { b.checked = packed.has(b.dataset.item); });
    list.addEventListener('change', () => {
        const all = store.get('tt-packed', {});
        all[t.id] = boxes.filter(b => b.checked).map(b => b.dataset.item);
        store.set('tt-packed', all);
        paintPack();
    });
    paintPack();

    /* ?print=1 opens the print dialog straight away (used by the main page's Print button) */
    if (new URLSearchParams(location.search).get('print') === '1') {
        window.addEventListener('load', () => setTimeout(() => window.print(), 600));
    }
})();
