/* Road to be Legend: rules for the rival, the chart, and life after 25. Adds to R.E; no drawing here. */
((R) => {
  const E = R.E, { clamp } = R, { rnd, pick, T } = E, range = (S, a, b) => a + rnd(S) * (b - a);
  const Q = [0, 36, 50, 63, 71, 77], REACH = [0, 130, 1200, 7500, 48000, 230000];
  E.LATER = ['carta', 'tale', 'riv', 'gema', 'tourend', 'after25'];

  /* ---------- Kipas Meja and the chart ---------- */
  /* S.riv: w wins, l losses, sc scenes seen, d this month's dare. S.ch: r their song, o the other acts, last this month's list */
  E.rival = S => {
    S.riv ||= { w: 0, l: 0, sc: 0, on: 0, st: 0 };
    if (!S.ch) { S.ch = { r: { s: Math.floor(rnd(S) * R.KIPAS.length), h: 62, age: 1 }, o: R.ACTSON.map((_, i) => ({ s: Math.floor(rnd(S) * 4), h: range(S, 34, 84), age: Math.floor(rnd(S) * 4) })), last: [] }; for (const s of E.released(S)) s.heat ??= clamp(30 + (s.q - Q[T(S)]) * .6 - (S.m - s.rel) * 3, 0, 60); }
    return S.riv;
  };
  E.heat = (S, s, luck) => { E.rival(S); s.heat = clamp(35 + (s.q - Q[T(S)]) * 1.25 + (luck - 1) * 26 + 15 * Math.min(1, S.fans / R.KEYS[T(S)].fans), 12, 99); s.pk = null; };
  E.warm = (S, v) => { const a = E.released(S).filter(s => s.heat > 0).sort((x, y) => y.heat - x.heat)[0]; if (a) a.heat = clamp(a.heat + v, 0, 100); };
  const chart = S => {
    const c = S.ch, r = c.r, best = Math.max(0, ...E.released(S).map(s => s.heat || 0));
    for (const o of c.o) { o.h = o.h * .88 + range(S, -5, 7); o.age++; if (o.h < 34 || o.age > 4 && rnd(S) < .35) { o.s = (o.s + 1) % 4; o.h = range(S, 46, 90); o.age = 0; } }
    r.h = r.h * .87 + range(S, -3, 6); r.age++;
    if (r.h < 44 || r.age > 2 && rnd(S) < .5) { r.s = (r.s + 1 + Math.floor(rnd(S) * 3)) % R.KIPAS.length; r.h = clamp(Math.max(56, best) + range(S, -13, 11), 50, 96); r.age = 0; }
    for (const s of E.released(S)) if (s.heat != null) s.heat = s.heat < 8 ? 0 : s.heat * (S.gear.label ? .9 : .82);
    const was = {}; c.last.forEach((x, i) => was[x.k + (x.id ?? x.a ?? '') + ':' + (x.s ?? '')] = i + 1);
    const list = [...c.o.map((o, a) => ({ k: 'o', a, s: o.s, h: o.h })), { k: 'riv', s: r.s, h: r.h }, ...E.released(S).filter(s => s.heat > 0).map(s => ({ k: 'me', id: s.id, h: s.heat }))].sort((a, b) => b.h - a.h).slice(0, 10).map(x => ({ ...x, h: Math.round(x.h), was: was[x.k + (x.id ?? x.a ?? '') + ':' + (x.s ?? '')] || 0 }));
    c.last = list; return list;
  };
  E.chartPos = (S, k) => { const i = (S.ch?.last || []).findIndex(x => x.k === k); return i < 0 ? 0 : i + 1; };

  /* one dare a month, never the same twice running */
  E.dare = S => {
    E.rival(S); if (S.tier === 6 || S.m < 1) { S.riv.d = null; return; }
    const ok = ['bintang', 'dua', 'gembira', 'peminat']; if (E.released(S).some(s => s.heat > 14) || S.songs.some(s => s.rel == null)) ok.push('carta', 'carta'); if (S.ilham.length) ok.push('tulis'); if (S.gigs > 1) ok.push('streak');
    const a = ok.filter(x => x !== S.riv.d?.id), id = pick(S, a), t0 = T(S); let n = 0;
    if (id === 'tulis') n = Math.min(92, Math.round((Q[t0] + S.lirik * .12) / 5) * 5); if (id === 'streak') n = Math.min(70, 15 + t0 * 7 + Math.min(15, S.riv.w)); if (id === 'peminat') { const x = REACH[t0] * 1.1, m = 10 ** Math.floor(Math.log10(x)); n = Math.round(x / m) * m; }
    S.riv.d = { id, n };
  };
  E.dareDone = (S, now) => {
    const d = S.riv?.d, m = S.mst || {}; if (!d) return false;
    switch (d.id) {
      case 'carta': { if (!now) return false; const a = E.chartPos(S, 'me'), b = E.chartPos(S, 'riv'); return a > 0 && (!b || a < b); }
      case 'bintang': return m.b >= 4; case 'dua': return m.g >= 2; case 'tulis': return m.q >= d.n; case 'streak': return (m.str || 0) >= d.n; case 'peminat': return S.fans - (S.start?.fans ?? S.fans) >= d.n;
      case 'gembira': return !!now && S.members.length >= 3 && S.members.every(x => x.mood >= 60);
    } return false;
  };
  const beat = (S, won) => { const r = E.rival(S); if (won) { r.w++; r.on++; } else { r.l++; r.on = 0; } };

  /* sometimes Kipas Meja is on the same bill */
  E.rivalOffer = S => { if (S.m < 3 || S.tier === 6) return; const a = S.offers.filter(o => !E.venue(o.v).key); if (a.length && rnd(S) < (S.m - (S.riv.st || 0) > 4 ? .6 : .16)) { pick(S, a).duel = 1; S.riv.st = S.m; } };
  E.isDuel = o => !!o.duel || o.v === 'key2';

  E.afterGig = (S, o, v, set, stars, score, perf) => {
    const x = {}; S.mst ||= { g: 0, b: 0, str: 0, q: 0 }; S.mst.g++; S.mst.b = Math.max(S.mst.b, stars);
    for (const s of set) if (!s.cover && s.rel != null) s.heat = clamp((s.heat || 0) + (stars - 2) * 3.4, 0, 100);
    if (S.yr) { S.yr.n++; S.yr.sc += score; }
    if (E.isDuel(o)) { x.duel = perf.duel ?? (score + range(S, -9, 9) >= 70); beat(S, x.duel); if (x.duel) { if (perf.duel != null) S.duels = (S.duels || 0) + 1; const g = E.grow(S, Math.round(REACH[T(S)] * .3)); S.fans += g; x.duelFans = g; } }
    if (S.tour && v.tour && S.tour.left.includes(v.id)) { S.tour.left = S.tour.left.filter(k => k !== v.id); S.tour.st.push(stars); x.tour = 1; }
    return x;
  };

  /* the end of every month: chart, dare, secrets, awards */
  E.monthly = (S, out) => {
    E.rival(S); const L = S.later = [], t0 = T(S), rel = E.released(S).length > 0;
    const list = chart(S), me = E.chartPos(S, 'me');
    if (me) { const g = E.grow(S, Math.round(REACH[t0] * .035 * (11 - me))); S.fans += g; out.chartFans = g; const top = list[me - 1], s = S.songs.find(q => q.id === top.id); s.pk = Math.min(s.pk || 99, me); if (S.yr) { if (me <= 3) S.yr.top++; if (me === 1) S.yr.one++; } if (me === 1) { S.stat.one = (S.stat.one || 0) + 1; S.members.forEach(m => m.mood = clamp(m.mood + 3)); } }
    if (S.riv.d) { const ok = E.dareDone(S, 1); out.dare = { ...S.riv.d, ok }; beat(S, ok); if (ok) { const g = E.grow(S, Math.round(REACH[t0] * .22)); S.fans += g; out.dareFans = g; S.members.forEach(m => m.mood = clamp(m.mood + 2)); } }
    if (rel) L.push({ k: 'carta', list, tier: t0, m: S.m, fans: out.chartFans || 0 });
    const sc = R.RIVAL[S.riv.sc]; if (sc && S.riv.w >= sc.at) { L.push({ k: 'riv', i: S.riv.sc }); S.riv.sc++; }
    S.members.forEach(m => m.joy = m.mood >= 66 ? (m.joy || 0) + 1 : Math.max(0, (m.joy || 0) - .5)); S.home = S.fam >= 62 ? (S.home || 0) + 1 : Math.max(0, (S.home || 0) - .5); S.tales ||= {};
    const ready = S.members.filter(m => !S.tales[m.id] && m.joy >= 12).map(m => m.id); if (!S.tales.abah && S.home >= 14) ready.push('abah'); if (ready.length && !L.some(x => x.k === 'riv')) { const id = pick(S, ready); S.tales[id] = 1; L.push({ k: 'tale', id }); }
    if (S.tour && !S.tour.left.length) L.push(tourEnd(S));
    if (S.era && S.yr && S.m + 1 - S.yr.m >= 12) L.push(gema(S));
  };
  E.later = S => { const x = (S.later || []).shift(); if (!x) return E.newMonth(S); if (x.k === 'riv') { const q = R.RIVAL[x.i]; x.fx = E.fx(S, q.fx); if (q.tale) (S.tales ||= {})[q.tale] = 1; } return S.now = x; };

  /* ---------- life after 25 ---------- */
  E.canGoOn = S => !!S && S.now?.k === 'ending' && ['legenda', 'bintang', 'dunia', 'wira', 'kultus'].includes(S.now.id) && S.members.length >= 1;
  const newYear = S => ({ m: S.m, n: 0, sc: 0, top: 0, one: 0, f: S.fans });
  /* the career goes on. The ending already earned stays earned */
  E.goOn = S => { if (!E.canGoOn(S)) return null; const id = S.now.id; S.ended = id; delete S.over; E.rival(S); S.era = { m: S.m, from: id }; if (S.tier === 6) S.tier = 7; S.tm = 0; S.sick = 0; S.en = Math.max(S.en, 72); S.fam = Math.max(S.fam, 45); S.queue = []; S.later = []; S.aw = {}; S.tr = {}; S.awn = 0; S.yr = newYear(S); S.keyWait = 0; S.weekly = {}; S.members.forEach(m => { m.mood = Math.max(m.mood, 58); m.low = 0; }); return S.now = { k: 'after25', id: 'go' }; };
  /* the homecoming, when it comes after 25 */
  E.world = S => { S.tier = 7; S.tm = 0; S.keyWait = S.m + 1; S.home25 = 1; S.members.forEach(m => m.mood = clamp(m.mood + 8)); S.queue = [['aft', S.wk], ['wend']]; S.work = [0, 0, 0, 0, 0]; E.reOffer(S); S.now = { k: 'world' }; return S.now; };
  E.tourOpen = S => !!S.era && T(S) >= 5 && S.tier !== 6 && !S.tour;
  E.tourStart = (S, id) => { if (!E.tourOpen(S) || !R.TOURS[id]) return false; S.tour = { id, left: [...R.TOURS[id].v], st: [], m: S.m }; S.offers = S.offers.filter(o => o.on || E.venue(o.v).key); E.tourOffers(S, 1, S.w); S.offers.sort((a, b) => a.wk - b.wk || a.d - b.d); return true; };
  E.tourStop = S => { S.tour = null; S.offers = S.offers.filter(o => o.on || !E.venue(o.v).tour); };
  /* on tour the next two cities are the month's gigs */
  E.tourOffers = (S, now, from = 0) => { if (!S.tour) return false; const wks = [1, 3, 0, 2].filter(w => w >= from && !S.offers.some(o => o.wk === w && o.d === 5)), has = S.offers.map(o => o.v); S.tour.left.filter(v => !has.includes(v)).slice(0, 2).forEach(v => { const wk = wks.shift(); if (wk != null) { const o = { v, wk, d: 5, pay: Math.round(E.venue(v).pay * range(S, .9, 1.15) / 1000) * 1000 }; S.offers.push(o); } }); return !now && S.offers.length > 0; };
  const tourEnd = S => { const t = S.tour, av = t.st.reduce((a, b) => a + b, 0) / t.st.length, stars = Math.max(1, Math.round(av)), rm = Math.round(stars * 90000 * (1 + Object.keys(S.tr).length * .25) / 1000) * 1000; S.tr[t.id] = Math.max(S.tr[t.id] || 0, stars); S.rm += rm; const fans = E.grow(S, Math.round(REACH[5] * .5 * stars)); S.fans += fans; S.members.forEach(m => m.mood = clamp(m.mood + 4)); S.tour = null; return { k: 'tourend', id: t.id, stars, st: t.st, rm, fans, months: S.m - t.m + 1 }; };

  /* awards night, once a year */
  const gema = S => {
    const y = S.yr, yr = Math.floor((S.m + 1 - S.era.m) / 12), hard = 77 + Math.min(14, yr * 2), out = { k: 'gema', yr, list: [] };
    const fresh = E.released(S).filter(s => s.rel >= y.m).sort((a, b) => b.q - a.q)[0], mine = { lagu: fresh ? fresh.q : 0, live: y.n ? y.sc / y.n + Math.min(8, y.n * .6) - (y.n < 5 ? 12 : 0) : 0, carta: 44 + y.top * 4.5 + y.one * 4.5 }; mine.band = (mine.lagu + mine.live + Math.min(100, mine.carta)) / 3 + (E.mood(S) - 55) * .15 + 2;
    let won = 0; for (const k of ['lagu', 'live', 'carta', 'band']) { const f = [['riv', hard + range(S, -7, 9)], ...[0, 1].map(() => ['o' + Math.floor(rnd(S) * R.ACTSON.length), hard + range(S, -12, 7)])], top = f.reduce((a, b) => b[1] > a[1] ? b : a), me = mine[k] + range(S, -3, 3) > top[1]; if (me) { won++; S.aw[k] = (S.aw[k] || 0) + 1; } out.list.push({ c: k, me, who: me ? 'me' : top[0], noms: [...new Set(f.map(x => x[0]))], s: k === 'lagu' && fresh ? fresh.id : null }); }
    S.awn = (S.awn || 0) + won; out.won = won; if (won) { S.members.forEach(m => m.mood = clamp(m.mood + 3 * won)); S.fans += E.grow(S, Math.round(REACH[T(S)] * .25 * won)); } S.yr = { ...newYear(S), m: S.m + 1 }; return out;
  };
  E.legacy = S => (S.awn || 0) * 2 + Object.values(S.tr || {}).reduce((a, b) => a + b, 0) + Math.min(12, S.stat.one || 0) + Math.floor((S.riv?.w || 0) / 5) + Object.keys(S.gear).filter(k => R.GEAR[k]?.era).length * 2;
  E.rank = S => { const p = E.legacy(S); return [...R.LEGACY].reverse().find(x => p >= x[0]); };
  E.farewell = S => { S.over = 'farewell'; return S.now = { k: 'farewell', p: E.legacy(S) }; };
})(globalThis.R = globalThis.R || {});
