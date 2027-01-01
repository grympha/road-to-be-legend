/* Road to be Legend: all the music. Every song is composed here from its own number and its own words, then
   played on instruments built from maths: plucked strings, drum shells, a voice that sings the vowels of the lyric,
   and a crowd. Nothing is recorded or borrowed. compose() and chart() are plain maths; the rest is Web Audio. */
((R) => {
  const M = R.M = {}, TAU = Math.PI * 2;
  const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let x = Math.imul(s ^ (s >>> 15), 1 | s); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10], HAR = [0, 2, 3, 5, 7, 8, 11];

  /* ---------- words into syllables: "Lampu" -> [{o:'l', v:'a'}, {o:'p', v:'u'}] ---------- */
  /* own: words a player typed, so they may be English. Silent letters and double vowels are heard the English way */
  const ENG = /(^|[^a-z])(the|a|you|i|we|my|is|are|and|to|in|on|of|me|it|be|all|for|your|our|this|that|with|no|not|up|so|she|he|they|what|when|where|let|love|night|never)(?![a-z])/i, SAY = { the: 'e', you: 'u', my: 'ai', by: 'ai', i: 'ai', we: 'i', me: 'i', he: 'i', she: 'i', be: 'i', to: 'u', do: 'u', love: 'a', one: 'a', some: 'a', come: 'a', are: 'a', have: 'a', your: 'o', eye: 'ai', eyes: 'ai', fire: 'ai', time: 'ai' };
  const english = (w, txt, wi) => {
    const q = w.length > 3 && /[^aeiou]e(s|d)?$/.test(w) && !/(ted|ded|[sxz]es|ches|shes|[^aeiou]le)$/.test(w) ? w.replace(/e(?=(s|d)?$)/, '_') : w, magic = q !== w, g = [...q.matchAll(/[aeiou]+(?:[yw](?![aeiou]))?|y(?![aeiou])/g)].filter(m => m.index || m[0] !== 'y'), sy = [];
    if (SAY[w] || !g.length) { const k = w.search(/[aeiouy]/); return [{ o: k > 0 ? w[0] : '', v: SAY[w] || 'a', txt: txt, cd: '', w: wi, first: true }]; }
    g.forEach((m, i) => { const s = m[0], a = i ? g[i - 1].index + g[i - 1][0].length : 0, on = q.slice(a, m.index), v = /^(ee|ea|ie|ey|y)/.test(s) ? 'i' : /^(oo|ue|ew|ui)/.test(s) ? 'u' : /^(ou|ow)/.test(s) ? 'au' : /^(oi|oy)/.test(s) ? 'oi' : /^(ay|ai|ei)/.test(s) ? 'e' : /^oa/.test(s) ? 'o' : s[0] === 'i' && (magic && i === g.length - 1 || q.slice(m.index).startsWith('igh')) ? 'ai' : s[0] === 'a' && magic && i === g.length - 1 ? 'e' : s[0] === 'u' ? 'a' : s[0]; sy.push({ o: on.slice(-1), v, txt: '', cd: '', w: wi, first: i === 0 }); }); return sy;
  };
  M.syllables = (line, own) => {
    const out = [], en = own && ENG.test(line);
    line.split(/\s+/).forEach((word, wi) => {
      const w = (own ? word.normalize('NFD') : word).toLowerCase().replace(/[^a-z]/g, ''), sy = []; if (en && w) return out.push(...english(w, word, wi)); let i = 0, on = '', raw = '';
      while (i < w.length) {
        const two = w.slice(i, i + 2);
        if ('aeiou'.includes(w[i])) { let v = w[i], n = 1; if (/^(ai|au|oi)$/.test(two) && i + 2 >= w.length) { v = two; n = 2; } sy.push({ o: on, v, txt: raw + w.slice(i, i + n), cd: '' }); on = raw = ''; i += n; continue; }
        const cl = /^(ng|ny|sy|kh)$/.test(two) ? two : w[i], next = w[i + cl.length];
        if (sy.length && (next == null || !'aeiou'.includes(next))) { sy[sy.length - 1].cd += cl; sy[sy.length - 1].txt += cl; } else { on = cl; raw += cl; }
        i += cl.length;
      }
      if (!sy.length) sy.push({ o: '', v: 'a', txt: w, cd: '' });
      sy.forEach((x, k) => out.push({ ...x, w: wi, first: k === 0 }));
    }); return out;
  };

  /* ---------- styles. Patterns are one bar long, 16 steps, or 12 for a rolling feel ---------- */
  /* k kick, s snare (x hit, r rim, g soft), h hats (x closed, o open, d ride), p hand drums (D low, t high, c ring) */
  const ST = {
    balada: [{ bar: 16, bpm: [76, 86], i: 1, v: 4, c: 4,
      dv: [{ k: 'x.........x.....', s: '....r.......r...', h: 'x.x.x.x.x.x.x.x.' }, { k: 'x.......x.x.....', s: '....r.......r..r', h: 'x...x...x...x...' }],
      dc: [{ k: 'x.....x.x.x.....', s: '....x.......x...', h: 'd.d.d.d.d.d.d.d.' }, { k: 'x..x....x.x...x.', s: '....x.......x..g', h: 'o...o...o...o...' }] },
      { bar: 12, bpm: [66, 74], i: 1, v: 4, c: 4,
        dv: [{ k: 'x.....x....x', s: '...r.....r..', h: 'xxxxxxxxxxxx' }], dc: [{ k: 'x....xx....x', s: '...x.....x..', h: 'd.dd.dd.dd.d' }] }],
    punk: [{ bar: 16, bpm: [168, 186], i: 2, v: 8, c: 8,
      dv: [{ k: 'x.....x.x.x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, { k: 'x...x...x...x...', s: '..x...x...x...x.', h: 'x.x.x.x.x.x.x.x.' }, { k: 'x..x..x...x..x..', s: '....x.......x...', h: 'x...x...x...x...', t: 1 }],
      dc: [{ k: 'x.....x.x.x.....', s: '....x.......x...', h: 'o...o...o...o...' }, { k: 'x...x...x...x...', s: '..x...x...x...x.', h: 'd...d...d...d...' }] }],
    indie: [{ bar: 16, bpm: [110, 124], i: 2, v: 4, c: 4,
      dv: [{ k: 'x...x...x...x...', s: '....x.......x...', h: '..o...o...o...o.' }, { k: 'x..x..x...x.....', s: '....x..g.g..x...', h: 'x.xxx.x.x.xxx.x.' }, { k: 'x.....x.........', s: '........x.......', h: 'x.x.x.x.x.x.x.x.' }],
      dc: [{ k: 'x...x...x...x.x.', s: '....x.......x...', h: 'x.o.x.o.x.o.x.o.' }, { k: 'x..x..x.x.x.....', s: '....x.......x..g', h: 'd.d.d.d.d.d.d.d.' }] }],
    irama: [{ bar: 16, bpm: [98, 110], i: 2, v: 4, c: 4, har: .7,
      dv: [{ k: '................', s: '................', h: '................', p: 'D..t..D.t.D.t.tc' }, { k: 'x.......x.......', s: '................', h: '................', p: 'D.tt.tD.D.tt.t.c' }, { k: '................', s: '................', h: '................', p: 'D.t.D.tcD.t.DDt.' }],
      dc: [{ k: 'x.....x.x.......', s: '....x.......x...', h: 'd...d...d...d...', p: 'D..t..D.t.D.t.tt' }, { k: 'x..x....x..x....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', p: 'D.tt.tD.D.tt.ttt' }] }],
    reggae: [{ bar: 16, bpm: [72, 82], i: 1, v: 4, c: 4, sw: .16,
      dv: [{ k: '........x.......', s: '........r.......', h: 'x.x.x.x.x.x.x.x.' }, { k: '........x.......', s: '........r..r....', h: 'x.xxx.x.x.xxx.x.' }],
      dc: [{ k: 'x...x...x...x...', s: '........x.......', h: 'x.x.x.x.x.x.x.o.' }, { k: '........x.....x.', s: '........x..g....', h: 'x.xxx.xxx.xxx.x.' }] }],
    joget: [{ bar: 12, bpm: [116, 130], i: 2, v: 4, c: 8, har: .55,
      dv: [{ k: 'x.....x.....', s: '............', h: 'x.xx.xx.xx.x', p: 'D.tD.tD.t.t.' }, { k: 'x.....x.....', s: '............', h: 'x..x..x..x..', p: 'D.tt.tD.D.D.' }],
      dc: [{ k: 'x..x..x..x..', s: '...x.....x..', h: 'x.xx.xx.xx.x', p: 'D.tD.tD.D.D.' }, { k: 'x.....x.x.x.', s: '...x........', h: 'd.dd.dd.dd.d', p: 'D.tt.tD.D.D.' }] }],
    /* rock kapak: a steady, heavy walk under two guitars. Ska: kick on the floor, chops between the beats. Metal: two feet on the kick */
    kapak: [{ bar: 16, bpm: [104, 118], i: 2, v: 4, c: 4, har: .2, s: 8,
      dv: [{ k: 'x.......x.x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, { k: 'x..x....x..x..x.', s: '....x.......x...', h: 'x.x.x.x.x.x.x.o.' }, { k: 'x.....x.........', s: '........x.......', h: 'd...d...d...d...' }],
      dc: [{ k: 'x.x...x.x.x...x.', s: '....x.......x...', h: 'o...o...o...o...' }, { k: 'x..x..x.x..x..x.', s: '....x.......x..g', h: 'd.d.d.d.d.d.d.d.' }] }],
    ska: [{ bar: 16, bpm: [150, 166], i: 4, v: 8, c: 8, s: 8,
      dv: [{ k: 'x.......x.......', s: '....x.......x...', h: '..x...x...x...x.' }, { k: 'x...x...x...x...', s: '....r.......r...', h: '..o...o...o...o.' }, { k: 'x.......x.x.....', s: '....x..g....x...', h: 'x.x.x.x.x.x.x.x.' }],
      dc: [{ k: 'x...x...x...x...', s: '....x.......x...', h: '..o...o...o...o.' }, { k: 'x.....x.x.x.....', s: '....x.......x...', h: 'd.d.d.d.d.d.d.d.' }] }],
    metal: [{ bar: 16, bpm: [138, 156], i: 4, v: 8, c: 8, har: .5, low: 1, s: 8,
      dv: [{ k: 'x.xxx.xxx.xxx.xx', s: '........x.......', h: 'x...x...x...x...' }, { k: 'x..x..x.x..x..x.', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, { k: 'x.xxx.x...x.x.x.', s: '....x.......x...', h: 'o...o...o...o...' }],
      dc: [{ k: 'xxxxxxxxxxxxxxxx', s: '....x.......x...', h: 'd...d...d...d...' }, { k: 'x.xxx.xxx.xxx.xx', s: '........x.......', h: 'o...o...o...o...' }] }],
  };
  const PROG = {
    maj: { v: [[0, 4, 5, 3], [0, 5, 3, 4], [0, 3, 0, 4], [5, 3, 0, 4], [0, 2, 3, 4], [0, 5, 1, 4]], c: [[3, 4, 0, 5], [0, 4, 5, 3], [5, 3, 0, 4], [3, 0, 4, 5], [0, 3, 5, 4], [3, 4, 5, 0]], b: [[5, 4, 3, 4], [1, 4, 0, 5], [5, 2, 3, 4], [3, 3, 4, 4]] },
    min: { v: [[0, 5, 2, 6], [0, 6, 5, 6], [0, 3, 5, 4], [0, 0, 5, 6], [0, 2, 3, 5]], c: [[5, 6, 0, 0], [0, 5, 2, 6], [5, 2, 6, 0], [3, 6, 2, 5], [0, 6, 5, 4]], b: [[3, 3, 0, 0], [5, 5, 4, 4], [2, 6, 3, 4]] },
    har: { v: [[0, 0, 4, 0], [0, 3, 4, 0], [0, 5, 4, 0], [0, 3, 0, 4]], c: [[3, 0, 4, 0], [5, 3, 4, 0], [0, 3, 4, 4], [3, 4, 0, 0]], b: [[3, 3, 0, 0], [5, 5, 4, 4]] },
  };
  const LEN = { reggae: 1, balada: 1 };
  const cache = new Map();
  /* o: full (long version for the big moments), crew {drum,bass,git,key}: who plays changes how it is played, th: the words */
  M.compose = (seed, genre, o = {}) => {
    const crew = o.crew || {}, th = o.th || 'malam', own = o.own?.length ? o.own : null, key = [seed, genre, o.full ? 1 : 0, th, crew.drum, crew.bass, crew.git, crew.key, own ? JSON.stringify(own) : ''].join(); if (cache.has(key)) return cache.get(key);
    const gh = genre.charCodeAt(0) * 7919 + genre.charCodeAt(2) * 104729, r = rng((seed ^ 0x5bd1e995) + gh | 0), ar = rng(seed * 7 + 11 + gh | 0), pick = (a, f = r) => a[Math.floor(f() * a.length)]; for (let i = 0; i < 5; i++) { r(); ar(); }
    const st = pick(ST[genre]), B = st.bar, bt = B / 4, bpm = Math.round(st.bpm[0] + r() * (st.bpm[1] - st.bpm[0])), beat = 60 / bpm, step = beat / bt;
    const mode = r() < (st.har || 0) ? 'har' : r() < ({ balada: .4, punk: .35, indie: .35, irama: .6, reggae: .4, joget: .25, kapak: .8, ska: .25, metal: 1 })[genre] ? 'min' : 'maj', scale = { maj: MAJ, min: MIN, har: HAR }[mode], root = (st.low ? 37 : 40) + Math.floor(r() * (st.low ? 5 : 7));
    const vp = pick(PROG[mode].v); let cp = pick(PROG[mode].c); if (cp.join() === vp.join()) cp = pick(PROG[mode].c); const bp = pick(PROG[mode].b);
    const dv = pick(st.dv), dc = pick(st.dc), W = R.THEMES[th], ev = [], sec = [], lines = []; let lift = 0;
    const add = (s, l, i, m, d, v = 1, x) => ev.push({ s, l, i, m, d, v, x });
    const deg = (d, oc = 0) => root + lift + scale[((d % 7) + 7) % 7] + 12 * (Math.floor(d / 7) + oc), low = m => m - 12 >= 31 ? m - 12 : m;

    /* melody: words give the rhythm, a short shape gives the tune, and the shape comes back */
    const slots = B === 16 ? 16 : 24, unit = B === 16 ? 2 : 1, LB = 2; /* one line lasts two bars */
    const feel = { v: { off: pick([0, 0, 1, 2]), pat: [0, 1, 2, 3, 4, 5].map(() => r()) }, c: { off: pick([0, 0, 0, 1]), pat: [0, 1, 2, 3, 4, 5].map(() => r()) } };
    const rhythm = (n, f) => { const room = Math.round(slots * (B === 16 ? .78 : .82)) - f.off, g = Array(Math.max(1, n - 1)).fill(1); let left = room - (n - 1) - 1; if (B === 12) { for (let i = 0; i < g.length && left > 0; i++) if (i % 2 === 0) { g[i]++; left--; } } let k = 0; while (left > 0 && k < 60) { const i = Math.floor(f.pat[k % 6] * g.length + k * .37) % g.length; if (g[i] < (B === 16 ? 3 : 4)) { g[i]++; left--; } k++; } const on = [f.off]; g.forEach(x => on.push(on[on.length - 1] + x)); while (on[n - 1] > slots - 2) for (let i = 1; i < n; i++) on[i] = Math.min(on[i], slots - 1 - (n - i)); return on.slice(0, n).map(x => x * unit); };
    const SH = [[0, 1, 2, 2, 1, 0], [2, 2, 1, 0, 1, 0], [0, 0, 1, 2, 3, 2], [3, 2, 1, 2, 1, 0], [0, 2, 1, 2, 0, -1], [1, 1, 1, 2, 1, 0], [0, 3, 2, 1, 2, 1]];
    const shapeV = pick(SH), shapeC = pick(SH.filter(x => x !== shapeV)), ansV = pick(SH), hi = pick([3, 4, 4, 5]);
    const near = (d, ch) => { const pc = [0, 2, 4].map(k => ((ch + k) % 7 + 7) % 7); for (const e of [0, -1, 1, -2, 2]) if (pc.includes((((d + e) % 7) + 7) % 7)) return d + e; return d; };
    const sing = (from, n, text, f, shape, ans, base, prog, voice) => {
      for (let li = 0; li * LB < n; li++) {
        const [ms, en, mass] = text[li % text.length], sy = M.syllables(ms, en == null), on = rhythm(sy.length, f), sh = li % 2 ? ans : shape, last = (li + 1) * LB >= n, notes = [];
        sy.forEach((y, i) => { const at = on[i], bar = Math.floor(at / B), ch = prog[(li * LB + bar) % prog.length], p = i / Math.max(1, sy.length - 1) * (sh.length - 1), k = Math.floor(p), a = sh[k], b = sh[Math.min(sh.length - 1, k + 1)]; let d = base + Math.round(a + (b - a) * (p - k)) + (li >= 2 && li % 2 === 0 && voice === 'c' ? 1 : 0); if (at % (bt * 2) === 0 || i === sy.length - 1) d = near(d, ch); if (last && i === sy.length - 1) d = near(base > 2 ? 7 : 0, ch); const nx = on[i + 1] ?? Math.min(B * LB - unit, at + bt * 2.5), s = (from + li * LB) * B + at; notes.push({ s, d: nx - at, m: deg(d, 1), h: deg(d + 2, 1), y }); });
        while (notes.some(x => x.m > 71)) notes.forEach(x => { x.m -= 12; x.h -= 12; });
        if (mass) add(notes[0].s, 3, 'mass', 0, 1, 1, { notes }); else add(notes[0].s, 3, 'phr', 0, 1, voice === 'c' ? 1 : 1.08, { notes, c: voice === 'c', g: st.low }); notes.forEach((x, i) => add(x.s, 3, 'vox', x.m, i === notes.length - 1 ? x.d : x.d - .3, .9)); if (voice === 'c' && !mass) add(notes[0].s, 4, 'choir', 0, 1, 1, { notes });
        lines.push({ ms, en: en || '', notes, c: voice === 'c', words: ms.split(/\s+/), ...(en == null ? { own: 1 } : {}), ...(mass ? { mass: 1 } : {}) });
      }
    };

    /* players */
    const hit = (pat, s, f) => { for (let i = 0; i < B; i++) if (pat[i] !== '.') f(s + i, pat[i], i); };
    const drums = (bar, g, part, fill, soft) => {
      const s = bar * B, jr = crew.drum === 'jerry', kv = crew.drum === 'kavi';
      hit(g.k, s, (t, x, i) => { if (!(fill && i >= B - bt)) add(t, 0, 'kick', 0, 1, soft ? .7 : i % bt ? st.low ? .62 : .85 : 1, st.low ? { z: .09 } : undefined); }); hit(g.s, s, (t, x, i) => { if (!(fill && i >= B - bt)) add(t, 0, x === 'r' ? 'rim' : x === 'g' ? 'ghost' : 'snare', 0, 1, soft ? .7 : 1); });
      hit(g.h, s, (t, x, i) => { if (fill && i >= B - bt) return; add(t, 0, g.t ? 'ftom' : x === 'o' ? 'open' : x === 'd' ? 'ride' : 'hat', 0, 1, i % bt === 0 ? .95 : i % (bt / 2) === 0 ? .7 : .45); });
      if (g.p) hit(g.p, s, (t, x) => add(t, 0, 'komp', x === 'D' ? 0 : x === 't' ? 1 : 2, 1, x === 'D' ? 1 : .75));
      if (jr && B === 16 && part === 'c' && genre !== 'punk' && genre !== 'metal' && genre !== 'ska') [7, 9].forEach(x => add(s + x, 0, 'ghost', 0, 1, .8)); if (kv && part === 'c' && B === 16 && bar % 2 && genre !== 'reggae' && genre !== 'metal') add(s + B - 5, 0, 'kick', 0, 1, .8);
      if (genre === 'irama' && bar % 2 === 0) add(s, 0, 'gong', root - 12, B, .75);
      if (fill) { const F = kv ? [[0, 'snare'], [1, 'snare'], [2, 'tom', 2], [3, 'tom', 0]] : [[0, 'tom', 2], [1, 'snare'], [2, 'tom', 1], [3, 'tom', 0]]; F.slice(0, bt).forEach(([x, i, m = 0], q) => add(s + B - bt + x, 0, i, m, 1, .75 + q * .09)); }
    };
    const bpV = Math.floor(ar() * 3), gpV = Math.floor(ar() * 3), gpC = Math.floor(ar() * 3), sl = crew.bass === 'shan', wn = crew.bass === 'wan';
    const bass = (bar, ch, nx, part) => {
      const s = bar * B, m = low(deg(ch)), f = low(deg(ch + 4)) > m ? low(deg(ch + 4)) : low(deg(ch + 4)) + 12, b = (x, n, d, v = .9, k) => add(s + x, 1, k || 'bass', n, d, v), to = low(deg(nx)), lead = to > m ? to - (to - m > 1 ? 1 : 0) : to + (m - to > 1 ? 1 : 0);
      if (B === 12) { if (genre === 'joget') { [[0, m], [3, f], [6, m], [9, bpV ? f : m + 12]].forEach(([x, n]) => b(x, n, 2.4)); if (part === 'c' && bar % 2) b(11, lead, 1); } else { b(0, m, 5); b(5, m, 1, .7); b(6, f, 5); if (part === 'c' || wn) b(11, lead, 1, .8); } return; }
      if (genre === 'punk') { for (let e = 0; e < 8; e++) b(e * 2, e === 7 && wn ? lead : sl && e % 4 === 3 ? m + 12 : m, 1.7, e % 2 ? .8 : 1); }
      else if (genre === 'reggae') { const P = [[[0, m], [3, m], [6, f], [10, deg(ch + 2, -1)], [12, m]], [[2, m], [4, m], [7, f], [8, m + 12 > 52 ? m : m + 12], [12, f]], [[0, m], [6, m], [8, f], [11, f], [14, lead]]][bpV]; P.forEach(([x, n]) => b(x, n < 31 ? n + 12 : n, 2.6, 1)); }
      else if (genre === 'indie') { if (bpV === 0) for (let e = 0; e < 8; e++) b(e * 2, e === 7 ? lead : m, 1.6, .85); else if (bpV === 1) for (let e = 0; e < 4; e++) { b(e * 4, m, 1.6); b(e * 4 + 2, m + 12, 1.4, .8, sl ? 'slap' : 0); } else [[0, m], [3, m], [6, f], [8, m], [11, m], [14, lead]].forEach(([x, n]) => b(x, n, 2.3)); }
      else if (genre === 'ska') { const o = m + 12 > 52 ? m : m + 12, a = low(deg(ch + 2)) < m ? low(deg(ch + 2)) + 12 : low(deg(ch + 2)); [[[0, m], [4, a], [8, f], [12, lead]], [[0, m], [4, f], [8, o], [12, lead]], [[0, m], [2, m], [4, a], [8, f], [10, a], [12, lead]]][bpV].forEach(([x, n]) => b(x, n, x % 4 || bpV === 2 && x % 8 === 0 ? 1.7 : 3.4, 1)); }
      else if (genre === 'kapak') { for (let e = 0; e < 8; e++) b(e * 2, e === 7 ? lead : e === 6 && bpV ? f : sl && e === 3 ? m + 12 : m, 1.8, e % 2 ? .75 : 1); }
      else if (genre === 'metal') { hit(part === 'c' ? 'x.x.x.x.x.x.x.x.' : gallop, s, (t, x, i) => b(i, i >= 14 && bar % 2 ? lead : m, x === 'P' ? 1.9 : .9, x === 'P' || i % 4 === 0 ? 1 : .75)); }
      else if (genre === 'irama') { [[[0, m], [6, m], [8, f], [14, lead]], [[0, m], [3, m], [8, m], [11, f]], [[0, m], [4, m + 12], [6, m], [8, m], [12, f], [14, lead]]][bpV].forEach(([x, n]) => b(x, n, 2.8, 1, sl && x % 8 === 4 ? 'slap' : 0)); }
      else { b(0, m, 6, 1); b(part === 'c' ? 6 : 8, m, part === 'c' ? 2 : 4, .8); if (part === 'c') b(8, m, 4, .9); b(12, wn ? f : m, 2, .8); b(14, lead, 1.8, .8); }
    };
    const gallop = ['x.xxx.xxx.xxP...', 'P..P..x.xxx.P.P.', 'x.xxP.xxx.xxP.x.'][gpV];
    const guitar = (bar, ch, part) => {
      const s = bar * B, m = deg(ch), P = (x, d, v = .9, k = 'pow') => add(s + x, 2, k, m, d, v), dn = crew.git === 'daniel', arp = (seq, d, v) => seq.forEach((a, e) => add(s + e * (B / seq.length), 2, 'arp', deg(ch + a, 1), d, v));
      if (B === 12 && genre === 'joget') { const ch2 = [0, 2, 4].map(k => deg(ch + k, 1)); [2, 5, 8, 11].forEach(x => add(s + x, 2, 'skank', ch2[0], 1, .7, ch2)); if (part === 'c') { P(0, 5, .7); P(6, 5, .7); } return; }
      if (genre === 'balada') { const q = B === 12 ? [0, 2, 4, 7, 4, 2, 0, 2, 4, 9, 7, 4] : [[0, 4, 7, 9, 7, 4, 2, 4], [0, 2, 4, 7, 9, 7, 4, 2], [0, 4, 9, 7, 4, 7, 9, 4]][gpV]; if (part !== 'c') arp(q, 5, .85); else { P(0, B * .48, 1); P(B / 2, B * .46, .85); if (gpC) P(B - bt, bt - .3, .7); if (dn || gpC === 1) arp(q, 4, .4); } }
      else if (genre === 'punk') { if (part === 'c') { if (gpC === 0) for (let e = 0; e < 8; e++) P(e * 2, 1.8, e % 2 ? .75 : 1); else if (gpC === 1)[0, 3, 6, 8, 11, 14].forEach(x => P(x, 2.2, x % 8 ? .8 : 1)); else { P(0, 7.6, 1); P(8, 3.6); P(12, 3.6); } } else if (gpV === 0) for (let e = 0; e < 8; e++) P(e * 2, 1.5, e % 4 ? .7 : .95, e % 4 ? 'mute' : 'pow'); else if (gpV === 1) { P(0, 2.6); P(6, 2.6, .8); P(10, 4, .8); } else for (let e = 0; e < 8; e++) P(e * 2, 1.4, .8, 'mute'); }
      else if (genre === 'indie') { const q = [[0, 4, 7, 4, 9, 7, 4, 2], [7, 4, 9, 4, 7, 4, 11, 9], [0, 7, 4, 9, 7, 11, 9, 7]][gpV]; arp(q, 5, part === 'c' ? .55 : .85); if (part === 'c') { if (gpC === 0) for (let e = 0; e < 8; e++) P(e * 2, 1.7, e % 2 ? .45 : .6); else if (gpC === 1)[0, 6, 12].forEach(x => P(x, 4, .7)); else P(0, 15, .75); } }
      else if (genre === 'kapak') { if (part === 'c') { [[0, 5.6, 1], [6, 1.8, .7], [8, 5.6, .95], [14, 1.8, .75]].forEach(([x, d, v]) => P(x, d, v)); if (dn || gpC === 1) arp([0, 4, 7, 4, 9, 7, 4, 7], 4, .35); } else if (gpV === 0) arp([0, 4, 7, 9, 11, 9, 7, 4], 5, .85); else for (let e = 0; e < 8; e++) P(e * 2, e % 4 === (gpV === 1 ? 0 : 3) ? 2.2 : 1.4, .8, e % 4 === (gpV === 1 ? 0 : 3) ? 'pow' : 'mute'); }
      else if (genre === 'ska') { const c3 = [0, 2, 4].map(k => deg(ch + k, 1)); [2, 6, 10, 14].forEach(x => add(s + x, 2, 'skank', c3[0], 1, 1.5, c3)); if (part === 'c') { if (gpC) for (let e = 0; e < 8; e++) P(e * 2, 1.6, e % 2 ? .35 : .45); [[0, 3], [0, 3, 6], [6, 8]][gpV].forEach(x => bar % 2 && add(s + x, 2, 'brass', c3[1], 1.3, .7, c3)); } }
      else if (genre === 'metal') { const G = part === 'c' ? ['P.....P.....P...', 'P...............', 'P.....P...P.P...'][gpC] : gallop; for (let i = 0; i < 16; i++) { const q = G[i]; if (q === 'P') { let n = i + 1; while (n < 16 && G[n] === '.') n++; P(i, n - i - .3, 1); } else if (q === 'x') P(i, 1, i % 4 ? .75 : .95, 'chug'); } }
      else if (genre === 'reggae') { const c3 = [0, 2, 4].map(k => deg(ch + k, 1)); [4, 12].forEach(x => { add(s + x, 2, 'skank', c3[0], 1, .95, c3); if (gpV) add(s + x + 2, 2, 'skank', c3[0], 1, .5, c3); }); if (part === 'c' && gpC) P(0, 3, .45); }
      else { const g = [[0, 2, 1, 4, 2, 5, 4, 1], [4, 2, 4, 5, 4, 2, 1, 0], [0, 4, 0, 5, 4, 7, 5, 4]][gpV]; g.forEach((a, e) => { if (part !== 'c' || e % 2 === 0) add(s + e * 2, 2, 'plk', deg(ch + a, 1), 2, part === 'c' ? .55 : .85); }); if (part === 'c')[[0, 3, 6, 8, 11, 14], [0, 6, 8, 14], [0, 2, 4, 8, 10, 12]][gpC].forEach(x => P(x, 2.2, x % 8 ? .75 : 1)); }
    };
    const keys = (bar, ch, part) => {
      const s = bar * B, c3 = [0, 2, 4].map(k => deg(ch + k, 1));
      if (genre === 'reggae') { for (let x = 2; x < 16; x += 4) add(s + x, 2, 'organ', c3[0], 1.6, .5, c3); return; } if (!crew.key) return;
      if (crew.key === 'rina') { add(s, 2, 'reed', c3[0], B - .4, part === 'c' ? .6 : .42, [c3[0], c3[2]]); } else { if (part === 'c') add(s, 2, 'pad', c3[0], B - .2, .7, c3); const q = [0, 2, 4, 7]; for (let e = 0; e < (B === 16 ? 8 : 6); e++) if (part === 'c' || e % 2) add(s + e * 2, 2, 'blip', deg(ch + q[(e + bar) % 4], 2), 1, .4); }
    };
    /* a hook on an instrument: the start of the chorus tune, so it is known before it is sung */
    const riffI = { balada: 'lead', punk: 'lead', indie: 'lead', irama: 'bon', reggae: 'reed1', joget: 'reed1', kapak: 'lead', ska: 'horn', metal: 'lead' }[genre], twin = genre === 'kapak' || genre === 'metal' || genre === 'ska', riffStyle = Math.floor(ar() * 3);
    const riff = (from, n, prog, oct = 0, busy = 0) => { const f = rhythm(busy ? 11 : 7, feel.c); for (let li = 0; li * 2 < n; li++) f.forEach((at, i) => { const bar = Math.floor(at / B); if (li * 2 + bar >= n) return; const sh = li % 2 ? ansV : shapeC, p = i / (f.length - 1) * (sh.length - 1), d = near(hi + sh[Math.round(p)] + (busy && i % 3 === 1 ? 2 : 0), prog[(li * 2 + bar) % prog.length]), nx = f[i + 1] ?? at + bt * 2; add((from + li * 2) * B + at, 2, riffI, deg(d, 1 + oct), nx - at, .9, { bend: riffI === 'lead' && (i % 4 === 3 || i === f.length - 1) }); if (twin) add((from + li * 2) * B + at, 2, riffI + '2', deg(d + 2, 1 + oct), nx - at, .6); }); };
    const solo = (from, n, prog) => {
      const hz = crew.git === 'haziq' || genre === 'metal', f = rng(seed + 77); let d = 7;
      for (let b = 0; b < n; b++) { const ch = prog[b % prog.length]; let x = 0; while (x < B) { const run = f() < (hz ? .6 : .28), n2 = run ? 4 : 1, len = run ? unit / (B === 16 && hz ? 2 : 1) : pick([2, 3, 4], f) * unit; const dir = d > 10 ? -1 : d < 5 ? 1 : f() < .5 ? 1 : -1; for (let k = 0; k < n2 && x < B; k++) { d += dir * (run ? 1 : pick([1, 2], f)); d = Math.max(4, Math.min(13, d)); const dd = x % bt === 0 ? near(d, ch) : d; add((from + b) * B + x, 2, genre === 'irama' ? 'bon' : genre === 'ska' ? 'horn' : genre === 'joget' || genre === 'reggae' && !hz ? 'reed1' : 'lead', deg(dd, 1), len, .95, { bend: !run && f() < .45 }); x += len; } } }
    };

    const section = (k, n, prog, g, part, vo) => { const b0 = ev.nb || 0; sec.push({ k, b: b0, n }); for (let q = 0; q < n; q++) { const b = b0 + q, ch = prog[q % prog.length], nx = prog[(q + 1) % prog.length]; if (vo.dr !== 0) drums(b, g, part, q === n - 1 && vo.fill !== 0, vo.soft); if (vo.ba !== 0) bass(b, ch, nx, part); if (vo.gt !== 0) guitar(b, ch, part); keys(b, ch, part); } ev.nb = b0 + n; return b0; };
    /* intro in one of three shapes: hook over the band, drums first, or a quiet start */
    const i0 = section('i', st.i, vp, riffStyle === 1 && !dv.p ? dc : dv, 'v', { gt: riffStyle === 1 ? 0 : 1, ba: riffStyle === 2 ? 0 : 1, fill: 1 }); if (riffStyle !== 2 || genre === 'irama' || genre === 'joget') riff(i0, st.i, vp, 0, st.low);
    const v0 = section('v', st.v, vp, dv, 'v', { soft: genre === 'balada' }); sing(v0, st.v, W.verse.map((x, i) => W.verse[(i + (seed % 2) * 2) % 4]), feel.v, shapeV, ansV, pick([0, 0, 1]), vp, 'v');
    const c0 = section('c', st.c, cp, dc, 'c', {}); add(c0 * B, 0, 'crash', 0, 8); const HK = [[W.hook[0], W.hook[1]], [W.hook[2], W.hook[3]]].map(([a, b]) => [[a[0], b[0]], [a[1], b[1]]]), hk = seed % 2 ? [...HK[1], ...HK[0]] : [...HK[0], ...HK[1]];
    /* the player's own chorus: the singer gives a line and the crowd gives it back */
    const A1 = own && [own[0]], B1 = own && [own[1] || own[0]], back = l => [l[0], undefined, 1], two = st.c < 8, O1 = own && (two ? o.full ? [A1, B1] : [A1, back(B1)] : o.full ? [A1, B1, A1, B1] : [A1, back(A1), B1, back(B1)]), O2 = own && (two ? [back(A1), back(B1)] : [A1, back(A1), B1, back(B1)]);
    sing(c0, st.c, O1 || hk, feel.c, shapeC, ansV, hi, cp, 'c'); if (st.c > 4) add((c0 + 4) * B, 0, 'crash', 0, 8);
    if (genre === 'punk' || genre === 'metal' || genre === 'ska' || genre === 'reggae' && gpC) for (let q = 1; q < st.c; q += 2) add((c0 + q) * B + B - bt, 4, 'hey', 0, 1, 1);
    let c2 = null, s0 = null;
    if (o.full) {
      s0 = section('s', genre === 'punk' ? 8 : st.s || 4, bp, dc, 'c', {}); solo(s0, genre === 'punk' ? 8 : st.s || 4, bp); add(s0 * B, 0, 'crash', 0, 8);
      if (ar() < .5 || genre === 'kapak') lift = 2; c2 = section('c', st.c, cp, dc, 'c', {}); add(c2 * B, 0, 'crash', 0, 8); sing(c2, st.c, O2 || [hk[2], hk[3], hk[0], hk[1]], feel.c, shapeC, ansV, hi, cp, 'c'); riff(c2, st.c, cp, 0, 0); if (genre !== 'balada') for (let q = 1; q < st.c; q += 2) add((c2 + q) * B + B - bt, 4, 'hey', 0, 1, 1);
    } else if (LEN[genre]) riff(c0, st.c, cp);
    const e = ev.nb; sec.push({ k: 'e', b: e, n: 1 }); add(e * B, 0, 'crash', 0, 8); add(e * B, 0, 'kick', 0, 1); if (genre === 'irama') add(e * B, 0, 'gong', root - 12, 16); add(e * B, 1, 'bass', low(deg(0)), B * .7); add(e * B, 2, 'pow', deg(0), B * .8, 1); const fin = deg(mode === 'maj' ? 9 : 7, 1); add(e * B, 3, 'phr', 0, 1, 1, { c: true, notes: [{ s: e * B, d: B * .6, m: fin > 71 ? fin - 12 : fin, h: deg(4, 1), y: { o: '', v: 'o', cd: '' } }] }); add(e * B, 3, 'vox', deg(7, 1), B * .5);
    if (st.sw) ev.forEach(x => { if (x.s % 4 === 2 && x.i !== 'phr') x.s += st.sw * 2; });
    ev.sort((a, b) => a.s - b.s); const lead = beat * 4, T = s => lead + s * step;
    const c = { bpm, beat, step, lead, bar: B, bars: e + 1, ev, sec: sec.map(x => ({ ...x, a: T(x.b * B), z: T((x.b + x.n) * B) })), mode, root, genre, full: !!o.full, len: T((e + 1) * B), c0: T(c0 * B), last: T((c2 ?? c0) * B), end: T(e * B), solo: s0 != null ? T(s0 * B) : null, lines: lines.map(l => ({ ...l, notes: l.notes.map(n => ({ t: T(n.s), z: T(n.s + n.d), w: n.y.w })), a: T(l.notes[0].s), z: T(l.notes[l.notes.length - 1].s + l.notes[l.notes.length - 1].d) })) };
    if (cache.size > 24) cache.delete(cache.keys().next().value); cache.set(key, c); return c;
  };

  /* the picks that fall. level 0 easy, 1 normal, 2 hard. d > 0 means keep holding for d seconds */
  M.chart = (seed, genre, level, o) => {
    const c = M.compose(seed, genre, o), r = rng(seed + 99 + level), gap = [.56, .37, .225][level] * (genre === 'metal' ? 1.18 : 1), notes = [];
    const want = { komp: .55, kick: .8, snare: .95, rim: .7, tom: .75, crash: 1, gong: .3, bass: .55, slap: .8, pow: .85, mute: .5, arp: .5, plk: .7, bon: .95, lead: 1.15, horn: 1.1, brass: .9, chug: .6, skank: .8, reed1: 1, vox: 1.3 };
    const by = new Map(), half = c.bar === 16 ? 2 : 1; for (const e of c.ev) { if (!want[e.i]) continue; const s = Math.round(e.s); if (level < 2 && c.bar === 16 && s % half) continue; (by.get(s) || by.set(s, []).get(s)).push(e); }
    const roll = { a: c.end - Math.max(4 * c.beat, 1.9), b: c.end - .28 };
    let last = -9, same = 0, pl = -1, busy = -9; const used = [0, 0, 0, 0], bt = c.bar / 4;
    for (const [s, list] of [...by].sort((a, b) => a[0] - b[0])) {
      const t = c.lead + s * c.step; if (t > roll.a - .3 && t < c.end - .01) continue; if (t - last < gap - .012 || t < busy + gap * .7) continue;
      const strong = s % (bt * 2) === 0 ? .5 : s % bt === 0 ? .3 : 0; if (list.every(e => want[e.i] < .8) && !strong && r() < .45) continue;
      const total = used.reduce((a, b) => a + b, 1), best = list.map(e => ({ e, w: want[e.i] + r() * .7 - (e.l === pl ? .25 + same * .35 : 0) - (used[e.l] / total - .25) * 1.6 })).sort((a, b) => b.w - a.w);
      const e = best[0].e, l = e.l; if (l === pl && same >= 2 && best[0].w < .5) continue;
      const dur = e.d * c.step, n = { t, l }; if (/vox|lead|reed1|pow|horn/.test(e.i) && dur > (level ? .72 : .95) && t + dur < roll.a - .2) { n.d = Math.min(dur * .86, 2.6); busy = t + n.d; }
      notes.push(n); used[l]++; same = l === pl ? same + 1 : 0; pl = l; last = t;
      if (level === 2 && s % c.bar === 0 && best.length > 1 && !n.d) { const q = best.find(x => x.e.l !== l); if (q && r() < .5) { notes.push({ t, l: q.e.l }); used[q.e.l]++; } }
    }
    /* golden runs: play every one of them and the band's special fills up */
    let run = 0; for (const x of c.sec) { if (x.k === 'i' || x.k === 'e') continue; const l = notes.filter(n => n.t >= x.a && n.t < x.z), k = [5, 6, 8][level], times = l.length > k * 2.6 ? 2 : 1; for (let q = 0; q < times; q++) { const a = Math.floor(l.length * (q + .3) / (times + .2)), g = l.slice(a, a + k); if (g.length < 4) continue; run++; g.forEach(n => n.g = run); } }
    return { notes, roll, c, runs: run };
  };

  /* ---------- instruments ---------- */
  let ctx = null, master, comp, lanes = [], bus, cab, clean, room, send = [], crowdG, choirG, massG, sfx, on = true, B = {}, bed = null, space = ''; const live = new Set();
  M.ctx = () => ctx;
  const SR = 22050, noiseR = rng(77);
  const make = (len, fn, sr = SR, ch = 1) => { if (globalThis.__fast) return ctx.createBuffer(1, 8, sr); const n = Math.ceil(len * sr), b = ctx.createBuffer(ch, n, sr); for (let k = 0; k < ch; k++) { const d = b.getChannelData(k); fn(d, n, sr, k); } return b; };
  const nz = () => noiseR() * 2 - 1;
  /* a plucked string: noise going round a loop that slowly loses its edge */
  const string = (out, n, sr, f, { g = .996, br = .7, pp = .18, amp = 1, at = 0, mix = .5 } = {}) => { const D = sr / f - mix, N = Math.ceil(D) + 3, y = new Float32Array(N), P = Math.max(1, Math.round(D * pp)); let lp = 0; const seed = new Float32Array(N); for (let i = 0; i < N; i++) { lp += (nz() - lp) * br; seed[i] = lp; } for (let i = 0; i < N; i++) y[i] = i < D ? seed[i] - seed[(i + N - P) % N] * .7 : 0; let w = Math.floor(D) + 1; const i0 = Math.floor(D), fr = D - i0; for (let i = Math.round(at * sr); i < n; i++) { const a = y[(w - i0 + 2 * N) % N], b = y[(w - i0 - 1 + 2 * N) % N], c = y[(w - i0 - 2 + 3 * N) % N], r0 = a + (b - a) * fr, r1 = b + (c - b) * fr, v = g * (r0 * (1 - mix) + r1 * mix); y[w % N] = v; w = (w + 1) % N; out[i] += v * amp; } };
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const fade = (d, n, sr, t = .03) => { const k = Math.min(n, Math.round(t * sr)); for (let i = 0; i < k; i++) d[n - 1 - i] *= i / k; };
  const MET = [1, 1.342, 1.2312, 1.6532, 1.9523, 2.1523];
  const metal = (t, f) => { let s = 0; for (const k of MET) s += (t * f * k) % 1 < .5 ? 1 : -1; return s / 6; };
  const MK = {
    kick: () => make(.45, (d, n, sr) => { let ph = 0; for (let i = 0; i < n; i++) { const t = i / sr; ph += (47 + 125 * Math.exp(-t * 42) + 60 * Math.exp(-t * 220)) / sr * TAU; d[i] = Math.tanh((Math.sin(ph) * Math.exp(-t * 8.5) * 1.5 + nz() * Math.exp(-t * 260) * .5) * 1.5) * .9; } fade(d, n, sr); }),
    snare: () => make(.38, (d, n, sr) => { let lp = 0; for (let i = 0; i < n; i++) { const t = i / sr, x = nz(); lp += (x - lp) * .28; const w = x - lp; d[i] = Math.tanh((Math.sin(TAU * 188 * t + 2 * Math.exp(-t * 60)) * Math.exp(-t * 24) * .8 + Math.sin(TAU * 331 * t) * Math.exp(-t * 34) * .45 + w * (Math.exp(-t * 15) * .62 + Math.exp(-t * 90) * .7)) * 1.5) * .72; } fade(d, n, sr); }, 32000),
    ghost: () => make(.13, (d, n, sr) => { let lp = 0; for (let i = 0; i < n; i++) { const t = i / sr, x = nz(); lp += (x - lp) * .3; d[i] = ((x - lp) * Math.exp(-t * 38) * .3 + Math.sin(TAU * 196 * t) * Math.exp(-t * 45) * .2); } }, 32000),
    rim: () => make(.12, (d, n, sr) => { for (let i = 0; i < n; i++) { const t = i / sr; d[i] = (Math.sin(TAU * 1720 * t) * .5 + Math.sin(TAU * 860 * t) * .6) * Math.exp(-t * 70) + nz() * Math.exp(-t * 400) * .4; } }, 32000),
    hat: () => make(.09, (d, n, sr) => { let p = 0; for (let i = 0; i < n; i++) { const t = i / sr, x = metal(t, 3120) * .6 + nz() * .55, h = x - p; p = x; d[i] = h * Math.exp(-t * 62) * .34; } }, 44100),
    open: () => make(.5, (d, n, sr) => { let p = 0; for (let i = 0; i < n; i++) { const t = i / sr, x = metal(t, 3120) * .6 + nz() * .55, h = x - p; p = x; d[i] = h * Math.exp(-t * 9) * .28; } fade(d, n, sr); }, 44100),
    ride: () => make(1.1, (d, n, sr) => { let p = 0; for (let i = 0; i < n; i++) { const t = i / sr, x = metal(t, 2210), h = x - p * .8; p = x; d[i] = (h * .2 + Math.sin(TAU * 3170 * t) * .1 * Math.exp(-t * 12) + nz() * .1 * Math.exp(-t * 90)) * Math.exp(-t * 4.2) * .62; } fade(d, n, sr, .1); }, 44100),
    crash: () => make(2.3, (d, n, sr, k) => { let p = 0, q = 0; for (let i = 0; i < n; i++) { const t = i / sr, x = metal(t + k * .13, 1870 + k * 45) * .45 + nz() * .75, h = x - p; p = x; q += (h - q) * (.95 - Math.min(.6, t * .35)); d[i] = q * Math.exp(-t * 2.3) * (1 - Math.exp(-t * 900)) * .42; } fade(d, n, sr, .2); }, 32000, 2),
    gong: () => make(3.4, (d, n, sr) => { const F = [[1, 1, .7], [1.503, .6, 1], [2.02, .5, 1.1], [2.74, .35, 1.7], [3.76, .22, 2.4], [5.1, .12, 4]]; for (let i = 0; i < n; i++) { const t = i / sr; let s = 0; for (const [k, a, q] of F) s += Math.sin(TAU * 65.4 * k * (1 + .004 * Math.exp(-t * 3)) * t) * a * Math.exp(-t * q); d[i] = s * (1 - Math.exp(-t * 160)) * .36; } fade(d, n, sr, .3); }),
    komp0: () => make(.4, (d, n, sr) => { let lp = 0; for (let i = 0; i < n; i++) { const t = i / sr; lp += (nz() - lp) * .2; d[i] = Math.sin(TAU * (118 + 60 * Math.exp(-t * 40)) * t) * Math.exp(-t * 11) * .95 + Math.sin(TAU * 251 * t) * Math.exp(-t * 20) * .3 + lp * Math.exp(-t * 60) * .9; } }),
    komp1: () => make(.16, (d, n, sr) => { for (let i = 0; i < n; i++) { const t = i / sr; d[i] = (Math.sin(TAU * 610 * t) * .45 + Math.sin(TAU * 987 * t) * .35) * Math.exp(-t * 42) + nz() * Math.exp(-t * 120) * .55; } }, 32000),
    komp2: () => make(.3, (d, n, sr) => { let p = 0; for (let i = 0; i < n; i++) { const t = i / sr, x = metal(t, 4100) + nz() * .4, h = x - p; p = x; d[i] = h * Math.exp(-t * 16) * .24 + Math.sin(TAU * 420 * t) * Math.exp(-t * 60) * .3; } }, 44100),
    clap: () => make(.22, (d, n, sr) => { let lp = 0, p = 0; for (let i = 0; i < n; i++) { const t = i / sr, e = [0, .011, .021, .03].reduce((a, q) => a + (t >= q ? Math.exp(-(t - q) * (q === .03 ? 26 : 210)) : 0), 0), x = nz(); lp += (x - lp) * .55; d[i] = (lp - p) * e * .55; p += (lp - p) * .12; } }, 32000),
    /* a crowd: voices sliding up and down on "whoo", and the hiss of many people */
    roar: () => make(2.6, (d, n, sr, k) => { const V = Array.from({ length: 11 }, () => ({ f: 210 + noiseR() * 330, a: noiseR() * .7, u: 1.15 + noiseR() * .5, p: 0, g: .3 + noiseR() * .7, w: 4 + noiseR() * 3 })); let l1 = 0, l2 = 0; for (let i = 0; i < n; i++) { const t = i / sr; let s = 0; for (const v of V) { const q = t - v.a; if (q < 0) continue; const f = v.f * (1 + (v.u - 1) * Math.sin(Math.min(1, q / 1.5) * Math.PI)) * (1 + .012 * Math.sin(q * v.w * TAU)); v.p += f / sr * TAU; s += (Math.sin(v.p) + .5 * Math.sin(v.p * 2) + .3 * Math.sin(v.p * 3) + .12 * Math.sin(v.p * 4)) * v.g * Math.min(1, q * 9) * Math.exp(-q * .9); } const x = nz(); l1 += (x - l1) * .34; l2 += (l1 - l2) * .06; d[i] = (s * .055 + (l1 - l2) * .5 * Math.min(1, t * 6) * Math.exp(-t * .75)) * .8; } fade(d, n, sr, .5); }, 16000, 2),
    bed: () => make(4, (d, n, sr, k) => { let l1 = 0, l2 = 0; const V = Array.from({ length: 16 }, () => [noiseR() * 3.4, 190 + noiseR() * 260, .12 + noiseR() * .4]); for (let i = 0; i < n; i++) { const t = i / sr, x = nz(); l1 += (x - l1) * .3; l2 += (l1 - l2) * .07; let s = (l1 - l2) * .34 * (1 + .25 * Math.sin(t * 1.57 + k)); for (const [a, f, l] of V) { const q = t - a; if (q > 0 && q < l) s += (Math.sin(TAU * f * q) + .5 * Math.sin(TAU * f * 2.01 * q) + .3 * Math.sin(TAU * f * 5.2 * q)) * Math.sin(q / l * Math.PI) * .035; } d[i] = s; } for (let i = 0; i < 1600; i++) { const w = i / 1600; d[i] = d[i] * w + d[n - 1600 + i] * (1 - w); } }, 16000, 2),
    whistle: () => make(.8, (d, n, sr) => { let p = 0; for (let i = 0; i < n; i++) { const t = i / sr, f = t < .22 ? 1500 + t * 4200 : 2420 - Math.max(0, t - .4) * 1500; p += f / sr * TAU; d[i] = Math.sin(p) * Math.sin(Math.min(1, t / .8) * Math.PI) * .22 + nz() * .02; } }),
    hey: () => make(.42, (d, n, sr, k) => { const V = Array.from({ length: 8 }, () => [150 + noiseR() * 90, noiseR() * .03, 0]); for (let i = 0; i < n; i++) { const t = i / sr; let s = 0; for (const v of V) { const q = t - v[1]; if (q < 0) continue; v[2] += v[0] * (1.12 - q * .5) / sr * TAU; for (let h = 1; h < 12; h++) { const f = v[0] * h, g = Math.exp(-(((f - 560) / 190) ** 2)) + .6 * Math.exp(-(((f - 1750) / 330) ** 2)) + .06; s += Math.sin(v[2] * h) * g; } } d[i] = Math.tanh(s * .1 * Math.min(1, t * 60) * Math.exp(-t * 8)) * .5 + nz() * .05 * Math.exp(-t * 30); } }, SR, 2),
  };
  /* pitched sounds, made the first time a note is needed */
  const NOTE = {
    pow: m => make(2.4, (d, n, sr, k) => { const c = k ? 1.0023 : .9981;[[0, 0], [7, .004], [12, .009]].forEach(([q, at], i) => string(d, n, sr, hz(m + q) * c * (i === 1 ? 1.0006 : 1), { g: .9972, br: .62, pp: .14 + k * .05, amp: i === 2 ? .7 : 1, at: at + k * .006, mix: .42 })); let l = 0; for (let i = 0; i < n; i++) { const t = i / sr, x = Math.tanh(d[i] * (7 + t * 9)) * .8 + Math.tanh(d[i] * 2.2) * .2; l += (x - l) * .93; d[i] = l * .5 * Math.exp(-t * .55); } fade(d, n, sr, .15); }, SR, 2),
    mute: m => make(.32, (d, n, sr, k) => { [[0, 0], [7, .003]].forEach(([q, at]) => string(d, n, sr, hz(m + q) * (k ? 1.002 : .998), { g: .957, br: .5, pp: .1, amp: 1.1, at: at + k * .004, mix: .5 })); let l = 0; for (let i = 0; i < n; i++) { const x = Math.tanh(d[i] * 7); l += (x - l) * .6; d[i] = l * .62 * Math.exp(-i / sr * 7); } fade(d, n, sr); }, SR, 2),
    /* a low string stopped with the heel of the hand: the sound of metal */
    chug: m => make(.3, (d, n, sr, k) => { [[0, 0], [7, .002], [12, .004]].forEach(([q, at], i) => string(d, n, sr, hz(m + q) * (k ? 1.003 : .997), { g: .968, br: .7, pp: .08, amp: i === 2 ? .5 : 1.2, at: at + k * .005, mix: .5 })); let l = 0, p = 0; for (let i = 0; i < n; i++) { const t = i / sr, x = Math.tanh(d[i] * 12); l += (x - l) * .72; p += (l - p) * .02; d[i] = (l - p * .6) * .66 * Math.exp(-t * 9); } fade(d, n, sr); }, SR, 2),
    lead: m => make(2.6, (d, n, sr) => { string(d, n, sr, hz(m), { g: .9986, br: .75, pp: .22, mix: .3 }); let l = 0; for (let i = 0; i < n; i++) { const t = i / sr, x = Math.tanh(d[i] * (9 + t * 20)) * .75; l += (x - l) * .7; d[i] = l * .55; } fade(d, n, sr, .2); }),
    arp: m => make(1.9, (d, n, sr) => { string(d, n, sr, hz(m), { g: .9965, br: .8, pp: .13, mix: .4 }); string(d, n, sr, hz(m) * 1.0035, { g: .9955, br: .6, pp: .3, amp: .6, at: .003, mix: .45 }); for (let i = 0; i < n; i++) d[i] *= .62; fade(d, n, sr, .2); }),
    plk: m => make(1, (d, n, sr) => { string(d, n, sr, hz(m), { g: .991, br: .9, pp: .09, mix: .35 }); string(d, n, sr, hz(m) * 1.006, { g: .99, br: .85, pp: .12, amp: .8, at: .007, mix: .35 }); for (let i = 0; i < n; i++) d[i] = Math.tanh(d[i] * 1.6) * .62; fade(d, n, sr, .1); }),
    bass: m => make(1.7, (d, n, sr) => { string(d, n, sr, hz(m), { g: .9965, br: .3, pp: .22, mix: .5, amp: 1.5 }); const f = hz(m); for (let i = 0; i < n; i++) { const t = i / sr; d[i] = Math.tanh((d[i] + Math.sin(TAU * f * t) * .55 * Math.exp(-t * 1.3) * Math.min(1, t * 200)) * 1.25) * .72; } fade(d, n, sr, .1); }),
    slap: m => make(.7, (d, n, sr) => { string(d, n, sr, hz(m), { g: .995, br: .95, pp: .08, mix: .32, amp: 1.5 }); for (let i = 0; i < n; i++) { const t = i / sr; d[i] = Math.tanh(d[i] * 2 + nz() * Math.exp(-t * 180) * .5) * .72 * Math.exp(-t * 3.5); } fade(d, n, sr); }),
    bon: m => make(1.5, (d, n, sr) => { const f = hz(m), F = [[1, 1, 3.4], [2, .35, 6], [2.76, .32, 7], [4.1, .2, 14], [5.42, .22, 18]]; for (let i = 0; i < n; i++) { const t = i / sr; let s = 0; for (const [k, a, q] of F) s += Math.sin(TAU * f * k * t) * a * Math.exp(-t * q); d[i] = (s * .4 + nz() * Math.exp(-t * 300) * .3) * (1 - Math.exp(-t * 900)); } fade(d, n, sr, .1); }),
    skank: ms => make(.28, (d, n, sr) => { ms.forEach((m, i) => string(d, n, sr, hz(m), { g: .985, br: .85, pp: .1, at: i * .004, mix: .4, amp: .7 })); for (let i = 0; i < n; i++) d[i] = Math.tanh(d[i] * 1.4) * .7 * Math.exp(-i / sr * 13); fade(d, n, sr); }),
  };
  const buf = (k, m) => { const id = m == null ? k : k + (Array.isArray(m) ? m.join('_') : m); return B[id] || (B[id] = m == null ? MK[k]() : NOTE[k](m)); };
  /* everything one song needs, a few at a time so that the page never freezes */
  M.need = c => { const s = new Set(); for (const e of c.ev) { if (NOTE[e.i]) s.add(e.i + '|' + (e.i === 'skank' ? e.x.join('_') : e.m)); else if (e.i === 'komp') s.add('komp' + e.m); else if (e.i === 'tom' || e.i === 'ftom') s.add('komp0'); else if (MK[e.i]) s.add(e.i); } ['roar', 'bed', 'whistle', 'clap', 'hey'].forEach(x => s.add(x)); return [...s]; };
  const build = id => { const [k, m] = id.split('|'); m == null ? buf(k) : buf(k, k === 'skank' ? m.split('_').map(Number) : +m); };
  M.prepare = (c, step) => { if (!ctx || globalThis.__fast) return { then: f => { f(); } }; if (Object.keys(B).length > 170) { const k = new Set(M.need(c).map(id => id.replace('|', ''))); for (const id in B) if (/\d\d/.test(id) && !k.has(id)) delete B[id]; } const list = M.need(c).filter(id => !B[id.replace('|', '')]), n = list.length; return new Promise(done => { const go = () => { const t = Date.now(); while (list.length && Date.now() - t < 14) build(list.shift()); step?.(1 - list.length / Math.max(1, n)); list.length ? setTimeout(go, 0) : done(); }; go(); }); };

  const gn = (to, v = 1) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; };
  const flt = (type, f, q, to, db) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; if (db != null) b.gain.value = db; b.connect(to); return b; };
  M.start = () => {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume?.().catch?.(() => { }); return ctx; }
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext; if (!AC) return null;
    try {
      ctx = new AC({ latencyHint: 'interactive' }); master = ctx.createGain(); master.gain.value = on ? .8 : 0; master.connect(ctx.destination);
      const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -3; lim.ratio.value = 16; lim.attack.value = .001; lim.release.value = .08; const air = ctx.createBiquadFilter(); air.type = 'highshelf'; air.frequency.value = 2600; air.gain.value = 5; air.connect(lim); lim.connect(master); comp = ctx.createDynamicsCompressor(); comp.threshold.value = -17; comp.ratio.value = 3; comp.attack.value = .012; comp.release.value = .18; comp.connect(air);
      bus = gn(comp); sfx = gn(comp, .8); lanes = [0, 1, 2, 3].map(() => gn(bus)); room = ctx.createConvolver?.() || null; const wet = gn(bus, .9); if (room?.connect) { room.connect(wet); send = [.12, 0, .16, .34].map((v, i) => { const s = gn(room, v); lanes[i].connect(s); return s; }); } else room = null;
      const g2 = gn(lanes[2], .82); cab = flt('highpass', 95, .7, flt('peaking', 420, .9, flt('peaking', 2500, .9, flt('lowpass', 6800, .6, g2), 6), -5)); clean = flt('highpass', 140, .6, flt('peaking', 3200, .8, g2, 3));
      crowdG = gn(comp, 0); choirG = gn(room || comp, 0); if (room) choirG.connect(comp); massG = gn(comp, 1); if (room) massG.connect(gn(room, .6)); M.space('room');
    } catch { ctx = null; } return ctx;
  };
  /* the size of the place: from a kedai kopi to a field */
  const SPACE = { room: [.45, 9, .25], hall: [1.3, 3.6, .42], arena: [2.3, 2.1, .6], field: [1.7, 2.8, .4] };
  M.space = k => { if (!ctx || !room || space === k) return; space = k; const [len, dec, w] = SPACE[k] || SPACE.room; room.buffer = make(len, (d, n, sr, q) => { let l = 0; for (let i = 0; i < n; i++) { const t = i / sr, x = nz(); l += (x - l) * Math.max(.18, .8 - t * .5); d[i] = (t < .012 ? 0 : l) * Math.exp(-t * dec) * w * .5; if (k === 'field' && Math.abs(t - .19 - q * .03) < .002) d[i] += .3; } }, ctx.sampleRate > 8000 ? ctx.sampleRate : SR, 2); };
  M.sound = v => { on = v; if (ctx) master.gain.setTargetAtTime(v ? .8 : 0, ctx.currentTime, .02); };

  const keepL = o => { live.add(o); o.onended = () => { live.delete(o); o.disconnect(); }; return o; };
  const shot = (b, t, to, v = 1, { rate = 1, pan = 0, stop = null, rel = .05 } = {}) => { const s = ctx.createBufferSource(); s.buffer = b; if (rate !== 1) s.playbackRate.value = rate; let g = gn(to, v); if (pan && ctx.createStereoPanner) { g.disconnect(); const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(to); } s.connect(g); s.start(t); if (stop != null) { g.gain.setValueAtTime(v, t); g.gain.setTargetAtTime(.0001, t + stop, rel); s.stop(t + stop + rel * 6); } return keepL(s); };
  const osc = (type, f, t, len, to, det = 0) => { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (det) o.detune.value = det; o.connect(to); o.start(t); o.stop(t + len); return keepL(o); };
  const VOW = { a: [760, 1180, 2550], e: [500, 1650, 2500], i: [310, 2150, 2900], o: [540, 900, 2450], u: [350, 800, 2300], ai: [760, 1180, 2550], au: [760, 1180, 2550], oi: [540, 900, 2450] }, VOW2 = { ai: 'i', au: 'u', oi: 'i' };
  /* one sung line: a single breath whose pitch and vowel move from note to note */
  const voice = (t0, p, to, step, { harm = 0, vol = 1, soft = 0, grit = 0 } = {}) => {
    const N = p.notes, s0 = N[0].s, at = n => t0 + (n.s - s0) * step, end = at(N[N.length - 1]) + N[N.length - 1].d * step, len = end - t0 + .35, out = gn(to, 0), f = [0, 1, 2].map(k => flt('bandpass', VOW[N[0].y.v][k], [5, 7, 8][k], gn(out, [1.5, .95, .5][k]))), body = flt('lowpass', 520, .5, gn(out, .3)), src = gn(body); f.forEach(x => src.connect(x));
    const os = [osc('sawtooth', hz(N[0].m), t0, len, src, -4), osc('sawtooth', hz(N[0].m), t0, len, src, 6)], vib = ctx.createOscillator(), vg = ctx.createGain(); vib.frequency.value = 5.3; vg.gain.value = 0; vib.connect(vg); os.forEach(o => vg.connect(o.detune)); vib.start(t0); vib.stop(t0 + len); keepL(vib); if (grit) { const o = osc('sawtooth', hz(N[0].m) / 2, t0, len, gn(src, .75), 9), a = ctx.createOscillator(), ag = gn(out.gain, .24 * vol); a.type = 'square'; a.frequency.value = 34; a.connect(ag); a.start(t0); a.stop(t0 + len); keepL(a); os.push(o); o.half = 1; }
    N.forEach((n, i) => {
      const t = at(n), d = n.d * step, m = hz(harm ? n.h : n.m), o = n.y.o, hard = /^[tkpcbdgj]/.test(o), hiss = /^(s|c|sy|kh|h|t|k)/.test(o), nasal = /^(m|n|ny|ng)/.test(o), next = N[i + 1], gap = !next || next.s - n.s > n.d + 1; const V = VOW[n.y.v] || VOW.a;
      os.forEach((x, q) => { const u = q === 2 ? m / 2 : m; if (i === 0) x.frequency.setValueAtTime(u * .94, t); x.frequency.setTargetAtTime(u, Math.max(t0, t - .015), .022); }); f.forEach((x, k) => { x.frequency.setTargetAtTime(nasal ? [280, 1000, 2200][k] : V[k], Math.max(t0, t - .02), .014); if (nasal) x.frequency.setTargetAtTime(V[k], t + .05, .02); if (VOW2[n.y.v]) x.frequency.setTargetAtTime(VOW[VOW2[n.y.v]][k], t + d * .55, .06); });
      const pk = vol * (i % 3 === 0 ? 1 : .88); if (hard && i) out.gain.setTargetAtTime(.02, t - .035, .008); else if (i) out.gain.setTargetAtTime(pk * .55, t - .03, .012); out.gain.setTargetAtTime(pk, t + (hard ? .012 : 0), hard ? .012 : .02); out.gain.setTargetAtTime(pk * .78, t + .12, .15); if (gap) out.gain.setTargetAtTime(.0001, t + d * .9, .06);
      if (d > .45) { vg.gain.setTargetAtTime(0, t, .02); vg.gain.setTargetAtTime(26, t + .22, .12); } else vg.gain.setTargetAtTime(4, t, .03);
      if (hiss && !harm && !soft) { const g = gn(to, 0); g.gain.setValueAtTime(.0001, t - .05 > t0 ? t - .05 : t); g.gain.linearRampToValueAtTime(/^(s|sy|c)/.test(o) ? .16 : .09, Math.max(t0, t - .02) + .004); g.gain.setTargetAtTime(.0001, t + .005, .016); const s = ctx.createBufferSource(); s.buffer = buf('hat'); s.connect(flt('bandpass', /^(s|sy|c)/.test(o) ? 6200 : 2600, .9, g)); s.playbackRate.value = .4; s.start(Math.max(t0, t - .05)); s.stop(t + .12); keepL(s); }
    });
  };
  const blow = (t, ms, L, v, pan) => { let to = clean; if (ctx.createStereoPanner) { to = ctx.createStereoPanner(); to.pan.value = pan; to.connect(clean); } const g = gn(to, 0), f = flt('lowpass', 700, 1.1, g); g.gain.setTargetAtTime(v, t, .016); g.gain.setTargetAtTime(v * .68, t + .1, .09); g.gain.setTargetAtTime(.0001, t + Math.max(.07, L * .9), .035); f.frequency.setTargetAtTime(3600, t, .025); f.frequency.setTargetAtTime(1900, t + .12, .12); ms.forEach(m => [-7, 6].forEach(d => { const o = osc('sawtooth', hz(m) * .96, t, L + .3, f, d); o.frequency.setTargetAtTime(hz(m), t, .018); })); };
  const I = {
    kick: (t, e) => shot(buf('kick'), t, lanes[0], .95 * e.v, e.x ? { stop: e.x.z, rel: .03 } : undefined), snare: (t, e) => shot(buf('snare'), t, lanes[0], .78 * e.v, { rate: .98 + e.s % 3 * .015 }), ghost: (t, e) => shot(buf('ghost'), t, lanes[0], .6 * e.v), rim: (t, e) => shot(buf('rim'), t, lanes[0], .5 * e.v),
    hat: (t, e) => shot(buf('hat'), t, lanes[0], .8 * e.v, { pan: .28 }), open: (t, e) => shot(buf('open'), t, lanes[0], .7 * e.v, { pan: .28, stop: .3 }), ride: (t, e) => shot(buf('ride'), t, lanes[0], .62 * e.v, { pan: -.3 }), crash: (t, e) => shot(buf('crash'), t, lanes[0], .8 * e.v),
    tom: (t, e) => shot(buf('komp0'), t, lanes[0], .9 * e.v, { rate: [.8, 1.1, 1.5][e.m], pan: [.4, 0, -.35][e.m] }), ftom: (t, e) => shot(buf('komp0'), t, lanes[0], .6 * e.v, { rate: .72, pan: .35 }), komp: (t, e) => shot(buf('komp' + e.m), t, lanes[0], [.85, .55, .5][e.m] * e.v, { pan: [-.15, .2, .35][e.m] }), gong: (t, e) => shot(buf('gong'), t, lanes[0], .75 * e.v, { rate: 2 ** ((e.m - 36 + 12) / 12) * .5 + .4 }),
    bass: (t, e, L) => shot(buf('bass', e.m), t, lanes[1], .56 * e.v, { stop: L, rel: .03 }), slap: (t, e, L) => shot(buf('slap', e.m), t, lanes[1], .55 * e.v, { stop: L, rel: .02 }),
    pow: (t, e, L) => shot(buf('pow', e.m), t, cab, .82 * e.v, { stop: L, rel: .035 }), mute: (t, e) => shot(buf('mute', e.m), t, cab, .9 * e.v),
    lead: (t, e, L) => { const s = shot(buf('lead', e.m), t, cab, .95 * e.v, { stop: L, rel: .06, pan: .12 }), p = s.playbackRate; if (e.x?.bend) { p.setValueAtTime(.8909, t); p.linearRampToValueAtTime(1, t + Math.min(.16, L * .4)); } if (L > .45) for (let k = 0; k < Math.min(12, (L - .25) * 11); k++) p.linearRampToValueAtTime(k % 2 ? 1 : 1.012, t + .28 + k * .09); },
    arp: (t, e, L) => shot(buf('arp', e.m), t, clean, .8 * e.v, { pan: e.s % 4 ? .42 : -.42, stop: L + .3, rel: .15 }), plk: (t, e) => shot(buf('plk', e.m), t, clean, 1 * e.v, { pan: -.25 }), bon: (t, e) => shot(buf('bon', e.m), t, clean, 1 * e.v, { pan: .3 }), skank: (t, e) => shot(buf('skank', e.x), t, clean, .8 * e.v, { pan: -.35 }),
    chug: (t, e) => shot(buf('chug', e.m), t, cab, .95 * e.v), lead2: (t, e, L) => { shot(buf('lead', e.m), t, cab, .95 * e.v, { stop: L, rel: .06, pan: -.3 }); },
    /* a small brass section: bright when it is blown hard, then it settles */
    horn: (t, e, L) => blow(t, [e.m], L, .29 * e.v, .1), horn2: (t, e, L) => blow(t, [e.m], L, .29 * e.v, -.25), brass: (t, e, L) => blow(t, e.x, L, .3 * e.v, .3),
    reed: (t, e, L) => { const g = gn(clean, 0); g.gain.setTargetAtTime(.075 * e.v, t, .09); g.gain.setTargetAtTime(.0001, t + L, .06); const f = flt('lowpass', 1900, 1, g); e.x.forEach((m, i) => { osc('square', hz(m), t, L + .4, f, i * 3); osc('sawtooth', hz(m), t, L + .4, f, -5); }); },
    reed1: (t, e, L) => { const g = gn(clean, 0); g.gain.setTargetAtTime(.22 * e.v, t, .018); g.gain.setTargetAtTime(.0001, t + L * .92, .03); const f = flt('lowpass', 2600, .8, g), a = osc('square', hz(e.m), t, L + .25, f, -7); osc('sawtooth', hz(e.m), t, L + .25, f, 8); a.frequency.setValueAtTime(hz(e.m) * .97, t); a.frequency.setTargetAtTime(hz(e.m), t, .02); },
    organ: (t, e, L) => { const g = gn(clean, 0); g.gain.setTargetAtTime(.075 * e.v, t, .006); g.gain.setTargetAtTime(.0001, t + L, .02); e.x.forEach(m => { osc('sine', hz(m), t, L + .15, g); osc('sine', hz(m) * 2, t, L + .15, g, 4); osc('triangle', hz(m) * 3, t, L + .15, gn(g, .3)); }); },
    pad: (t, e, L) => { const g = gn(clean, 0); g.gain.setTargetAtTime(.042 * e.v, t, .2); g.gain.setTargetAtTime(.0001, t + L, .12); const f = flt('lowpass', 900, 1.2, g); f.frequency.setTargetAtTime(2200, t, L * .5); e.x.forEach(m => { osc('sawtooth', hz(m), t, L + .6, f, -9); osc('sawtooth', hz(m), t, L + .6, f, 9); }); },
    blip: (t, e, L) => { const g = gn(clean, 0); g.gain.setTargetAtTime(.1 * e.v, t, .003); g.gain.setTargetAtTime(.0001, t + .05, .06); osc('square', hz(e.m), t, .4, flt('lowpass', 2400, 2, g)); },
    phr: (t, e, L, st) => { voice(t, e.x, lanes[3], st, { vol: .92 * e.v, grit: e.x.g }); if (e.x.c) voice(t + .012, e.x, lanes[3], st, { harm: 1, vol: .34, soft: 1 }); },
    mass: (t, e, L, st) => { voice(t, e.x, massG, st, { vol: .62, soft: 1 }); voice(t + .018, e.x, massG, st, { vol: .4, soft: 1, harm: 1 }); voice(t + .03, { notes: e.x.notes.map(n => ({ ...n, m: n.m - 12, h: n.m - 12 })) }, massG, st, { vol: .5, soft: 1 }); },
    choir: (t, e, L, st) => voice(t + .02, e.x, choirG, st, { vol: .8, soft: 1 }), hey: (t, e) => shot(buf('hey'), t, lanes[3], .75 * e.v), vox() { },
  };
  let play = null;
  M.play = (seed, genre, { delay = .15, from = 0, only = null, gain = 1, count = true, loop = false, comp: co = {} } = {}) => {
    M.stop(); if (!ctx) return 0; const c = M.compose(seed, genre, co), t0 = ctx.currentTime + delay - from;
    lanes.forEach(l => { l.gain.cancelScheduledValues(0); l.gain.setValueAtTime(1, ctx.currentTime); }); bus.gain.cancelScheduledValues(0); bus.gain.setValueAtTime(gain, ctx.currentTime); choirG.gain.cancelScheduledValues(0); choirG.gain.setValueAtTime(0, ctx.currentTime);
    if (count && from < c.lead) for (let i = 0; i < 4; i++) shot(buf('rim'), t0 + i * c.beat, comp, i ? .5 : .75, { rate: i ? 1 : 1.2 });
    play = { c, t0, i: c.ev.findIndex(e => c.lead + e.s * c.step >= from - .01), only, loop }; M.tick(); return t0;
  };
  M.tick = () => {
    if (!play || !ctx) return; const { c } = play, lim = ctx.currentTime + .3;
    for (; play.i < c.ev.length; play.i++) { const e = c.ev[play.i], t = play.t0 + c.lead + e.s * c.step; if (t > lim) break; if (t < ctx.currentTime - .08 || (play.only && !play.only.includes(e.i))) continue; I[e.i](Math.max(t, ctx.currentTime), e, e.d * c.step * .97, c.step); }
    if (play.i >= c.ev.length) { if (play.loop && ctx.currentTime > play.t0 + c.len - .3) { play.t0 += c.len - c.lead; play.i = 0; } else if (!play.loop && ctx.currentTime > play.t0 + c.len + 1.5) play = null; }
  };
  setInterval(() => M.tick(), 60)?.unref?.();
  M.playing = () => !!play;
  M.stop = () => { play = null; if (!ctx) return; for (const o of live) { try { o.stop(); } catch { } } live.clear(); };
  M.now = () => ctx ? ctx.currentTime : null;
  M.pause = v => { if (ctx) (v ? ctx.suspend() : ctx.resume())?.catch?.(() => { }); };
  M.lane = (l, ok) => { if (!ctx || !play) return; const g = lanes[l].gain, t = ctx.currentTime; g.cancelScheduledValues(t); if (ok) g.setTargetAtTime(1, t, .01); else { g.setTargetAtTime(.1, t, .01); g.setTargetAtTime(1, t + .45, .08); } };
  /* v how loud the people are, sing how much they sing along */
  M.crowd = (v, bright = 0, sing = 0) => { if (!ctx) return; if (!bed && v > 0) { bed = ctx.createBufferSource(); bed.buffer = buf('bed'); bed.loop = true; bed.connect(crowdG); bed.start(); } crowdG.gain.setTargetAtTime(v * .34, ctx.currentTime, .3); choirG.gain.setTargetAtTime(sing * .6, ctx.currentTime, .4); massG.gain.setTargetAtTime(.75 + .5 * bright, ctx.currentTime, .4); };
  M.cheer = v => { if (!ctx) return; const t = ctx.currentTime; for (let i = 0; i < (v > .6 ? 2 : 1); i++) shot(buf('roar'), t + i * .22, comp, .28 + v * .55, { rate: .92 + Math.random() * .2 }); if (v > .45) shot(buf('whistle'), t + .3 + Math.random() * .5, comp, .35, { rate: .9 + Math.random() * .3, pan: Math.random() - .5 }); for (let i = 0; i < 4 + v * 16; i++) shot(buf('clap'), t + .1 + Math.random() * 1.7, comp, .12 + Math.random() * .16, { rate: .8 + Math.random() * .5, pan: Math.random() * 1.6 - .8 }); };
  M.fx = k => {
    if (!M.start()) return; const t = ctx.currentTime, tone = (f, a, l, v, ty = 'triangle') => { const g = gn(sfx, 0); g.gain.setValueAtTime(.0001, t + a); g.gain.linearRampToValueAtTime(v, t + a + .003); g.gain.setTargetAtTime(.0001, t + a + .003, l / 3); osc(ty, f, t + a, l * 2, g); };
    if (k === 'tap') shot(buf('rim'), t, sfx, .16, { rate: 1.5 }); else if (k === 'ok') { shot(buf('bon', 64), t, sfx, .34); shot(buf('bon', 71), t + .08, sfx, .34); } else if (k === 'good') [64, 68, 71, 76].forEach((m, i) => shot(buf('bon', m), t + i * .07, sfx, .36));
    else if (k === 'bad') { shot(buf('mute', 40), t, sfx, .5); shot(buf('mute', 39), t + .16, sfx, .5); } else if (k === 'miss') shot(buf('mute', 41), t, sfx, .3, { rate: .94 }); else if (k === 'stamp') { shot(buf('kick'), t, sfx, .9); shot(buf('snare'), t, sfx, .35, { rate: .7 }); }
    else if (k === 'clap') shot(buf('clap'), t, sfx, .5, { rate: .9 + Math.random() * .25, pan: Math.random() - .5 }); else if (k === 'boom') { shot(buf('crash'), t, sfx, .7); shot(buf('kick'), t, sfx, 1, { rate: .7 }); shot(buf('roar'), t, sfx, .7, { rate: 1.1 }); } else if (k === 'meow') { const g = gn(sfx, 0), f = flt('bandpass', 1100, 3, g); g.gain.setTargetAtTime(.5, t, .03); g.gain.setTargetAtTime(.0001, t + .32, .07); const o = osc('sawtooth', 480, t, .8, f); o.frequency.linearRampToValueAtTime(760, t + .14); o.frequency.linearRampToValueAtTime(430, t + .5); f.frequency.linearRampToValueAtTime(1900, t + .15); f.frequency.linearRampToValueAtTime(800, t + .5); }
  };
})(globalThis.R = globalThis.R || {});
