/* Road to be Legend: new versions. Looks for one when the game opens, when it comes back to the front and now and then
   while it is open. Tells the player with a popup, only on the front page or the weekly plan, and never reloads by itself.
   VER is the same number as V in sw.js: raise both whenever a file changes. */
((R) => {
  R.VER = 14;
  R.updates = U => {
    const { L, esc, openSheet, closeSheet, safe, save, toast } = U, doc = document, nav = globalThis.navigator, KEY = 'rtl-updated-from', sw = nav.serviceWorker;
    const can = !!sw && location.protocol === 'https:' && /github\.io$/.test(location.hostname);
    let had = can && !!sw.controller; /* false on the very first visit, until the game is stored on the device */
    let st = 'idle', reg = null, info = null, shown = 0, asked = false, last = 0, busy = null; const seen = new WeakSet();
    const WORDS = {
      idle: () => [L('Check for updates', 'Semak kemas kini'), L(`Version ${R.VER}`, `Versi ${R.VER}`)],
      look: () => [L('Checking…', 'Sedang semak…'), L(`Version ${R.VER}`, `Versi ${R.VER}`)],
      newest: () => [L('You have the newest', 'Dah paling baru'), L(`Version ${R.VER}`, `Versi ${R.VER}`)],
      get: () => [L('Getting the update…', 'Sedang muat turun…'), L('You can keep playing', 'Kau boleh terus main')],
      ready: () => [L('Update now', 'Kemas kini'), info?.v ? L(`Version ${info.v} is ready`, `Versi ${info.v} dah sedia`) : L('A new version is ready', 'Versi baru dah sedia')],
      doing: () => [L('Updating…', 'Mengemas kini…'), L('A few seconds', 'Beberapa saat')],
      off: () => [L('No internet', 'Tiada internet'), L('Tap to try again', 'Tekan untuk cuba lagi')],
      fail: () => [L('It didn’t finish', 'Tak sempat siap'), L('Tap to try again', 'Tekan untuk cuba lagi')],
    };
    const inside = () => { const [a, b] = WORDS[st](); return `${esc(a)}<small>${esc(b)}</small>`; };
    const paint = () => { for (const b of doc.querySelectorAll('[data-up]')) { b.innerHTML = inside(); b.dataset.up = st; b.disabled = ['look', 'get', 'doing'].includes(st); } };
    const to = s => { st = s; paint(); };
    /* the waiting version says its own number and what is new in it */
    const ask = w => new Promise(ok => { const c = new MessageChannel(), t = setTimeout(() => ok(null), 1500); c.port1.onmessage = e => { clearTimeout(t); ok(e.data); }; try { w.postMessage({ ask: 'what' }, [c.port2]); } catch { ok(null); } });
    const ready = async w => { if (st === 'doing' || st === 'ready') return; info = await ask(w); offer(); };
    /* shows the popup at the first good moment: not over another question, a gig or a story */
    const offer = () => { to('ready'); X.look(); const t = setInterval(() => { if (st !== 'ready' || shown) clearInterval(t); else X.look(); }, 2000); };
    const track = w => {
      if (!w || seen.has(w)) return; seen.add(w); if (had) to('get');
      const see = () => { if (w.state === 'installed' && had) ready(w); else if (w.state === 'redundant' && st === 'get') to('fail'); else if (w.state === 'activated' && !had && st !== 'idle') to('newest'); };
      w.addEventListener('statechange', see); see();
    };
    const check = by => busy ||= (async () => {
      if (!reg || ['get', 'ready', 'doing'].includes(st)) return; last = Date.now();
      if (nav.onLine === false) { if (by) to('off'); return; }
      if (by) to('look');
      try { await Promise.race([reg.update(), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 15000))]); } catch { if (by || st === 'look') to('off'); return; }
      if (reg.waiting && had) return ready(reg.waiting); if (reg.installing && had) return track(reg.installing);
      if (by || st === 'idle') to('newest');
    })().finally(() => { busy = null; });
    const reload = () => { try { sessionStorage.setItem(KEY, R.VER); } catch { } location.reload(); };
    const X = {
      can,
      button: () => can ? `<button type="button" class="quiet upd" data-a="update" data-up="${st}" ${['look', 'get', 'doing'].includes(st) ? 'disabled' : ''}>${inside()}</button>` : '',
      /* the popup: once each time the game is opened, and again after six hours */
      look() {
        if (st !== 'ready' || !safe() || Date.now() - shown < 216e5) return; shown = Date.now(); const n = info?.news;
        openSheet(`<h2>${L('A new version is ready', 'Versi baru dah sedia')}</h2>${n ? `<p>${esc(L(n[0], n[1]))}</p>` : ''}<p>${L('It takes a few seconds. Your band, career and collection stay as they are.', 'Ambil beberapa saat saja. Band, kerjaya dan koleksi kau kekal.')}</p><button type="button" class="go" data-a="upnow">${L('Update now', 'Kemas kini sekarang')}</button><button type="button" class="quiet" data-a="close">${L('Later', 'Nanti')}</button>`);
      },
      press() { if (st === 'ready') return X.now(); return check(true); },
      now() {
        if (st !== 'ready') return; asked = true; save(); to('doing'); for (const b of doc.querySelectorAll('#sheet button')) b.disabled = true; const g = doc.querySelector('#sheet .go'); if (g) g.textContent = WORDS.doing()[0];
        const w = reg?.waiting; if (!w) return reload(); w.postMessage({ go: 1 }); setTimeout(reload, 6000);
      },
    };
    if (can) {
      /* another open copy of the game moved to the new version: this one is told, and reloads only when asked */
      sw.addEventListener('controllerchange', () => { if (asked) return reload(); if (had && st !== 'ready') offer(); had = true; });
      sw.register('sw.js').then(r => { reg = r; r.addEventListener('updatefound', () => track(r.installing)); if (r.waiting && had) ready(r.waiting); else if (r.installing) track(r.installing); return check(); }).catch(() => { });
      doc.addEventListener('visibilitychange', () => { if (!doc.hidden && Date.now() - last > 3e5) check(); }); globalThis.addEventListener('online', () => check()); setInterval(() => { if (!doc.hidden) check(); }, 18e5);
      try { const from = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); if (from && +from !== R.VER) setTimeout(() => toast(L('Updated', 'Siap dikemas kini'), L(`You have version ${R.VER} now.`, `Kau guna versi ${R.VER} sekarang.`)), 900); } catch { }
    }
    return X;
  };
})(globalThis.R = globalThis.R || {});
