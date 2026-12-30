// Shh! It's a Surprise. Bunny land, with the bunnies from Carrot Clash. TV chapters first, phone screens below.
(() => {
'use strict';
const K = TV.kit, { esc } = Scene, { rnd, shuffle, other, wait, hud, put, say, quip, sync, setBg, film, filmOff, veil, go, nm, tx } = K, t = K.T;
const G = () => K.G, ok2 = a => a[0] && a[1], full = a => a[0] != null && a[1] != null, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ORDER = ['b_cake', 'b_shelf', 'b_wrap', 'b_carry', 'b_worms', 'b_party'];

/* ====================================================================== words ====================================================================== */
Object.assign(TEXT.en, {
 b_title: 'Shh! It’s a Surprise', b_tag: 'Bunny land. A secret party, and she must not find out.', b_note: 'About 45 minutes, gentle and very fluffy. You need both phones.',
 b_card: 'Who is helping?', b_name: 'Your name', b_as: 'Pick your bunny', b_go: 'Tiptoe in', b_seat: 'Shh. Look at the TV.', b_taken: 'Taken', b_in: 'On tiptoe',
 b_k_you: 'Your half of the secret knock', b_k_how: 'Watch the TV. When the light reaches your paw, knock.', b_k_tap: 'Knock', b_k_tv: 'Eight stones, over and over. Knock when it is your turn.', b_k_n: 'Knock {0} of 2',
 b_c_cols: 'You have the columns', b_c_rows: 'You have the rows', b_c_mix: 'In any order', b_c_col: ['Left', 'Middle', 'Right'], b_c_row: ['Top', 'Middle', 'Bottom'], b_c_pick: 'Pick something, then tap the cake', b_c_go: 'Show the chef', b_c_ok: '{0} of 9 are right', b_c_tv: 'You know the columns, you know the rows. Tell each other.', b_c_lay: 'Layer {0} of 2',
 b_t: ['strawberry', 'cherries', 'carrot', 'star', 'blueberries', 'mint', 'macaron', 'heart', 'marshmallow'],
 b_priv: 'Secret! Only for your eyes', b_priv_tv: 'Each of you, on your own phone. Not a word.', b_noted: 'Written down. Shh.', b_wait: 'Waiting for {0}',
 b_q1: 'If {0} could have any cake in the world, which one would it be?', b_q2: 'Finish the sentence: “The best thing about {0} is…”', b_q3: 'When did {0} last make you laugh? One line is enough.', b_qph: 'Write here', b_qgo: 'Whisper it',
 b_flav: ['Chocolate', 'Cheesecake', 'Strawberry', 'Lemon', 'Caramel', 'Apple pie', 'Coffee', 'Raspberry', 'Coconut', 'Carrot, obviously'],
 b_s_a: 'The shelf before', b_s_b: 'The shelf one minute later', b_s_how: 'Tell each other what you see. When something is different, both tap it.', b_s_diff: 'You two are pointing at different things.', b_s_one: '{0} is pointing at something. Find it on your photo.', b_s_n: 'Found {0} of 5', b_s_tv: 'Five things are different', b_s_gone: 'an empty spot',
 b_w_net: 'The wrapping paper, lying flat', b_w_net2: 'Fold it in your head. {0} has four parcels and can see three sides of each.', b_w_cube: 'Which parcel is it?', b_w_cube2: '{0} has the paper. Ask what is next to what. The pictures may be turned.', b_w_go: 'This one', b_w_tv: 'One sheet of paper, four parcels', b_w_n: 'Present {0} of 3',
 b_y_h: 'Your end of the tray', b_y_how: 'Slide up to lift it, down to lower it. Keep the cake level on the TV.', b_y_tv: 'Keep the tray level', b_y_far: 'The party hall',
 b_o_h: 'Your glow-worms', b_o_l: 'Listen…', b_o_p: 'Your turn: play it back, together', b_o_again: 'Hear it again', b_o_n: 'Verse {0} of 3',
 b_h_h: 'Hide!', b_h_how: 'Put a finger here and do not let go. Not one sound.', b_h_tv: 'Shh…', b_h_let: 'Don’t let go!',
 b_pc_to: 'For {0}', b_pc_best: 'The best thing about you is', b_pc_laugh: 'You last made {0} laugh', b_pc_cake: 'And the bottom layer of the cake: {0}. {1} told us.', b_next: 'Go on', b_pc_ph: 'Look at the TV, and at each other',
 b_bl_h: 'Make a wish', b_bl_how: 'Swipe up to blow. Both of you at the same time!', b_bl_tv: 'Make a wish, and blow at the same time',
 b_out_h: 'What a party', b_out_s: 'Carried your own cake over a hill, and noticed nothing.', b_out_t: 'Time in bunny land', b_out_hi: 'Hints', b_save: 'Save the photo', b_banner: 'For {0} & {1}',
});
Object.assign(TEXT.pl, {
 b_title: 'Ciii! To niespodzianka', b_tag: 'Królicza kraina. Tajne przyjęcie, o którym ona nie może się dowiedzieć.', b_note: 'Około 45 minut, łagodnie i bardzo puchato. Potrzebne są oba telefony.',
 b_card: 'Kto pomaga?', b_name: 'Twoje imię', b_as: 'Wybierz królika', b_go: 'Wchodzę na palcach', b_seat: 'Ciii. Patrz na telewizor.', b_taken: 'Zajęty', b_in: 'Na palcach',
 b_k_you: 'Twoja połowa tajnego pukania', b_k_how: 'Patrz na telewizor. Gdy światełko dojdzie do twojej łapki, pukaj.', b_k_tap: 'Puk', b_k_tv: 'Osiem kamyków, w kółko. Pukajcie, gdy przyjdzie wasza kolej.', b_k_n: 'Pukanie {0} z 2',
 b_c_cols: 'Znasz kolumny', b_c_rows: 'Znasz rzędy', b_c_mix: 'W dowolnej kolejności', b_c_col: ['Lewa', 'Środkowa', 'Prawa'], b_c_row: ['Górny', 'Środkowy', 'Dolny'], b_c_pick: 'Wybierz coś, a potem dotknij tortu', b_c_go: 'Pokaż szefowi kuchni', b_c_ok: 'Zgadza się {0} z 9', b_c_tv: 'Jedno zna kolumny, drugie rzędy. Opowiedzcie sobie.', b_c_lay: 'Warstwa {0} z 2',
 b_t: ['truskawka', 'wisienki', 'marchewka', 'gwiazdka', 'borówki', 'mięta', 'makaronik', 'serduszko', 'pianka'],
 b_priv: 'Tajemnica! Tylko dla twoich oczu', b_priv_tv: 'Każde z was na swoim telefonie. Ani słowa.', b_noted: 'Zapisane. Ciii.', b_wait: 'Czeka na: {0}',
 b_q1: 'Gdyby {0} dostać miał dowolny tort na świecie, to jaki?', b_q2: 'Dokończ zdanie. {0}: „Najlepsze w tobie jest…”', b_q3: 'Z czego ostatnio śmialiście się razem? Autor żartu: {0}. Wystarczy jedno zdanie.', b_qph: 'Pisz tutaj', b_qgo: 'Wyszeptaj',
 b_flav: ['Czekoladowy', 'Sernik', 'Truskawkowy', 'Cytrynowy', 'Karmelowy', 'Szarlotka', 'Kawowy', 'Malinowy', 'Kokosowy', 'Marchewkowy, to jasne'],
 b_s_a: 'Półka przed', b_s_b: 'Półka minutę później', b_s_how: 'Opowiadajcie sobie, co widzicie. Gdy coś się różni, oboje tego dotknijcie.', b_s_diff: 'Pokazujecie dwie różne rzeczy.', b_s_one: '{0} coś pokazuje. Znajdź to na swoim zdjęciu.', b_s_n: 'Znalezione: {0} z 5', b_s_tv: 'Pięć rzeczy się różni', b_s_gone: 'puste miejsce',
 b_w_net: 'Papier, rozłożony na płasko', b_w_net2: 'Złóż go w myślach. {0} ma cztery paczki i widzi po trzy boki każdej.', b_w_cube: 'Która to paczka?', b_w_cube2: 'Papier ma {0}. Pytaj, co jest obok czego. Obrazki mogą być obrócone.', b_w_go: 'To ta', b_w_tv: 'Jeden arkusz papieru, cztery paczki', b_w_n: 'Prezent {0} z 3',
 b_y_h: 'Twój koniec tacy', b_y_how: 'Przesuń w górę, żeby go podnieść, i w dół, żeby opuścić. Tort na telewizorze ma stać prosto.', b_y_tv: 'Trzymajcie tacę prosto', b_y_far: 'Sala przyjęć',
 b_o_h: 'Twoje świetliki', b_o_l: 'Słuchajcie…', b_o_p: 'Wasza kolej: zagrajcie to razem', b_o_again: 'Jeszcze raz posłuchaj', b_o_n: 'Zwrotka {0} z 3',
 b_h_h: 'Chowaj się!', b_h_how: 'Połóż tu palec i nie puszczaj. Ani jednego dźwięku.', b_h_tv: 'Ciii…', b_h_let: 'Nie puszczaj!',
 b_pc_to: '{0}, to dla ciebie', b_pc_best: 'Najlepsze w tobie jest', b_pc_laugh: 'Co ostatnio was rozbawiło ({0})', b_pc_cake: 'A dolna warstwa tortu to: {0}. Wiemy to od osoby imieniem {1}.', b_next: 'Dalej', b_pc_ph: 'Patrzcie na telewizor i na siebie',
 b_bl_h: 'Pomyśl życzenie', b_bl_how: 'Przesuń palcem w górę, żeby dmuchnąć. Oboje w tej samej chwili!', b_bl_tv: 'Pomyślcie życzenie i dmuchnijcie jednocześnie',
 b_out_h: 'Ale przyjęcie', b_out_s: 'Własny tort nieśli przez wzgórze i niczego nie zauważyli.', b_out_t: 'Czas w króliczej krainie', b_out_hi: 'Podpowiedzi', b_save: 'Zapisz zdjęcie', b_banner: '{0} i {1}',
});
Object.assign(TEXT.pl, { b_q1: '{0} może dostać dowolny tort na świecie. Jaki to będzie?', b_q2: 'Dokończ zdanie o osobie, która ma na imię {0}: „Najlepsze w tobie jest…”', b_q3: 'Co ostatnio cię rozśmieszyło? Chodzi o coś, w czym swój udział ma {0}. Wystarczy jedno zdanie.', b_pc_laugh: 'Twój ostatni wielki sukces w rozśmieszaniu', b_pc_cake: 'A dolna warstwa tortu to: {0}. Zdradził nam to ktoś o imieniu {1}.', b_out_s: 'Własny tort przez wzgórze i zero podejrzeń.' });
const H = (en, pl) => ({ en, pl });
const D = DATA.bunny = { who: [0, 1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 13] };
Object.assign(DATA.hints, {
 b_knock: H(['Count the stones out loud together, from one to eight. Which numbers are yours?', 'Only knock on your own stones. When both of you have the same stone, knock at the same time.', 'Let it go round once without knocking, and just point at your moments.'], ['Liczcie kamyki razem na głos, od jednego do ośmiu. Które numery są twoje?', 'Pukaj tylko przy swoich kamykach. Gdy oboje macie ten sam, pukacie jednocześnie.', 'Niech raz przejdzie całe kółko bez pukania. Tylko pokazujcie palcem swoje chwile.']),
 b_cake: H(['Take one thing at a time. “Where is the strawberry?” One of you says the column, the other one says the row.', 'On the second layer, start with the things that appear only once.', 'If something could go in two places, leave it for now. The others will decide it.'], ['Bierzcie po jednej rzeczy. „Gdzie jest truskawka?” Jedno mówi, w której kolumnie, drugie, w którym rzędzie.', 'Na drugiej warstwie zacznijcie od rzeczy, które są tylko raz.', 'Jeśli coś pasuje w dwa miejsca, zostawcie to na później. Reszta to rozstrzygnie.']),
 b_shelf: H(['Go along the shelf row by row. Say the thing, its colour, its size, and which way it is facing.', 'One thing is gone, one was swapped, one changed colour, one turned round and one shrank.', 'When you have found a difference, both of you tap the same place, each on your own phone.'], ['Idźcie po półce rząd po rzędzie. Mówcie, co to jest, jaki ma kolor, jaką wielkość i w którą stronę patrzy.', 'Jednej rzeczy brakuje, jedną zamieniono, jedna zmieniła kolor, jedna się odwróciła, a jedna zmalała.', 'Gdy znajdziecie różnicę, dotknijcie oboje tego samego miejsca, każde na swoim telefonie.']),
 b_wrap: H(['Two pictures that are opposite each other can never be seen at the same time.', 'On the flat paper, two squares in a straight line with exactly one square between them end up opposite each other.', 'Take each parcel and ask: are any two of its three pictures opposite? If so, it is not that one.'], ['Dwóch obrazków z przeciwnych boków nigdy nie widać jednocześnie.', 'Na płaskim papierze dwa kwadraty w jednej linii, z dokładnie jednym kwadratem pomiędzy, trafią na przeciwne boki.', 'Weźcie każdą paczkę i sprawdźcie: czy jakieś dwa z jej trzech obrazków są naprzeciwko siebie? Jeśli tak, to nie ta.']),
 b_carry: H(['Whoever stands lower lifts higher.', 'Move slowly. Small corrections are better than big ones.', 'If the cake slides towards you, lift your end a little.'], ['Kto stoi niżej, ten podnosi wyżej.', 'Ruszajcie się powoli. Małe poprawki są lepsze niż duże.', 'Jeśli tort zjeżdża w twoją stronę, podnieś trochę swój koniec.']),
 b_worms: H(['Give each glow-worm a name or a number, and say the tune out loud while you listen.', 'You can hear it again as often as you like.', 'One of you sings the order, both of you tap.'], ['Nadajcie każdemu świetlikowi imię albo numer i powtarzajcie melodię na głos, gdy słuchacie.', 'Możecie posłuchać jeszcze raz, ile razy chcecie.', 'Jedno mówi kolejność, a stukacie oboje.']),
});

/* ====================================================================== pictures ====================================================================== */
const INK = '#3a2a3f', PK = '#e0607e', GN = '#6fb36a', YE = '#ffc76b', BL = '#7db7e8';
const bun = (n, cls) => `<img class="${cls || ''}" src="img/b_b${n}.webp" alt="">`;
const top_ = (k, cls) => `<i class="btop ${cls || ''}" style="background-position:${k % 3 * 50}% ${(k / 3 | 0) * 50}%"></i>`;
const toy = o => (o ? `<i class="btoy" style="background-position:${o.t % 4 * 33.333}% ${(o.t >> 2) * 33.333}%;transform:scale(${o.f ? -o.s : o.s},${o.s});filter:${o.h ? `hue-rotate(${o.h}deg)` : 'none'}"></i>` : '');
const face = (k, m) => `<g transform="${m}"><rect width="100" height="100" fill="#fff3df" stroke="${INK}" stroke-width="3"/><svg x="9" y="9" width="82" height="82" viewBox="${k % 3 * 220} ${(k / 3 | 0) * 220} 220 220"><image href="img/b_tops.webp" width="660" height="660"/></svg></g>`;
const cube = f => `<svg class="bcube" viewBox="8 -4 184 210">${face(f[1], 'matrix(.866,.5,0,1,13.4,50)')}${face(f[2], 'matrix(.866,-.5,0,1,100,100)')}${face(f[0], 'matrix(.866,.5,-.866,.5,100,0)')}</svg>`;
const net = n => `<svg class="bnet" viewBox="-3 -3 406 306">${[[n.U, 100, 0], [n.L, 0, 100], [n.F, 100, 100], [n.R, 200, 100], [n.B, 300, 100], [n.D, 100, 200]].map(([k, x, y]) => face(k, `translate(${x} ${y})`)).join('')}</svg>`;
const WORM = ['#ff9db0', '#ffc76b', '#fff08a', '#9be89a', '#8fd0ff', '#d3a8ff'], TONE = [262, 294, 330, 392, 440, 523];
const worm = k => `<div class="bworm w${k}" style="--c:${WORM[k]}"><b></b><img src="img/b_worm.webp" alt=""></div>`;

/* ====================================================================== puzzles ====================================================================== */
// three rows and three columns; what is in each is known, the order is not. Exactly one cake fits.
function solutions(cols, rows, lim) {
 const g = Array(9).fill(-1), C = cols.map(c => c.slice()), R = rows.map(r => r.slice()); let n = 0;
 const step = i => { if (n >= lim) return; if (i === 9) { n++; return; } const c = i % 3, r = i / 3 | 0; for (const k of new Set(C[c])) { const a = C[c].indexOf(k), b = R[r].indexOf(k); if (a < 0 || b < 0) continue; C[c].splice(a, 1); R[r].splice(b, 1); step(i + 1); C[c].push(k); R[r].push(k); } };
 step(0); return n;
}
function cake(r) { for (;;) { const p = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]), s = shuffle(r ? [p[0], p[0], p[0], p[1], p[1], p[2], p[2], p[3], p[4]] : p), cols = [0, 1, 2].map(c => shuffle([s[c], s[c + 3], s[c + 6]])), rows = [0, 1, 2].map(q => shuffle(s.slice(q * 3, q * 3 + 3))); if (solutions(cols, rows, 2) === 1) return { s, cols, rows }; } }
const TURN = [0, 1, 2, 3, 4, 5, 7, 8, 12, 14, 15], HUE = [0, 1, 2, 3, 4, 5, 8, 9, 10, 15];
function shelf() {
 for (;;) {
  const p = shuffle(Array.from({ length: 16 }, (_, i) => i)), a = p.slice(0, 12).map(k => ({ t: k, f: TURN.includes(k) ? rnd(2) : 0, h: 0, s: 1 })), b = a.map(o => ({ ...o })), free = shuffle(Array.from({ length: 12 }, (_, i) => i)), diff = [], take = ok => { const i = free.findIndex(j => ok(a[j])); if (i < 0) return null; const j = free.splice(i, 1)[0]; diff.push(j); return j; };
  const f = take(o => TURN.includes(o.t)), h = take(o => HUE.includes(o.t)), g = take(() => 1), s = take(() => 1), w = take(() => 1); if (f == null || h == null) continue;
  b[f].f ^= 1; b[h].h = [120, 180, 240][rnd(3)]; b[g] = null; b[s].s = .56; b[w] = { t: p[12], f: 0, h: 0, s: 1 }; return Math.random() < .5 ? { a, b, diff } : { a: b, b: a, diff };
 }
}
const OPP = { U: 'D', D: 'U', L: 'R', R: 'L', F: 'B', B: 'F' };
function wrap() {
 const p = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 6), n = { U: p[0], D: p[1], L: p[2], R: p[3], F: p[4], B: p[5] };
 // turn the whole cube at random, then look at its top, left and right side
 let c = { ...n }; for (let i = 0; i < 12; i++) c = rnd(2) ? { ...c, F: c.R, L: c.F, B: c.L, R: c.B } : { ...c, U: c.F, B: c.U, D: c.B, F: c.D };
 const good = [c.U, c.F, c.R], key = f => f.slice().sort().join(), used = new Set([key(good)]), wrong = [];
 while (wrong.length < 3) { const k = Object.keys(OPP)[rnd(6)], o = shuffle(Object.keys(OPP).filter(x => x !== k && x !== OPP[k]))[0], f = shuffle([n[k], n[OPP[k]], n[o]]); if (!used.has(key(f))) { used.add(key(f)); wrong.push(f); } }
 const l = shuffle([good, ...wrong]); return { n, l, ok: l.indexOf(good) };
}
function song(n) { const s = [rnd(6)]; while (s.length < n) { let k; do k = clamp(s[s.length - 1] + [-2, -1, -1, 1, 1, 2][rnd(6)], 0, 5); while (k === s[s.length - 1]); s.push(k); } return s; }
const KNOCK = [[[0, 2], [4, 6]], [[0, 1, 4, 6], [2, 4, 6, 7]]];

/* ====================================================================== the TV ====================================================================== */
const prog = () => `<div class="tprog v">${ORDER.map(c => `<i class="${G().stamps.includes(c) ? 'on' : ''}"></i>`).join('')}</div>`;
const note = (h, p, c) => `<div class="tnote ${c || ''}"><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</div>`;
const alive = () => { const r = TV.run; return () => r === TV.run; };
const mine = i => (G().x.as || [0, 1])[i];
const win = async (ch, line, after) => { K.done(ch); G().st = 'won'; sync(); const a = alive(); await wait(1200); if (!a()) return; if (line && !(await say(line))) return; if (after) return after(); go(ORDER[ORDER.indexOf(ch) + 1] || 'b_out'); };
// the three secret questions
const ask = { async start(n) { if (!(await say('b_q' + n))) return; const g = G(); g.st = 'q'; g.c = { n, v: [null, null] }; hud(prog() + note(t('b_priv'), t('b_priv_tv'))); sync(); }, view: i => ({ n: G().c.n, v: G().c.v[i] != null }), async act(i, a, next) { const g = G(), c = g.c; if (a.k !== 'bq' || c.v[i] != null) return; const v = c.n === 1 ? clamp(+a.v | 0, 0, TEXT.en.b_flav.length - 1) : String(a.v || '').replace(/\s+/g, ' ').trim().slice(0, 80); if (v === '') return; c.v[i] = v; sync(); if (!full(c.v)) return; g.x['q' + c.n] = c.v.slice(); const al = alive(); g.st = 'x'; hud(prog() + note(t('b_noted'))); Snd.fx('good'); sync(); await wait(1500); if (al()) go(next); } };

const CH = {};
CH.b_start = {
 async enter() {
  const g = G(), al = alive(); g.st = 'film'; Snd.music('b_theme'); Snd.amb('b_amb'); Snd.preload(['good', 'bad', 'knock']); setBg('b_cover', false, true);
  await Promise.all([film('b_intro', true), say('b_in1', 'b_in2')]); if (!al()) return; g.busy = 1; K.el.sub.hidden = true; sync(); await veil(true); if (!al()) return; filmOff(); setBg('b_door', true); K.el.veil.classList.remove('on'); g.busy = 0; g.st = 'cards'; g.c = { done: [0, 0] }; g.x.as = [null, null]; this.draw(); sync();
 },
 draw() { const c = G().c; hud(`<div class="bcards">${[0, 1].map(i => `<div class="bcard ${c.done[i] ? 'done' : ''}">${c.done[i] ? bun(mine(i)) : '<span class="q">?</span>'}<b>${c.done[i] ? esc(nm(i)) : '…'}</b><small>${c.done[i] ? t('b_in') : t('ci_writing')}</small></div>`).join('')}</div>`); },
 hint: () => (G().st === 'knock' ? 'b_knock' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'cards' ? { done: !!c.done[i], tk: G().x.as[other(i)] } : g.st === 'knock' ? { r: c.r, l: KNOCK[c.r][i], i } : {}; },
 async act(i, a) {
  const g = G(), c = g.c;
  if (g.st === 'cards' && a.k === 'bcard' && !c.done[i]) {
   const n = String(a.name || '').trim().slice(0, 14); if (!n || !D.who.includes(+a.as) || g.x.as[other(i)] === +a.as) return sync(); g.p[i].name = n; g.x.as[i] = +a.as; c.done[i] = 1; Snd.fx('good'); this.draw(); sync(); if (!ok2(c.done)) return; if (nm(0).toLowerCase() === nm(1).toLowerCase()) g.p[1].name += ' 2';
   const al = alive(); g.st = 'x'; sync(); await wait(2200); if (!al()) return; hud(''); if (await say('b_kn1')) this.knock(0);
  } else if (g.st === 'knock' && a.k === 'knock' && !g.busy) { this.q.t[i].push(this.q.ph); Snd.fx('knock'); const s = K.el.hud.querySelectorAll('.bstone')[((Math.round(this.q.ph - .15) % 8) + 8) % 8]; if (s) s.insertAdjacentHTML('beforeend', `<em class="p${i}">${bun(mine(i))}</em>`); }
 },
 knock(r) { const g = G(); g.st = 'knock'; g.c = { r }; this.q = { ph: -2, last: -3, t: [[], []], loop: 0, bad: 0 }; hud(note(t('b_k_n', r + 1), t('b_k_tv')) + `<div class="bstones">${Array.from({ length: 8 }, (_, k) => `<i class="bstone"><b>${k + 1}</b></i>`).join('')}</div>`); sync(); },
 tick(dt) {
  const g = G(), q = this.q; if (g.st !== 'knock' || g.busy || !q) return; q.ph += dt / .68; const b = Math.floor(q.ph); if (b !== q.last) { q.last = b; if (b >= 0) { const l = K.el.hud.querySelectorAll('.bstone'); l.forEach((e, k) => e.classList.toggle('on', k === b % 8)); if (b % 8 === 0) l.forEach(e => e.querySelectorAll('em').forEach(x => x.remove())); Snd.tone(b % 4 ? 620 : 880, .16); } }
  if (q.ph < q.loop * 8 + 7.65) return; const base = q.loop * 8; q.loop++; const T = q.t.map(l => l.filter(x => x > base - .5).map(x => x - base)); q.t = [[], []];
  // each phone may lag a little: one shift per player, the same for all of that player's knocks
  const good = T.map((l, i) => { const e = KNOCK[g.c.r][i]; if (l.length !== e.length) return false; for (let o = -.25; o <= .6; o += .05) if (e.every(k => l.some(x => Math.abs(x - o - k) < .36))) return true; return false; });
  if (good[0] && good[1]) return this.ok(); if (T[0].length && T[1].length) { q.bad++; if (q.bad === 2 || q.bad === 7) quip('b_knbad'); }
 },
 async ok() { const g = G(), al = alive(); g.st = 'x'; Snd.fx('stamp'); K.el.hud.querySelectorAll('.bstone').forEach(e => e.classList.add('on')); sync(); await wait(1500); if (!al()) return; if (g.c.r === 0) return this.knock(1); hud(''); if (await say('b_knwin')) go('b_cake'); },
 solve() { G().c.r = 1; this.ok(); },
};
CH.b_cake = {
 async enter() { Snd.music('b_think'); Snd.amb('b_amb'); setBg('b_cake'); hud(prog()); G().st = 'intro'; if (await say('b_ck1')) this.round(0); },
 round(r) { const g = G(), q = cake(r); g.st = 'play'; g.c = { r, ...q, p: Array(9).fill(null), n: null, u: 0 }; this.draw(); sync(); },
 draw() { const c = G().c; hud(prog() + `<div class="bck">${c.p.map(k => `<i>${k == null ? '' : top_(k)}</i>`).join('')}</div><div class="bside"><h2>${t('b_c_lay', c.r + 1)}</h2><p>${t('b_c_tv')}</p>${c.n != null ? `<b>${t('b_c_ok', c.n)}</b>` : ''}</div>`); },
 hint: () => (G().st === 'play' ? 'b_cake' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'q' ? ask.view(i) : g.st === 'play' ? { col: i === 0, l: i === 0 ? c.cols : c.rows, p: c.p, items: [...new Set(c.s)].sort((a, b) => a - b).map(k => [k, c.s.filter(x => x === k).length]), n: c.n, u: c.u } : {}; },
 act(i, a) {
  const g = G(), c = g.c; if (g.st === 'q') return ask.act(i, a, 'b_shelf'); if (g.st !== 'play' || g.busy) return;
  if (a.k === 'put' && a.v >= 0 && a.v < 9) { const it = a.it == null ? null : +a.it, max = c.s.filter(x => x === it).length; if (it != null) { if (!max) return; if (c.p[a.v] !== it && c.p.filter(x => x === it).length >= max) c.p[c.p.indexOf(it)] = null; } c.p[a.v] = it; c.n = null; Snd.fx('step', .5); this.draw(); return sync(); }
  if (a.k === 'chef' && c.p.every(x => x != null)) { c.n = c.p.filter((x, k) => x === c.s[k]).length; c.u++; this.draw(); if (c.n === 9) return this.good(); g.x.ck = (g.x.ck || 0) + 1; Snd.fx('bad'); sync(); K.react(g.x.ck, ['b_ckbad', 'b_ckbad2']); }
 },
 async good() { const g = G(), al = alive(); Snd.fx('stamp'); g.st = 'won'; sync(); await wait(1700); if (!al()) return; if (g.c.r === 0) { if (await say('b_ck2')) this.round(1); return; } win('b_cake', 'b_ckwin', () => ask.start(1)); },
 solve() { const c = G().c; c.p = c.s.slice(); c.n = 9; this.draw(); this.good(); },
};
CH.b_shelf = {
 async enter() { Snd.music('b_think'); Snd.amb('b_amb'); setBg('b_work', true); hud(prog()); G().st = 'intro'; if (!(await say('b_sh1'))) return; const g = G(); g.st = 'play'; g.c = { ...shelf(), found: [], m: [null, null], u: 0 }; this.draw(); sync(); },
 draw() { const c = G().c; hud(prog() + `<div class="bshelf">${c.a.map((o, k) => `<i class="${c.found.includes(k) ? 'on' : ''}">${c.found.includes(k) ? `<span>${toy(o) || '…'}</span><span>${toy(c.b[k]) || '…'}</span>` : '<b>?</b>'}</i>`).join('')}</div><div class="tip">${c.found.length ? t('b_s_n', c.found.length) : t('b_s_tv')}</div>`); },
 hint: () => (G().st === 'play' ? 'b_shelf' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'q' ? ask.view(i) : g.st === 'play' ? { a: i === 0, l: i ? c.b : c.a, f: c.found, m: c.m[i], o: c.m[other(i)] != null, u: c.u } : {}; },
 act(i, a) {
  const g = G(), c = g.c; if (g.st === 'q') return ask.act(i, a, 'b_wrap'); if (g.st !== 'play' || g.busy || a.k !== 'mark') return; const v = a.v == null ? null : +a.v; if (v != null && (c.found.includes(v) || !(v >= 0 && v < 12))) return; c.m[i] = v; if (!full(c.m) || c.m[0] !== c.m[1]) return sync();
  c.m = [null, null]; c.u++; if (c.diff.includes(v)) { c.found.push(v); Snd.fx('good'); this.draw(); if (c.found.length === 5) { Snd.fx('stamp'); return win('b_shelf', 'b_shwin', () => ask.start(2)); } return sync(); }
  g.x.sh = (g.x.sh || 0) + 1; Snd.fx('bad'); sync(); K.react(g.x.sh, ['b_shbad', 'b_shbad2']);
 },
 solve() { const c = G().c; c.found = c.diff.slice(); this.draw(); win('b_shelf', 'b_shwin', () => ask.start(2)); },
};
CH.b_wrap = {
 async enter() { Snd.music('b_think'); Snd.amb('b_amb'); setBg('b_work', true); hud(prog()); G().st = 'intro'; if (await say('b_wr1')) this.round(0); },
 round(r) { const g = G(); g.st = 'play'; g.c = { r, ...wrap(), u: (g.c.u || 0) + 1 }; hud(prog() + note(t('b_w_n', r + 1), t('b_w_tv'))); sync(); },
 hint: () => (G().st === 'play' ? 'b_wrap' : null),
 view(i) { const c = G().c; return G().st === 'play' ? { paper: c.r % 2 === i, net: c.r % 2 === i ? c.n : null, l: c.r % 2 === i ? null : c.l, u: c.u } : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'play' || g.busy || a.k !== 'parcel' || a.u !== c.u || c.r % 2 === i || !c.l[a.v]) return; const al = alive(), ok = +a.v === c.ok; g.st = 'shown'; hud(prog() + `<div class="bpair ${ok ? 'yes' : 'no'}"><figure>${net(c.n)}</figure><figure>${cube(c.l[a.v])}</figure></div>`); Snd.fx(ok ? 'good' : 'bad'); sync(); await wait(ok ? 3200 : 3600); if (!al()) return;
  if (ok) return c.r < 2 ? this.round(c.r + 1) : win('b_wrap', 'b_wrwin'); g.x.wr = (g.x.wr || 0) + 1; if (g.x.wr < 3 && !(await say(g.x.wr === 1 ? 'b_wrbad' : 'b_wrbad2'))) return; this.round(c.r);
 },
 solve() { G().c.r < 2 ? this.round(G().c.r + 1) : win('b_wrap', 'b_wrwin'); },
};
// The cake on its tray. s = way walked, x = where the cake stands on the tray (-1..1).
const WAY = 42, ground = s => 46.5 - 2.6 * Math.sin(s * .115) - 1.7 * Math.sin(s * .23 + 1) + 1.9 * Math.sin(s * .052);
CH.b_carry = {
 async enter() { Snd.music('b_theme'); Snd.amb('b_amb'); Snd.preload(['splat']); setBg('b_cover', false, true); const g = G(); g.st = 'intro'; this.q = { d: 0, x: 0, v: 0, h: [.5, .5], g: 0, gt: 7, said: 0 }; this.scene(); this.frame(0); if (!(await say('b_ca1'))) return; g.st = 'play'; g.c = { u: 0 }; sync(); },
 scene() { put(`<div class="bhill"></div><svg class="bground" viewBox="0 0 100 56.25" preserveAspectRatio="none"><defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5c8f4c"/><stop offset=".5" stop-color="#35573a"/><stop offset="1" stop-color="#22352f"/></linearGradient></defs><path fill="url(#bg)" stroke="#a5d98f" stroke-width=".45"/></svg><div class="btray"><i></i><img src="img/b_cakeside.webp" alt=""></div>${bun(mine(0), 'bbun b0')}${bun(mine(1), 'bbun b1')}`); hud(`<div class="vway"><i></i></div><div class="bgust">➳</div><div class="tip">${t('b_y_tv')}</div>`); },
 hint: () => (G().st === 'play' ? 'b_carry' : null), view: () => ({}),
 live(i, l) { if (l.h == null || !this.q) return; this.q.h[i] = clamp(+l.h || 0, 0, 1); },
 tick(dt) { const g = G(); if (g.ch === 'b_carry' && g.st === 'play' && !g.busy) this.frame(dt); },
 frame(dt) {
  const q = this.q, S = K.el.scene; if (!S.querySelector('.btray')) return; q.sm = q.sm || [.5, .5]; for (const i of [0, 1]) q.sm[i] += (q.h[i] - q.sm[i]) * Math.min(1, dt * 9); q.d += dt; const s = q.d * 9, L = 33, R = 67, gy = x => ground(s + x), yL = gy(L) - 9 - q.sm[0] * 8, yR = gy(R) - 9 - q.sm[1] * 8, a = Math.atan2(yR - yL, R - L);
  if (dt) { if (q.gt > 0) { q.gt -= dt; if (q.gt <= 0) { q.g = (rnd(2) ? 1 : -1) * 1.1; q.gl = 1.6; } } else { q.gl -= dt; if (q.gl <= 0) { q.g = 0; q.gt = 5 + Math.random() * 4; } } q.v += (Math.sin(a) * 3.4 + q.g * .42) * dt; q.v -= q.v * 1.5 * dt; q.x += q.v * dt; }
  S.querySelector('.bhill').style.backgroundPositionX = `${-(s * .35) % 200}em`; let p = 'M0 60'; for (let x = 0; x <= 100; x += 2.5) p += `L${x} ${gy(x).toFixed(2)}`; S.querySelector('.bground path').setAttribute('d', p + 'L100 60z');
  S.querySelector('.btray').style.transform = `translate(${(L + R) / 2}em,${(yL + yR) / 2}em) rotate(${a}rad)`; S.querySelector('.btray img').style.transform = `translate(calc(-50% + ${q.x * 13}em),-99%) rotate(${-q.v * 7}deg)`;
  [[L, '.b0'], [R, '.b1']].forEach(([x, k], i) => { S.querySelector(k).style.transform = `translate(${x + (i ? 1.5 : -1.5)}em,${gy(x) + .6 - Math.abs(Math.sin(q.d * 7 + i)) * .5}em) translate(-50%,-100%)`; });
  const w = K.el.hud.querySelector('.vway'); if (w) w.style.setProperty('--p', Math.min(1, q.d / WAY)); const gu = K.el.hud.querySelector('.bgust'); if (gu) { gu.classList.toggle('on', !!q.g); gu.style.transform = q.g < 0 ? 'scaleX(-1)' : ''; }
  if (!dt) return; if (q.said === 0 && q.d > 9) { q.said = 1; quip('b_caq1'); } else if (q.said === 1 && q.d > 23) { q.said = 2; quip('b_caq2'); } if (Math.abs(q.x) > 1) return this.drop(); if (q.d >= WAY) this.there();
 },
 async drop() { const g = G(), q = this.q, al = alive(); g.st = 'x'; sync(); Snd.fx('splat'); const c = K.el.scene.querySelector('.btray img'); c.classList.add('fall'); await wait(900); if (!al()) return; g.x.cd = (g.x.cd || 0) + 1; if (g.x.cd % 3 === 1 && !(await say('b_cabad'))) return; c.classList.remove('fall'); Object.assign(q, { x: 0, v: 0, g: 0, gt: 6, d: Math.max(0, q.d - 3) }); g.st = 'play'; this.frame(0); sync(); },
 async there() { const g = G(), al = alive(); g.st = 'x'; sync(); this.q.x = 0; this.q.v = 0; this.frame(0); K.el.scene.insertAdjacentHTML('beforeend', bun(14, 'bbun spud')); Snd.fx('order'); await wait(1300); if (!al()) return; if (!(await say('b_cawin', 'b_cahat'))) return; K.el.scene.querySelector('.spud').classList.add('off'); await wait(1500); if (al()) win('b_carry', null); },
 solve() { this.there(); },
};
CH.b_worms = {
 async enter() { Snd.music(null); Snd.amb('b_amb'); setBg('b_garden', true); G().st = 'intro'; put(`<div class="bworms">${WORM.map((_, k) => worm(k)).join('')}</div>`); hud(prog()); if (await say('b_wo1')) this.round(0); },
 round(r) { const g = G(); g.c = { r, s: song([4, 6, 8][r]), at: 0, u: 0 }; this.listen(); },
 async listen() { const g = G(), al = alive(); g.st = 'listen'; g.c.at = 0; hud(prog() + `<div class="tip">${t('b_o_l')}</div>`); sync(); const id = this.id = (this.id || 0) + 1; await wait(900); for (const k of g.c.s) { if (!al() || id !== this.id) return; this.lit(k); await wait(620); } if (!al() || id !== this.id) return; g.st = 'play'; hud(prog() + `<div class="tip">${t('b_o_n', g.c.r + 1)}. ${t('b_o_p')}</div>`); sync(); },
 lit(k) { Snd.tone(TONE[k], 1); const e = K.el.scene.querySelector('.w' + k); if (e) { e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); } },
 hint: () => (G().st === 'play' ? 'b_worms' : null),
 view(i) { const g = G(); return g.st === 'q' ? ask.view(i) : g.st === 'play' ? { i, r: g.c.r, at: g.c.at, n: g.c.s.length } : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.st === 'q') return ask.act(i, a, 'b_party'); if (g.st !== 'play' || g.busy) return; if (a.k === 'again') return this.listen(); if (a.k !== 'glow' || +a.v % 2 !== i || !(a.v >= 0 && a.v < 6)) return; this.lit(+a.v); const al = alive();
  if (+a.v === c.s[c.at]) { c.at++; if (c.at < c.s.length) return sync(); g.st = 'won'; sync(); await wait(700); if (!al()) return; Snd.fx('good'); K.el.scene.querySelector('.bworms').classList.add('all'); await wait(1300); if (!al()) return; if (c.r < 2) { K.el.scene.querySelector('.bworms').classList.remove('all'); return this.round(c.r + 1); } return this.end(); }
  g.st = 'x'; Snd.fx('bad', .6); g.x.wo = (g.x.wo || 0) + 1; sync(); await wait(900); if (!al()) return; if ((g.x.wo === 1 || g.x.wo === 6) && !(await say('b_wobad'))) return; this.listen();
 },
 end() { K.el.scene.querySelector('.bworms').classList.add('all'); win('b_worms', 'b_wowin', () => { put(''); ask.start(3); }); }, solve() { G().c.r < 2 ? this.round(G().c.r + 1) : this.end(); },
};
CH.b_party = {
 async enter() { Snd.music(null); Snd.amb(null); Snd.preload(['cheer', 'steps']); setBg('b_hide'); hud(''); G().st = 'intro'; if (!(await say('b_pa1'))) return; const g = G(); K.clearLive(); g.st = 'hide'; this.q = { t: 0, n: 0, on: 0 }; g.c = {}; this.draw(); sync(); },
 draw() { hud(`<div class="bhush"><h2>${t('b_h_tv')}</h2><div>${[0, 1].map(i => `<span class="h${i}">${bun(mine(i))}<b>${esc(nm(i))}</b></span>`).join('')}</div><u><i></i></u></div>`); },
 view(i) { const g = G(); return g.st === 'blow' ? { b: g.c.b[i] } : g.st === 'card' ? { j: g.c.j } : {}; },
 tick(dt) {
  const g = G(), q = this.q; if (g.st !== 'hide' || g.busy || !q) return; const L = K.live, on = [0, 1].map(i => !!(L[i] && L[i].h)), both = on[0] && on[1]; [0, 1].forEach(i => { const e = K.el.hud.querySelector('.h' + i); if (e) e.classList.toggle('on', on[i]); });
  if (both) q.t += dt; else if (q.t > .8) { q.t = 0; q.b = (q.b || 0) + 1; Snd.fx('giggle', .7); if (q.b === 1 || q.b === 5) { q.n = 0; quip('b_pabad'); } } const bar = K.el.hud.querySelector('.bhush u i'); if (bar) bar.style.transform = `scaleX(${Math.min(1, q.t / 15)})`;
  if (q.t > 2 && q.n === 0) { q.n = 1; quip('b_s1'); } else if (q.t > 8.5 && q.n === 1) { q.n = 2; quip('b_s2'); } if (q.t >= 15) this.light();
 },
 async light() { const g = G(), al = alive(); g.st = 'x'; hud(''); g.busy = 1; sync(); await film('b_surprise', true); if (!al()) return; g.busy = 0; Snd.music('b_party'); setBg('b_party', true); this.ban(); filmOff(); if (!(await say('b_sp1', 'b_sp2', 'b_sp3', 'b_sp4'))) return; this.card(0); },
 ban(x) { hud(`<div class="bban"><span>${t('b_banner', esc(nm(0)), esc(nm(1)))}</span></div>${x || ''}`); },
 card(j) { const g = G(), x = g.x, o = other(j), q = n => esc(String((x[n] || ['…', '…'])[o])); g.st = 'card'; g.c = { j }; Snd.fx('book'); hud(`<div class="bpost"><div class="pic">${bun(mine(j))}</div><div><h2>${t('b_pc_to', esc(nm(j)))}</h2><small>${t('b_pc_best')}</small><p class="big">${q('q2')}</p><small>${t('b_pc_laugh', esc(nm(o)))}</small><p>${q('q3')}</p><em>${t('b_pc_cake', t('b_flav')[(x.q1 || [0, 0])[o]] || '', esc(nm(o)))}</em></div></div>`); sync(); },
 async act(i, a) {
  const g = G(), c = g.c; if (g.busy) return; if (g.st === 'card' && a.k === 'bnext' && a.v === c.j) { if (c.j === 0) return this.card(1); g.st = 'x'; this.ban(); if (await say('b_sp5')) this.blow(); return; }
  if (g.st === 'blow' && a.k === 'blow') { const n = performance.now(); c.b[i]++; c.t[i] = n; const e = K.el.hud.querySelector('.f' + i); if (e) { e.classList.remove('puff'); void e.offsetWidth; e.classList.add('puff'); } sync(); if (n - c.t[other(i)] < 2000) return this.wish(); }
 },
 blow() { const g = G(); g.st = 'blow'; g.c = { b: [0, 0], t: [-1e6, -1e6] }; this.ban(`<div class="bcandles">${[0, 1].map(i => `<svg class="f${i}" viewBox="0 0 40 130"><path d="M12 50h16v76H12z" fill="${i ? BL : PK}" stroke="${INK}" stroke-width="2.5"/><path d="M12 68l16-10M12 88l16-10M12 108l16-10" stroke="#fff3df" stroke-width="4"/><path d="M20 50V42" stroke="${INK}" stroke-width="3"/><path class="fl" d="M20 6q14 18 8 30-8 9-16 0-6-12 8-30z" fill="${YE}" stroke="#f08a3c" stroke-width="3"/></svg>`).join('')}</div><div class="tip">${t('b_bl_tv')}</div>`); sync(); },
 async wish() { const g = G(), al = alive(); g.st = 'x'; K.el.hud.querySelectorAll('.bcandles svg').forEach(e => e.classList.add('out')); Snd.fx('cheer'); sync(); K.done('b_party'); await wait(4200); if (al()) go('b_out'); },
};
CH.b_out = {
 async enter() {
  const g = G(), al = alive(); K.saveOff(); Snd.amb(null); Snd.music('b_dawn', false); if (!g.when) g.when = Date.now(); setBg('b_dawn', false, true); g.busy = 1; sync(); await film('b_dawn', true); if (!al()) return; g.busy = 0; const m = Math.round(g.ms / 60000); g.st = 'page'; g.c = { m, h: g.n.hints, when: g.when }; filmOff(); sync();
  hud(`<div class="page bpage"><h1>${t('b_out_h')}</h1><div class="bduo">${bun(mine(0))}${bun(mine(1))}</div><p class="names"><span>${esc(nm(0))}</span><span>${esc(nm(1))}</span></p><dl><dt>${t('b_out_t')}</dt><dd>${m} min</dd><dt>${t('b_out_hi')}</dt><dd>${g.n.hints}</dd></dl><p class="rank">${t('b_out_s')}</p></div>`); await wait(4500); if (al()) quip('b_end');
 },
 view() { const g = G(), x = g.x; return g.st === 'page' ? { ...g.c, names: [nm(0), nm(1)], as: x.as || [0, 1], q: x.q2 || ['', ''] } : {}; }, act(i, a) { if (a.k === 'again') K.again(); },
};
TV.add({ id: 'bunny', title: 'b_title', tag: 'b_tag', note: 'b_note', bg: 'b_cover', mark: 'Carrot Clash ♥', first: 'b_start', line: 'b_in1', order: ORDER, quips: ['b_h1', 'b_h2'], solo: 0, music: 'b_theme', amb: 'b_amb' }, CH);
Object.assign(TV.face, { h: 'b_b4', r: 'b_b6', s: 'b_b14' });
Object.assign(TV.vo, { b_start: 'b_in b_kn', b_cake: 'b_ck b_q1', b_shelf: 'b_sh b_q2', b_wrap: 'b_wr', b_carry: 'b_ca', b_worms: 'b_wo b_q3', b_party: 'b_pa b_s', b_out: 'b_end' });
Object.assign(Scene.NIGHTS, { b_start: ['b_door', 'b_b4', 'b_b6'], b_cake: ['b_cake', 'b_tops'], b_shelf: ['b_work', 'b_deco'], b_wrap: ['b_tops'], b_carry: ['b_hill2', 'b_cakeside', 'b_b14'], b_worms: ['b_garden', 'b_worm'], b_party: ['b_hide', 'b_party', 'last_b_surprise'], b_out: ['b_dawn', 'last_b_dawn'] });
K.idle('bunny', ['b_id1', 'b_id2'], ['b_carry', 'b_party']);
DATA.bunnyTest = { cake, solutions, shelf, wrap, song, OPP, KNOCK };

/* ====================================================================== the phones ====================================================================== */
const Q = Phone.kit, { $, $$, big, btn, act, live, L, C, ot, buzz } = Q, p = Q.t;
let nameV = [], as = [];
const SCR = {
 bcard: { cls: 'scroll', k: c => c.done + '' + c.tk, h: c => (c.done ? big(p('b_seat')) : `<div class="cardf"><h1>${p('b_card')}</h1><label>${p('b_name')}<input name="bn" maxlength="14" autocomplete="off" value="${esc(nameV[Q.me()] || (Q.v.p[Q.me()] || {}).n || '')}"></label><fieldset><legend>${p('b_as')}</legend><div class="bpick">${D.who.map(n => `<button data-a="b-as" data-v="${n}" aria-pressed="${as[Q.me()] === n}" ${c.tk === n ? 'disabled' : ''}>${bun(n)}</button>`).join('')}</div></fieldset>${btn('b-card', p('b_go'), 'main')}</div>`), u: c => { if (c.done) return; const m = Q.me(); if (as[m] === c.tk) as[m] = null; $('[data-a=b-card]').disabled = !($('[name=bn]').value.trim() && as[m] != null); } },
 bknock: { k: c => c.r + '', h: c => `<h1>${p('b_k_you')}</h1><div class="bpat">${Array.from({ length: 8 }, (_, k) => `<i class="${c.l.includes(k) ? 'on' : ''}">${k + 1}</i>`).join('')}</div><p class="small">${p('b_k_how')}</p><div class="bpad knock" data-pad="b-knock"><b>${p('b_k_tap')}</b></div>` },
 bcake: { cls: 'scroll', k: c => JSON.stringify([c.p, L.it, c.n, c.u, L.put]), h: c => { const P = c.p.slice(); for (const k in L.put || {}) P[k] = L.put[k]; return `<h1>${p(c.col ? 'b_c_cols' : 'b_c_rows')}</h1><div class="binfo ${c.col ? 'col' : 'rw'}">${c.l.map((g, n) => `<div><b>${p(c.col ? 'b_c_col' : 'b_c_row')[n]}</b><span>${g.map(k => top_(k)).join('')}</span></div>`).join('')}</div><p class="small">${c.n != null ? p('b_c_ok', c.n) : p('b_c_pick')}</p><div class="bitems">${c.items.map(([k, n]) => { const left = n - P.filter(x => x === k).length; return `<button data-a="b-it" data-v="${k}" aria-pressed="${L.it === k}" aria-label="${p('b_t')[k]}" class="${left > 0 ? '' : 'used'}">${top_(k)}${n > 1 ? `<small>${left}</small>` : ''}</button>`; }).join('')}</div><div class="bgrid">${P.map((k, i) => `<button data-a="b-cell" data-v="${i}">${k == null ? '' : top_(k)}</button>`).join('')}</div>${btn('b-chef', p('b_c_go'), 'main', P.every(x => x != null) ? '' : ' disabled')}`; }, on: () => {} },
 bq: { cls: 'scroll', k: c => c.v + '|' + c.n + '|' + (c.n === 1 ? L.fl : ''), h: c => (c.v ? big(p('b_noted'), p('b_wait', ot())) : `<div class="mid tpv"><small>${p('b_priv')}</small><p class="tq">${p('b_q' + c.n, ot())}</p>${c.n === 1 ? `<div class="bflav">${p('b_flav').map((f, i) => `<button class="btn" data-a="b-fl" data-v="${i}">${f}</button>`).join('')}</div>` : `<textarea name="bt" maxlength="80" rows="3" placeholder="${p('b_qph')}"></textarea>${btn('b-say', p('b_qgo'), 'main')}`}</div>`), on: c => { if (!c.v) buzz([40, 60, 40]); } },
 bshelf: { cls: 'scroll', k: c => JSON.stringify([c.f, c.m, c.o, c.u]), h: c => `<h1>${p(c.a ? 'b_s_a' : 'b_s_b')}</h1><p class="small">${c.m != null && c.o ? p('b_s_diff') : c.o ? p('b_s_one', ot()) : p('b_s_how')}</p><div class="bphoto">${c.l.map((o, i) => `<button data-a="b-mark" data-v="${i}" aria-pressed="${c.m === i}" ${c.f.includes(i) ? 'disabled' : ''}>${toy(o)}</button>`).join('')}</div><p class="small">${p('b_s_n', c.f.length)}</p>` },
 bwrap: { cls: 'scroll', k: c => c.u + '|' + L.c, h: c => (c.paper ? `<h1>${p('b_w_net')}</h1>${net(c.net)}<p>${p('b_w_net2', ot())}</p>` : `<h1>${p('b_w_cube')}</h1><p class="small">${p('b_w_cube2', ot())}</p><div class="bcubes">${c.l.map((f, i) => `<button data-a="b-cube" data-v="${i}" aria-pressed="${L.c === i}">${cube(f)}</button>`).join('')}</div>${btn('b-cubeok', p('b_w_go'), 'main', L.c == null ? ' disabled' : '')}`), on: c => { if (L.cu !== c.u) { L.cu = c.u; if (L.c != null) { L.c = null; Q.render(); } } } },
 btray: { k: () => '', h: () => `<h1>${p('b_y_h')}</h1><p class="small">${p('b_y_how')}</p><div class="bpad tray" data-pad="b-tray"><u></u><i></i></div>`, on: () => { L.h = .5; live({ h: .5 }); } },
 bworms: { k: c => c.r + '', h: c => `<h1>${p('b_o_h')}</h1><p class="small">${p('b_o_p')}</p><div class="bglow">${[0, 2, 4].map(k => `<div class="bpad" style="--k:${WORM[k + c.i]}" data-pad="b-glow" data-v="${k + c.i}">${worm(k + c.i)}</div>`).join('')}</div>${btn('b-again', p('b_o_again'), 'quiet')}` },
 bhide: { k: () => '', h: () => `<h1>${p('b_h_h')}</h1><p class="small">${p('b_h_how')}</p><div class="bpad hide" data-pad="b-hide"><b>${p('b_h_tv')}</b></div>`, on: () => live({ h: 0 }) },
 bpost: { k: c => c.j + '', h: () => big(p('b_pc_ph'), '', btn('b-next', p('b_next'), 'main')) },
 bblow: { k: () => '', h: () => `<h1>${p('b_bl_h')}</h1><p class="small">${p('b_bl_how')}</p><div class="bpad blow" data-pad="b-blow"><svg viewBox="0 0 40 130"><path d="M12 50h16v76H12z" fill="${PK}" stroke="${INK}" stroke-width="2.5"/><path d="M12 68l16-10M12 88l16-10M12 108l16-10" stroke="#fff3df" stroke-width="4"/><path d="M20 6q14 18 8 30-8 9-16 0-6-12 8-30z" fill="${YE}" stroke="#f08a3c" stroke-width="3"/></svg></div>` },
 bout: { cls: 'scroll', k: () => '', h: () => `<div class="mid"><canvas class="keep" width="1080" height="1350"></canvas>${btn('b-save', p('b_save'), 'main')}${btn('again', p('another'), 'quiet')}</div>`, on: c => photo(c) },
};
const pads = {
 'b-knock': { down(e, el) { act({ k: 'knock' }); buzz(20); el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); } },
 'b-tray': { down(e, el, d) { d.y = e.clientY; d.h = L.h; }, move(e, el, d) { L.h = clamp(d.h - (e.clientY - d.y) / (el.clientHeight * .8), 0, 1); el.querySelector('i').style.bottom = L.h * 78 + '%'; live({ h: +L.h.toFixed(3) }); } },
 'b-glow': { down(e, el) { act({ k: 'glow', v: +el.dataset.v }); buzz(15); const w = el.querySelector('.bworm'); w.classList.remove('on'); void w.offsetWidth; w.classList.add('on'); } },
 'b-hide': { down(e, el) { el.classList.add('on'); el.querySelector('b').textContent = p('b_h_let'); L.hold = 1; live({ h: 1 }); }, up(e, el) { el.classList.remove('on'); el.querySelector('b').textContent = p('b_h_tv'); L.hold = 0; live({ h: 0 }); buzz(60); } },
 'b-blow': { down(e, el, d) { d.y = e.clientY; d.ok = 1; }, move(e, el, d) { if (d.ok && d.y - e.clientY > el.clientHeight * .22) { d.ok = 0; act({ k: 'blow' }); buzz([20, 20, 20]); el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); } } },
};
function click(a, x, b, c) {
 if (!a.startsWith('b-')) return false; const m = a.slice(2), re = () => Q.render();
 if (m === 'as') { as[Q.me()] = +x; $$('[data-a=b-as]').forEach(q => q.setAttribute('aria-pressed', q === b)); SCR.bcard.u(c); }
 else if (m === 'card') act({ k: 'bcard', name: $('[name=bn]').value, as: as[Q.me()] });
 else if (m === 'it') { L.it = L.it === +x ? null : +x; re(); }
 else if (m === 'cell') { const P = c.p[+x]; if (L.it == null && P == null) return true; const n = L.it != null ? c.items.find(q => q[0] === L.it)[1] : 0; act({ k: 'put', v: +x, it: L.it }); if (n && c.p.filter(q => q === L.it).length + 1 >= n) L.it = null; }
 else if (m === 'chef') act({ k: 'chef' }); else if (m === 'fl') act({ k: 'bq', v: +x }); else if (m === 'say') { const v = $('[name=bt]').value.trim(); if (v) act({ k: 'bq', v }); }
 else if (m === 'mark') act({ k: 'mark', v: c.m === +x ? null : +x }); else if (m === 'cube') { L.c = +x; re(); } else if (m === 'cubeok') act({ k: 'parcel', v: L.c, u: c.u });
 else if (m === 'again') act({ k: 'again' }); else if (m === 'next') act({ k: 'bnext', v: c.j }); else if (m === 'save') Q.savePic($('.keep'), 'surprise.png'); return true;
}
Phone.add({ screens: SCR, map: { b_start: { cards: 'bcard', knock: 'bknock' }, b_cake: { play: 'bcake', q: 'bq' }, b_shelf: { play: 'bshelf', q: 'bq' }, b_wrap: { play: 'bwrap' }, b_carry: { play: 'btray' }, b_worms: { play: 'bworms', q: 'bq' }, b_party: { hide: 'bhide', card: 'bpost', blow: 'bblow' }, b_out: { page: 'bout' } }, click, pads });
document.addEventListener('input', e => { if (e.target.name === 'bn') { nameV[Q.me()] = e.target.value; SCR.bcard.u(C()); } });
// a finger that stays down says so again and again, so that one lost message does not end the hiding
setInterval(() => { if (L.hold) live({ h: 1 }); }, 400);
async function photo(c) {
 const cv = $('.keep'), g = cv.getContext('2d'), W = 1080; g.fillStyle = '#fff3df'; g.fillRect(0, 0, W, 1350); const [im, a, b] = await Promise.all([Q.load('img/b_party.webp'), Q.load(`img/b_b${c.as[0]}.webp`), Q.load(`img/b_b${c.as[1]}.webp`), document.fonts ? document.fonts.load('700 60px Grand', 'Aąę').catch(() => {}) : 0]); g.textAlign = 'center';
 const fit = (s, y, z, max, x) => { do { g.font = `700 ${z}px Grand`; z -= 2; } while (g.measureText(s).width > max && z > 18); g.fillText(s, x || W / 2, y); }, lines = (s, y, z, max) => { g.font = `500 ${z}px Aleg`; const o = []; let l = ''; for (const w of s.split(' ')) { if (g.measureText(l + ' ' + w).width > max && l) { o.push(l); l = w; } else l = l ? l + ' ' + w : w; } o.push(l); o.slice(0, 3).forEach((q, i) => g.fillText(q, W / 2, y + i * z * 1.2)); };
 if (im) g.drawImage(im, 0, 0, 1920, 1080, 40, 40, 1000, 562); g.fillStyle = PK; fit(p('b_banner', c.names[0], c.names[1]), 172, 60, 345, 541); if (a) g.drawImage(a, 60, 520, 172, 360); if (b) g.drawImage(b, 848, 520, 172, 360);
 g.fillStyle = PK; fit(p('b_out_h'), 740, 84, 600); g.fillStyle = INK; [0, 1].forEach(j => { const y = 930 + j * 165; g.fillStyle = PK; fit(p('b_pc_to', c.names[j]), y, 36, 900); g.fillStyle = INK; lines(`${p('b_pc_best')} ${c.q[1 - j]}`, y + 46, 34, 900); });
 g.fillStyle = INK; g.font = '500 30px Aleg'; g.fillText(`${new Date(c.when).toLocaleDateString(Q.lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}   ${p('b_out_t')}: ${c.m} min`, W / 2, 1290);
}
})();
