/* Road to be Legend: every picture, drawn like a screen-printed gig poster in a few flat inks.
   No image files. Functions take a 2d context first. */
((R) => {
  const TAU = Math.PI * 2, C = { red: '#e8352b', ink: '#17143a', pink: '#ffc3cf', paper: '#fff3f1', yel: '#ffcf21', blue: '#2a4be0', white: '#ffffff', deep: '#a51d2a', leaf: '#0f7f66', dusk: '#ff8e7a', night: '#221d58', grey: '#b9b3d6' };
  const A = R.A = { C };
  const SK = ['#f3c9a0', '#d99a66', '#b87445', '#8a5230', '#efbd90'];
  const at = (c, x, y, s, f, r = 0) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
  const fill = (c, k) => { c.fillStyle = k; c.fill(); };
  const line = (c, k, w = 1.6) => { c.strokeStyle = k; c.lineWidth = w; c.stroke(); };
  const both = (c, k, w = 1.6, s = C.ink) => { fill(c, k); line(c, s, w); };
  const rr = (c, x, y, w, h, r = 0) => { r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  const ov = (c, x, y, a, b = a, r = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), r, 0, TAU); };
  const poly = (c, p, close = true) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); if (close) c.closePath(); };
  const path = (c, d) => { c.beginPath(); d.forEach(q => q.length === 2 ? (q.m ? c.moveTo(q[0], q[1]) : c.lineTo(q[0], q[1])) : q.length === 4 ? c.quadraticCurveTo(...q) : c.bezierCurveTo(...q)); };
  const mv = (x, y) => { const a = [x, y]; a.m = 1; return a; };
  const rect = (c, x, y, w, h, k) => { c.fillStyle = k; c.fillRect(x, y, w, h); };
  const rng = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  Object.assign(A, { SK, at, fill, line, both, rr, ov, poly, rect, rng, TAU, path, mv });

  /* halftone dots, the one texture used everywhere */
  const dots = {};
  A.dots = (c, k, gap = 5, r = 1.3) => { const id = k + gap + r; let p = dots[id]; if (!p) { const d = A.canvas(gap * 2, gap * 2), x = d.getContext('2d'); x.fillStyle = k; for (const [a, b] of [[0, 0], [gap, gap], [gap * 2, 0], [0, gap * 2], [gap * 2, gap * 2]]) { x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); } dots[id] = p = d; } return c.createPattern(p, 'repeat'); };
  A.canvas = (w, h) => { const d = document.createElement('canvas'); d.width = Math.max(1, Math.round(w)); d.height = Math.max(1, Math.round(h)); return d; };
  const tone = (c, k, gap, r) => { const p = A.dots(c, k, gap, r); if (p) { c.fillStyle = p; c.fill(); } };

  A.tone = tone;

  /* ---------- faces ---------- */
  const LOOK = {
    kavi: { sk: 3, hair: 'braid', hk: '#17143a', top: C.blue, in: C.yel, leg: C.ink, band: C.red, fem: 1, stud: 1 },
    jerry: { sk: 4, hair: 'bun', hk: '#17143a', top: C.ink, in: C.white, leg: '#4b3f8f', tat: 1 },
    wan: { sk: 1, hair: 'part', hk: '#17143a', top: C.yel, leg: C.ink, batik: C.red, spec: 'round', mo: 'thin' },
    shan: { sk: 0, hair: 'bob', hk: C.yel, hk2: '#17143a', top: C.red, leg: C.ink, tape: 1, fem: 1, sleeve: 0 },
    haziq: { sk: 1, hair: 'quiff', hk: '#17143a', top: C.leaf, in: C.white, leg: C.ink, stripe: C.yel, brow: 'up' },
    daniel: { sk: 2, hair: 'cap', hk: C.deep, hk2: '#17143a', top: C.pink, in: C.white, leg: '#4b3f8f', beard: 1 },
    rina: { sk: 4, hair: 'long', hk: '#17143a', top: C.white, leg: C.red, beads: 1, phones: C.yel, fem: 1 },
    nu: { sk: 1, hair: 'tudung', hk: C.pink, top: C.ink, leg: C.blue, spec: 'big', phones: C.red, fem: 1 },
    din: { sk: 2, hair: 'songkok', hk: '#26203f', top: C.blue, leg: C.ink, batik: C.yel, mo: 'thick', old: 1 },
    priya: { sk: 3, hair: 'bob', hk: '#17143a', hk2: '#17143a', top: '#1d8f96', leg: '#4b3f8f', fem: 1, stud: 1 },
    ton: { sk: 1, hair: 'tudung', hk: '#ff8e3a', top: '#7a4fd0', leg: '#7a4fd0', fem: 1 },
    abah: { sk: 2, hair: 'thin', hk: '#8d88ad', top: C.white, leg: C.blue, mo: 'thick', old: 1, plaid: 1 },
    mak: { sk: 1, hair: 'tudung', hk: C.yel, top: C.red, leg: C.deep, fem: 1, old: 1, flower: 1 },
    aina: { sk: 1, hair: 'tudung', hk: C.white, top: C.blue, leg: C.white, fem: 1, small: 1 },
    kaksu: { sk: 2, hair: 'tudung', hk: C.leaf, top: C.ink, leg: C.ink, fem: 1, spec: 'round', old: 1 },
    ros: { sk: 0, hair: 'slick', hk: '#17143a', top: C.white, in: C.pink, leg: C.white, spec: 'sun', chain: 1 },
    reza: { sk: 1, hair: 'mullet', hk: C.deep, top: '#17143a', in: C.yel, leg: C.ink, brow: 'up' },
    nasir: { sk: 3, hair: 'kopiah', hk: C.white, top: C.white, leg: C.blue, mo: 'thick', apron: C.red },
    dila: { sk: 0, hair: 'tudung', hk: C.blue, top: C.yel, leg: C.ink, fem: 1, pencil: 1 },
    longs: { sk: 1, hair: 'songkok', hk: '#17143a', top: C.blue, leg: C.ink, mo: 'thick', old: 1 },
    dj: { sk: 2, hair: 'cap', hk: C.yel, hk2: '#17143a', top: C.red, leg: C.ink, phones: C.white },
    fan: { sk: 2, hair: 'pig', hk: '#17143a', top: C.yel, leg: C.red, fem: 1, small: 1 },
  };
  A.LOOK = LOOK;
  const YOU = [['messy', 'long', 'curly', 'cap'], [C.red, C.white, C.yel, C.blue]];
  A.look = (id, S) => id !== 'you' ? LOOK[id] : { sk: [0, 1, 2, 3][S?.look?.skin ?? 1], hair: YOU[0][S?.look?.hair ?? 0], hk: (S?.look?.hair ?? 0) === 3 ? C.red : '#17143a', hk2: '#17143a', top: YOU[1][S?.look?.top ?? 0], leg: C.ink, tee: 1 };

  /* face centre at 0,0; about 15 units in radius. o: mood, sing 0..1, blink, turn -1..1 */
  A.head = (c, L, o = {}) => {
    const s = SK[L.sk], h = L.hk, sh = 'rgba(160,30,40,.28)', w = 1.5, tx = (o.turn || 0) * 2.7, hk2 = L.hk2 || h;
    c.lineJoin = c.lineCap = 'round';
    if (o.part !== 'front') {
    /* behind */
    if (L.hair === 'long' || L.hair === 'mullet') { path(c, [mv(-14, -4), [-18, 8, -15, 21], [0, 25], [15, 21], [18, 8, 14, -4]]); c.closePath(); both(c, h === C.red ? hk2 : h, w); }
    if (L.hair === 'braid') { path(c, [mv(-12, 0), [-20, 10, -15, 26], [-9, 27], [-10, 12, -4, 6]]); c.closePath(); both(c, h, w);[8, 14, 20].forEach(y => { c.beginPath(); c.moveTo(-17, y); c.lineTo(-11, y + 2); line(c, C.yel, 1); }); }
    if (L.hair === 'pig') [-1, 1].forEach(k => { ov(c, k * 17, 2, 5, 8, k * -.4); both(c, h, w); });
    if (L.hair === 'bob') { path(c, [mv(-15, -5), [-18, 8, -13, 12], [13, 12], [18, 8, 15, -5]]); c.closePath(); both(c, h, w); }
    if (L.hair === 'bun') { ov(c, 0, -19, 6.5, 5.5); both(c, h, w); }
    if (L.hair === 'tudung') { path(c, [mv(-15, -2), [-19, 14, -15, 25], [0, 31, 15, 25], [19, 14, 15, -2]]); c.closePath(); both(c, h, w); }
    } if (o.part === 'back') return;
    /* face */
    if (L.hair !== 'tudung') [-1, 1].forEach(k => { ov(c, k * 13, 1.5, 2.8, 3.8); both(c, s, w); });
    path(c, [mv(-12.5, -5), [-13, 5, -9, 11], [-5, 15.5, 0, 15.5], [5, 15.5, 9, 11], [13, 5, 12.5, -5], [10, -16, 0, -16], [-10, -16, -12.5, -5]]); c.closePath(); both(c, s, w);
    c.save(); c.clip(); path(c, [mv(4, -16), [13, 2, 1, 16], [16, 16], [16, -16]]); c.closePath(); tone(c, sh, 1.9, .62); c.restore();
    /* hair in front */
    const H = {
      messy() { path(c, [mv(-14, 0), [-17, -14, -8, -18], [-9, -23, -1, -20], [6, -25, 9, -18], [17, -14, 14, 0], [11, -7], [8, -4], [5, -9], [1, -5], [-3, -9], [-7, -4], [-10, -8]]); },
      long() { path(c, [mv(-14, 6), [-17, -16, 0, -19], [17, -16, 14, 6], [11, -6, 3, -11], [-2, -4, -10, -4], [-12, 0, -14, 6]]); },
      curly() { c.beginPath(); [[-12, -6, 5], [-10, -13, 5.5], [-4, -17, 6], [4, -17, 6], [10, -13, 5.5], [12, -6, 5], [0, -12, 7]].forEach(([x, y, r]) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); }); },
      braid() { path(c, [mv(-14, 1), [-16, -17, 0, -18], [16, -17, 14, 1], [11, -8, 2, -12], [-7, -9, -14, 1]]); },
      bun() { path(c, [mv(-13.5, -2), [-15, -17, 0, -17], [15, -17, 13.5, -2], [10, -11, 0, -11], [-10, -11, -13.5, -2]]); },
      part() { path(c, [mv(-13.5, -1), [-16, -17, -2, -18], [15, -20, 13.5, -1], [12, -8, 5, -10], [-5, -7, -9, -11], [-12, -6, -13.5, -1]]); },
      bob() { path(c, [mv(-15, 5), [-18, -17, 0, -19], [18, -17, 15, 5], [12, -5], [6, -6], [2, -10], [-5, -5], [-11, -5]]); },
      quiff() { path(c, [mv(-13, -2), [-15, -12, -9, -15], [-11, -21, -3, -22], [8, -29, 14, -21], [12, -18, 13, -14], [15, -9, 13, -2], [11, -8, 8, -11], [-2, -8, -8, -12], [-12, -9, -13, -2]]); },
      thin() { path(c, [mv(-13.5, 0), [-16, -14, -6, -16], [0, -18, 7, -16], [16, -14, 13.5, 0], [12, -9, 6, -12], [-4, -10, -9, -11], [-12, -8, -13.5, 0]]); },
      slick() { path(c, [mv(-13.5, -2), [-15, -18, 0, -19], [15, -18, 13.5, -2], [11, -9], [6, -12, 0, -11], [-6, -12, -11, -9]]); },
      mullet() { path(c, [mv(-14, 4), [-17, -16, -3, -21], [2, -17], [6, -22], [17, -15, 14, 4], [10, -8], [5, -5], [1, -10], [-4, -5], [-9, -8]]); },
      pig() { path(c, [mv(-13.5, 0), [-16, -17, 0, -18], [16, -17, 13.5, 0], [9, -8], [0, -11], [-9, -8]]); },
      long2() { },
      cap() { path(c, [mv(-14, -5), [-15, -19, 0, -20], [15, -19, 14, -5], [0, -9, -14, -5]]); },
      kopiah() { path(c, [mv(-12.5, -7), [-12, -20, 0, -20], [12, -20, 12.5, -7], [0, -11, -12.5, -7]]); },
      songkok() { path(c, [mv(-13, -7), [-11, -22], [0, -24, 11, -22], [13, -7], [0, -11, -13, -7]]); },
      tudung() { path(c, [mv(-15, 14), [-19, -20, 0, -20], [19, -20, 15, 14], [8, 21, 0, 21], [-8, 21, -15, 14]]); c.closePath(); path2(); },
    };
    const path2 = () => { };
    if (L.hair === 'tudung') { /* ring of cloth around the face */
      c.beginPath(); c.moveTo(-16, 10); c.bezierCurveTo(-21, -31, 21, -31, 16, 10); c.quadraticCurveTo(10, 22, 0, 23); c.quadraticCurveTo(-10, 22, -16, 10); c.moveTo(-10.8, -2); c.bezierCurveTo(-11, 10, -6, 14.5, 0, 14.5); c.bezierCurveTo(6, 14.5, 11, 10, 10.8, -2); c.bezierCurveTo(9, -14, -9, -14, -10.8, -2); c.closePath(); c.fillStyle = h; c.fill('evenodd'); line(c, C.ink, w);
      path(c, [mv(-6, 18), [3, 21, 10, 27]]); line(c, C.ink, 1); path(c, [mv(-13, -8), [-9, -17, 0, -17.6]]); line(c, 'rgba(23,20,58,.35)', 1);
      if (L.flower) [[-13.4, 4], [12, -9], [13.4, 7], [-5, -17], [-4, 19]].forEach(([x, y]) => { ov(c, x, y, 1.6); fill(c, C.red); });
    } else if (H[L.hair]) { H[L.hair](); c.closePath(); both(c, h, w); }
    if (L.hair === 'curly') { c.save(); H.curly(); c.clip(); tone(c, 'rgba(255,255,255,.18)', 2, .6); c.restore(); }
    if (L.hair === 'bob') { path(c, [mv(-10, -14), [0, -18, 9, -14]]); line(c, hk2, 2.4); }
    if (L.hair === 'cap') { path(c, [mv(-14, -6), [0, -11, 14, -6], [19, -3, 17, -1], [4, -7, -14, -6]]); c.closePath(); both(c, h, w); path(c, [mv(-13, -4), [-13, 3]]); line(c, hk2, 3); path(c, [mv(13, -3), [13, 3]]); line(c, hk2, 3); }
    if (L.band) { path(c, [mv(-13.6, -5), [0, -13, 13.6, -5], [13.8, -8.5], [0, -17, -13.8, -8.5]]); c.closePath(); both(c, L.band, 1.2); }
    if (L.beads) { path(c, [mv(-13.4, -6), [0, -13, 13.4, -6]]); line(c, C.red, 3); for (let i = 0; i < 6; i++) { const a = -11 + i * 4.4; ov(c, a, -9.6 + Math.abs(a) * .22, 1); fill(c, i % 2 ? C.yel : C.white); } }
    if (L.hair !== 'tudung' && L.hair !== 'cap' && L.hair !== 'kopiah') { path(c, [mv(-9, -12.5), [-5, -16.6, 2, -16.4]]); line(c, h === '#17143a' || h === '#3a2320' ? 'rgba(150,150,235,.5)' : 'rgba(255,255,255,.45)', 1.5); }
    if (L.streak && L.hair !== 'tudung') { path(c, [mv(4, -19), [10, -17, 9, -8]]); line(c, L.streak, 2.8); path(c, [mv(8, -17), [13, -13, 12, -4]]); line(c, L.streak, 1.6); }
    if (L.ear && L.hair !== 'tudung') [-1, 1].forEach(k => { ov(c, k * 13.6, 6.4, 1.5); both(c, L.ear, .8); });
    if (L.shade) { [-1, 1].forEach(k => { rr(c, k * 5.4 - 4.6, -15.6, 9.2, 5.8, 2.2); both(c, C.red, 1.1); path(c, [mv(k * 5.4 - 2.4, -13.8), [k * 5.4, -14.2]]); line(c, C.white, 1); }); }
    /* eyes */
    const m = o.mood || 'ok', ink = C.ink, ey = 1.5, ex = 5.2;
    if (L.spec === 'sun') { [-1, 1].forEach(k => { rr(c, k * ex - 5 + tx, ey - 3.6, 10, 7, 2.6); both(c, ink, 1); path(c, [mv(k * ex - 2.5 + tx, ey - 1.6), [k * ex + tx, ey - 2]]); line(c, C.white, .9); }); path(c, [mv(-1 + tx, ey - 1.5), [1 + tx, ey - 1.5]]); line(c, ink, 1.4); }
    else {
      [-1, 1].forEach(k => {
        const x = k * ex + tx;
        if (o.blink || m === 'joy') { path(c, m === 'joy' ? [mv(x - 2.4, ey + .8), [x, ey - 2.4, x + 2.4, ey + .8]] : [mv(x - 2.2, ey), [x, ey + 1, x + 2.2, ey]]); line(c, ink, 1.5); }
        else { ov(c, x, ey, 1.75, m === 'shock' ? 2.7 : 2.15); fill(c, ink); ov(c, x + .6, ey - .8, .6); fill(c, C.white); if (L.fem) { path(c, [mv(x + k * 1.2, ey - 1.8), [x + k * 3, ey - 2.6]]); line(c, ink, 1); } }
        const by = ey - 5.2, up = L.brow === 'up' && k === 1 ? -1.4 : 0, t = m === 'angry' ? 1.5 : m === 'sad' ? -1.4 : 0;
        path(c, [mv(x - k * 2.6, by + t + up), [x + k * .2, by - 1 + up, x + k * 2.9, by + .2 - t * .5 + up]]); line(c, L.old && !L.fem ? '#8d88ad' : ink, L.fem ? 1.1 : 1.7);
      });
      if (L.spec) [-1, 1].forEach(k => { const x = k * ex + tx; L.spec === 'round' ? ov(c, x, ey, 4.3) : rr(c, x - 5, ey - 4.2, 10, 8.6, 3); line(c, ink, 1.1); }), path(c, [mv(-1 + tx, ey), [1 + tx, ey]]), line(c, ink, 1.1);
    }
    path(c, [mv(tx * 1.4, 2.5), [1.8 + tx * 1.4, 6, -.4 + tx * 1.4, 6.3]]); line(c, 'rgba(23,20,58,.75)', 1.1);
    if (L.stud) { ov(c, 2.6 + tx, 5.6, .7); fill(c, C.yel); }
    if (L.fem || L.small) [-1, 1].forEach(k => { ov(c, k * 8 + tx, 6.2, 2.3, 1.5); fill(c, 'rgba(232,53,43,.3)'); });
    if (L.old) [-1, 1].forEach(k => { path(c, [mv(k * 6 + tx, 7), [k * 7.4 + tx, 9]]); line(c, 'rgba(23,20,58,.45)', .8); });
    /* mouth */
    const my = 10, sing = o.sing || 0;
    if (L.beard) { path(c, [mv(-11.5, 4), [-10, 15, 0, 16.5], [10, 15, 11.5, 4], [8, 8, 4, 7], [0, 6, -4, 7], [-8, 8, -11.5, 4]]); c.closePath(); fill(c, '#17143a'); }
    if (sing > .15) { ov(c, tx, my + .4, 2.6 + sing * .8, 1 + sing * 3); both(c, C.deep, 1.2); if (sing > .5) { rr(c, tx - 1.8, my - sing * 2.4, 3.6, 1.2, .5); fill(c, C.white); } }
    else if (m === 'joy' || m === 'happy') { path(c, [mv(-4 + tx, my - 1), [tx, my + (m === 'joy' ? 5.5 : 3), 4 + tx, my - 1]]); if (m === 'joy') { c.closePath(); both(c, C.white, 1.3); } else line(c, L.beard ? C.white : ink, 1.4); }
    else if (m === 'sad') { path(c, [mv(-3.4 + tx, my + 1.4), [tx, my - 1.6, 3.4 + tx, my + 1.4]]); line(c, L.beard ? C.white : ink, 1.4); }
    else if (m === 'angry') { path(c, [mv(-3.4 + tx, my + .6), [3.4 + tx, my - .2]]); line(c, L.beard ? C.white : ink, 1.6); }
    else if (m === 'shock') { ov(c, tx, my + .6, 1.9, 2.4); both(c, C.deep, 1.1); }
    else { path(c, [mv(-3 + tx, my), [tx + .6, my + 1.4, 3.4 + tx, my - .5]]); line(c, L.beard ? C.white : ink, 1.4); }
    if (L.mo) { path(c, L.mo === 'thick' ? [mv(-5.5 + tx, 8.6), [-3 + tx, 5.8, tx, 7.2], [3 + tx, 5.8, 5.5 + tx, 8.6], [tx, 9.4, -5.5 + tx, 8.6]] : [mv(-3.6 + tx, 8), [tx, 6.4, 3.6 + tx, 8]]); L.mo === 'thick' ? (c.closePath(), fill(c, L.old ? '#8d88ad' : ink)) : line(c, ink, 1); }
    if (L.phones) { path(c, [mv(-15, 0), [-16, -22, 0, -22], [16, -22, 15, 0]]); line(c, ink, 3.8); path(c, [mv(-15, 0), [-16, -22, 0, -22], [16, -22, 15, 0]]); line(c, L.phones, 2);[-1, 1].forEach(k => { rr(c, k * 15 - 3.2, -3.5, 6.4, 10, 3); both(c, L.phones, 1.3); }); }
    if (o.tear) { [-1, 1].forEach(k => { ov(c, k * 6.4 + tx, 5.4, 1.1, 1.9); fill(c, '#8fd8ff'); }); }
    if (L.pencil) { at(c, 14, -6, 1, () => { rr(c, -1.2, -9, 2.4, 16, .6); both(c, C.red, 1); }, .5); }
  };

  /* ---------- bodies: feet at 0,0 and about 100 units tall ---------- */
  /* what the band wears on stage: 1 patched denim, 2 leather, 3 songket with gold thread */
  /* full: a closed shirt; sl: long sleeves in the same cloth; p: pattern */
  const FIT = { denim: { k: '#3b63b8', t: '#ffe08a', p: 'patch' }, kulit: { k: '#26203f', t: '#d8d4ee', sl: 1, p: 'stud' }, songket: { k: '#8c1430', t: '#ffcf21', sl: 1, p: 'dia' }, batik: { k: '#0f7f66', t: '#ffcf21', full: 1, p: 'leaf' }, hujan: { k: '#ffd021', t: '#b98a00', sl: 1, full: 1, p: 'rain' }, kedai: { k: '#2a4be0', t: '#ffffff', full: 1, p: 'badge' }, jersi: { k: '#ff7a1a', t: '#ffffff', full: 1, p: 'stripe' }, neon: { k: '#17143a', t: '#3dffb5', sl: 1, p: 'neon' }, emas: { k: '#e9b93a', t: '#fff3b0', sl: 1, p: 'gold' }, putih: { k: '#ffffff', t: '#ffb3c4', sl: 1, p: 'plain' } };
  const FK = [null, 'denim', 'kulit', 'songket'], fitOf = f => FIT[typeof f === 'number' ? FK[f] : f] || null; A.fits = FIT; A.fitOf = fitOf;
  const wear = A.wear = (c, F) => {
    if (F.full) { path(c, [mv(-20, -40), [20, -40], [20, 14], [-20, 14]]); c.closePath(); fill(c, F.k); if (F.p === 'leaf') for (let i = 0; i < 12; i++) { const x = -12 + (i % 4) * 8 + (i >> 2) % 2 * 4, y = -31 + (i >> 2) * 12; path(c, [mv(x, y - 4.5), [x + 4.5, y, x, y + 4.5], [x - 4.5, y, x, y - 4.5]]); fill(c, i % 2 ? F.t : C.red); ov(c, x + 4, y + 6, 1); fill(c, C.white); } else if (F.p === 'stripe') { [-10, 0, 10].forEach(x => rect(c, x - 1.6, -40, 3.2, 56, F.t)); ov(c, 0, -17, 7); fill(c, F.k); A.fit(c, '9', 0, -12.6, 12, 13, F.t); } else if (F.p === 'badge') { rect(c, 4, -26, 8, 5, F.t); rect(c, 5.4, -24.6, 5, 1, C.red); rect(c, -20, -2, 40, 3, '#1b2f8f'); } else { rect(c, -20, -12, 40, 3, '#d8d4ee'); }
      c.beginPath(); c.moveTo(0, -37); c.lineTo(0, 14); line(c, 'rgba(23,20,58,.55)', 1); path(c, [mv(-5, -37), [0, -29], [5, -37]]); line(c, C.ink, 1.2); return; }
    [-1, 1].forEach(q => { path(c, [mv(q * 20, -40), [q * 5, -37], [q * 8, -14, q * 6.5, 14], [q * 20, 14]]); c.closePath(); both(c, F.k, 1.3);
      if (F.p === 'dia') for (let i = 0; i < 8; i++) { const x = q * (9.6 + (i % 2) * 4), y = -32 + i * 5; poly(c, [[x, y - 2.3], [x + 1.8, y], [x, y + 2.3], [x - 1.8, y]]); fill(c, F.t); } else if (F.p === 'stud') { for (let i = 0; i < 4; i++) { ov(c, q * 10.4, -31 + i * 3.4, .8); fill(c, F.t); } path(c, [mv(q * 5, -37), [q * 11, -29], [q * 7, -24]]); line(c, F.t, 1); } else if (F.p === 'patch') { rr(c, q * 11 - 3, -24, 6, 5, 1); line(c, F.t, 1); } else if (F.p === 'neon') { path(c, [mv(q * 13, -36), [q * 9, -20], [q * 13, -8], [q * 9, 8]]); line(c, F.t, 1.7); } else { path(c, [mv(q * 5, -37), [q * 12, -30], [q * 7, -22]]); c.closePath(); both(c, F.t, .8); if (F.p === 'gold') for (let i = 0; i < 5; i++) { ov(c, q * (10 + i % 2 * 3), -18 + i * 6, .9); fill(c, C.white); } }
      path(c, [mv(q * 5, -37), [q * 8, -14, q * 6.5, 14]]); line(c, F.t, F.p === 'dia' || F.p === 'neon' ? 1.8 : .9); });
  };
  A.mic = (c, h = 74) => { c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -h); line(c, C.ink, 2.6); ov(c, 0, 0, 10, 2.6); both(c, C.ink, 1); at(c, 1, -h, 1.15, () => { rr(c, -2.6, -3, 5.2, 10, 2); both(c, C.ink, 1); ov(c, 0, -5, 4.2, 4.6); both(c, C.grey, 1.4); }, .55); };
  A.kit = (c, b, e, name) => {
    const hit = Math.max(0, Math.sin(b * TAU * 2)) * e;
    [[-40, -47, -.16], [40, -51, .18]].forEach(([x, y, r], i) => { c.beginPath(); c.moveTo(x * .92, 0); c.lineTo(x, y); line(c, C.ink, 2); at(c, x, y, 1, () => { ov(c, 0, 0, 15, 3.2); both(c, C.yel, 1.5); }, r + (i ? hit : -hit) * .14); });
    [[-24, -25, C.white], [24, -23, C.white]].forEach(([x, y, k]) => { rr(c, x - 12, y - 6, 24, 18, 3); both(c, C.red, 1.6); ov(c, x, y - 6, 12, 3.6); both(c, k, 1.5); });
    ov(c, 0, -17, 21, 20); both(c, C.red, 1.8); ov(c, 0, -17, 17.5, 16.6); both(c, C.white, 1.3);
    if (name) { c.save(); c.fillStyle = C.ink; c.textAlign = 'center'; c.textBaseline = 'middle'; const ws = name.split(' '), l = ws.length > 1 ? [ws[0], ws.slice(1).join(' ')] : [name]; l.forEach((q, i) => { let z = 9; c.font = `${z}px "Dela Gothic One",sans-serif`; const w = c.measureText(q).width; if (w > 29) { z = z * 29 / w; c.font = `${z}px "Dela Gothic One",sans-serif`; } c.fillText(q, 0, -17 + (i - (l.length - 1) / 2) * 9); }); c.restore(); }
  };
  A.amp = (c, k = C.ink) => { rr(c, -15, -34, 30, 34, 3); both(c, k, 1.6); rr(c, -12, -25, 24, 22, 2); both(c, C.grey, 1); c.save(); rr(c, -12, -25, 24, 22, 2); c.clip(); tone(c, C.ink, 2, .8); c.restore();[-9, -4, 1].forEach(x => { ov(c, x, -29.5, 1.5); fill(c, C.yel); }); };
  A.keys = c => { [[-22, 0, 16, -28], [22, 0, -16, -28]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); line(c, C.ink, 2.6); }); rr(c, -30, -37, 60, 10, 2); both(c, C.blue, 1.7); rect(c, -27, -34, 54, 5, C.white); for (let i = -25; i < 26; i += 4) rect(c, i, -34, 1.8, 3, C.ink); };

  /* ---------- places ---------- */
  /* Each draws into w x h with the ground at g (a share of h). u is one unit = h / 100 */
  const stars = (c, w, h, n, seed = 3) => { const r = rng(seed); c.fillStyle = C.paper; for (let i = 0; i < n; i++) { const z = r() * .5 + .3; c.beginPath(); c.arc(r() * w, r() * h * .55, z * h / 160, 0, TAU); c.fill(); } };
  const sun = (c, x, y, r, k) => { ov(c, x, y, r); fill(c, k); };
  const strip = (c, w, y, h, k, k2) => { rect(c, 0, y, w, h, k); if (k2) { c.save(); c.beginPath(); c.rect(0, y, w, h); c.clip(); c.beginPath(); c.rect(0, y, w, h); tone(c, k2, 4, 1.1); c.restore(); } };
  const flats = (c, w, u, base, k, win, seed) => { const r = rng(seed); let x = -u * 6; while (x < w + u * 10) { const bw = u * (12 + r() * 16), bh = u * (18 + r() * 30); rect(c, x, base - bh, bw, bh, k); if (r() < .3) rect(c, x + bw * .45, base - bh - u * 6, u * .8, u * 6, k); c.fillStyle = win; for (let a = x + u * 2; a < x + bw - u * 2.5; a += u * 3.6) for (let b = base - bh + u * 3; b < base - u * 3; b += u * 4.2) if (r() < .45) c.fillRect(a, b, u * 1.7, u * 2); x += bw + u * r() * 2; } };
  const twin = (c, x, base, u, k) => { /* two made-up towers with a bridge */ [-1, 1].forEach(q => { const a = x + q * u * 7; poly(c, [[a - u * 4, base], [a - u * 4, base - u * 38], [a - u * 2.6, base - u * 44], [a - u * 1.4, base - u * 50], [a, base - u * 60], [a + u * 1.4, base - u * 50], [a + u * 2.6, base - u * 44], [a + u * 4, base - u * 38], [a + u * 4, base]]); fill(c, k); }); rect(c, x - u * 5, base - u * 27, u * 10, u * 1.8, k); };
  const palm = (c, x, y, s, k = C.leaf) => at(c, x, y, s, () => { path(c, [mv(0, 0), [4, -22, -2, -44]]); line(c, C.ink, 5); path(c, [mv(0, 0), [4, -22, -2, -44]]); line(c, '#7d4326', 2.8);[[-24, -40], [-19, -56], [-3, -64], [15, -58], [22, -42]].forEach(([a, b]) => { path(c, [mv(-2, -44), [a * .6, b - 4, a, b], [a * .5, b + 7, -2, -44]]); c.closePath(); both(c, k, 1.3); }); });
  const bulbs = (c, w, y, u, t, n = 9) => { path(c, [mv(0, y), [w / 2, y + u * 11, w, y]]); line(c, C.ink, u * .4); for (let i = 0; i <= n; i++) { const p = i / n, x = p * w, by = y + 2 * p * (1 - p) * u * 11 + u * 1.4; ov(c, x, by, u * 1.5); fill(c, [C.yel, C.pink, C.white][i % 3]); if (Math.sin(t * 2 + i * 2) > .2) { ov(c, x, by, u * 3.2); fill(c, 'rgba(255,207,33,.22)'); } } };
  const canopy = (c, w, u, y, k1, k2, n = 8) => { const s = w / n; for (let i = 0; i < n; i++) { path(c, [mv(i * s, y), [(i + 1) * s, y], [(i + 1) * s, y + u * 9], [(i + .5) * s, y + u * 15, i * s, y + u * 9]]); c.closePath(); both(c, i % 2 ? k1 : k2, u * .35); } };
  const table = (c, x, y, s, k = C.red) => at(c, x, y, s, () => { [[-14, 0, -9, -22], [14, 0, 9, -22]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); line(c, C.ink, 2.6); }); ov(c, 0, -23, 20, 5); both(c, k, 1.6);[[-7, '#d9812b'], [6, C.pink]].forEach(([q, z]) => { rr(c, q - 3, -35, 6, 11, 1.4); both(c, z, 1.2); rect(c, q - 3, -35, 6, 2.4, C.white); }); });
  const sign = (c, x, y, w, h, k, ink, text, z) => { rr(c, x - w / 2, y - h / 2, w, h, h * .12); both(c, k, h * .06); c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle'; let f = z || h * .5; c.font = `${f}px "Dela Gothic One",sans-serif`; const m = c.measureText(text).width; if (m > w * .88) c.font = `${f * w * .88 / m}px "Dela Gothic One",sans-serif`; c.fillText(text, x, y + h * .03); };
  const fan = (c, x, y, s, t) => at(c, x, y, s, () => { rect(c, -.9, -14, 1.8, 14, C.ink); at(c, 0, 0, [1, .32], () => { for (let i = 0; i < 3; i++) at(c, 0, 0, 1, () => { rr(c, 2, -3.4, 24, 6.8, 3); both(c, C.white, 1.6); }, t * 5 + i * TAU / 3); ov(c, 0, 0, 5); both(c, C.red, 1.6); }); });
  Object.assign(A, { stars, sun, strip, flats, twin, palm, bulbs, canopy, table, sign, fan });

  /* ---------- scenes ---------- */
  /* the band's own things, which pile up in the room as the years go by */
  const small = new Map();
  const pinned = (x, S) => { const id = x.v + x.a + S.band; let d = small.get(id); if (!d) { if (small.size > 14) small.delete(small.keys().next().value); d = A.canvas(120, 168); const q = d.getContext('2d'), v = R.E.venue(x.v); A.poster(q, 120, 168, { seed: x.a, place: v.place, name: R.t(v.n), city: '', band: S.band }); small.set(id, d); } return d; };
  A.room = (c, w, h, S, t, x0, y, play) => {
    const u = h / 100, cx = w / 2, G = S.gear || {}, wall = S.tier <= 2, half = w / 2 / u, z = u * .52, sx = Math.min(w * .36, u * 58);
    if (wall) {
      if (S.tier >= 2 || G.bilik) { rr(c, cx - sx - u * 13.4, u * 15.6, u * 26.8, u * 16.8, u * 1.6); both(c, '#b3202a', u * .6); }
      const list = [...(S.shows || [])].filter(x => x.st >= 3).sort((a, b) => R.E.venue(b.v).tier - R.E.venue(a.v).tier || b.st - a.st).slice(0, 8); let k = 0; for (const px of [24, 38, 52, 66, -84, -98, 80, 94]) { if (k >= list.length || Math.abs(px) + 7 > half) continue; const im = pinned(list[k], S), a = Math.sin(k * 5.1) * .07; at(c, cx + px * u + u * 6, u * (24 + (k % 2) * 7), 1, () => { rect(c, -u * 6.4 + u * .6, -u * 9 + u * .6, u * 12.8, u * 18, 'rgba(18,15,48,.3)'); c.drawImage(im, -u * 6.4, -u * 9, u * 12.8, u * 18); ov(c, 0, -u * 8, u * .8); fill(c, C.yel); }, a); k++; }
      if (S.tier >= 2) { const on = Math.sin(t * 7) > -.96; c.save(); at(c, cx - sx, u * 24, 1, () => { const tx = S.band.toUpperCase(), f = '"Dela Gothic One",sans-serif', W = Math.min(u * 34, (half * u - sx) * 1.9, sx * 1.1); c.font = `${u * 11}px ${f}`; let q = u * 11; const m = c.measureText(tx).width || 1; if (m > W) q *= W / m; c.font = `${q}px ${f}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = '#7a1420'; c.lineWidth = u * 3; c.strokeText(tx, 0, u * .8); c.fillStyle = on ? '#fff3b0' : '#8a5a4a'; c.fillText(tx, 0, 0); if (on) { c.strokeStyle = C.yel; c.lineWidth = u * .5; c.strokeText(tx, 0, 0); } }, -.05); c.restore(); }
    }
    if (G.bilik || S.tier === 2) bulbs(c, w, u * 1, u * .8, t, Math.round(w / (u * 13)));
    const fl = y - u * 13; /* behind the band */
    if (S.tier === 5) { [[-.42, 1, C.red], [-.2, .8, C.ink], [.16, 1, C.blue], [.4, .86, C.yel]].forEach(([p, q, k]) => at(c, cx + p * w, fl + u * 5, u * q, () => { rr(c, -13, -26, 26, 26, 2); both(c, k, 1.4); [-9, 9].forEach(a => { c.beginPath(); c.moveTo(a, -26); c.lineTo(a, 0); line(c, '#d8d4ee', 1.6); }); rr(c, -4, -30, 8, 5, 1); line(c, C.ink, 1.4); rr(c, -6, -18, 12, 8, 1); fill(c, C.white); ov(c, -8, 1, 2); fill(c, C.ink); ov(c, 8, 1, 2); fill(c, C.ink); })); return; }
    [-1, 1].forEach(q => { const n = Math.min(3, S.tier); for (let i = 0; i < n; i++) at(c, clamp(cx + q * (w * .5 - u * (9 + i * 15)), u * 9, w - u * 9), fl + u * 2, z * 1.2, () => { A.amp(c, i % 2 ? C.deep : C.ink); if (i === 0 && S.tier > 1) { c.translate(0, -34); A.amp(c, C.ink); } }); });
    if (!play && S.members.some(m => R.CAST[m.id].role === 'drum')) at(c, x0 + u * 17, fl + u * 7, z * 1.12, () => A.kit(c, .1, .1, S.band));
    if (G.lampu) [-1, 1].forEach(q => at(c, cx + q * w * .33, fl, u, () => { c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -48); line(c, C.ink, 1.6); c.save(); c.globalAlpha = .28 + .08 * Math.sin(t * 3); poly(c, [[0, -48], [-q * 46, 18], [-q * 10, 24]]); fill(c, q > 0 ? C.pink : '#8fd8ff'); c.restore(); rr(c, -5, -53, 10, 9, 2); both(c, C.night, 1.2); }));
    if (G.video) at(c, w - u * 16, y, u * .9, () => { [[-9, 0], [9, 0], [0, 2]].forEach(([a, b]) => { c.beginPath(); c.moveTo(0, -26); c.lineTo(a, b); line(c, C.ink, 1.8); }); rr(c, -10, -36, 16, 11, 2); both(c, C.night, 1.4); rr(c, -17, -34, 7, 7, 1); both(c, C.grey, 1.2); ov(c, 2, -33, 1.2); fill(c, Math.sin(t * 4) > 0 ? C.red : C.deep); });
    if (G.baju) at(c, u * 11, y + u * 3, u * .8, () => { rr(c, -12, -14, 24, 14, 1); both(c, '#c98f55', 1.4); [[-6, C.red], [5, C.white]].forEach(([a, k]) => { path(c, [mv(a - 6, -14), [a - 7, -20], [a - 3, -23], [a + 3, -23], [a + 7, -20], [a + 6, -14]]); c.closePath(); both(c, k, 1.2); }); });
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  A.moods = m => m >= 72 ? 'joy' : m >= 52 ? 'happy' : m >= 34 ? 'ok' : m >= 20 ? 'sad' : 'angry';
  /* the band hanging out at base; o.play: practising together */
  const BAG = A.BAG = { tr: 'trumpet', sax: 'saxo', perc: 'kompang' };
  A.base = (c, w, h, S, t, o = {}) => {
    const place = o.place || ['studio', 'studio', 'studio', 'bumbung', 'hotel', 'airport', 'rumah'][S.tier], L = A.lightOf(place), play = o.play; A.place(c, w, h, place, t, { crowded: 1, nohat: 1 });
    const n = S.members.length + 1, y = h * .93, gap = Math.min(w / (n + .3), h * .37), s = Math.min(h / 100 * .62, gap / 50), x0 = w / 2 - gap * (n - 1) / 2, list = [...S.members.map(m => m.id)], pos = {}; list.splice(Math.floor(n / 2), 0, 'you'); if (S.tier < 6) A.room(c, w, h, S, t, x0, h * .9, play);
    const P = list.map((id, i) => { const m = S.members.find(q => q.id === id), r = m && R.CAST[id].role, back = play && r === 'drum'; return { id, i, m, r, x: x0 + i * gap, y: back ? h * .86 : y - (i % 2 ? h * .045 : 0) }; }).sort((a, b) => a.y - b.y);
    P.forEach(d => { pos[d.id] = [d.x, d.y - A.tall(d.id, S) * s]; if (!(play && d.r === 'drum')) A.cast(c, d.x, d.y, s, { dir: -L.dir, len: .62, a: .2, tall: A.tall(d.id, S) }); });
    A.lit(c, w, h, L, x => P.forEach(({ id, i, m, r, x: px, y: py }) => at(x, px, py, s, () => { const mood = play ? 'joy' : id === 'you' ? (S.en < 25 ? 'sad' : S.en < 50 ? 'ok' : 'happy') : A.moods(m.mood), low = mood === 'sad' || mood === 'angry', pose = id === 'you' ? 'vok' : r === 'git' ? 'git' : r === 'bass' ? 'bass' : play ? r : 'idle', idle = pose === 'idle' ? r === 'drum' || BAG[r] ? { l: low ? 'cross' : 'hip', r: low ? 'cross' : 'hold', rp: low ? 0 : BAG[r] || 'sticks' } : { l: low ? 'cross' : 'pocket', r: low ? 'chin' : Math.sin(t * .4 + i) > .6 ? 'ok' : 'hold', rp: low ? 0 : 'cup' } : {};
      A.body(x, id, pose, { mood, beat: (t * (play ? 1.6 : .45) + (play ? 0 : i * .23)) % 1, e: play ? .55 : .16, t: t + i * 1.9, turn: play ? 0 : Math.sin(t * .3 + i * 2) * .5, sing: play && id === 'you' ? .3 + .5 * Math.abs(Math.sin(t * 5)) : 0, blink: (t + i * 1.3) % 4.1 < .13, ...idle }, S); if (play && r === 'drum') A.kit(x, (t * 1.6) % 1, .5, S.band); if (play && r === 'perc') A.conga(x); if (play && r === 'key') { x.translate(0, 2); [[-24, 20], [24, -20]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a, -38); x.lineTo(b, 0); line(x, C.ink, 3); }); rr(x, -34, -46, 68, 10, 2); both(x, C.ink, 1.6); rect(x, -31, -43, 62, 5, C.white); for (let q = 0; q < 15; q++) if (q % 7 !== 2 && q % 7 !== 6) rect(x, -29 + q * 4.1, -43, 2.2, 3, C.ink); } })));
    return pos;
  };
  /* ---------- gig posters ---------- */
  const PP = [[C.red, C.yel, C.ink, C.white], [C.blue, C.pink, C.ink, C.yel], [C.yel, C.red, C.ink, C.white], [C.pink, C.blue, C.ink, C.red], [C.ink, C.red, C.white, C.yel], [C.white, C.red, C.ink, C.blue]];
  A.fit = (c, text, x, y, w, z, k, font = '"Dela Gothic One",sans-serif', align = 'center') => { c.font = `${z}px ${font}`; const m = c.measureText(text).width; if (m > w) z = z * w / m; c.font = `${z}px ${font}`; c.fillStyle = k; c.textAlign = align; c.textBaseline = 'alphabetic'; c.fillText(text, x, y); return z; };
  const MOTIF = {
    kenduri(c, k) { path(c, [mv(-26, 18), [-24, -4], [0, -30, 24, -4], [26, 18]]); c.closePath(); both(c, k[1], 2, k[2]); for (let i = 0; i < 5; i++) { path(c, [mv(-24 + i * 10, -2), [-14 + i * 10, -2], [-19 + i * 10, 8, -24 + i * 10, -2]]); c.closePath(); fill(c, i % 2 ? k[3] : k[2]); } ov(c, 0, 14, 11, 5); both(c, k[3], 2, k[2]); },
    mamak(c, k) { rr(c, -12, -20, 24, 40, 4); both(c, k[3], 2, k[2]); rr(c, -12, -10, 24, 30, 4); both(c, k[1], 2, k[2]); path(c, [mv(12, -8), [26, -6, 24, 8], [20, 16, 12, 10]]); line(c, k[2], 4);[-4, 4].forEach(x => { path(c, [mv(x, -24), [x + 5, -29, x, -34]]); line(c, k[3], 2.4); }); },
    pasar(c, k) { for (let i = 0; i < 5; i++) at(c, 0, 26, 1, () => { c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -56); line(c, k[2], 2); [-50, -41, -32].forEach(y => { rr(c, -4, y, 8, 8, 3); both(c, k[1], 1.6, k[2]); }); }, (i - 2) * .25); },
    kafe(c, k) { rr(c, -20, -12, 34, 28, 6); both(c, k[1], 2.2, k[2]); path(c, [mv(14, -6), [28, -6, 24, 6], [20, 12, 14, 9]]); line(c, k[2], 4); ov(c, -3, 20, 26, 5); both(c, k[3], 2, k[2]); path(c, [mv(-8, -18), [-2, -26, -8, -33]]); line(c, k[3], 3); },
    dewan(c, k) { ov(c, 0, 0, 25); both(c, k[1], 2.4, k[2]); path(c, [mv(-8, -14), [16, 0], [-8, 14]]); c.closePath(); both(c, k[3], 2.4, k[2]); },
    live(c, k) { ov(c, 0, 0, 27); both(c, k[2], 2, k[2]);[20, 14].forEach(r => { ov(c, 0, 0, r); line(c, k[0], 1.3); }); ov(c, 0, 0, 9); both(c, k[1], 1, k[2]); ov(c, 0, 0, 2); fill(c, k[2]); },
    pantai(c, k) { ov(c, 0, 0, 22); fill(c, k[1]); for (let i = 0; i < 4; i++) rect(c, -24, 4 + i * 6, 48, 2.6, k[0]); at(c, -14, 28, .8, () => palm(c, 0, 0, 1, k[2])); },
    bandar(c, k) { at(c, 0, 28, .92, () => { twin(c, 0, 0, 1, k[2]); }); ov(c, 18, -22, 7); fill(c, k[1]); },
    arena(c, k) { for (let i = 0; i < 12; i++) at(c, 0, 0, 1, () => { poly(c, [[0, 0], [34, -5], [34, 5]]); fill(c, k[1]); }, i * TAU / 12); at(c, 0, 4, 1, () => { rr(c, -6, 0, 12, 26, 3); both(c, k[2], 1, k[2]); ov(c, 0, -8, 11, 12); both(c, k[3], 2.4, k[2]); path(c, [mv(-10, -8), [10, -8]]); line(c, k[2], 1.6); path(c, [mv(0, -20), [0, 4]]); line(c, k[2], 1.6); }); },
    padang(c, k) { ov(c, 0, -2, 24); fill(c, k[1]); path(c, [mv(-36, 22), [-18, 2, 0, 16], [18, -2, 36, 20], [36, 30], [-36, 30]]); c.closePath(); fill(c, k[2]); at(c, 0, 18, .55, () => A.guitar(c, 'git', k[3]), -1.2); },
    pulang(c, k) { path(c, [mv(-28, 24), [-28, -4], [0, -28], [28, -4], [28, 24]]); c.closePath(); both(c, k[1], 2.6, k[2]); rr(c, -7, 2, 14, 22, 1); both(c, k[2], 1, k[2]); ov(c, 3.6, 13, 1.4); fill(c, k[1]); },
  };
  A.poster = (c, w, h, o) => {
    const k = PP[(o.seed || 0) % PP.length], flip = (o.seed || 0) % 3; rect(c, 0, 0, w, h, k[0]); c.beginPath(); c.rect(0, h * .3, w, h * .7); tone(c, k[0] === C.ink ? 'rgba(255,255,255,.16)' : 'rgba(23,20,58,.16)', Math.max(2.5, w / 26), Math.max(.7, w / 90));
    const s = w / 88; if (flip === 1) { ov(c, w / 2, h * .54, w * .42); fill(c, k[3]); } else if (flip === 2) { at(c, w / 2, h * .54, 1, () => rect(c, -w * .8, -h * .16, w * 1.6, h * .32, k[3]), -.22); }
    at(c, w / 2, h * .54, s * 1.05, () => (MOTIF[o.place] || MOTIF.live)(c, k), ((o.seed || 0) % 5 - 2) * .05);
    const ws = o.band.split(' '), two = ws.length > 1, ink = k[2]; if (two) { A.fit(c, ws[0], w / 2, h * .13, w * .88, w * .165, ink); A.fit(c, ws.slice(1).join(' '), w / 2, h * .243, w * .88, w * .165, ink); } else A.fit(c, o.band, w / 2, h * .2, w * .88, w * .26, ink);
    rect(c, 0, h * .82, w, h * .18, ink); const pk = k[2] === C.white ? C.ink : C.white; A.fit(c, o.name, w / 2, h * .895, w * .9, w * .095, pk); A.fit(c, o.city || '', w / 2, h * .96, w * .9, w * .075, pk);
    if (o.stars) { const z = w * .085; at(c, w * .5, h * .765, 1, () => { rr(c, -z * 3, -z * .75, z * 6, z * 1.5, z * .3); both(c, C.white, w * .012); for (let i = 0; i < 5; i++) { A.star(c, (i - 2) * z * 1.1, 0, z * .5, i < o.stars ? C.red : '#d9d4ea'); } }, -.08); }
  };
  A.star = (c, x, y, r, k, l) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .46 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); fill(c, k); if (l) line(c, C.ink, l); };

  /* the title picture: a poster of a singer mid-jump over a field of hands */
  A.title = (c, w, h, t, S) => {
    rect(c, 0, 0, w, h, C.red); const u = Math.min(h / 100, w / 62), cx = w / 2, cy = h * .56; for (let i = 0; i < 18; i++) at(c, cx, cy, 1, () => { const r = Math.hypot(w, h); poly(c, [[0, 0], [r, -r * .087], [r, r * .087]]); fill(c, '#f4503f'); }, i * TAU / 18 + t * .04);
    ov(c, cx, cy, u * 31); fill(c, C.yel); c.save(); ov(c, cx, cy, u * 31); c.clip(); c.beginPath(); c.rect(0, cy, w, h); tone(c, 'rgba(232,53,43,.55)', Math.max(4, u * 1.6), Math.max(1, u * .5)); c.restore();
    const b = (t * .9) % 1, S0 = S || { look: { skin: 1, hair: 0, top: 1 }, members: [] };
    [[-22, .5, 'haziq', 'git', .3], [22, .5, 'shan', 'bass', .6]].forEach(([x, s, id, p, d]) => at(c, cx + x * u, cy + u * 27, u * s, () => A.body(c, id, p, { beat: (b + d) % 1, e: .8, mood: 'joy' })));
    at(c, cx, cy + u * 27, u * .72, () => { A.body(c, 'you', 'vok', { beat: b, e: .9, mood: 'joy', sing: .8 }, S0); at(c, -14, 0, 1, () => A.mic(c, 74)); });
    A.crowd(c, w, cy + u * 27, u * 19, { size: 3, beat: (t * .9) % 1, hype: .8, t }); rect(c, 0, cy + u * 44, w, h, C.ink);
  };
})(globalThis.R = globalThis.R || {});
