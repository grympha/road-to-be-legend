/* Road to be Legend: what is kept between careers. The collection book and the gig of the day.
   Everything stays in this browser. */
((R) => {
  const { E, clamp } = R, K = 'road-to-be-legend-book', D = 'road-to-be-legend-daily';
  /* accounts choose where things are kept; a copy without accounts uses the browser's own storage */
  const box = () => globalThis.RTLStorage || localStorage;
  const get = k => { try { return JSON.parse(box().getItem(k)) || {}; } catch { return {}; } }, set = (k, v) => { try { box().setItem(k, JSON.stringify(v)); } catch { } };
  const B = R.B = {}; let b = null, d = null, w = null;
  const book = () => { if (!b) { b = get(K); for (const k of ['songs', 'fits', 'tales', 'posters', 'seen']) if (!b[k] || typeof b[k] !== 'object') b[k] = {}; } return b; };
  const days = () => { if (!d) { d = get(D); if (!d.days || typeof d.days !== 'object') d.days = {}; } return d; };
  B.reload = () => { b = d = w = null; }; B.data = () => ({ book: book(), daily: days() });
  B.merge = x => { if (!x) return; const me = book(), dd = days(); for (const k of ['songs', 'fits', 'tales', 'seen']) for (const i in x.book?.[k] || {}) me[k][i] ||= x.book[k][i]; for (const i in x.book?.posters || {}) me.posters[i] = Math.max(me.posters[i] || 0, +x.book.posters[i] || 0); for (const i in x.daily?.days || {}) { const a = x.daily.days[i]; if (a && a.s > (dd.days[i]?.s || 0)) dd.days[i] = a; } set(K, me); set(D, dd); };

  B.has = (k, id) => !!book()[k][id];
  /* add something; returns true the first time */
  B.add = (k, id, v = 1) => { const o = book()[k]; if (o[id]) return false; o[id] = v; set(K, b); (B.fresh ||= []).push([k, id]); return true; };
  B.poster = (id, stars) => { const o = book().posters, was = o[id] || 0; if (stars < 3 || stars <= was) return false; o[id] = stars; set(K, b); if (!was) (B.fresh ||= []).push(['posters', id]); return !was; };
  B.take = () => { const x = B.fresh || []; B.fresh = []; return x; };
  B.places = () => R.VENUES.map(v => v.id);
  B.count = () => { const o = book(), n = k => Object.keys(o[k]).length; return { songs: [n('songs'), Object.keys(R.RARE).length], fits: [n('fits'), Object.keys(R.FITS).length], tales: [n('tales'), Object.keys(R.TALES).length], posters: [n('posters'), R.VENUES.length] }; };
  B.total = () => { const c = Object.values(B.count()); return [c.reduce((a, x) => a + x[0], 0), c.reduce((a, x) => a + x[1], 0)]; };

  /* look at a career and hand out whatever it has earned; safe to call at any time, old saves included */
  B.scan = (S, ends = []) => {
    if (S && Array.isArray(S.members)) {
      for (const x of S.shows || []) { B.poster(x.v, x.st); const v = E.venue(x.v); if (!v) continue; if (x.st >= 4 && ['kenduri', 'pasar'].includes(v.place)) B.add('fits', 'batik'); if (x.st >= 3 && v.tw === 'hujan') B.add('fits', 'hujan'); if (v.tier === 6) B.add('songs', 'kampung'); }
      const top = S.tier || 1; if (top >= 2) B.add('fits', 'denim'); if (top >= 3) B.add('fits', 'kulit'); if (top >= 5) B.add('fits', 'songket');
      if (S.songs?.some(s => s.rel != null)) B.add('songs', 'pertama'); if (S.songs?.some(s => s.q >= 90)) B.add('songs', 'klasik'); if (S.stat?.one) B.add('songs', 'puncak'); if ((S.riv?.w || 0) >= 5) B.add('songs', 'reza'); if (Object.keys(S.tr || {}).length) B.add('songs', 'dunia'); if (S.awn >= 1) B.add('songs', 'gema'); if (S.awn >= 3) B.add('fits', 'emas');
      if ((S.stat?.shift || 0) >= 8) B.add('fits', 'kedai'); if (S.duels >= 1) B.add('fits', 'jersi'); for (const k in S.tales || {}) B.add('tales', k);
    }
    if (ends.includes('legenda')) B.add('fits', 'putih'); if (ends.length >= 5) B.add('songs', 'semua');
    const n = Object.keys(days().days).length; if (n >= 1) B.add('songs', 'hari1'); if (n >= 3) B.add('fits', 'neon'); if (n >= 5) B.add('songs', 'hari5'); if (Object.values(days().days).some(x => x.st >= 5)) B.add('songs', 'bintang5');
  };
  B.streak = n => n >= 80 && B.add('songs', 'streak');

  /* ---------- the gig of the day: the date picks everything, so it is the same for everyone ---------- */
  const mixer = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = (h + 0x6D2B79F5) | 0; let x = Math.imul(h ^ (h >>> 15), 1 | h); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; };
  B.key = (back = 0, now = new Date()) => { const x = new Date(now.getFullYear(), now.getMonth(), now.getDate() - back, 12); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
  const made = {};
  B.day = key => {
    if (made[key]) return made[key]; const r = mixer('gig ' + key), pick = a => a[Math.floor(r() * a.length)]; for (let i = 0; i < 3; i++) r();
    const pool = R.VENUES.filter(v => v.tier !== 6), tw = pick(Object.keys(R.TWIST)), v = pick(pool), th = pick(Object.keys(R.THEMES)), g = pick(Object.keys(R.GENRES).slice(0, key < '2027-01-04' ? 6 : 99)), crew = ['drum', 'bass', 'git', 'key'].map(q => pick(Object.keys(R.CAST).filter(k => R.CAST[k].role === q)));
    return made[key] = { key, v: v.id, tw, song: { id: 0, t: pick(R.THEMES[th].titles), th, g, q: 70, p: 70, seed: Math.floor(r() * 1e9), rel: 0 }, crew, reza: .34 + r() * .3 };
  };
  /* ---------- a chorus in the player's own words ----------
     Kept under its own name in this browser, away from the career, so an account never copies it anywhere.
     { song number: [line 1, line 2] } */
  const OWN = 'road-to-be-legend-chorus', MOST = 120;
  B.LONG = 13; /* syllables that fit in one breath */
  B.clean = s => [...String(s ?? '').normalize('NFC').replace(/[\u2018\u2019\u02bc]/g, '’').replace(/[^\p{L}\p{M}\p{N}'’,.!?& -]/gu, ' ').replace(/\s+/g, ' ').trim()].slice(0, 40).join('').trim();
  B.beats = s => { const x = B.clean(s); return x ? R.M.syllables(x, 1).length : 0; };
  const own = () => { if (!w) { w = {}; const x = get(OWN); for (const k of Object.keys(x)) { const l = lines(x[k]); if (/^\d{1,10}$/.test(k) && l) w[k] = l; } } return w; };
  const lines = a => { if (!Array.isArray(a)) return null; const l = a.slice(0, 2).map(B.clean).filter(x => x && /[\p{L}\p{N}]/u.test(x) && B.beats(x) <= B.LONG); return l.length ? l : null; };
  B.own = s => s && s.id && !s.cover ? own()[s.seed] : undefined;
  B.setOwn = (s, a) => { const o = own(), l = lines(a); delete o[s.seed]; if (l) { const k = Object.keys(o); if (k.length >= MOST) delete o[k[0]]; o[s.seed] = l; } set(OWN, o); return l; };
  B.ownOf = S => { const o = {}; for (const s of S.songs) { const l = B.own(s); if (l) o[s.seed] = l; } return Object.keys(o).length ? o : undefined; };
  B.ownIn = (S, x) => { if (x && typeof x === 'object') for (const s of S.songs) if (Object.prototype.hasOwnProperty.call(x, s.seed)) B.setOwn(s, x[s.seed]); };
  /* the most that steady playing can earn, used to set stars and Reza's score */
  B.par = ch => { let c = 0, s = 0; for (const n of ch.notes) { c++; const m = c >= 50 ? 4 : c >= 25 ? 3 : c >= 10 ? 2 : 1; s += 100 * m + (n.d ? n.d * 120 * m + 50 * m : 0); } return s + 400; };
  B.best = key => days().days[key] || null;
  B.played = () => Object.keys(days().days).length;
  B.saveDay = (key, res) => { const o = days().days, was = o[key]; const better = !was || res.s > was.s; if (better) o[key] = { ...res, st: Math.max(res.st, was?.st || 0) }; else was.st = Math.max(was.st || 0, res.st); const ks = Object.keys(o).sort(); while (ks.length > 400) delete o[ks.shift()]; set(D, d); return better; };
})(globalThis.R = globalThis.R || {});
