/* Road to be Legend: playing a song on stage. Guitar picks fall out of the crowd to four pads, one for each part of
   the band. Hold the long ones, keep a streak for more points, and play the golden ones to fill Padu. */
((R) => {
  const A = R.A, M = R.M, C = A.C, G = R.G = {}; const clamp = R.clamp, t = R.t, TAU = A.TAU;
  const LANE = [{ k: C.red, h: '#ff8a7a', n: ['Drums', 'Dram'], key: 'D' }, { k: '#3f63f5', h: '#a9bdff', n: ['Bass', 'Bes'], key: 'F' }, { k: C.yel, h: '#fff0a8', n: ['Guitar', 'Gitar'], key: 'J' }, { k: '#ff8ab0', h: '#ffd9e6', n: ['Vocals', 'Vokal'], key: 'K' }];
  const KEYS = { d: 0, f: 1, j: 2, k: 3, 1: 0, 2: 1, 3: 2, 4: 3, ArrowLeft: 0, ArrowDown: 1, ArrowUp: 2, ArrowRight: 3 };
  const FALL = [2.2, 1.85, 1.5]; /* seconds a pick takes to fall, by level */
  const PADU = 7; /* seconds the special lasts */
  const OPEN = { pantai: 1, bandar: 1, padang: 1, pulang: 1 };
  let sc = null, sx = null, SD = 1; /* the show is drawn on its own sheet, less often than the picks, so that the picks stay smooth */
  let cv, c, W = 0, H = 0, D = 1, s = null, raf = 0, slow = 0; const held = new Map();
  const HAND = '"Gochi Hand",cursive', BODY = '"Instrument Sans",sans-serif';

  const pickShape = (x, y, r) => { c.beginPath(); c.moveTo(x, y + r * 1.02); c.bezierCurveTo(x - r * .5, y + r * .75, x - r * 1.12, y - r * .2, x - r * .98, y - r * .55); c.bezierCurveTo(x - r * .8, y - r * .98, x + r * .8, y - r * .98, x + r * .98, y - r * .55); c.bezierCurveTo(x + r * 1.12, y - r * .2, x + r * .5, y + r * .75, x, y + r * 1.02); c.closePath(); };
  const size = () => { const b = cv.getBoundingClientRect(); W = Math.max(1, b.width); H = Math.max(1, b.height); D = Math.min(slow > 40 ? 1.1 : 1.8, globalThis.devicePixelRatio || 1); cv.width = Math.round(W * D); cv.height = Math.round(H * D); if (s) lay(); };
  const lay = () => { const wide = W > H * 1.05; s.wide = wide; s.hw = wide ? Math.min(540, W * .46) : W; s.hx = (W - s.hw) / 2; s.oy = wide ? 0 : 40; s.sh = Math.round(H * (wide ? .84 : .52)); s.top = Math.round(H * (wide ? .57 : .425)) + s.oy; s.mw = Math.min(s.hw * .46, 230); s.hit = H - Math.max(74, Math.min(H * .15, 118)); s.r = Math.min(s.hw / 4 * .36, (s.hit - s.top) * .13, 40); s.cb = wide ? H : Math.round(H * .8) - s.oy; s.tw = wide ? .46 : .4; s.px = wide ? W / 2 + s.mw / 2 + 46 : W - 40; s.lx = wide ? W / 2 - s.mw / 2 - 46 : 40; s.py = s.top + (wide ? -2 : 36); };
  const laneAt = x => clamp(Math.floor((x - s.hx) / (s.hw / 4)), 0, 3);
  G.init = el => {
    cv = el; c = cv.getContext('2d'); if (globalThis.ResizeObserver) new ResizeObserver(() => s && size()).observe(cv);
    cv.addEventListener('pointerdown', e => { if (!s || s.over) return; e.preventDefault(); const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; if (s.ready && y < s.top + 24) { padu(); return; } const l = laneAt(x); held.set('p' + e.pointerId, l); tap(l); }, { passive: false });
    const up = e => { const k = 'p' + e.pointerId; if (held.has(k)) { const l = held.get(k); held.delete(k); if (s) let_go(l); } }; ['pointerup', 'pointercancel'].forEach(k => cv.addEventListener(k, up)); cv.addEventListener('contextmenu', e => e.preventDefault());
  };
  const keyOf = e => e.key.length === 1 ? e.key.toLowerCase() : e.key;
  G.key = e => { if (!s || s.over || e.repeat) return false; const k = keyOf(e); if (s.ready && (k === 'Enter' || k === ' ' && !s.set.assist)) { padu(); return true; } if (k === ' ') { const l = s.set.assist ? 0 : nearestLane(); held.set(k, l); tap(l); return true; } if (k in KEYS) { held.set(k, KEYS[k]); tap(KEYS[k]); return true; } return false; };
  G.keyup = e => { const k = keyOf(e); if (held.has(k)) { const l = held.get(k); held.delete(k); if (s) let_go(l); } };
  const nearestLane = () => { const T = now(), n = s.notes.find(q => !q.done && q.t > T - s.good); return n ? n.l : 0; };

  /* Start one song. o: { S, song, venue, hype, settings, full, done(result) } */
  G.play = o => {
    const set = o.settings, co = R.E.sound(o.S, o.song, o.full), ch = M.chart(o.song.seed, o.song.g, set.level, co), pol = clamp(1 + (o.song.p - 45) / 260 - (o.S.en < 25 ? .1 : 0), .84, 1.25) * [1.5, 1.12, .92][set.level]; held.clear();
    s = { ...o, set, co, ch, c: ch.c, notes: ch.notes.map(n => ({ ...n })), perfect: .062 * pol, good: .135 * pol, hits: 0, great: 0, miss: 0, combo: 0, best: 0, claps: 0, score: 0, shown: 0, hype: o.hype ?? .35, pop: [], ring: [], holds: [], flash: [0, 0, 0, 0], off: [0, 0, 0, 0], clock: 0, last: 0, paused: false, over: false, vis: 0, sing: 0, runs: {}, charge: o.charge || 0, ready: false, padu: 0, pyro: 0, shake: 0, fx: [], sky: [], say: null, sec: -1, wait: true };
    for (const n of s.notes) if (n.g) (s.runs[n.g] ||= { n: 0, ok: 0 }).n++; if (s.charge >= 1) s.ready = true;
    s.mod = o.mod || {}; s.rate = FALL[set.level] * (s.mod.fall || 1); s.perfect *= s.mod.strict || 1; if (s.mod.start != null) s.hype = clamp(s.mod.start + (s.hype - .3) * .4, .05, .6); s.rival = o.rival ? Math.round(R.B.par(ch) * o.rival / 10) * 10 : 0; s.ri = 0; s.par = R.B ? R.B.par(ch) : 0; s.reza = 0; s.times = s.notes.map(n => n.t); s.calm = o.song.g === 'balada'; s.torch = s.calm; s.tier = o.venue.tier; s.vox = s.c.lines.flatMap(l => l.notes);
    s.words = s.c.lines.flatMap(l => l.words.map((w, i) => { const n = l.notes.filter(q => q.w === i); return n.length ? { w: w.replace(/[^A-Za-z-]/g, ''), a: n[0].t, z: n[n.length - 1].z, c: l.c } : null; }).filter(Boolean));
    size(); M.start(); s.audio = !!M.ctx() && M.ctx().state !== 'closed'; s.pre = .7; s.clock = -s.pre; s.last = performance.now(); M.space(s.tier <= 1 ? 'room' : s.tier === 2 || o.venue.place === 'live' ? 'hall' : OPEN[o.venue.place] ? 'field' : 'arena'); M.crowd(.3 + s.hype * .5);
    const me = s; s.warm = 0; s.begin = () => { s.wait = false; s.clock = -s.pre; s.last = performance.now(); s.t0 = s.audio ? M.play(o.song.seed, o.song.g, { delay: s.pre, comp: co }) : 0; }; M.prepare(ch.c).then(() => { if (s !== me) return; s.prep = true; if (globalThis.__fast) s.begin(); }); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  };
  G.active = () => !!s && !s.over; G.state = () => s;
  G.pause = v => { if (!s || s.over || s.paused === v) return; s.paused = v; held.clear(); if (v) M.pause(true); else { M.pause(false); s.last = performance.now(); } };
  G.stop = () => { if (s) s.over = true; s = null; held.clear(); cancelAnimationFrame(raf); M.stop(); M.crowd(0); };
  const lat = () => { const x = M.ctx(); return s.audio && x ? Math.min(.25, x.outputLatency || x.baseLatency || 0) : 0; };
  const now = () => s.clock + (s.paused || s.wait ? 0 : Math.min(.05, (performance.now() - s.last) / 1000)) - lat() - (s.set.offset || 0) / 1000;
  /* the crowd's mood. Some crowds are harder to please */
  const feel = v => { s.hype = clamp(s.hype + v * (v > 0 ? s.mod.up || 1 : s.mod.down || 1), 0, 1); };
  const mult = () => s.combo >= 50 ? 4 : s.combo >= 25 ? 3 : s.combo >= 10 ? 2 : 1;
  const banner = (a, b, big) => { s.say = { a, b, t: 0, big }; };
  const quiet = () => !!s.set.calm; /* less flashing, from settings */

  const cx = () => s.hx + s.hw / 2, X = (l, p) => cx() + (l - 1.5) * s.hw / 4 * (s.tw + (1 - s.tw) * p), Y = p => s.top + (s.hit - s.top) * p, edge = (l, p) => cx() + (l - 2) * s.hw / 4 * (s.tw + (1 - s.tw) * p);
  const word = (l, k) => s.pop.push({ l, k, a: 0 });
  const padu = () => { if (!s || !s.ready || s.padu > 0) return; s.ready = false; s.charge = 0; s.padu = PADU; s.shake = 1.5; s.punch = 1; s.pyro = 1.2; banner(['PADU!', 'PADU!'], ['Double points', 'Mata berganda'], 1); M.fx('boom'); M.cheer(.9); A.burst(s.fx, 'paper', W / 2, s.top, { n: 40, w: W, v: 420 }); s.used = (s.used || 0) + 1; globalThis.navigator?.vibrate && s.set.buzz && navigator.vibrate(30); };
  G.padu = padu;
  const let_go = l => { for (const n of s.holds) if (n.hold && (s.set.assist || n.l === l)) { n.hold = false; n.cut = now(); } };
  const tap = l => {
    if (s.paused || s.wait) return; const T = now(); s.flash[l] = 1;
    if (T > s.ch.roll.a - .1 && T < s.ch.roll.b + .1) { s.claps++; s.score += 20; feel(.012); M.fx('clap'); s.wave = 1; A.burst(s.fx, 'hit', X(l, 1), s.hit - s.r, { n: 5, k: LANE[l].k }); return; }
    const good = s.good * (s.padu > 0 ? 1.2 : 1); let b = null; for (const n of s.notes) { if (n.done) continue; if (n.t > T + good) break; if (!s.set.assist && n.l !== l) continue; if (Math.abs(n.t - T) <= good && (!b || Math.abs(n.t - T) < Math.abs(b.t - T))) b = n; }
    if (!b) { if (T > s.c.lead - .5) { feel(-.006); s.stray = (s.stray || 0) + 1; } M.fx('tap'); return; }
    const d = Math.abs(b.t - T), great = d <= s.perfect, m0 = mult(); b.done = 1; b.hit = 1; great ? s.great++ : s.hits++; s.combo++; s.best = Math.max(s.best, s.combo); s.flash[b.l] = great ? 2 : 1.4; s.off[b.l] = 0; M.lane(b.l, true); const m = mult() * (s.padu > 0 ? 2 : 1); s.score += (great ? 100 : 60) * m; feel((great ? .018 : .01) * (s.padu > 0 ? 1.7 : 1)); word(b.l, great ? 2 : 1);
    if (mult() > m0) { s.up = 1; banner(['x' + mult(), 'x' + mult()], [s.combo + ' in a row', s.combo + ' berturut']); }
    s.ring.push({ l: b.l, a: 0, k: great }); A.burst(s.fx, 'hit', X(b.l, 1), s.hit, { n: (great ? 9 : 4) + (s.padu > 0 ? 6 : 0), k: s.padu > 0 ? C.yel : LANE[b.l].k });
    if (b.d) { b.hold = true; s.holds.push(b); }
    if (b.g) { const r = s.runs[b.g]; r.ok++; if (r.ok === r.n && s.padu <= 0) { s.charge = Math.min(1, s.charge + .5); M.fx('ok'); if (s.charge >= 1 && !s.ready) { s.ready = true; s.readyAt = T; banner(['Padu is ready!', 'Padu dah sedia!'], s.set.assist ? null : s.set.keys ? ['Press Enter', 'Tekan Enter'] : ['Tap the stage', 'Tekan pentas'], 0); M.fx('good'); } } }
    globalThis.navigator?.vibrate && s.set.buzz && great && navigator.vibrate(8);
  };
  G.tap = tap;

  /* what happens as the song reaches each part */
  const enter = x => {
    const last = x.k === 'c' && Math.abs(x.a - s.c.last) < .01, big = s.tier >= 3, calm = s.calm; if (x.k === 'i') return; if (s.ready && s.set.assist) padu();
    if (x.k === 'c') { s.shake = calm ? 0 : .7; if (big && !calm) s.pyro = 1; if (s.song.th === 'cinta') A.burst(s.fx, 'heart', W / 2, s.sh * .55, { n: 14, w: W * .8 }); M.cheer(.25 + s.hype * .5); if (last && s.tier >= 2) A.burst(s.sky, 'paper', W / 2, s.sh * .2, { n: 50, w: W, v: 160 }); }
    if (x.k === 's') { const g = s.S.members.find(m => R.CAST[m.id].role === 'git'); if (g) { const n = R.CAST[g.id].nick.toUpperCase(); banner(['SOLO!', 'SOLO!'], [n, n], 1); M.cheer(.7); } }
  };
  const frame = () => {
    if (!s) return; raf = requestAnimationFrame(frame); const p = performance.now(), dt = Math.min(.1, (p - s.last) / 1000); s.last = p; if (dt > .03) slow++; else slow = Math.max(0, slow - .2); if (slow > 40 && D > 1.15) size(); s.dim = s.set.fx !== 'full' && slow > 45 || s.dim; s.lite = s.set.fx !== 'full' && slow > 90 || s.lite;
    if (s.wait) { s.vis += dt; s.waited = (s.waited || 0) + dt; s.tk = 0; draw(dt); s.warm++; if (s.prep && s.warm > 3) s.begin(); return; }
    if (!s.paused) {
      s.clock += dt; if (s.audio && M.ctx().state === 'running') { const a = M.now() - s.t0, e = a - s.clock; if (Math.abs(e) > .06) s.clock = a; else s.clock += e * .08; } M.tick(); s.vis += dt;
      const T = now(); for (const n of s.notes) { if (n.done) continue; if (n.t < T - s.good * (s.padu > 0 ? 1.2 : 1)) { n.done = 1; s.miss++; if (s.padu <= 0) s.combo = 0; s.off[n.l] = .7; feel(-(s.padu > 0 ? .01 : .03)); M.lane(n.l, false); word(n.l, 0); if (n.g) s.runs[n.g].bad = 1; if (s.miss % 4 === 1) M.fx('miss'); } else break; }
      for (const n of s.holds) if (n.hold) { if (T >= n.t + n.d) { n.hold = false; n.full = 1; s.score += 50 * mult() * (s.padu > 0 ? 2 : 1); word(n.l, 3); s.ring.push({ l: n.l, a: 0, k: true }); } else { s.score += dt * 120 * mult() * (s.padu > 0 ? 2 : 1); feel(dt * .02); s.flash[n.l] = Math.max(s.flash[n.l], .8); if ((n.tk = (n.tk || 0) + dt) > .05) { n.tk = 0; A.burst(s.fx, 'hit', X(n.l, 1), s.hit, { n: 2, k: LANE[n.l].h }); } } } s.holds = s.holds.filter(n => n.hold || T < n.t + n.d && T - n.cut < .5);
      for (let i = 0; i < 4; i++) { s.flash[i] = Math.max(0, s.flash[i] - dt * 5); s.off[i] = Math.max(0, s.off[i] - dt); } s.wave = Math.max(0, (s.wave || 0) - dt * 3); s.pop.forEach(q => q.a += dt); s.pop = s.pop.filter(q => q.a < .6); s.ring.forEach(q => q.a += dt); s.ring = s.ring.filter(q => q.a < .35); s.pyro = Math.max(0, s.pyro - dt); s.shake = Math.max(0, s.shake - dt * 2.4); s.up = Math.max(0, (s.up || 0) - dt * 3); if (s.say && (s.say.t += dt) > 1.5) s.say = null; if (s.padu > 0) { s.padu -= dt; } s.shown += (s.score - s.shown) * Math.min(1, dt * 12);
      if (s.rival) { while (s.ri < s.times.length && s.times[s.ri] < T) s.ri++; const p = s.ri / Math.max(1, s.times.length), wob = 1 + .06 * Math.sin(T * .9 + s.song.seed); const want = s.rival * p ** 1.12 * (p < 1 ? wob : 1); s.reza = Math.max(s.reza, s.reza + (want - s.reza) * Math.min(1, dt * 3)); const lead = Math.sign(s.score - s.reza); if (s.lead != null && lead !== s.lead && T - (s.leadT || -9) > 5 && p > .12) { s.leadT = T; if (!s.say) banner(lead > 0 ? ['You’re ahead!', 'Kau di depan!'] : ['Reza is ahead!', 'Reza di depan!'], null); } s.lead = lead; }
      const k = s.c.sec.findIndex(x => T >= x.a && T < x.z); if (k > s.sec) { s.sec = k; enter(s.c.sec[k]); } const sc = s.c.sec[s.sec], cho = sc?.k === 'c', lastC = cho && T >= s.c.last - .01;
      const bn = Math.floor((T - s.c.lead) / s.c.beat); if (bn !== s.bn) { s.bn = bn; if (cho && s.tier >= 3 && !s.calm && bn % 16 === 0) s.pyro = .7; if (OPEN[s.venue.place] && s.tier >= 3 && (lastC || s.padu > 0) && bn % 2 === 0 && !s.lite) A.burst(s.sky, 'sky', W * (.12 + Math.random() * .76), s.sh * (.06 + Math.random() * .16), { r: Math.min(W, s.sh) * (.09 + Math.random() * .05) }); if (s.hype > .82 && bn % 4 === 0 && s.tier >= 2) A.burst(s.sky, 'paper', W * Math.random(), -8, { n: 7, w: W * .5, v: -20 }); M.crowd(.15 + s.hype * .55, s.hype, cho && s.hype > .5 ? (s.hype - .3) * (s.tier >= 3 ? 1 : .6) : 0); }
      if (s.ready && lastC && T > s.c.last + (s.c.end - s.c.last) * .45) padu();
      const n = s.vox.find(q => T >= q.t && T < q.z); s.sing = n ? .45 + .55 * Math.exp(-(T - n.t) * 5) + .12 * Math.sin(T * 30) : 0; s.word = cho ? s.words.find(q => T >= q.a - .03 && T < q.z + .18) : null;
      if (T > s.c.end + 1.1 && !s.over) { s.over = true; const total = s.notes.length, acc = total ? clamp((s.great + s.hits * .72) / total - Math.max(0, (s.stray || 0) - total * .35) / total * .4, 0, 1) : 0, want = (s.ch.roll.b - s.ch.roll.a) * 4.2, roll = Math.min(1, s.claps / want); M.cheer(.2 + s.hype * .8); if (s.hype > .45) A.burst(s.fx, 'paper', W / 2, s.sh * .8, { n: 60, w: W, v: 460 }); const res = { acc: clamp(acc * .96 + roll * .06, 0, 1), great: s.great, good: s.hits, miss: s.miss, best: s.best, roll, hype: s.hype, score: Math.round(s.score / 10) * 10, charge: s.ready ? 1 : s.charge, par: s.par, ratio: s.score / Math.max(1, s.par), rival: s.rival, beat: s.rival ? s.score >= s.rival : null }; const done = s.done, me = s; setTimeout(() => { if (s === me) { cancelAnimationFrame(raf); s = null; } done(res); }, globalThis.__fast ? 0 : 1900); }
    }
    draw(s.paused ? 0 : dt);
  };

  const pill = (x, y, w, h, k, a = 1) => { c.globalAlpha = a; A.rr(c, x - w / 2, y - h / 2, w, h, h / 2); c.fillStyle = k; c.fill(); c.globalAlpha = 1; };
  const lyric = T => {
    const L = s.c.lines, i = L.findIndex(l => T < l.z + .25); if (i < 0) return; const l = L[i]; if (T < l.a - 1.1 || T > s.ch.roll.a + .3) return;
    const en = !R.lang, f = s.wide ? clamp(H / 560, .68, 1) : 1, y = s.top - 14 - (en ? 39 : 26) * f; let z = Math.min(27 * f, W * .066); c.font = `${z}px ${HAND}`; const m = c.measureText(l.ms).width || 1, mx = Math.min(W - 28, 560); if (m > mx) { z *= mx / m; c.font = `${z}px ${HAND}`; } const tw = Math.min(m, mx), sp = c.measureText(' ').width || 6; pill(W / 2, y + (en ? 5 : -2) * f, tw + 34, (en ? 56 : 38) * f, C.ink, .82); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; let x = W / 2 - tw / 2;
    l.words.forEach((w, k) => { const n = l.notes.filter(q => q.w === k), a = n[0]?.t ?? 1e9, on = T >= a - .03, live = on && T < n[n.length - 1].z; c.fillStyle = live ? C.yel : on ? '#ffc3cf' : '#ffffff'; c.fillText(w, x, y + z * .28 - (en ? 6 : 2) * f - (live ? 2.5 : 0)); x += (c.measureText(w).width || 10) + sp; });
    if (en) A.fit(c, l.en, W / 2, y + 23 * f, mx, Math.max(11, 14 * f), '#cfc9ee', BODY);
  };
  /* the camera: it pushes in on the verse, looks at one player at a time, opens wide for the chorus and
     goes right up to the solo. SHOT: who, how tall they stand in the picture (share of its height), start and end */
  const film = (T, dt, { playing, bb, sec, pw, after }) => {
    if (s.set.fx === 'low' || quiet()) { s.cam = null; return; } const k = sec?.k, n = Math.max(0, Math.floor(bb / 8)), p = clamp((bb / 8) % 1, 0, 1), who = ['drum', 'bass', 'key', 'git'].filter(r => s.S.members.some(m => R.CAST[m.id].role === r)), o = { place: s.venue.place, tier: s.tier, cb: s.cb, chorus: k === 'c' || k === 's' || pw, solo: k === 's' && playing ? 1 : 0 }; let a = null;
    if (s.wait) a = ['you', .4, .4]; else if (after) a = ['you', .5, .56]; else if (!playing) a = ['you', .46, .38]; else if (k === 's') a = n % 4 === 3 ? null : ['git', .56, .68]; else if (k === 'c' || pw) a = n % 4 === 2 ? ['you', .42, .46] : null; else if (k === 'p') a = ['you', .42, .56]; else if (k === 'i') a = [who[n % who.length], .46, .5]; else a = [['you', .44, .54], null, [who[(n >> 2) % who.length], .52, .58], null][n % 4];
    let x = W / 2, y = s.sh * .6, z = 1; if (a) { const q = A.spot(W, s.sh, s.S, o, a[0]); x = q[0]; y = q[1]; z = clamp((a[1] + (a[2] - a[1]) * p) / q[2], 1, 3); } const c0 = s.cam || (s.cam = { x, y, z: 1, r: 0 }), e = 1 - Math.exp(-(dt || 0) * (a ? 4.5 : 6)); c0.x += (x - c0.x) * e; c0.y += (y - c0.y) * e; c0.b = (c0.b || 1) + (z - (c0.b || 1)) * e; s.punch = Math.max(0, (s.punch || 0) - (dt || 0) * 1.5); c0.z = c0.b * (1 + .24 * s.punch ** 2); c0.r = pw ? Math.sin(s.vis * 2.3) * .012 : Math.sin(s.vis * .4) * .006;
  };
  const show = (T, { beat, playing, bb, slowG, sec, pw, after }) => {
    const { S } = s; sx.setTransform(SD, 0, 0, SD, 0, 0); sx.save(); if (s.shake > 0 && !quiet() && s.set.fx !== 'low') sx.translate(Math.sin(s.vis * 71) * s.shake * 4, Math.cos(s.vis * 83) * s.shake * 3); A.stage(sx, W, s.sh, S, { cam: s.cam, place: s.venue.place, vid: s.venue.id, tier: s.tier, t: s.vis, beat: slowG, bb: Math.max(0, bb), bar: Math.max(0, Math.floor(bb / (s.c.bar === 12 && s.calm ? 4 : 4))), e: s.wait && s.warm === 2 ? 1 : playing ? .5 + s.hype * .5 : after ? .7 : .12, quiet: s.wait && s.warm < 3 ? 0 : !playing && !after ? 1 : after ? 1 : 0, hype: s.wait ? [0, 0, 1, .3][Math.min(3, s.warm)] : clamp(after ? Math.max(.6, s.hype) : s.hype + (pw ? .3 : 0), 0, 1), sing: s.sing, off: [s.off[0] > 0, s.off[1] > 0, s.off[2] > 0, s.off[3] > 0], th: s.song.th, g: s.song.g, chorus: sec?.k === 'c' || sec?.k === 's' || pw, solo: sec?.k === 's' && playing ? 'git' : null, calm: s.calm && !pw, torch: s.torch && s.hype > .4 && !s.wait, word: s.word?.w, wa: s.word ? T - s.word.a : 0, wave: s.wave, pyro: quiet() ? 0 : s.pyro, cb: s.cb, D: SD, lite: s.lite, dim: s.dim, home: s.tier === 6, flash: pw && !quiet() }); A.parts(sx, s.sky, s.owe); if (s.mod.rain) { sx.strokeStyle = 'rgba(200,215,255,.5)'; sx.lineWidth = 1.4; sx.beginPath(); for (let i = 0; i < (s.lite ? 24 : 60); i++) { const x = ((i * 97.3 + s.vis * 60) % (W + 60)) - 30, y = ((i * 53.7 + s.vis * (720 + i % 5 * 60)) % (s.cb + 40)) - 40; sx.moveTo(x, y); sx.lineTo(x - 5, y + 22); } sx.stroke(); } s.owe = 0; sx.restore();
  };
  const draw = dt => {
    if (!s) return; const T = now(), { S, hit, r, hw, top } = s, cX = cx(); c.setTransform(D, 0, 0, D, 0, 0); const beat = ((T - s.c.lead) / s.c.beat % 1 + 1) % 1, playing = !s.wait && T > s.c.lead - .05 && T < s.c.end + .2, bb = (T - s.c.lead) / s.c.beat, slowG = s.c.bpm > 150 ? ((bb / 2) % 1 + 1) % 1 : beat, sec = s.c.sec[s.sec], pw = s.padu > 0, after = T > s.c.end + .3;
    /* the show */
    if (s.oy) { c.fillStyle = C.ink; c.fillRect(0, 0, W, s.oy + 1); }
    s.owe = (s.owe || 0) + (dt || 0); const ph = Math.ceil(s.cb), nd = Math.min(D, s.lite ? 1 : 1.5); if (!sc) { sc = A.canvas(2, 2); sx = sc.getContext('2d'); } if (sc.width !== Math.round(W * nd) || sc.height !== Math.round(ph * nd)) { sc.width = Math.round(W * nd); sc.height = Math.round(ph * nd); s.tk = 0; } SD = nd;
    film(T, dt, { playing, bb, sec, pw, after }); if ((s.tk = (s.tk || 0) + 1) % (s.lite ? 3 : 2) === 1 || !dt) show(T, { beat, playing, bb, slowG, sec, pw, after });
    c.drawImage(sc, 0, s.oy, W, ph);
    if (!s.wide) { const cb = s.cb + s.oy, g = c.createLinearGradient(0, H * .58, 0, cb); g.addColorStop(0, 'rgba(23,20,58,0)'); g.addColorStop(1, '#17143a'); c.fillStyle = g; c.fillRect(0, H * .58, W, cb - H * .58); c.fillStyle = C.ink; c.fillRect(0, cb - 1, W, H - cb + 2); }
    /* the road of falling picks */
    const pb = (H - top) / (hit - top);
    for (let l = 0; l < 4; l++) { A.poly(c, [[edge(l, 0), top], [edge(l + 1, 0), top], [edge(l + 1, pb), H], [edge(l, pb), H]]); c.fillStyle = pw ? (l % 2 ? 'rgba(142,24,84,.86)' : 'rgba(112,16,74,.88)') : l % 2 ? 'rgba(38,32,100,.88)' : 'rgba(27,23,74,.9)'; c.fill(); const f = s.flash[l]; if (f > 0) { const g = c.createLinearGradient(0, hit, 0, top); g.addColorStop(0, LANE[l].k); g.addColorStop(1, 'rgba(255,255,255,0)'); c.globalAlpha = Math.min(.55, f * .34); c.fillStyle = g; c.fill(); c.globalAlpha = 1; } }
    c.lineCap = 'butt'; for (let l = 0; l <= 4; l++) { c.beginPath(); c.moveTo(edge(l, 0), top); c.lineTo(edge(l, pb), H); c.strokeStyle = l % 4 ? 'rgba(255,255,255,.2)' : pw ? C.yel : s.hype > .6 ? '#ff8ab0' : '#8d88ff'; c.lineWidth = l % 4 ? 1.4 : 3.5; c.stroke(); }
    if (!s.wait) for (let b = 0; b < 12; b++) { const n = Math.ceil((T - s.c.lead) / s.c.beat) + b, p = 1 - (s.c.lead + n * s.c.beat - T) / s.rate; if (p < 0) break; c.beginPath(); c.moveTo(edge(0, p), Y(p)); c.lineTo(edge(4, p), Y(p)); c.strokeStyle = n % 4 ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.3)'; c.lineWidth = n % 4 ? 1 : 2; c.stroke(); }
    /* clapping section */
    const ro = s.ch.roll, ra = 1 - (ro.a - T) / s.rate, rb = 1 - (ro.b - T) / s.rate; if (ra > 0 && rb < 1 && !s.wait) { const a = Math.max(0, rb), b = Math.min(1, ra); A.poly(c, [[edge(0, a), Y(a)], [edge(4, a), Y(a)], [edge(4, b), Y(b)], [edge(0, b), Y(b)]]); c.fillStyle = Math.floor(T * 8) % 2 && ra >= 1 && !quiet() ? C.yel : C.pink; c.globalAlpha = .92; c.fill(); c.globalAlpha = 1; const m = (a + b) / 2; if (b - a > .12) A.fit(c, t(['CLAP! CLAP! CLAP!', 'TEPUK! TEPUK! TEPUK!']), cX, Y(m) + 8, hw * .7 * (s.tw + (1 - s.tw) * m), hw * .075, C.ink); }
    /* long notes */
    const ribbon = (n, a, b, k, al) => { const p0 = clamp(1 - (a - T) / s.rate, 0, pb), p1 = clamp(1 - (b - T) / s.rate, 0, pb); if (p0 <= p1) return; const w = p => r * .42 * (s.tw + (1 - s.tw) * p); A.poly(c, [[X(n.l, p1) - w(p1), Y(p1)], [X(n.l, p1) + w(p1), Y(p1)], [X(n.l, p0) + w(p0), Y(p0)], [X(n.l, p0) - w(p0), Y(p0)]]); c.globalAlpha = al; c.fillStyle = k; c.fill(); c.globalAlpha = 1; c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.5; c.stroke(); };
    for (const n of s.holds) ribbon(n, Math.max(T, n.t), n.t + n.d, n.hold ? LANE[n.l].h : '#6d679c', n.hold ? .95 : .5);
    /* pads */
    for (let l = 0; l < 4; l++) { const x = X(l, 1), f = Math.min(1, s.flash[l]), z = r * (1.14 + f * .1); pickShape(x, hit + 3, z); c.fillStyle = '#120f30'; c.fill(); pickShape(x, hit, z); c.fillStyle = f > 0 ? LANE[l].k : '#2f2874'; c.fill(); c.lineWidth = 3.5; c.strokeStyle = pw ? C.yel : LANE[l].k; c.stroke(); pickShape(x, hit - r * .04, z * .62); c.lineWidth = 1.5; c.strokeStyle = f > 0 ? '#ffffff' : 'rgba(255,255,255,.22)'; c.stroke(); A.fit(c, t(LANE[l].n) + (s.set.keys ? ' ' + LANE[l].key : ''), x, Math.min(H - 12, hit + r * 1.12 + 25), hw / 4 - 8, 14, C.white, BODY); }
    s.ring.forEach(q => { const p = q.a / .35; c.globalAlpha = 1 - p; pickShape(X(q.l, 1), hit, r * (1.15 + p * 1.1)); c.lineWidth = 5 * (1 - p) + 1; c.strokeStyle = q.k ? C.white : LANE[q.l].h; c.stroke(); c.globalAlpha = 1; });
    /* picks */
    for (let i = s.notes.length - 1; i >= 0; i--) { const n = s.notes[i]; if (n.done) continue; const p = 1 - (n.t - T) / s.rate; if (p < 0) continue; if (s.mod.dark) { const a = clamp((p - s.mod.dark) * 7, 0, 1); if (!a) continue; c.globalAlpha = a; } const x = X(n.l, p), y = Y(p), z = r * (s.tw + (1 - s.tw) * p) * 1.04, gold = n.g && !pw && !s.runs[n.g].bad, k = LANE[n.l].k; if (n.d) ribbon(n, n.t, n.t + n.d, LANE[n.l].k, .7); if (gold) A.glow(c, x, y, z * 2.1, '#ffe27a', .8); pickShape(x, y + z * .14, z); c.fillStyle = 'rgba(10,8,30,.6)'; c.fill(); pickShape(x, y, z); c.fillStyle = k; c.fill(); c.lineWidth = Math.max(1.5, z * (pw ? .17 : .11)); c.strokeStyle = pw ? '#ffe27a' : C.white; c.stroke(); if (gold) A.star(c, x, y - z * .08, z * .56, C.white, C.ink); else { c.beginPath(); c.ellipse(x, y - z * .3, z * .5, z * .2, 0, 0, TAU); c.fillStyle = 'rgba(255,255,255,.45)'; c.fill(); } c.globalAlpha = 1; }
    A.parts(c, s.fx, dt || 0);
    s.pop.forEach(q => { const x = X(q.l, 1), y = hit - r * 1.6 - q.a * 46, z = 1 + Math.max(0, .12 - q.a) * 3; c.globalAlpha = 1 - q.a / .6; A.fit(c, t([['Alamak', 'Alamak'], ['Okay', 'Boleh'], ['Tight!', 'Kemas!'], ['Held!', 'Tahan!']][q.k]), x, y, hw / 4 + 14, (q.k > 1 ? 21 : 17) * z, q.k > 1 ? C.yel : q.k ? C.white : C.pink); c.globalAlpha = 1; });
    /* the crowd, the streak and the special */
    const mw = s.mw, my = top - 8; A.rr(c, cX - mw / 2, my, mw, 16, 8); A.both(c, C.ink, 2.5, C.white); if (s.hype > .02) { A.rr(c, cX - mw / 2 + 3, my + 3, Math.max(10, (mw - 6) * s.hype), 10, 5); A.fill(c, pw ? C.yel : s.hype > .7 ? C.yel : s.hype > .35 ? '#ff8ab0' : C.red); }
    const lx = s.lx, ly = s.py, m = mult(), z = 1 + s.up * .3; A.at(c, lx, ly, z, () => { A.rr(c, -32, -20, 64, 40, 10); A.both(c, m > 1 || pw ? [0, C.ink, '#3f63f5', C.red, C.yel][m] : C.ink, 2.5, C.white); A.fit(c, 'x' + m * (pw ? 2 : 1), 0, 3, 56, 22, m === 4 ? C.ink : C.white); A.fit(c, s.combo > 0 ? String(s.combo) : '0', 0, 15, 52, 11, m === 4 ? C.ink : '#ffffff', BODY); }, -.06);
    const px = s.px, py = s.py, ch = pw ? s.padu / PADU : s.charge, th = s.ready ? 1 + .09 * Math.sin(s.vis * 9) : 1; if (s.ready) A.glow(c, px, py, 62, '#ffe27a', .8); A.at(c, px, py, th, () => { A.ov(c, 0, 0, 27); A.both(c, s.ready || pw ? C.yel : C.ink, 2.5, C.white); if (!s.ready && ch > 0) { c.beginPath(); c.arc(0, 0, 21.5, -Math.PI / 2, -Math.PI / 2 + TAU * ch); c.lineWidth = 6; c.strokeStyle = pw ? C.red : C.yel; c.stroke(); } A.star(c, 0, -5, 12, s.ready || pw ? C.red : '#6d679c', C.ink); A.fit(c, 'PADU', 0, 15, 40, 10, s.ready || pw ? C.ink : C.white); });
    { const qx = s.wide ? px + 76 : px - 4, qy = s.wide ? py : py - 42; pill(qx, qy, 76, 24, C.ink, .82); A.fit(c, Math.round(s.shown).toLocaleString('en-US'), qx, qy + 6, 66, 15, C.white); if (s.rival) { const ry = s.wide ? qy - 27 : py + 44, up = s.score >= s.reza; pill(qx - 8, ry, 92, 24, up ? '#4b4580' : C.red, .95); A.fit(c, 'Reza ' + Math.round(s.reza).toLocaleString('en-US'), qx - 8, ry + 5, 82, 13, C.white, BODY); } }
    if (s.say && !s.over) { const q = s.say, a = q.t < .15 ? q.t / .15 : q.t > 1.1 ? Math.max(0, 1 - (q.t - 1.1) / .4) : 1, y = top + (hit - top) * .33; c.globalAlpha = a; A.at(c, cX, y, .7 + .3 * Math.min(1, q.t / .15), () => { c.lineJoin = 'round'; const f = (tx, yy, zz, k) => { let g = zz; c.font = `${g}px "Dela Gothic One",sans-serif`; const w = c.measureText(tx).width; if (w > hw * .8) g *= hw * .8 / w; c.font = `${g}px "Dela Gothic One",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineWidth = 8; c.strokeStyle = C.ink; c.strokeText(tx, 0, yy); c.fillStyle = k; c.fillText(tx, 0, yy); }; f(t(q.a), 0, q.big ? 56 : 30, C.yel); if (q.b) f(t(q.b), q.big ? 30 : 26, 19, C.white); }, -.05); c.globalAlpha = 1; }
    /* count in, words, waiting */
    if (s.wait) { if (s.waited > .25) A.fit(c, t(['Sound check…', 'Uji bunyi…']), cX, top + (hit - top) * .5, hw * .6, 28, C.white); }
    else if (T < s.c.lead) { const n = Math.ceil((s.c.lead - T) / s.c.beat); if (n >= 1 && n <= 4) A.fit(c, String(5 - n), cX, top + (hit - top) * .58, hw * .4, 84 + 26 * (1 - beat), C.white); } else if (!s.set.nolyric) lyric(T);
    if (s.over) { A.at(c, cX, top + (hit - top) * .42, 1, () => { A.rr(c, -Math.min(140, hw * .38), -46, Math.min(280, hw * .76), 104, 14); A.both(c, C.ink, 3, C.yel); A.fit(c, Math.round(s.score / 10) * 10 >= 0 ? (Math.round(s.score / 10) * 10).toLocaleString('en-US') : '', 0, 4, hw * .66, 40, C.yel); A.fit(c, s.rival ? t(s.score >= s.rival ? ['You beat Reza', 'Kau kalahkan Reza'] : ['Reza got ' + s.rival.toLocaleString('en-US'), 'Reza dapat ' + s.rival.toLocaleString('en-US')]) : t([`Best streak ${s.best}`, `Paling panjang ${s.best}`]), 0, 36, hw * .62, 17, C.white, BODY); }, -.03); }
  };
  G.redraw = () => { if (s) { size(); draw(0); } };
})(globalThis.R = globalThis.R || {});
