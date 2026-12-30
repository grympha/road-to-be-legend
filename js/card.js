/* Road to be Legend: the poster made after a gig, big enough to send to friends. Returns a canvas. */
((R) => {
  const A = R.A, { C, at, fill, both, rr, ov, poly, rect } = A;
  const INKS = [[C.red, C.yel, C.white], [C.blue, C.pink, C.white], [C.ink, C.yel, C.white], [C.leaf, C.yel, C.white], ['#7a2fb0', C.pink, C.white], ['#d9481f', '#ffe08a', C.white]];
  /* o: { S, v (venue), stars, score, seed, line (small text), song, daily, duel, W } */
  A.card = o => {
    const W = o.W || 1080, H = Math.round(W * 1.25), cv = A.canvas(W, H), c = cv.getContext('2d'), u = W / 100, [k, a, w] = INKS[(o.seed || 0) % INKS.length], S = o.S, v = o.v, t = R.t, n = x => Math.round(x).toLocaleString('en-US');
    rect(c, 0, 0, W, H, k); c.beginPath(); c.rect(0, 0, W, H); const d = A.dots(c, 'rgba(255,255,255,.13)', u * 1.1, u * .3); if (d) { c.fillStyle = d; c.fill(); }
    /* the band's name, as big as it goes */
    const ws = S.band.toUpperCase().split(' '), two = ws.length > 1, L = two ? [ws[0], ws.slice(1).join(' ')] : ws; let y = u * 5;
    for (const q of L) { let z = two ? u * 15 : u * 21; c.font = `${z}px "Dela Gothic One",sans-serif`; const m = c.measureText(q).width || 1; z = Math.min(z, z * u * 88 / m); y += z * .92; at(c, W / 2, y, 1, () => { c.lineJoin = 'round'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.font = `${z}px "Dela Gothic One",sans-serif`; c.fillStyle = C.ink; c.fillText(q, u * .8, u * .8); c.fillStyle = a; c.fillText(q, 0, 0); }); y += u * 1.6; }
    /* the night itself */
    const px = u * 6, pw = u * 88, py = y + u * 2.4, ph = H - py - u * 31; const im = A.canvas(pw, ph), x = im.getContext('2d'), hh = Math.min(ph, pw * .92);
    A.stage(x, pw, hh, S, { place: v.place, vid: v.id, tier: v.tier, t: 4 + (o.seed || 0) % 7, beat: .12, bb: 6, bar: 3, e: 1, hype: .95, sing: .9, chorus: true, g: o.song?.g, th: o.song?.th, logo: 1, cb: ph, D: 1, torch: o.song?.g === 'balada', pyro: v.tier >= 3 ? .5 : 0, home: v.tier === 6 });
    const L2 = []; if (o.stars >= 4) { for (let i = 0; i < 5; i++) A.burst(L2, 'paper', pw * (.1 + i * .2), ph * .1, { n: 12, w: pw * .2, v: -40, r: u * 1.1 }); for (let i = 0; i < 14; i++) A.parts(x, L2, i < 13 ? .06 : .001); }
    at(c, 0, 0, 1, () => { rr(c, px - u, py - u, pw + u * 2, ph + u * 2, u * 2); fill(c, C.ink); c.save(); rr(c, px, py, pw, ph, u * 1.4); c.clip(); c.drawImage(im, px, py, pw, ph); c.restore(); });
    /* stars on a sticker, half off the edge of the picture */
    if (o.stars) at(c, W / 2, py + ph, 1, () => { rr(c, -u * 25, -u * 5.4, u * 50, u * 10.8, u * 2.6); both(c, C.white, u * .7); for (let i = 0; i < 5; i++) A.star(c, (i - 2) * u * 9, 0, u * 3.9, i < o.stars ? C.red : '#ddd7ee', C.ink); }, -.035);
    const by = py + ph + u * 7.5; A.fit(c, t(v.n).split(', ')[0], u * 6, by + u * 5, u * 50, u * 5.6, w, undefined, 'left'); A.fit(c, o.line || t(v.city), u * 6, by + u * 9.4, u * 56, u * 3, w, '"Instrument Sans",sans-serif', 'left');
    if (o.score) { A.fit(c, n(o.score), W - u * 6, by + u * 5.4, u * 32, u * 7.4, a, undefined, 'right'); A.fit(c, t(o.duel ? ['points, beat Kipas Meja', 'mata, kalahkan Kipas Meja'] : ['points', 'mata']), W - u * 6, by + u * 9.4, u * 32, u * 3, w, '"Instrument Sans",sans-serif', 'right'); }
    rect(c, 0, H - u * 11, W, u * 11, C.ink); A.fit(c, 'Road to be Legend', u * 6, H - u * 3.9, u * 50, u * 4.2, C.yel, undefined, 'left'); A.fit(c, t(['the Malaysian band game', 'game band Malaysia']), W - u * 6, H - u * 4.1, u * 36, u * 3, w, '"Instrument Sans",sans-serif', 'right');
    return cv;
  };
})(globalThis.R = globalThis.R || {});
