/* Road to be Legend: the rules. No drawing here, so the whole game can be played by a script.
   S is one saved game. S.now is what the player must deal with next; the screens only show it. */
((R) => {
  const clamp = (x, a = 0, b = 100) => Math.max(a, Math.min(b, x));
  const END = 48; /* months: age 21 to 25 */
  const SCALE = [0, 100, 260, 1300, 5200, 17000]; /* "$" effects by level */
  const REACH = [0, 130, 1200, 7500, 48000, 230000]; /* listeners a release can reach, by level */
  const LIVING = [0, 1040, 1160, 2200, 11000, 38000]; /* a month of food, petrol and rent. A quarter goes out every week */
  /* a turn is one week of seven days. An evening after work is 1 part, a free day is 2. The day job pays for each weekday */
  const WAGE = [0, 60, 62, 68, 90, 130], BUSK = [0, 20, 26, 40, 70, 120], K = .045, WEEK = 7;
  const SONG = 5, TAKE = 2; /* evenings in one new song, and in one recording. A free day counts as two */
  const REL = .6; /* songs come faster than they used to, so each one teaches a little less and brings fewer new fans */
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
    gear: {}, share: 1, fl: {}, seen: {}, said: {}, queue: [], wv: 2, draft: null, rec: null, run: 0, w: 0, plan: Array(WEEK).fill(null), work: [1, 1, 1, 1, 1], gs: {}, gd: { b: 'cek', a: 'fan' }, wip: 0, take: 0, wl: [], wi: [], pay: 0, mc: {}, mev: 0, mb: { live: 0, pay: 0 }, last: null, offers: [], shows: [], gigs: 0, sick: 0, keyWait: 0, log: [], now: { k: 'intro', i: 0 }, sid: 1, stat: { best: 0, stars: 0, earned: 0, down: 0 }, uid: Math.floor(Math.random() * 1e9),
  });

  E.join = (S, id) => {
    const c = R.CAST[id], sk = c.extra ? Math.round(clamp(Math.max(c.skill, skill(S) - 10))) : c.skill;
    S.members.push({ id, mood: 68, skill: sk, m: S.m, low: 0 });
    S.tight = Math.max(4, S.tight - (S.members.length > 3 ? 6 : 0));
  };
  E.leave = (S, id) => { const i = S.members.findIndex(m => m.id === id); if (i < 0) return; S.members.splice(i, 1); (S.gone ||= []).push(id); S.tight = Math.round(S.tight * (R.CAST[id].extra ? .88 : .72)); S.stat.down++; };
  E.canJoin = S => Object.keys(R.CAST).filter(id => !mem(S, id) && !role(S, R.CAST[id].role) && !(S.gone || []).includes(id) && ((R.CAST[id].role !== 'key' && !R.CAST[id].extra) || S.tier >= 2));
  /* a band is complete with four or five. Everybody after that is extra: they cost a share, and they bring something */
  const extras = S => S.members.filter(m => R.CAST[m.id].extra).length; E.extras = extras; E.EXTRA = .07;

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
        case 'voc': S.voc = clamp(S.voc + v); break;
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
  /* the first evening: pick what it is about and how it sounds. The song itself comes when the work is done */
  E.start = (S, { il = -1, genre, title }) => {
    const idea = il >= 0 ? S.ilham.splice(il, 1)[0] : { t: pick(S, Object.keys(R.THEMES)), p: 0 };
    const t = (title || '').trim() || pick(S, E.titles(S, idea.t).length ? E.titles(S, idea.t) : R.THEMES[idea.t].titles);
    S.draft = { t: t.slice(0, 30), th: idea.t, p: idea.p, g: genre }; const i = S.now.i;
    return S.wip >= SONG ? finish(S, i) : dayDone(S, i);
  };
  const finish = (S, i) => { const s = compose(S, S.draft); S.wip = Math.max(0, S.wip - SONG); S.draft = null; return S.now = { k: 'wrote', id: s.id, i }; };
  const compose = (S, o) => {
    const fit = R.GENRES[o.g].fit[o.th];
    let q = 9 + S.lirik * .5 + skill(S) * .18 + [0, 5, 10, 16][o.p] + fit * .85 + range(S, -5, 6) + S.tight * .06 + (perk(S, 'roots') ? 5 : 0);
    q = Math.round(clamp(q, 12, 99));
    const s = { id: S.sid++, t: o.t, th: o.th, g: o.g, q, fit, p: 12, rel: null, seed: Math.floor(rnd(S) * 1e9), n: 0 };
    S.songs.push(s); if (S.mst) S.mst.q = Math.max(S.mst.q, q);
    S.lirik = clamp(S.lirik + REL * ((S.lirik < 40 ? 3.4 : S.lirik < 65 ? 2.5 : 1.4) + (S.focus === 'lirik' ? .8 : 0)));
    return s;
  };
  E.recCost = S => cost(S, Math.round([0, 320, 650, 2600, 11000, 32000][T(S)] * (perk(S, 'produce') ? .5 : 1)));
  E.unrel = S => S.songs.filter(s => s.rel == null);
  /* the first evening in the studio: pick the song and pay. It goes out when the last take is done */
  E.book = (S, id) => { const c = E.recCost(S), i = S.now.i; S.rm -= c; S.rec = { id, c }; return S.take >= TAKE ? release(S, i) : dayDone(S, i); };
  const release = (S, i) => {
    const { id, c } = S.rec, s = S.songs.find(x => x.id === id); S.rec = null; S.take = 0;
    s.rel = S.m; if (perk(S, 'produce')) s.q = clamp(s.q + 4, 0, 99); s.p = clamp(s.p + 12);
    const luck = range(S, .7, 1.35) * (rnd(S) < .07 ? 2.4 : 1);
    const gain = grow(S, Math.round(REL * (REACH[T(S)] * 1.15 + base(S) * .1) * (s.q / 58) ** 2 * luck * (S.gear.video ? 1.4 : 1)));
    s.buzz = gain * .55; S.fans += gain; E.heat(S, s, luck);
    return S.now = { k: 'recorded', id, cost: c, gain, luck, i };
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
  /* a horn in ska, hand drums in joget: the right extra player lifts the right song a little */
  const SUIT = { tr: 'ska reggae', sax: 'ska reggae balada indie kapak', perc: 'irama joget reggae ska' };
  E.suits = (S, g) => S.members.reduce((a, m) => a + ((SUIT[R.CAST[m.id].role] || '').split(' ').includes(g) ? 1.5 : 0), 0);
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
  /* gigs are on Saturdays (day 5) and Sundays (day 6). The month's posters are all up from the start; from is the first week still to plan */
  const offers = (S, from = 0) => {
    S.offers = from ? S.offers.filter(o => o.on || o.wk < from) : []; if (from > 3) return;
    const sort = () => S.offers.sort((a, b) => a.wk - b.wk || a.d - b.d), free = () => { const a = []; for (let w = from; w < 4; w++) for (const d of [5, 6]) if (!S.offers.some(o => o.wk === w && o.d === d)) a.push([w, d]); return a; };
    const put = (v, pay, at) => { const f = free(), q = f.find(x => at && x[0] === at[0] && x[1] === at[1]) || f[0]; if (!q) return null; const o = { v, wk: q[0], d: q[1], pay }; S.offers.push(o); return o; };
    if (S.tier === 6) { put('pulang', 0, [from, 5]); return; }
    E.keyOffer(S, from); S.offers.forEach(o => o.d ??= 5);
    if (E.tourOffers(S, 0, from)) { sort(); return; }
    const lv = S.tier === 7 ? 5 : S.tier; let pool = R.VENUES.filter(v => !v.key && !v.tour && (v.tier === lv || (v.tier === lv - 1 && rnd(S) < .3)) && (v.month == null || v.month === S.m % 12));
    const n = Math.round((2 + (S.gear.urus ? 1 : 0) + (rnd(S) < .35 ? 1 : 0)) * (4 - from) / 4), must = pool.find(v => v.month != null);
    for (let i = 0; i < n && pool.length && free().length; i++) {
      const v = i === 0 && must ? must : pick(S, pool); pool = pool.filter(x => x !== v);
      put(v.id, Math.round(v.pay * range(S, .85, 1.25) * (S.gear.urus ? 1.2 : 1) * (S.fl.label ? .85 : 1) / 10) * 10, v.month != null ? [3, 6] : pick(S, free()));
    }
    E.rivalOffer(S); sort();
  };
  /* the deciding gig is a poster of its own, late in the month, so there is time to get ready */
E.keyOffer = (S, w) => { if (S.tier < 6 && w < 4 && E.keyOpen(S)) S.offers.push({ v: 'key' + S.tier, wk: 3, d: 6, pay: E.venue('key' + S.tier).pay }); };
  E.gigOn = (S, d, w = S.w) => S.offers.find(o => o.on && o.wk === w && o.d === d);
  const slot = (S, d) => S.gs[d] ||= { ...S.gd };
  E.accept = (S, i) => { const o = S.offers[i]; if (!o || o.wk < S.w) return false; if (!o.on) S.offers.forEach(x => { if (x !== o && x.wk === o.wk && x.d === o.d) x.on = false; }); o.on = !o.on; if (o.wk === S.w) { S.plan[o.d] = o.on ? 'gig' : null; if (o.on) slot(S, o.d); } return true; };
  E.setAct = (S, d, a) => { if (S.plan[d] === 'gig') return false; S.plan[d] = a; return true; };
  /* the hours before a show and after it: k is 'b' or 'a' */
  E.setSlot = (S, d, k, a) => { slot(S, d)[k] = a; S.gd[k] = a; };
  E.setWork = (S, d) => { S.work[d] = S.work[d] ? 0 : 1; };
  /* how many parts a day holds */
  E.parts = (S, d) => d > 4 ? 2 : S.work[d] ? 1 : 2;
  E.SONG = SONG; E.TAKE = TAKE; E.wage = S => WAGE[T(S)]; E.living = S => Math.round((LIVING[T(S)] + (S.fam < 20 ? 250 : 0)) / 4);

  /* The show. perf: { acc: 0..1 how well it was played, crowd: points from the moments, auto } */
  E.gigResult = (S, setIds, perf) => {
    const o = S.now.o, v = E.venue(o.v), set = setIds.map(id => S.songs.find(s => s.id === id) || E.cover());
    const ready = E.ready(S, set), need = E.need(S, v);
    const base0 = clamp(47 + (ready - need) * 1.35, 5, 100);
    const taste = avg(set.map(s => s.cover ? 0 : E.taste(v, s.g)));
    const known = avg(set.map(s => s.rel != null ? 1 : s.cover ? .1 : .45));
    /* a prepared band carries the night, but not if the songs fall apart on stage */
    let score = base0 * .5 * (.4 + .6 * Math.min(1, perf.acc / .6)) + perf.acc * 100 * .46 + perf.crowd * .55 + known * 5 + S.hype * .6 + (S.gear.fest ? 3 : 0) + (perk(S, 'wild') ? 3 : 0) + (S.gear.lampu ? 3 : 0) + (taste > 0 ? taste * 6 : taste * 8) + Math.min(3, avg(set.map(s => E.suits(S, s.g)))) - 1 + (S.gb === 'cek' ? 3 : 0);
    score = Math.round(clamp(score, 3, 100)); S.hype = 0;
    const stars = score >= 86 ? 5 : score >= 71 ? 4 : score >= 55 ? 3 : score >= 38 ? 2 : 1;
    const turn = clamp(.55 + S.fans / (R.KEYS[Math.min(v.tier, 5)].fans) * .5, .55, 1);
    const crowd = v.key ? v.crowd : Math.round(v.crowd * turn);
    const back = T(S) > v.tier ? .5 : 1;
    let fans = grow(S, Math.round((crowd * .5 + base(S) * .035) * (score / 70) ** 1.7 * back * (set.some(s => s.cover) ? .75 : 1)));
    if (perk(S, 'party') && stars > 2) fans = Math.round(fans * 1.1); if (S.gb === 'promo') fans = Math.round(fans * 1.15); S.gb = null;
    if (stars === 1) fans = -Math.round(S.fans * .03);
    S.fans = Math.max(0, S.fans + fans);
    const spend = E.gigCost(S, v), cut = Math.round(o.pay * E.EXTRA * extras(S)), share = cut + Math.round(o.pay * [0, .25, .5][S.share]);
    const merch = S.gear.baju ? Math.round(crowd * [0, 1.1, .8, .32, .27, .3, .1, .3][v.tier] * score / 70 / 10) * 10 : 0;
    const net = o.pay - spend - share + merch; S.rm += net; S.stat.earned += Math.max(0, net);
    const en = -Math.round([0, 9, 11, 13, 15, 17, 8, 17][v.tier] * (S.gear.sihat ? .5 : 1) * (S.gear.van && v.tier < 4 ? .75 : 1)); S.en = clamp(S.en + en);
    const md = [-9, -4, 2, 6, 9][stars - 1] * (stars < 3 && perk(S, 'veteran') ? .5 : 1) + [-2, 0, 2][S.share]; S.members.forEach(m => { m.mood = clamp(m.mood + md); m.skill = clamp(m.skill + .5); });
    S.voc = clamp(S.voc + .8); S.tight = clamp(S.tight + 1.5); set.forEach(s => { if (!s.cover) { s.p = clamp(s.p + 6); s.n++; } });
    S.gigs++; if (stars >= 3 && !v.key && v.tier === S.tier && !v.tour) S.tg = (S.tg || 0) + 1; S.stat.stars += stars; S.stat.best = Math.max(S.stat.best, score); if (stars === 1) S.stat.down++;
    const list = R.COMMENTS[stars >= 4 ? 'good' : stars === 3 ? 'ok' : 'bad'], com = []; while (com.length < 3) { const x = pick(S, list); if (!com.includes(x)) com.push(x); }
    let won = null; if (v.key) won = stars >= E.pass(v);
    if (stars >= 4 && rnd(S) < .35) S.ilham.push({ t: pick(S, ['malam', 'mimpi', 'kawan']), p: 2 });
    if (stars <= 2) S.ilham.push({ t: pick(S, ['marah', 'kawan', 'mimpi']), p: stars === 1 ? 3 : 2 });
    while (S.ilham.length > 8) S.ilham.shift();
    S.shows.push({ v: v.id, m: S.m, st: stars, sc: score, c: crowd, a: Math.floor(rnd(S) * 1e6) }); if (S.shows.length > 60) S.shows.shift();
    { const r = [...(S.wl || [])].reverse().find(x => x.gig); if (r) { r.st = stars; r.fans = fans; r.rm = net; } }
    S.lg = { v: v.id, fans, crowd, stars, score, merch, pay: o.pay };
    return S.now = { k: 'result', v: v.id, score, stars, fans, crowd, pay: o.pay, spend, share, merch, net, en, md, com, won, ready, need, acc: perf.acc, taste, idea: stars <= 2, ...E.afterGig(S, o, v, set, stars, score, perf) };
  };
  E.autoAcc = (S, set) => clamp(.54 + (E.ready(S, set) - NEED[S.tier]) / 180, .3, .64);
  E.NEED = NEED; E.SCALE = SCALE;
  E.pass = v => v.tier === 6 ? 1 : v.tier >= 4 ? 4 : 3; /* stars needed at a deciding gig */

  /* ---------- the week ---------- */
  /* one day's activity. n is its parts: 1 for an evening, 2 for a free day */
  E.reOffer = S => offers(S, S.w + 1);
  const act = (S, a, n) => {
    const k = K * n, teach = perk(S, 'teach') ? 1.4 : 1, en = v => { S.en = clamp(S.en + v * k); }, rm = v => { v = Math.round(v); S.rm += v; return v; }, mo = v => S.members.forEach(m => m.mood = clamp(m.mood + v * k)), idea = (p, t, q = 1) => { if (rnd(S) < p * k * 1.25) E.fx(S, `il:${t}:${q}`), (S.wi ||= []).push([t, q]); };
    S.mc[a] = (S.mc[a] || 0) + n;
    switch (a) {
      case 'latih': {
        if (!S.gear.bilik) rm(-6 * n);
        const q = (perk(S, 'tight') ? 1.25 : 1) * (S.gear.bilik ? 1.25 : 1) * (S.en < 25 ? .5 : 1) * (.6 + mood(S) / 170) * k;
        S.tight = clamp(S.tight + (5.6 - S.tight * .043) * q); S.songs.forEach(s => s.p = clamp(s.p + (S.songs.length > 5 ? 11 : 16) * q)); S.members.forEach(m => m.skill = clamp(m.skill + 1.15 * teach * (1 - m.skill / 115) * k)); S.voc = clamp(S.voc + 1.3 * teach * (1 - S.voc / 115) * k);
        en(-7); mo(S.en < 30 ? -5 : -1); idea(.16, 'kawan'); break;
      }
      case 'tulis': S.wip += n; en(-4); idea(.1, 'mimpi'); break;
      case 'rakam': S.take += n; en(-6); break;
      case 'promo': {
        const q = S.songs.length ? Math.max(...S.songs.map(s => s.q)) : 28; S.fans += grow(S, Math.round((REACH[T(S)] * .2 + base(S) * .02) * (q / 50) * range(S, .6, 1.5) * (rnd(S) < .08 ? 3 : 1) * k * 1.1));
        E.warm(S, 5 * k); en(-7); idea(.22, pick(S, ['malam', 'marah'])); break;
      }
      case 'busk': S.stat.earned += rm(BUSK[T(S)] * n * range(S, .6, 1.4) * (.7 + S.voc / 130)); S.fans += grow(S, Math.round((REACH[T(S)] * .08 + base(S) * .006) * range(S, .6, 1.5) * k)); S.voc = clamp(S.voc + 1.1 * (1 - S.voc / 115) * k); en(-9); idea(.3, pick(S, ['malam', 'kawan', 'mimpi'])); break;
      case 'lepak': mo(10.5); en(5); rm(-4 * n); idea(.5, pick(S, ['kawan', 'malam', 'kawan', 'marah']), rnd(S) < .3 ? 2 : 1); break;
      case 'rumah': S.fam = clamp(S.fam + 14.5 * k); en(12); idea(.55, 'rumah', rnd(S) < .35 ? 2 : 1); break;
      default: en(46); idea(.2, 'mimpi');
    }
  };
  const row = (S, d, o) => { S.wl.push({ d, ...o }); };
  const before = (S, d) => { const b = slot(S, d).b; S.gb = b; if (b === 'cek') S.en = clamp(S.en - 1); else if (b === 'promo') { S.en = clamp(S.en - 1.5); } else if (b === 'lepak') { S.hype += 3; S.members.forEach(m => m.mood = clamp(m.mood + 1.5)); S.rm -= 10; } else S.en = clamp(S.en + 4); };
  const afterShow = (S, d) => {
    const g = S.lg, a = slot(S, d).a, r = { a, fx: [] }; if (!g) return; S.lg = null;
    if (a === 'fan') { const x = grow(S, Math.round(Math.max(3, Math.abs(g.fans)) * (g.stars > 2 ? .13 : .3))); S.fans += x; S.en = clamp(S.en - 2); r.fx.push(['fans', x]); }
    else if (a === 'jual') { const x = Math.max(10, Math.round((S.gear.baju ? g.merch * .5 : E.venue(g.v).pay * .1 * g.score / 70) / 10) * 10); S.rm += x; S.stat.earned += x; S.en = clamp(S.en - 2); r.fx.push(['rm', x]); }
    else if (a === 'lepak') { S.members.forEach(m => m.mood = clamp(m.mood + 3)); S.rm -= 15; r.fx.push(['mood', 3]); }
    else { S.en = clamp(S.en + 5); S.fam = clamp(S.fam + 1.5); r.fx.push(['en', 5]); }
    row(S, d, { aft: a, fx: r.fx });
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

  const snap = S => ({ rm: S.rm, fans: S.fans, en: S.en, fam: S.fam, mood: mood(S), tight: S.tight });
  const diff = (S, a) => { const b = snap(S), o = {}; for (const k in b) o[k] = b[k] - a[k]; return o; };
  E.startMonth = S => { S.q = null; S.w = 0; S.mc = {}; S.mev = 0; S.mb = { live: 0, pay: 0 }; S.start = snap(S); S.mst = { g: 0, b: 0, str: 0, q: 0 }; offers(S); E.dare(S); E.startWeek(S); };
  E.startWeek = S => {
    S.plan = Array(WEEK).fill(null); S.run = 0; S.gs = {}; S.wk = -1; S.wl = []; S.wi = []; S.pay = 0; S.ws = snap(S); S.queue = [];
    for (const o of S.offers) if (o.on && o.wk === S.w) { S.plan[o.d] = 'gig'; slot(S, o.d); }
    if (S.ill > 0) S.plan = S.plan.map(a => a || 'rehat'); S.now = { k: 'plan' };
  };
  /* not today: the evening turns into a practice */
  E.skipRec = S => { const i = S.now.i, r = S.wl[S.wl.length - 1]; S.take = 0; S.en = clamp(S.en + 6 * K * (r.job ? 1 : 2)); act(S, 'latih', r.job ? 1 : 2); r.a = 'latih'; return dayDone(S, i); };
  /* why Record can't be used on day d: '' when it can, 'song' with nothing finished to record, 'money' when the studio costs too much */
  E.recNo = (S, d = WEEK) => {
    if (S.rec) return ''; let w = S.wip, pay = 0, song = !!E.unrel(S).length;
    for (let i = 0; i < d; i++) { if (S.plan[i] === 'tulis') w += E.parts(S, i); if (i < 5 && S.work[i] && i > S.wk) pay += WAGE[T(S)]; }
    return !song && w < SONG ? 'song' : S.rm + pay < E.recCost(S) ? 'money' : '';
  };
  E.repeat = S => { if (!S.last) return; S.last.forEach((a, i) => { if (S.plan[i] !== 'gig') S.plan[i] = a; }); };
  E.go = S => {
    S.plan = S.plan.map(a => a || 'rehat'); S.last = S.plan.map((a, i) => a === 'gig' ? S.last?.[i] || 'latih' : a);
    /* something happens in about one week out of three, and never more than twice a month */
    const due = S.lastStory !== S.m && R.EVENTS.some(e => e.story && S.seen[e.id] == null && e.when(S)), x = rnd(S), ev = S.mev < 2 && (due ? S.w === 3 || x < .45 : S.m === 0 && S.w === 1 && !S.mev || x < [.34, .34, .3, .3][S.w]) ? Math.floor(rnd(S) * 6) : -1;
    S.queue = []; for (let d = 0; d < WEEK; d++) { S.queue.push(['day', d]); if (S.plan[d] === 'gig') S.queue.push(['aft', d]); if (d === ev) S.queue.push(['ev']); }
    S.queue.push(['wend']); S.now = { k: 'go' }; return E.next(S);
  };

  /* ---------- quick weeks ---------- */
  /* fills the empty days of a week around one aim. Whoever is worn out is looked after first */
  E.AIMS = ['songs', 'tight', 'fans', 'care'];
  E.fill = (S, f) => {
    const n = [], add = (a, p) => { if (p > 0) n.push([a, p]); }, c = E.recCost(S), un = E.unrel(S).length || S.rec;
    if (S.en < 44) add('rehat', S.en < 30 ? 4 : 2); if (mood(S) < 46) add('lepak', 2); if (S.fam < 40) add('rumah', 2);
    if (f === 'songs') { if (un && (S.rec || S.rm > c * 1.25)) add('rakam', TAKE - S.take); else if (S.tier < 3 && S.rm < c * 1.25) add('busk', 2); if (S.draft || E.unrel(S).length < 3) add('tulis', SONG - S.wip); add('latih', 5); }
    else if (f === 'tight') { add('latih', 5); add('lepak', 1); add('latih', 1); }
    else if (f === 'fans') { add('promo', 3); add('busk', 2); add('latih', 2); }
    else { add('rehat', 2); add('rumah', 2); add('lepak', 2); add('latih', 1); }
    for (let d = 0; d < WEEK; d++) { if (S.plan[d]) continue; const q = n.find(x => x[1] > 0 && (x[0] !== 'rakam' || !E.recNo(S, d))); S.plan[d] = q ? q[0] : 'rehat'; if (q) q[1] -= E.parts(S, d); }
  };
  const low = S => [S.en < 25 && 'en', mood(S) < 32 && 'mood', S.fam < 25 && 'fam', S.rm < 90 && S.tier < 3 && 'rm'].filter(Boolean);
  const quickGo = S => { if (S.q.f === 'mine') { if (S.q.n || !S.plan.some(a => a && a !== 'gig')) E.repeat(S); } else E.fill(S, S.q.f); S.run = 1; E.go(S); while (S.now.k === 'day') E.next(S); return S.now; };
  /* from this week's plan to the end of the month. f is an aim, or 'mine' for the player's own week, again and again */
  E.quick = (S, f) => { S.q = { f, n: 0, a: snap(S), low: low(S), t: S.tier, c: S.members.length, rows: [] }; S.qf = f; return quickGo(S); };
  /* a quick week is over: note what it held, and why the run should stop here, if it should */
  E.quickEnd = S => {
    const n = S.now, q = S.q; if (n.k !== 'week' || !q || n.qd) return n.why || ''; const a = {}, x = { w: n.w, rm: n.d.rm, fans: n.d.fans, a: [], t: [] };
    for (const r of S.wl) { if (r.a && !r.ill) a[r.a] = (a[r.a] || 0) + 1; if (r.t) x.t.push(r.t); if (r.gig) x.g = [r.gig, r.st || 0]; } x.a = Object.entries(a).sort((p, r) => r[1] - p[1]).slice(0, 3); q.rows.push(x); q.n++;
    const bad = low(S).filter(k => !q.low.includes(k)); q.low.push(...bad); n.qd = 1;
    n.why = n.notes.includes('sakit') ? 'sick' : S.members.length < q.c ? 'crew' : S.tier > q.t ? 'level' : bad[0] || (q.stop ? 'you' : ''); q.t = S.tier; q.c = S.members.length; delete q.stop; return n.why;
  };
  E.quickOn = S => { const w = S.now; if (w.k !== 'week' || !S.q) return S.now; if (w.w > 2 || w.over) return E.next(S); E.next(S); return S.now.k === 'plan' ? quickGo(S) : S.now; };

  /* one day is over: what it did */
  const dayDone = (S, d) => S.now = { k: 'day', i: d, d: diff(S, S.ds), il: S.wi.slice(S.ds.n) };
  /* move on to the next thing; returns S.now */
  E.next = S => {
    const n = S.now;
    if (n.k === 'intro') { if (n.i < R.INTRO.length - 1) return S.now = { k: 'intro', i: n.i + 1 }; return S.now = { k: 'recruit', first: 1 }; }
    if (n.k === 'recruit') { S.join = null; if (n.first) { E.startMonth(S); return S.now; } S.now = { k: '' }; if (n.plan) return S.now = { k: 'plan' }; }
    if (n.k === 'week' && !n.mid) { if (n.over) return E.finish(S, n.over); if (S.w < 3) { S.w++; E.startWeek(S); return S.now; } return endMonth(S); }
    if (n.k === 'result' && n.won != null) {
      const v = E.venue(n.v);
      if (n.won) { if (v.tier === 6) return S.era ? E.world(S) : E.finish(S, 'legenda'); if (v.tier === S.tier) return E.levelUp(S); }
      else { S.keyWait = S.m + 2; S.stat.down++; }
    }
    if (E.LATER.includes(n.k)) return E.later(S);
    if (S.fl.solo) return E.finish(S, 'solo');
    const q = S.queue.shift(); if (!q) { E.startMonth(S); return S.now; }
    if (q[0] === 'day') {
      const d = q[1], a = S.plan[d]; S.wk = d; S.ds = { ...snap(S), n: S.wi.length }; const sick = S.ill > 0, on = d < 5 && S.work[d] && !sick; if (on) { S.rm += WAGE[T(S)]; S.pay += WAGE[T(S)]; S.stat.earned += WAGE[T(S)]; S.en = clamp(S.en - .8); S.stat.shift = (S.stat.shift || 0) + 1; }
      if (a === 'gig') { before(S, d); row(S, d, { gig: E.gigOn(S, d).v, b: S.gb }); S.mc.gig = (S.mc.gig || 0) + 1; return S.now = { k: 'gig', i: d, o: E.gigOn(S, d) }; }
      const why = a === 'rakam' && !sick && !S.rec ? E.unrel(S).length ? S.rm < E.recCost(S) ? 'money' : '' : 'song' : '', n = on ? 1 : 2, x = sick ? 'rehat' : why ? 'latih' : a; act(S, x, n); row(S, d, { a: x, job: on ? 1 : 0, ill: sick ? 1 : 0, ...(why ? { no: why } : {}) });
      if (x === 'tulis') { if (!S.draft) return S.now = { k: 'write', i: d }; if (S.wip >= SONG) return finish(S, d); }
      if (x === 'rakam') { if (!S.rec) return S.now = { k: 'record', i: d }; if (S.take >= TAKE) return release(S, d); }
      return dayDone(S, d);
    }
    if (q[0] === 'aft') { afterShow(S, q[1]); return E.next(S); }
    if (q[0] === 'ev') { const e = chooseEvent(S); if (!e) return E.next(S); S.seen[e.id] = S.m; S.mev++; const low = e.low ? S.members.reduce((a, m) => m.mood < a.mood ? m : a) : null; return S.now = { k: 'event', id: e.id, vars: E.vars(S, low) }; }
    return endWeek(S);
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

  const endWeek = S => {
    const live = E.living(S), out = { k: 'week', w: S.w, m: S.m, pay: S.pay, live, notes: [] };
    S.rm -= live; S.mb.live += live; S.mb.pay += S.pay; S.en = clamp(S.en + 2.3 + (perk(S, 'care') ? 1 : 0)); if (S.ill > 0) S.ill--;
    /* running on empty; old collapses are forgiven in time */
    if (S.en < 7) { S.sick++; if (S.sick >= 4) out.over = 'rehat'; S.en = 46; S.ill = 1; S.fam = clamp(S.fam + 4); S.rm -= 90; out.notes.push('sakit'); S.stat.down++; }
    out.d = diff(S, S.ws); out.il = S.wi; S.queue = []; return S.now = out;
  };
  const endMonth = S => {
    const T0 = T(S), rows = []; if (S.mb.pay) rows.push(['pay', S.mb.pay]); rows.push(['live', -S.mb.live]);
    if (S.gear.urus) { const c = Math.round(SCALE[T0] * .6); S.rm -= c; rows.push(['mgr', -c]); }
    if (S.era && T0 >= 5) { const c = 150000; S.rm -= c; rows.push(['crew', -c]); }
    let str = 0, buzz = 0; for (const s of released(S)) { if (s.buzz) { buzz += s.buzz; s.buzz = s.buzz * .5 < 3 ? 0 : s.buzz * .5; } str += s.q; }
    const stream = Math.round(Math.min(S.fans, 4e7) ** .82 * Math.min(14, released(S).length) * .011 * (S.fl.label ? .5 : 1)); if (stream) { S.rm += stream; S.stat.earned += stream; rows.push(['stream', stream]); }
    S.fans += Math.round(buzz);
    const busy = S.mc.gig || S.mc.promo > 2 || S.mc.busk > 3 || buzz > S.fans * .01; if (!busy) S.fans = Math.round(S.fans * .955);
    const calm = perk(S, 'calm') ? .5 : 1;
    S.members.forEach(m => { let d = 4.4 + (perk(S, 'ego') && m.id !== 'haziq' ? 1.2 : 0) + (S.share === 0 ? 1.5 : S.share === 2 ? -1 : 0); if (!S.mc.gig && S.m > 2) d += .8; m.mood = clamp(m.mood - d * calm); });
    S.fam = clamp(S.fam - (S.tier >= 4 ? 4 : 3)); S.tight = clamp(S.tight - (S.mc.latih > 2 || S.mc.gig ? 1.2 : 4)); S.songs.forEach(s => s.p = clamp(s.p - 2));
    const out = { k: 'month', rows, d: diff(S, S.start), notes: [], m: S.m };
    /* money trouble: never a dead end */
    if (S.rm < 0 && S.tier <= 2) { if (S.gear.gitar && !S.fl.gadai) { delete S.gear.gitar; S.rm += 700; S.fl.gadai = S.m; out.notes.push('gadai'); S.stat.down++; } else { S.rm = Math.max(S.rm, 0) + 150; S.fam = clamp(S.fam - 9); out.notes.push('pinjam'); S.stat.down++; } }
    else if (S.rm < 0) { S.rm = Math.round(SCALE[T0] * .5); S.members.forEach(m => m.mood = clamp(m.mood - 10)); S.fans = Math.round(S.fans * .95); out.notes.push('hutang'); S.stat.down++; }
    if (S.sick && S.m % 6 === 5 && S.en > 25) S.sick--;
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
    if (S.tier >= 2 && !role(S, 'key') && need.some(id => R.CAST[id].role === 'key') && !S.fl.askkey) { S.fl.askkey = 1; S.fl.keym = S.m; return S.now = { k: 'recruit', opt: 1 }; }
    if (S.tier >= 2 && !S.fl.askextra && (role(S, 'key') || S.fl.askkey) && S.m >= (S.fl.keym || 0) + 2 && need.some(id => R.CAST[id].extra)) { S.fl.askextra = 1; return S.now = { k: 'recruit', opt: 2 }; }
    E.startMonth(S); return S.now;
  };
  E.addMore = S => { if (S.now.k !== 'plan' || !E.canJoin(S).length) return false; S.now = { k: 'recruit', opt: 2, plan: 1 }; return true; };
  E.levelUp = S => { S.tier++; S.tm = 0; S.tg = 0; S.keyWait = S.m + 1; if (S.tier === 4) S.work = [0, 0, 0, 0, 0]; offers(S, S.w + 1); S.members.forEach(m => m.mood = clamp(m.mood + 6)); return S.now = { k: 'levelup', tier: S.tier }; };
  E.timeEnd = S => {
    const rel = released(S), q = avg(rel.map(s => s.q));
    if (S.tier >= 5) return 'dunia'; if (S.tier === 4) return S.shows.filter(x => E.venue(x.v).tier === 4).length >= 3 ? 'dunia' : 'wira';
    if (S.tier === 3) return 'wira'; if (rel.length >= 5 && q >= 62) return 'kultus'; return 'minggu';
  };
  E.finish = (S, id) => {
    /* the very top only counts as Legend with your people beside you */
    if (id === 'legenda' && (S.fam < 35 || mood(S) < 35 || (S.gone || []).filter(id => !R.CAST[id].extra).length >= 2 || S.members.length < 3)) id = 'bintang';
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
  E.fix = S => { if (!S || S.v !== 1 || !S.now || !Array.isArray(S.members)) return null; S.said ||= {}; S.queue ||= []; S.did ||= []; S.gone ||= []; S.gear ||= {}; S.stat ||= { best: 0, stars: 0, earned: 0, down: 0 }; if (S.q && (!Array.isArray(S.q.rows) || !Array.isArray(S.q.low) || S.now.k === 'plan')) S.q = null; S.uid ||= Math.floor(Math.random() * 1e9); if (!S.wv) toWeeks(S); if (S.wv === 1) toEvenings(S); E.rival(S); return S; };
  /* a career from when a song took fifteen parts and a recording eight: work already done counts for as much of the song as before, rounded up */
  const toEvenings = S => { const k = S.now.k; S.wv = 2; S.run = 0; S.draft = S.rec = null; S.wip = k === 'write' ? SONG : clamp(Math.ceil((S.wip || 0) * SONG / 15), 0, SONG - 1); S.take = k === 'record' ? TAKE : S.take >= 4 ? 1 : 0; S.wl ||= []; S.wi ||= []; if (k === 'write' || k === 'record') { S.ds = { ...snap(S), n: S.wi.length }; if (!S.wl.length) S.wl.push({ d: S.now.i ?? 5, a: k === 'write' ? 'tulis' : 'rakam', job: 0, ill: 0 }); } };
  /* a career from before the seven-day week: the month it was in carries on, at the same week, with the same bookings */
  const toWeeks = S => {
    const old = Array.isArray(S.last) ? S.last.filter(a => a && R.ACTS[a]) : [], k = S.now.k, mid = k !== 'plan' && (S.queue || []).some(q => q[0] === 'act' || q[0] === 'end'); S.wv = 1;
    S.w = mid ? clamp(S.wk ?? 0, 0, 3) : 0; S.work = Array(5).fill(S.tier > 3 ? 0 : 1); S.gs = {}; S.gd = { b: 'cek', a: 'fan' }; S.wip = 0; S.take = 0; S.wl = []; S.wi = []; S.pay = 0; S.ill = S.ill > 0 ? 1 : 0;
    S.last = old.length ? Array.from({ length: WEEK }, (_, i) => old[Math.floor(i * old.length / WEEK)]) : null; S.mc = { gig: (S.plan || []).includes('gig') ? 1 : 0, promo: 4, latih: 4 }; S.mev = 0; S.mb = { live: 0, pay: 0 }; S.start ||= snap(S); S.ws = snap(S);
    S.offers = (S.offers || []).map(o => ({ ...o, d: 5, on: !!(o.on || S.book?.[o.wk]?.v === o.v) })); delete S.book; delete S.weekly; S.wk = 5;
    if (k === 'plan' || k === 'recruit' && S.now.plan) { const now = S.now; E.startWeek(S); S.now = now; } else { S.plan = Array(WEEK).fill('rehat'); S.queue = mid ? k === 'gig' || k === 'result' ? [['aft', 5], ['wend']] : [['wend']] : S.queue; if (k === 'week') endWeek(S); else if (k === 'write' || k === 'record' || k === 'gig') S.now.i = 5; }
  };
})(globalThis.R = globalThis.R || {});
