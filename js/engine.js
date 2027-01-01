/* Road to be Legend: the rules. No drawing here, so the whole game can be played by a script.
   S is one saved game. S.now is what the player must deal with next; the screens only show it. */
((R) => {
  const clamp = (x, a = 0, b = 100) => Math.max(a, Math.min(b, x));
  const END = 48; /* months: age 21 to 25 */
  const SCALE = [0, 100, 260, 1300, 5200, 17000]; /* "$" effects by level */
  const REACH = [0, 130, 1200, 7500, 48000, 230000]; /* listeners a release can reach, by level */
  const LIVING = [0, 330, 430, 1900, 11000, 38000];
  const NEED = [0, 25, 43, 61, 76, 87, 60, 89]; /* how ready the band should be, by level */
  Object.assign(R, { clamp, END });

  const rnd = S => { S.seed = (S.seed * 1664525 + 1013904223) >>> 0; return S.seed / 4294967296; };
  const pick = (S, a) => a[Math.floor(rnd(S) * a.length)];
  const range = (S, a, b) => a + rnd(S) * (b - a);
  const mem = (S, id) => S.members.find(m => m.id === id);
  const role = (S, r) => S.members.find(m => R.CAST[m.id].role === r);
  const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
  const mood = S => avg(S.members.map(m => m.mood));
  const skill = S => avg([S.voc, ...S.members.map(m => m.skill)]);
  const perk = (S, p) => S.members.some(m => R.CAST[m.id].perk === p);
  const released = S => S.songs.filter(s => s.rel != null);
  const T = S => Math.min(S.tier, 5); /* level 7 is the world tour, with level 5 money */
  const base = S => Math.min(S.fans, R.KEYS[T(S)].fans); /* growth counts your fans only up to this level's goal, so it can't run away */
  const cost = (S, rm) => Math.round(rm * (perk(S, 'receipt') ? .8 : 1));

  /* fame has a ceiling: after 25 each new fan is harder to find */
  const grow = (S, x) => x > 0 && S.era ? Math.round(x * 5e7 / (5e7 + S.fans)) : x;
  const E = R.E = { grow, rnd, pick, mem, role, mood, skill, perk, released, T };

  E.create = o => ({
    v: 1, seed: (o.seed ?? Math.floor(Math.random() * 4e9)) >>> 0, name: o.name || 'Adi', band: o.band || 'Lif Rosak', look: o.look || { skin: 1, hair: 0, top: 0 }, focus: o.focus || 'voc',
    m: 0, wk: -1, tier: 1, tm: 0, rm: 420, en: 82, fam: 62, fans: 0, tight: 8, love: 0, hype: 0,
    voc: o.focus === 'voc' ? 50 : 38, lirik: o.focus === 'lirik' ? 26 : 10, members: [], songs: [], ilham: o.focus === 'mimpi' ? [{ t: 'mimpi', p: 2 }, { t: 'rumah', p: 2 }] : [{ t: 'mimpi', p: 1 }],
    gear: {}, share: 1, fl: {}, seen: {}, said: {}, queue: [], plan: [null, null, null, null], last: null, offers: [], book: {}, shows: [], gigs: 0, sick: 0, keyWait: 0, log: [], now: { k: 'intro', i: 0 }, sid: 1, stat: { best: 0, stars: 0, earned: 0, down: 0 }, uid: Math.floor(Math.random() * 1e9),
  });

  E.join = (S, id) => {
    const c = R.CAST[id];
    S.members.push({ id, mood: 68, skill: c.skill, m: S.m, low: 0 });
    S.tight = Math.max(4, S.tight - (S.members.length > 3 ? 6 : 0));
  };
  E.leave = (S, id) => { const i = S.members.findIndex(m => m.id === id); if (i < 0) return; S.members.splice(i, 1); (S.gone ||= []).push(id); S.tight = Math.round(S.tight * .72); S.stat.down++; };
  E.canJoin = S => Object.keys(R.CAST).filter(id => !mem(S, id) && !role(S, R.CAST[id].role) && !(S.gone || []).includes(id) && (R.CAST[id].role !== 'key' || S.tier >= 2));

  /* names inside texts */
  E.vars = (S, low) => {
    const n = r => { const m = role(S, r); return m ? R.CAST[m.id].nick : S.members[0] ? R.CAST[S.members[0].id].nick : 'Kak Su'; };
    const L = low ?? S.members.reduce((a, m) => !a || m.mood < a.mood ? m : a, null);
    return { name: S.name, band: S.band, drum: n('drum'), bass: n('bass'), git: n('git'), key: n('key'), low: L ? R.CAST[L.id].nick : 'Kak Su' };
  };

  /* ---------- effects ---------- */
  E.fx = (S, str) => {
    const out = []; const T0 = T(S);
    const add = (k, v) => { v = Math.round(v); if (v) out.push([k, v]); };
    for (const w of String(str || '').split(/\s+/).filter(Boolean)) {
      let m;
      if (w === 'solo') { S.fl.solo = 1; continue; }
      if (m = w.match(/^il:(\w+):(\d)/)) { S.ilham.push({ t: m[1], p: +m[2] }); if (S.ilham.length > 8) S.ilham.sort((a, b) => b.p - a.p).pop(); out.push(['il', m[1], +m[2]]); continue; }
      if (m = w.match(/^fl:(\w+)/)) { S.fl[m[1]] = S.m + 1; continue; }
      if (m = w.match(/^quit:(\w+)/)) { E.leave(S, m[1]); out.push(['quit', m[1]]); continue; }
      if (!(m = w.match(/^(\$|[a-z]+)(?:\.(\w+))?([+-][\d.]+)$/))) throw new Error('bad effect ' + w);
      const v = +m[3];
      switch (m[1]) {
        case '$': { const x = Math.round(v * SCALE[T0] / 10) * 10; S.rm += x; add('rm', x); break; }
        case 'rm': S.rm += v; add('rm', v); break;
        case 'en': S.en = clamp(S.en + v); add('en', v); break;
        case 'fam': S.fam = clamp(S.fam + v); add('fam', v); break;
        case 'tight': S.tight = clamp(S.tight + v); add('tight', v); break;
        case 'lirik': S.lirik = clamp(S.lirik + v); add('lirik', v); break;
        case 'skill': S.members.forEach(x => x.skill = clamp(x.skill + v)); add('skill', v); break;
        case 'love': S.love = clamp(S.love + v, 0, 100); add('love', v < -50 ? 0 : v); break;
        case 'hype': S.hype += v; add('hype', v); break;
        case 'fans': { const x = grow(S, Math.round(v > 0 ? S.fans * v / 100 + REACH[T0] * v / 90 : S.fans * v / 100)); S.fans = Math.max(0, S.fans + x); add('fans', x); break; }
        case 'mood': {
          const who = m[2] === 'low' ? [S.members.reduce((a, x) => !a || x.mood < a.mood ? x : a, null)].filter(Boolean) : m[2] ? [mem(S, m[2])].filter(Boolean) : S.members;
          who.forEach(x => x.mood = clamp(x.mood + v)); if (who.length) m[2] ? out.push(['mood1', who[0].id, v]) : add('mood', v); break;
        }
        default: throw new Error('bad effect ' + w);
      }
    }
    return out;
  };

  /* ---------- songs ---------- */
  E.titles = (S, t) => R.THEMES[t].titles.filter(x => !S.songs.some(s => s.t === x));
  E.write = (S, { il = -1, genre, title }) => {
    const idea = il >= 0 ? S.ilham.splice(il, 1)[0] : { t: pick(S, Object.keys(R.THEMES)), p: 0 };
    const fit = R.GENRES[genre].fit[idea.t];
    let q = 9 + S.lirik * .5 + skill(S) * .18 + [0, 5, 10, 16][idea.p] + fit * .85 + range(S, -5, 6) + S.tight * .06 + (perk(S, 'roots') ? 5 : 0);
    q = Math.round(clamp(q, 12, 99));
    const t = (title || '').trim() || pick(S, E.titles(S, idea.t).length ? E.titles(S, idea.t) : R.THEMES[idea.t].titles) ;
    const s = { id: S.sid++, t: t.slice(0, 30), th: idea.t, g: genre, q, fit, p: 12, rel: null, seed: Math.floor(rnd(S) * 1e9), n: 0 };
    S.songs.push(s); if (S.mst) S.mst.q = Math.max(S.mst.q, q);
    S.lirik = clamp(S.lirik + (S.lirik < 40 ? 3.4 : S.lirik < 65 ? 2.5 : 1.4) + (S.focus === 'lirik' ? .8 : 0));
    S.en = clamp(S.en - 4);
    return s;
  };
  E.recCost = S => cost(S, Math.round([0, 320, 650, 2600, 11000, 32000][T(S)] * (perk(S, 'produce') ? .5 : 1)));
  E.record = (S, id) => {
    const s = S.songs.find(x => x.id === id), c = E.recCost(S);
    S.rm -= c; s.rel = S.m; if (perk(S, 'produce')) s.q = clamp(s.q + 4, 0, 99); s.p = clamp(s.p + 12); S.en = clamp(S.en - 5);
    const luck = range(S, .7, 1.35) * (rnd(S) < .07 ? 2.4 : 1);
    const gain = grow(S, Math.round((REACH[T(S)] * 1.15 + base(S) * .1) * (s.q / 58) ** 2 * luck * (S.gear.video ? 1.4 : 1)));
    s.buzz = gain * .55; S.fans += gain; E.heat(S, s, luck);
    return { song: s, cost: c, gain, luck };
  };

  /* ---------- gigs ---------- */
  E.ready = (S, songs) => {
    const list = songs || E.bestSet(S, 3);
    const q = avg(list.map(s => s.q)), p = avg(list.map(s => s.p));
    return Math.round(clamp(.27 * S.tight + .3 * q + .15 * p + .24 * skill(S) + .06 * mood(S) + (S.gear.gitar ? 3 : 0) + (S.gear.lampu ? 5 : 0) - (S.en < 30 ? (30 - S.en) * .4 : 0) - (3 - Math.min(3, S.members.length)) * 7));
  };
  /* how this band plays a song: who is in it, and what the song is about */
  E.sound = (S, s, full) => ({ th: s.th, full: full ? 1 : 0, own: R.B?.own?.(s), crew: Object.fromEntries(S.members.map(m => [R.CAST[m.id].role, m.id])) });
  E.cover = () => ({ id: 0, t: ['An old hit, as a cover', 'Lagu lama, versi cover'], th: 'malam', g: 'balada', q: 26, p: 45, seed: 77, rel: null, cover: 1 });
  E.bestSet = (S, n) => { const a = [...S.songs].sort((x, y) => (y.q * 2 + y.p + (y.rel != null ? 10 : 0)) - (x.q * 2 + x.p + (x.rel != null ? 10 : 0))).slice(0, n); while (a.length < n) a.push(E.cover()); return a; };
  E.venue = id => R.VENUES.find(v => v.id === id);
  /* 1 if this crowd loves the style, -1 if it leaves them cold */
  E.tastes = v => (R.TASTE[v.id] || '|').split('|').map(x => x.split(' ').filter(Boolean));
  E.taste = (v, g) => { const [a, b] = E.tastes(v); return a.includes(g) ? 1 : b.includes(g) ? -1 : 0; };
  E.gigCost = (S, v) => cost(S, v.cost * (S.gear.van && v.tier < 4 ? .5 : 1));
  /* how ready a band must be for this place. World tours get tougher every year */
  E.need = (S, v) => v.tier === 7 ? NEED[7] + Math.min(18, Math.floor((S.m - (S.era?.m ?? S.m)) / 12) * 3) : NEED[v.tier] + (v.key && v.tier < 6 ? 4 : 0);
  E.goodShows = S => S.tg || 0; /* gigs at this level with 3 stars or more */
  E.keyOpen = S => {
    const k = R.KEYS[S.tier]; if (!k || S.keyWait > S.m) return false;
    return S.fans >= k.fans && (k.own ? S.songs.length : released(S).length) >= k.songs && E.goodShows(S) >= k.shows && S.members.length >= 3;
  };
  const offers = S => {
    S.offers = []; const used = [];
    if (S.tier === 6) { S.offers.push({ v: 'pulang', wk: 3, pay: 0 }); return; }
    if (E.keyOpen(S)) S.offers.push({ v: 'key' + S.tier, wk: 3, pay: E.venue('key' + S.tier).pay });
    if (E.tourOffers(S)) { S.offers.sort((a, b) => a.wk - b.wk); return; }
    const lv = S.tier === 7 ? 5 : S.tier; let pool = R.VENUES.filter(v => !v.key && !v.tour && (v.tier === lv || (v.tier === lv - 1 && rnd(S) < .3)) && (v.month == null || v.month === S.m % 12));
    const n = 2 + (S.gear.urus ? 1 : 0) + (rnd(S) < .35 ? 1 : 0);
    const must = pool.find(v => v.month != null); const wks = [0, 1, 2, 3].filter(w => !S.offers.some(o => o.wk === w));
    for (let i = 0; i < n && pool.length && wks.length; i++) {
      const v = i === 0 && must ? must : pick(S, pool); pool = pool.filter(x => x !== v);
      const wk = v.month != null ? (wks.includes(3) ? 3 : wks[wks.length - 1]) : pick(S, wks); wks.splice(wks.indexOf(wk), 1);
      S.offers.push({ v: v.id, wk, pay: Math.round(v.pay * range(S, .85, 1.25) * (S.gear.urus ? 1.2 : 1) * (S.fl.label ? .85 : 1) / 10) * 10 });
    }
    E.rivalOffer(S); S.offers.sort((a, b) => a.wk - b.wk);
  };
  E.accept = (S, i) => { const o = S.offers[i]; if (S.book[o.wk]) S.offers.forEach(x => { if (x !== o && x.wk === o.wk) x.on = false; }); o.on = !o.on; if (o.on) { S.book[o.wk] = o; S.plan[o.wk] = 'gig'; } else { delete S.book[o.wk]; S.plan[o.wk] = null; } };
  E.setAct = (S, w, a) => { if (S.book[w]) return false; S.plan[w] = S.plan[w] === a ? null : a; return true; };

  /* The show. perf: { acc: 0..1 how well it was played, crowd: points from the moments, auto } */
  E.gigResult = (S, setIds, perf) => {
    const o = S.now.o, v = E.venue(o.v), set = setIds.map(id => S.songs.find(s => s.id === id) || E.cover());
    const ready = E.ready(S, set), need = E.need(S, v);
    const base0 = clamp(47 + (ready - need) * 1.35, 5, 100);
    const taste = avg(set.map(s => s.cover ? 0 : E.taste(v, s.g)));
    const known = avg(set.map(s => s.rel != null ? 1 : s.cover ? .1 : .45));
    /* a prepared band carries the night, but not if the songs fall apart on stage */
    let score = base0 * .5 * (.4 + .6 * Math.min(1, perf.acc / .6)) + perf.acc * 100 * .46 + perf.crowd * .55 + known * 5 + S.hype * .6 + (S.gear.fest ? 3 : 0) + (perk(S, 'wild') ? 3 : 0) + (S.gear.lampu ? 3 : 0) + (taste > 0 ? taste * 6 : taste * 8) - 1;
    score = Math.round(clamp(score, 3, 100)); S.hype = 0;
    const stars = score >= 86 ? 5 : score >= 71 ? 4 : score >= 55 ? 3 : score >= 38 ? 2 : 1;
    const turn = clamp(.55 + S.fans / (R.KEYS[Math.min(v.tier, 5)].fans) * .5, .55, 1);
    const crowd = v.key ? v.crowd : Math.round(v.crowd * turn);
    const back = T(S) > v.tier ? .5 : 1;
    let fans = grow(S, Math.round((crowd * .5 + base(S) * .035) * (score / 70) ** 1.7 * back * (set.some(s => s.cover) ? .75 : 1)));
    if (stars === 1) fans = -Math.round(S.fans * .03);
    S.fans = Math.max(0, S.fans + fans);
    const spend = E.gigCost(S, v), share = Math.round(o.pay * [0, .25, .5][S.share]);
    const merch = S.gear.baju ? Math.round(crowd * [0, 1.1, .8, .32, .27, .3, .1, .3][v.tier] * score / 70 / 10) * 10 : 0;
    const net = o.pay - spend - share + merch; S.rm += net; S.stat.earned += Math.max(0, net);
    const en = -Math.round([0, 9, 11, 13, 15, 17, 8, 17][v.tier] * (S.gear.sihat ? .5 : 1) * (S.gear.van && v.tier < 4 ? .75 : 1)); S.en = clamp(S.en + en);
    const md = [-9, -4, 2, 6, 9][stars - 1] + [-2, 0, 2][S.share]; S.members.forEach(m => { m.mood = clamp(m.mood + md); m.skill = clamp(m.skill + .5); });
    S.voc = clamp(S.voc + .8); S.tight = clamp(S.tight + 1.5); set.forEach(s => { if (!s.cover) { s.p = clamp(s.p + 6); s.n++; } });
    S.gigs++; if (stars >= 3 && !v.key && v.tier === S.tier && !v.tour) S.tg = (S.tg || 0) + 1; S.stat.stars += stars; S.stat.best = Math.max(S.stat.best, score); if (stars === 1) S.stat.down++;
    const list = R.COMMENTS[stars >= 4 ? 'good' : stars === 3 ? 'ok' : 'bad'], com = []; while (com.length < 3) { const x = pick(S, list); if (!com.includes(x)) com.push(x); }
    let won = null; if (v.key) won = stars >= E.pass(v);
    if (stars >= 4 && rnd(S) < .35) S.ilham.push({ t: pick(S, ['malam', 'mimpi', 'kawan']), p: 2 });
    if (stars <= 2) S.ilham.push({ t: pick(S, ['marah', 'kawan', 'mimpi']), p: stars === 1 ? 3 : 2 });
    while (S.ilham.length > 8) S.ilham.shift();
    S.shows.push({ v: v.id, m: S.m, st: stars, sc: score, c: crowd, a: Math.floor(rnd(S) * 1e6) }); if (S.shows.length > 60) S.shows.shift();
    return S.now = { k: 'result', v: v.id, score, stars, fans, crowd, pay: o.pay, spend, share, merch, net, en, md, com, won, ready, need, acc: perf.acc, taste, idea: stars <= 2, ...E.afterGig(S, o, v, set, stars, score, perf) };
  };
  E.autoAcc = (S, set) => clamp(.54 + (E.ready(S, set) - NEED[S.tier]) / 180, .3, .64);
  E.NEED = NEED; E.SCALE = SCALE;
  E.pass = v => v.tier === 6 ? 1 : v.tier >= 4 ? 4 : 3; /* stars needed at a deciding gig */

  /* ---------- the month ---------- */
  const act = (S, a) => {
    const r = { a, fx: [] }, f = s => r.fx.push(...E.fx(S, s));
    const teach = perk(S, 'teach') ? 1.4 : 1;
    switch (a) {
      case 'kerja': { const p = [0, 390, 420, 480, 900, 1600][T(S)]; f(`rm+${p} en-9 fam+1`); S.stat.earned += p; S.stat.shift = (S.stat.shift || 0) + 1; break; }
      case 'latih': {
        const c = S.gear.bilik ? 0 : 70; if (c) f(`rm-${c}`);
        const k = (perk(S, 'tight') ? 1.25 : 1) * (S.gear.bilik ? 1.25 : 1) * (S.en < 25 ? .5 : 1) * (.6 + mood(S) / 170);
        const g = (5.6 - S.tight * .043) * k; S.tight = clamp(S.tight + g); r.fx.push(['tight', Math.max(1, Math.round(g))]);
        S.songs.forEach(s => s.p = clamp(s.p + (S.songs.length > 5 ? 11 : 16) * k)); S.members.forEach(m => m.skill = clamp(m.skill + 1.15 * teach * (1 - m.skill / 115))); S.voc = clamp(S.voc + 1.3 * teach * (1 - S.voc / 115));
        f(`en-7 mood${S.en < 30 ? '-5' : '-1'}`); if (rnd(S) < .16) f('il:kawan:1'); break;
      }
      case 'promo': {
        const q = S.songs.length ? Math.max(...S.songs.map(s => s.q)) : 28; const g = grow(S, Math.round((REACH[T(S)] * .2 + base(S) * .02) * (q / 50) * range(S, .6, 1.5) * (rnd(S) < .08 ? 3 : 1)));
        S.fans += g; r.fx.push(['fans', g]); E.warm(S, 5); f(`en-7 rm+${T(S) === 1 ? 25 + Math.floor(rnd(S) * 40) : 0}`); if (rnd(S) < .22) f(`il:${pick(S, ['malam', 'marah'])}:1`); break;
      }
      case 'lepak': f(`mood+${9 + Math.floor(rnd(S) * 4)} en+5 rm-45`); if (rnd(S) < .5) f(`il:${pick(S, ['kawan', 'malam', 'kawan', 'marah'])}:${rnd(S) < .3 ? 2 : 1}`); break;
      case 'rumah': f(`fam+${13 + Math.floor(rnd(S) * 4)} en+12`); if (rnd(S) < .55) f(`il:rumah:${rnd(S) < .35 ? 2 : 1}`); break;
      case 'rehat': f('en+27'); if (rnd(S) < .2) f('il:mimpi:1'); break;
    }
    return r;
  };

  const chooseEvent = S => {
    const ok = R.EVENTS.filter(e => {
      const last = S.seen[e.id]; if (last != null && !(e.every && S.m - last >= 11) && !(S.era && !e.story && S.m - last >= 30)) return false;
      try { return !e.when || e.when(S); } catch { return false; }
    });
    const st = ok.filter(e => e.story); if (st.length && S.lastStory !== S.m) { S.lastStory = S.m; return pick(S, st); }
    const reg = ok.filter(e => !e.story); if (!reg.length) return null;
    let sum = reg.reduce((a, e) => a + e.w, 0), x = rnd(S) * sum; for (const e of reg) if ((x -= e.w) <= 0) return e; return reg[0];
  };

  E.startMonth = S => {
    S.plan = [null, null, null, null]; S.book = {}; S.wk = -1; S.did = []; S.start = { rm: S.rm, fans: S.fans, en: S.en, fam: S.fam, mood: mood(S), tight: S.tight };
    S.mst = { g: 0, b: 0, str: 0, q: 0 }; offers(S); E.dare(S); S.now = { k: 'plan' };
  };
  E.repeat = S => { if (S.last) S.last.forEach((a, i) => { if (!S.book[i] && a !== 'gig') S.plan[i] = a; }); };
  E.go = S => {
    S.last = [...S.plan]; const w = rnd(S); S.queue = [];
    const evWeeks = w < .62 ? [Math.floor(rnd(S) * 4)] : w < .84 ? [Math.floor(rnd(S) * 2), 2 + Math.floor(rnd(S) * 2)] : [];
    if (S.m === 0 && !evWeeks.length) evWeeks.push(1);
    if (R.EVENTS.some(e => e.story && S.seen[e.id] == null && e.when(S)) && !evWeeks.length) evWeeks.push(1);
    for (let i = 0; i < 4; i++) { S.queue.push(['act', i]); if (evWeeks.includes(i)) S.queue.push(['ev']); }
    S.queue.push(['end']); return E.next(S);
  };

  /* move on to the next thing; returns S.now */
  E.next = S => {
    const n = S.now;
    if (n.k === 'intro') { if (n.i < R.INTRO.length - 1) return S.now = { k: 'intro', i: n.i + 1 }; return S.now = { k: 'recruit', first: 1 }; }
    if (n.k === 'recruit') { S.join = null; if (n.first) { E.startMonth(S); return S.now; } S.now = { k: '' }; if (n.plan) return S.now = { k: 'plan' }; }
    if (n.k === 'result' && n.won != null) {
      const v = E.venue(n.v);
      if (n.won) { if (v.tier === 6) return S.era ? E.world(S) : E.finish(S, 'legenda'); if (v.tier === S.tier) return E.levelUp(S); }
      else { S.keyWait = S.m + 2; S.stat.down++; }
    }
    if (E.LATER.includes(n.k)) return E.later(S);
    if (n.k === 'levelup' && S.queue.length === 0) S.queue = [['end']];
    if (S.fl.solo) return E.finish(S, 'solo');
    const q = S.queue.shift(); if (!q) { E.startMonth(S); return S.now; }
    if (q[0] === 'act') {
      const i = q[1], a = S.plan[i]; S.wk = i;
      if (S.ill > 0) { S.ill--; if (!S.book[i]) { S.did.push({ a: 'rehat' }); S.en = clamp(S.en + 16); return S.now = { k: 'week', i, a: 'rehat', fx: [['en', 16]], ill: 1 }; } }
      if (a === 'gig') return S.now = { k: 'gig', i, o: S.book[i] };
      if (a === 'tulis') return S.now = { k: 'write', i };
      if (a === 'rakam') { if (S.songs.some(s => s.rel == null)) return S.now = { k: 'record', i }; return S.now = { k: 'week', i, ...act(S, 'latih') }; }
      const r = act(S, a || 'rehat'); S.did.push(r); return S.now = { k: 'week', i, ...r };
    }
    if (q[0] === 'ev') { const e = chooseEvent(S); if (!e) return E.next(S); S.seen[e.id] = S.m; const low = e.low ? S.members.reduce((a, m) => m.mood < a.mood ? m : a) : null; return S.now = { k: 'event', id: e.id, vars: E.vars(S, low) }; }
    if (q[0] === 'end') return endMonth(S);
    return S.now;
  };

  const roll = (S, p) => {
    const x = p === 'mood' ? .15 + mood(S) / 110 : p === 'skill' ? .1 + skill(S) / 95 : p === 'tight' ? .2 + S.tight / 95 : p === 'vokal' ? .15 + S.voc / 90 : p === 'fans' ? .3 + Math.min(.6, S.fans / R.KEYS[T(S)].fans * .55) : p;
    return rnd(S) < clamp(x, .05, .96);
  };
  E.roll = roll;
  E.choose = (S, i) => {
    const e = R.EVENTS.find(x => x.id === S.now.id), c = e.c[i], v = S.now.vars; let fx, t, good = null;
    if (c.length >= 6) { good = roll(S, c[1]); fx = good ? c[2] : c[4]; t = good ? c[3] : c[5]; } else { fx = c[1]; t = c[2]; }
    const out = E.fx(S, fx);
    return S.now = { k: 'outcome', id: e.id, i, t, fx: out, good, vars: v };
  };

  const endMonth = S => {
    const T0 = T(S), rows = [];
    const live = LIVING[T0] + (S.fam < 20 ? 250 : 0); S.rm -= live; rows.push(['live', -live]);
    if (S.gear.urus) { const c = Math.round(SCALE[T0] * .6); S.rm -= c; rows.push(['mgr', -c]); }
    if (S.era && T0 >= 5) { const c = 150000; S.rm -= c; rows.push(['crew', -c]); }
    let str = 0, buzz = 0; for (const s of released(S)) { if (s.buzz) { buzz += s.buzz; s.buzz = s.buzz * .5 < 3 ? 0 : s.buzz * .5; } str += s.q; }
    const stream = Math.round(Math.min(S.fans, 4e7) ** .82 * Math.min(14, released(S).length) * .011 * (S.fl.label ? .5 : 1)); if (stream) { S.rm += stream; S.stat.earned += stream; rows.push(['stream', stream]); }
    S.fans += Math.round(buzz);
    const busy = S.plan.some(a => a === 'gig' || a === 'promo') || buzz > S.fans * .01; if (!busy) S.fans = Math.round(S.fans * .955);
    const calm = perk(S, 'calm') ? .5 : 1;
    S.members.forEach(m => { let d = 4.4 + (perk(S, 'ego') && m.id !== 'haziq' ? 1.2 : 0) + (S.share === 0 ? 1.5 : S.share === 2 ? -1 : 0); if (!S.plan.includes('gig') && S.m > 2) d += .8; m.mood = clamp(m.mood - d * calm); });
    S.fam = clamp(S.fam - (S.tier >= 4 ? 4 : 3)); S.en = clamp(S.en + 6); S.tight = clamp(S.tight - (S.plan.includes('latih') || S.plan.includes('gig') ? 1.2 : 4)); S.songs.forEach(s => s.p = clamp(s.p - 2));
    const out = { k: 'month', rows, d: { rm: S.rm - S.start.rm, fans: S.fans - S.start.fans, en: S.en - S.start.en, fam: S.fam - S.start.fam, mood: mood(S) - S.start.mood, tight: S.tight - S.start.tight }, notes: [], m: S.m };
    /* money trouble: never a dead end */
    if (S.rm < 0 && S.tier <= 2) { if (S.gear.gitar && !S.fl.gadai) { delete S.gear.gitar; S.rm += 700; S.fl.gadai = S.m; out.notes.push('gadai'); S.stat.down++; } else { S.rm = Math.max(S.rm, 0) + 150; S.fam = clamp(S.fam - 9); out.notes.push('pinjam'); S.stat.down++; } }
    else if (S.rm < 0) { S.rm = Math.round(SCALE[T0] * .5); S.members.forEach(m => m.mood = clamp(m.mood - 10)); S.fans = Math.round(S.fans * .95); out.notes.push('hutang'); S.stat.down++; }
    /* running on empty; old collapses are forgiven in time */
    if (S.sick && S.m % 9 === 8 && S.en > 25) S.sick--;
    if (S.en < 9) { S.sick++; if (S.sick >= 3) { S.m++; return E.finish(S, 'rehat'); } S.en = 46; S.ill = 2; S.fam = clamp(S.fam + 4); S.rm -= 90; out.notes.push('sakit'); S.stat.down++; }
    /* someone has had enough */
    for (const m of [...S.members]) { if (m.mood < 16) m.low++; else m.low = 0; if (m.low >= 2) { E.leave(S, m.id); S.ilham.push({ t: 'kawan', p: 3 }); out.notes.push('quit:' + m.id); } }
    if (S.fam < 15) out.notes.push('jauh');
    if (S.gear.sekolah) { S.fam = clamp(S.fam + 4); S.ilham.push({ t: pick(S, Object.keys(R.THEMES)), p: 2 }); while (S.ilham.length > 8) S.ilham.shift(); }
    E.monthly(S, out);
    S.fans = Math.max(0, S.fans); S.log.push([S.fans, Math.round(S.rm)]); S.m++; S.tm++; if (S.log.length > 60) S.log.shift();
    if (S.tier === 1 && S.tm === 2 && !S.gigs) out.notes.push('gig');
    if (!S.members.length) return S.now = { ...out, over: 'bubar' };
    if (S.m >= END && S.tier < 6 && !S.era) out.over = E.timeEnd(S);
    return S.now = out;
  };
  /* after the month summary */
  E.afterMonth = S => {
    const n = S.now; if (n.over) return E.finish(S, n.over);
    return E.later(S);
  };
  E.newMonth = S => {
    const need = E.canJoin(S); const gap = ['drum', 'bass', 'git'].some(r => !role(S, r) && need.some(id => R.CAST[id].role === r));
    if (gap) return S.now = { k: 'recruit' };
    if (S.tier >= 2 && !role(S, 'key') && need.some(id => R.CAST[id].role === 'key') && !S.fl.askkey) { S.fl.askkey = 1; return S.now = { k: 'recruit', opt: 1 }; }
    E.startMonth(S); return S.now;
  };
  E.levelUp = S => { S.tier++; S.tm = 0; S.tg = 0; S.keyWait = S.m + 1; S.members.forEach(m => m.mood = clamp(m.mood + 6)); return S.now = { k: 'levelup', tier: S.tier }; };
  E.timeEnd = S => {
    const rel = released(S), q = avg(rel.map(s => s.q));
    if (S.tier >= 5) return 'dunia'; if (S.tier === 4) return S.shows.filter(x => E.venue(x.v).tier === 4).length >= 3 ? 'dunia' : 'wira';
    if (S.tier === 3) return 'wira'; if (rel.length >= 5 && q >= 62) return 'kultus'; return 'minggu';
  };
  E.finish = (S, id) => {
    /* the very top only counts as Legend with your people beside you */
    if (id === 'legenda' && (S.fam < 35 || mood(S) < 35 || (S.gone || []).length >= 2 || S.members.length < 3)) id = 'bintang';
    const after = [];
    for (const m of S.members) after.push([m.id, id === 'solo' || id === 'bubar' ? 'gone' : m.mood >= 48 ? 'good' : 'ok']);
    for (const g of S.gone || []) after.push([g, 'gone']);
    after.push(['fam', S.fam >= 60 ? 'good' : S.fam >= 30 ? 'ok' : 'gone']);
    if (S.fl.dila) after.push(['dila', S.fl.putus || S.love < 14 ? 'gone' : S.love >= 50 && S.fl.restu ? 'good' : 'ok']);
    S.over = id; return S.now = { k: 'ending', id, after };
  };
  /* before northfield is won there is still a homecoming: tier 6 */
  E.buy = (S, id) => { const g = R.GEAR[id]; if (S.gear[id] || T(S) < g.tier || g.era && !S.era || S.rm < g.rm) return false; S.rm -= g.rm; S.gear[id] = 1; return true; };

  /* anything a save might be missing */
  E.fix = S => { if (!S || S.v !== 1 || !S.now || !Array.isArray(S.members)) return null; S.said ||= {}; S.queue ||= []; S.did ||= []; S.gone ||= []; S.gear ||= {}; S.stat ||= { best: 0, stars: 0, earned: 0, down: 0 }; S.uid ||= Math.floor(Math.random() * 1e9); E.rival(S); return S; };
})(globalThis.R = globalThis.R || {});
