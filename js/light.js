/* Road to be Legend: light and shadow. Glows, long shadows on the floor, and a wash of colour over
   people so that they belong to the place they stand in. A.hi is off on slow phones or when the player asks. */
((R) => {
  const A = R.A, { C, at, fill, line, rr, ov, poly, rect, path, mv } = A; A.hi = true;

  /* ---------- soft light, made once ---------- */
  const spr = {};
  const beam = k => spr['b' + k] || (spr['b' + k] = (() => { const d = A.canvas(96, 256), x = d.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, k); g.addColorStop(.25, k + 'aa'); g.addColorStop(1, k + '00'); x.fillStyle = g; x.beginPath(); x.moveTo(44, 0); x.lineTo(52, 0); x.lineTo(96, 256); x.lineTo(0, 256); x.fill(); x.globalAlpha = .5; x.beginPath(); x.moveTo(46, 0); x.lineTo(50, 0); x.lineTo(68, 256); x.lineTo(28, 256); x.fill(); return d; })());
  const glow = k => spr['g' + k] || (spr['g' + k] = (() => { const d = A.canvas(64, 64), x = d.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, k); g.addColorStop(.3, k + '88'); g.addColorStop(1, k + '00'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return d; })());
  A.glow = (c, x, y, r, k, a = 1) => { const o = c.globalAlpha; c.globalAlpha = o * a; c.drawImage(glow(k), x - r, y - r, r * 2, r * 2); c.globalAlpha = o; };

  Object.assign(A, { beam, gl: glow });
  /* a colour laid over the whole picture. mode: 'multiply' darkens, 'screen' or 'lighter' brightens */
  A.wash = (c, x, y, w, h, k, a, mode = 'multiply') => { c.save(); c.globalCompositeOperation = mode; c.globalAlpha = a; c.fillStyle = k; c.fillRect(x, y, w, h); c.restore(); };
  A.fade = (c, w, h, y0, y1, k0, k1, mode) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, k0); g.addColorStop(1, k1); c.save(); if (mode) c.globalCompositeOperation = mode; c.fillStyle = g; c.fillRect(0, Math.min(y0, y1), w, Math.abs(y1 - y0)); c.restore(); };
  A.shine = (c, x, y, r, k, a = 1, sy = 1) => { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; c.translate(x, y); c.scale(1, sy); c.drawImage(glow(k), -r, -r, r * 2, r * 2); c.restore(); };
  /* light through a window or from a lamp, falling on the floor */
  A.shaft = (c, p, k, a) => { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; poly(c, p); fill(c, k); c.restore(); };
  /* the long shadow of someone who stands at x, y. dir: which way it falls, len: how long */
  A.cast = (c, x, y, s, o = {}) => { if (!A.hi) return; const d = o.dir || 1, l = o.len || .5, H = (o.tall || 105) * l; c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = o.a || .26; c.transform(1, 0, -d * .9, o.back ? .34 : -.3, 0, 0); c.fillStyle = o.k || '#17143a'; c.beginPath(); c.moveTo(-9, 0); c.lineTo(-13, -H * .38); c.lineTo(-16, -H * .68); c.quadraticCurveTo(-14, -H * .76, -5, -H * .77); c.ellipse(0, -H * .88, 13, H * .13, 0, 2.4, 7.0); c.lineTo(5, -H * .77); c.quadraticCurveTo(14, -H * .76, 16, -H * .68); c.lineTo(13, -H * .38); c.lineTo(9, 0); c.closePath(); c.fill(); c.restore(); };
  /* people drawn on their own sheet, then lit from one side and laid on the picture */
  let sheet = null;
  A.lit = (c, w, h, L, draw) => {
    if (!A.hi || !L) return draw(c); const D = Math.min(2, c.getTransform?.()?.a || 1); sheet ||= A.canvas(1, 1); const W = Math.max(1, Math.round(w * D)), H = Math.max(1, Math.round(h * D)); if (sheet.width !== W || sheet.height !== H) { sheet.width = W; sheet.height = H; } const x = sheet.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, W, H); x.setTransform(D, 0, 0, D, 0, 0); x.lineJoin = 'round'; draw(x); x.setTransform(1, 0, 0, 1, 0, 0);
    x.globalCompositeOperation = 'source-atop'; const g = x.createLinearGradient(L.dir < 0 ? 0 : W, 0, L.dir < 0 ? W : 0, H * .3); g.addColorStop(0, L.key + (L.hot || '48')); g.addColorStop(.5, L.key + '08'); g.addColorStop(1, L.amb + (L.deep || '36')); x.fillStyle = g; x.fillRect(0, 0, W, H); if (L.floor) { const q = x.createLinearGradient(0, H, 0, H * .45); q.addColorStop(0, L.floor + '40'); q.addColorStop(1, L.floor + '00'); x.fillStyle = q; x.fillRect(0, 0, W, H); } x.globalCompositeOperation = 'source-over'; c.drawImage(sheet, 0, 0, w, h);
  };
  /* the same for a live stage: open() gives the sheet, with the camera as it is; shut() lights it and lays it down */
  let show = null;
  let r0 = 0, r1 = 0; A.open = (c, y0, y1) => { const m = c.getTransform?.(), k = c.canvas; if (!A.hi || !m || !k?.width) return null; show ||= A.canvas(1, 1); if (show.width !== k.width || show.height !== k.height) { show.width = k.width; show.height = k.height; } const x = show.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; r0 = Math.max(0, Math.floor(m.f + m.d * y0)); r1 = Math.min(show.height, Math.ceil(m.f + m.d * y1)); if (r1 - r0 < 4) return null; x.clearRect(0, r0, show.width, r1 - r0); x.setTransform(m.a, m.b, m.c, m.d, m.e, m.f); x.lineJoin = x.lineCap = 'round'; return x; };
  A.shut = (c, x, L) => { const W = show.width, H = r1 - r0; x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 1; const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, L.key + L.hot); g.addColorStop(.4, L.key + '00'); g.addColorStop(.6, L.amb + '00'); g.addColorStop(1, L.amb + L.deep); x.fillStyle = g; x.fillRect(0, r0, W, H); if (L.top) { const q = x.createLinearGradient(0, L.y0, 0, L.y1); q.addColorStop(0, L.top); q.addColorStop(.5, '#17143a00'); q.addColorStop(1, '#17143a' + (L.low || '55')); x.fillStyle = q; x.fillRect(0, r0, W, H); } x.globalCompositeOperation = 'source-over'; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(show, 0, r0, W, H, 0, r0, W, H); c.restore(); };
})(globalThis.R = globalThis.R || {});
