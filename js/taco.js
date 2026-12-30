// Extra Hot. A taco drive-in in the desert, 1986, one night shift. TV chapters first, phone screens below.
(() => {
'use strict';
const K = TV.kit, { esc } = Scene, { rnd, shuffle, other, wait, hud, put, say, quip, sync, setBg, film, filmOff, veil, go, nm, tx } = K, t = K.T;
const G = () => K.G, ok2 = a => a[0] && a[1], clamp = (v, a, b) => Math.max(a, Math.min(b, v)), range = n => Array.from({ length: n }, (_, i) => i);
const ORDER = ['q_order', 'q_arcade', 'q_neon', 'q_soda', 'q_ice', 'q_vault'];

/* ====================================================================== words ====================================================================== */
Object.assign(TEXT.en, {
 q_title: 'Extra Hot', q_tag: 'A taco drive-in, 1986. Get the secret sauce recipe out of the vault.', q_note: 'A little over an hour, and tricky. You need both phones.',
 q_form: 'Application for the night shift', q_name: 'Your name', q_perf: 'Your perfect taco', q_perf2: 'Kept on file. Do not show it to the other one.', q_part: ['Shell', 'Filling', 'Topping'], q_sign: 'Hand it in', q_signed: 'On file. Look at the TV.', q_shift: 'Night shift',
 q_food: [['crunchy shell', 'soft tortilla', 'blue shell', 'red shell'], ['beef', 'beans', 'chicken', 'prawn'], ['cheese', 'lettuce', 'guacamole', 'tomato']], q_nth: ['the first', 'the second', 'the third', 'the fourth'],
 q_o_h: 'What you can hear', q_o_how: 'The other lines are on the other phone. Tap a thing, then a taco.', q_o_more: '+ taco', q_o_less: '− taco', q_o_go: 'Order up!', q_o_tv: 'Car {0} of 3', q_o_tv2: 'Line 1, line 2, line 3… in turns', q_o_no: 'Not the right order',
 q_op: { base: '{0} tacos, please. All of them: {1}, {2}, {3}.', all: 'Actually, all of them with {0}.', one: 'Hang on. {0} with {1}.', rep: 'Wherever you have {0}, make that {1}.', swap: 'Swap {0} and {1}. We changed seats.', del: 'Forget {0}. He is not hungry.', dup: 'One more at the end, exactly like {0}.', same: 'For {0}, the same {2} as {1}.' }, q_num: ['', 'One', 'Two', 'Three', 'Four'], q_pt: ['shell', 'filling', 'topping'],
 q_a_mv: 'You move the taco', q_a_ld: 'You work the lid', q_a_mvh: 'Slide your finger. Watch the TV.', q_a_ldh: 'Hold to close the lid. Let go to open it.', q_a_bad: 'Must never get in. Only you know:', q_a_shut: 'Closed', q_a_open: 'Open',
 q_n_h: 'The breaker box', q_n_how: 'Your switches. Only {0} can see what they do.', q_n_oth: 'What the switches of {0} do', q_n_ph: 'Your half of the photo', q_n_ph2: 'These letters should glow, the others should be dark.', q_n_tv: 'Make the sign look like the photo', q_n_r: 'Alarm {0} of 2', q_n_sw: 'Switch {0}',
 q_s_h: 'Your cup', q_s_oth: 'The cup of {0} holds {1}.', q_s_how: 'Nobody knows how much is in it, except the one who knows its size.', q_s_fill: 'Fill my cup', q_s_dump: 'Empty my cup', q_s_to: 'Pour into the cup of {0}', q_s_big: 'Pour into the big cup', q_s_from: 'Fill up from the big cup', q_s_bdump: 'Empty the big cup', q_s_go: 'Put the big cup on the scale', q_s_tv: 'Exactly {0} in the big cup', q_s_tv2: 'The big cup holds {0}', q_s_bigc: 'big cup', q_s_r: 'Lock {0} of 2', q_s_no: ['Too little', 'Too much'],
 q_i_h: 'Push off', q_i_how: 'You slide until something stops you: a wall, a box or {0}. Your button is the ring in your colour.', q_i_new: 'Back to the start', q_i_tv: 'Both of you on your own button', q_i_r: 'Lock {0} of 2',
 q_v_card: 'Ingredients', q_v_r: { ord: ['Crumbs of {0} tacos', 'Crumbs of {0} tacos, and an apology for {1}'], arc: ['One dusty thing from an arcade machine', 'One dusty thing from an arcade machine, after {0}× game over'], neon: ['Three drops from a neon sign, {0} switches later'], soda: ['Whatever was left of the cola: a lot'], ice: ['The cold from {0} slides across a freezer'], hint: ['No advice from anyone', 'Advice, {0} pinches'], two: ['Two people who talk to each other'] },
 q_m_h: 'The perfect taco for {0}', q_m_how: 'You know this. No asking.', q_m_go: 'Serve it', q_m_wait: 'Served. {0} is still cooking.', q_m_tv: 'Make each other’s perfect taco', q_m_tv2: 'From what you know about each other', q_m_for: 'For {0}', q_m_ok: '{0} of 3',
 q_y_h: 'Name the sauce', q_y_ph: 'A name, not a number', q_y_go: 'Suggest it', q_y_w: '{0} has to agree.', q_y_c: '{0} wants to call the sauce that.', q_y_y: 'That is it', q_y_n: 'Another name', q_y_tv: 'The sauce needs a name',
 q_z_by: 'made by {0} and {1}', q_z_t: 'Shift', q_z_hi: 'Hints', q_z_f: 'One night only, never the same again', q_save: 'Save the label',
});
Object.assign(TEXT.pl, {
 q_title: 'Ekstra ostre', q_tag: 'Bar z taco przy autostradzie, rok 1986. Wynieście ze skarbca przepis na tajny sos.', q_note: 'Trochę ponad godzinę i podchwytliwie. Potrzebne są oba telefony.',
 q_form: 'Podanie: nocna zmiana', q_name: 'Twoje imię', q_perf: 'Twoje idealne taco', q_perf2: 'Trafi do akt. Nie pokazuj go drugiej osobie.', q_part: ['Muszla', 'Nadzienie', 'Dodatek'], q_sign: 'Oddaj podanie', q_signed: 'W aktach. Patrz na telewizor.', q_shift: 'Nocna zmiana',
 q_food: [['chrupiąca muszla', 'miękka tortilla', 'niebieska muszla', 'czerwona muszla'], ['wołowina', 'fasola', 'kurczak', 'krewetka'], ['ser', 'sałata', 'guacamole', 'pomidor']], q_nth: ['pierwsze', 'drugie', 'trzecie', 'czwarte'],
 q_o_h: 'Co słyszysz', q_o_how: 'Pozostałe linijki są na drugim telefonie. Dotknij rzeczy, a potem taco.', q_o_more: '+ taco', q_o_less: '− taco', q_o_go: 'Wydajemy!', q_o_tv: 'Samochód {0} z 3', q_o_tv2: 'Linijka 1, linijka 2, linijka 3… na zmianę', q_o_no: 'To nie to zamówienie',
 q_op: { base: 'Taco razy {0}. Wszystkie takie: {1}, {2}, {3}.', all: 'Albo nie. We wszystkich ma być {0}.', one: 'Chwileczkę. Taco {0}: {1}.', rep: 'Wszędzie, gdzie jest {0}, ma być {1}.', swap: 'Zamieńcie miejscami {0} i {1}. Przesiedliśmy się.', del: 'Bez {0}. Jemu się odechciało.', dup: 'I jeszcze jedno na końcu, dokładnie takie jak {0}.', same: 'Taco {0}: {2} jak {1}.' }, q_num: ['', '1', '2', '3', '4'], q_pt: ['muszla taka', 'nadzienie takie', 'dodatek taki'], q_nth2: ['pierwszego', 'drugiego', 'trzeciego', 'czwartego'],
 q_a_mv: 'Przesuwasz taco', q_a_ld: 'Pilnujesz pokrywki', q_a_mvh: 'Przesuwaj palcem. Patrz na telewizor.', q_a_ldh: 'Przytrzymaj, żeby zamknąć. Puść, żeby otworzyć.', q_a_bad: 'To nie może wpaść. Wiesz o tym tylko ty:', q_a_shut: 'Zamknięte', q_a_open: 'Otwarte',
 q_n_h: 'Skrzynka z bezpiecznikami', q_n_how: 'Twoje przełączniki. Co robią, widzi tylko {0}.', q_n_oth: 'Co robią przełączniki, które ma {0}', q_n_ph: 'Twoja połowa zdjęcia', q_n_ph2: 'Te litery mają świecić, pozostałe mają być ciemne.', q_n_tv: 'Szyld ma wyglądać jak na zdjęciu', q_n_r: 'Alarm {0} z 2', q_n_sw: 'Nr {0}',
 q_s_h: 'Twój kubek', q_s_oth: 'Kubek, który ma {0}, mieści {1}.', q_s_how: 'Ile jest w środku, wie tylko ten, kto zna rozmiar.', q_s_fill: 'Napełnij mój kubek', q_s_dump: 'Wylej mój kubek', q_s_to: 'Przelej do kubka obok ({0})', q_s_big: 'Przelej do dużego kubka', q_s_from: 'Dolej sobie z dużego kubka', q_s_bdump: 'Wylej duży kubek', q_s_go: 'Postaw duży kubek na wadze', q_s_tv: 'W dużym kubku dokładnie {0}', q_s_tv2: 'Duży kubek mieści {0}', q_s_bigc: 'duży kubek', q_s_r: 'Zamek {0} z 2', q_s_no: ['Za mało', 'Za dużo'],
 q_i_h: 'Odepchnij się', q_i_how: 'Jedziesz, dopóki coś cię nie zatrzyma: ściana, skrzynia albo {0}. Twój przycisk to pierścień w twoim kolorze.', q_i_new: 'Od początku', q_i_tv: 'Oboje na swoich przyciskach', q_i_r: 'Zamek {0} z 2',
 q_v_card: 'Składniki', q_v_r: { ord: ['Okruchy, liczba taco: {0}', 'Okruchy, liczba taco: {0}, i przeprosiny, liczba pomyłek: {1}'], arc: ['Jedno zakurzone coś z automatu do gier', 'Jedno zakurzone coś z automatu do gier, koniec gry razy {0}'], neon: ['Trzy krople z neonu, po {0} przełączeniach'], soda: ['Reszta coli, czyli bardzo dużo'], ice: ['Chłód z lodowiska, liczba poślizgów: {0}'], hint: ['Ani jednej dobrej rady', 'Dobre rady, szczypty: {0}'], two: ['Dwoje ludzi, którzy ze sobą rozmawiają'] },
 q_m_h: 'Idealne taco. Będzie je jeść {0}', q_m_how: 'Przecież to wiesz. I nie wolno pytać.', q_m_go: 'Podaj', q_m_wait: 'Podane. {0} jeszcze gotuje.', q_m_tv: 'Zróbcie sobie nawzajem idealne taco', q_m_tv2: 'Z tego, co o sobie wiecie', q_m_for: 'Je {0}', q_m_ok: '{0} z 3',
 q_y_h: 'Nazwijcie sos', q_y_ph: 'Nazwa, nie numer', q_y_go: 'Zaproponuj', q_y_w: '{0} musi się zgodzić.', q_y_c: 'Tak chce nazwać sos {0}.', q_y_y: 'To jest to', q_y_n: 'Inna nazwa', q_y_tv: 'Sos potrzebuje nazwy',
 q_z_by: 'zrobili {0} i {1}', q_z_t: 'Zmiana', q_z_hi: 'Podpowiedzi', q_z_f: 'Tylko tej nocy, nigdy więcej taki sam', q_save: 'Zapisz etykietę',
});
const H = (en, pl) => ({ en, pl });
Object.assign(DATA.hints, {
 q_order: H(['Read the lines out loud in turns, by number: one, two, three. Change the tray after every single line, not at the end.', 'Later lines win. If line two says cheese and line five says tomato, it is tomato.', 'When it is wrong, clear your heads and play the whole order again from line one. Most mistakes happen when two tacos swap places.'], ['Czytajcie linijki na głos na zmianę, według numerów: pierwsza, druga, trzecia. Zmieniajcie tacę po każdej, a nie na końcu.', 'Wygrywa późniejsza. Jeśli w drugiej jest ser, a w piątej pomidor, to ma być pomidor.', 'Gdy jest źle, zacznijcie całe zamówienie od pierwszej linijki. Najwięcej pomyłek bierze się z zamiany miejsc.']),
 q_arcade: H(['Before it starts, tell each other your two forbidden things. Say them as one short list of four.', 'The one with the lid is the last chance. A short “close!” is enough.', 'Do not chase everything. You only need enough good things, and you may miss as many as you like.'], ['Zanim się zacznie, powiedzcie sobie, jakie dwie rzeczy są zakazane. Zróbcie z nich jedną listę czterech.', 'Pokrywka to ostatnia szansa. Wystarczy krótkie „zamknij!”.', 'Nie gońcie za wszystkim. Potrzeba tylko kilku dobrych rzeczy, a przepuścić można, ile się chce.']),
 q_neon: H(['Look for a letter that only one switch can change. That switch is decided at once: on or off.', 'Once a switch is decided, cross it out and look again. Now another letter has only one switch left.', 'Count in pairs. A letter that is flipped twice looks as if nobody had touched it.'], ['Poszukajcie litery, którą zmienia tylko jeden przełącznik. O nim wiecie wtedy wszystko: włączyć czy nie.', 'Gdy przełącznik jest ustalony, skreślcie go i szukajcie dalej. Teraz inna litera ma już tylko jeden.', 'Liczcie parami. Litera przełączona dwa razy wygląda tak, jakby nikt jej nie dotknął.']),
 q_soda: H(['First tell each other the two sizes. Then forget the taps for a moment and play with the two numbers.', 'When you pour a full cup into a smaller one, what stays behind is the difference. That is how you measure a new amount.', 'The big cup can collect. Think of the target as a sum: one leftover, plus one full cup.'], ['Najpierw powiedzcie sobie oba rozmiary. Potem na chwilę zapomnijcie o kranie i pobawcie się dwiema liczbami.', 'Gdy przelewacie pełny kubek do mniejszego, zostaje różnica. Tak odmierza się nową ilość.', 'Duży kubek zbiera. Pomyślcie o wyniku jak o sumie: jedna reszta plus jeden pełny kubek.']),
 q_ice: H(['Work backwards. To stop on your button, what has to be right behind it? A wall, a box, or the other one of you?', 'You can use each other as a wall. Park one of you first, then slide the other one into place.', 'The first one to reach a button may have to leave it again. Look for the order in which both can stay.'], ['Idźcie od końca. Co musi być tuż za przyciskiem, żeby się na nim zatrzymać? Ściana, skrzynia czy to drugie z was?', 'Możecie być dla siebie ścianą. Najpierw zaparkujcie jedno, a potem podjedźcie drugim.', 'Kto pierwszy stanie na przycisku, może będzie musiał z niego zjechać. Szukajcie kolejności, w której oboje zostają.']),
});

/* ====================================================================== pictures ====================================================================== */
const food = (a, k, c) => `<i class="qfd ${c || ''}" style="background-position:${k * 33.333}% ${a * 50}%"></i>`, fname = (a, k, T) => T('q_food')[a][k];
const taco = (x, c) => `<div class="qtc ${c || ''}">${x[2] == null ? '<i class="qno"></i>' : food(2, x[2])}${x[1] == null ? '<i class="qno"></i>' : food(1, x[1])}${x[0] == null ? '<i class="qno"></i>' : food(0, x[0])}</div>`;
const SIGN = 'TACOORBIT', signHtml = (m, dim) => `<div class="qsign"><span>${[0, 1, 2, 3].map(i => `<b class="${m >> i & 1 ? 'on' : ''}">${SIGN[i]}</b>`).join('')}</span><span>${[4, 5, 6, 7, 8].map(i => `<b class="${m >> i & 1 ? 'on' : ''}">${SIGN[i]}</b>`).join('')}</span></div>`;

/* ====================================================================== puzzles ====================================================================== */
// An order is a list of edits. Applying them one after another gives the tray.
const apply = (tr, o) => { const c = tr.map(x => x.slice()); if (o.k === 'base') return range(o.n).map(() => o.v.slice()); if (o.k === 'all') c.forEach(x => { x[o.a] = o.v; }); if (o.k === 'one') c[o.i][o.a] = o.v; if (o.k === 'rep') c.forEach(x => { if (x[o.a] === o.v) x[o.a] = o.w; }); if (o.k === 'swap') [c[o.i], c[o.j]] = [c[o.j], c[o.i]]; if (o.k === 'del') c.splice(o.i, 1); if (o.k === 'dup') c.push(c[o.i].slice()); if (o.k === 'same') c[o.i][o.a] = c[o.j][o.a]; return c; };
const run = l => l.reduce(apply, []);
function order(r) {
 const L = [4, 6, 8][r], kinds = [['one', 'one', 'all', 'rep', 'dup'], ['one', 'one', 'rep', 'swap', 'del', 'dup', 'same'], ['one', 'one', 'rep', 'swap', 'del', 'dup', 'same', 'swap', 'all']][r];
 for (;;) {
  const l = [{ k: 'base', n: r ? 3 : 2, v: [rnd(4), rnd(4), rnd(4)] }]; let tr = run(l), g = 0;
  while (l.length < L && g++ < 300) { const k = kinds[rnd(kinds.length)], n = tr.length, a = rnd(3), o = { k }; if (k === 'one') Object.assign(o, { i: rnd(n), a, v: rnd(4) }); if (k === 'all') Object.assign(o, { a, v: rnd(4) }); if (k === 'rep') { o.a = a; o.v = tr[rnd(n)][a]; o.w = rnd(4); } if (k === 'swap' || k === 'same') { o.i = rnd(n); o.j = rnd(n); if (o.i === o.j) continue; if (k === 'swap' && o.i > o.j) [o.i, o.j] = [o.j, o.i]; o.a = a; } if (k === 'del') { if (n < 3) continue; o.i = rnd(n); } if (k === 'dup') { if (n > 3) continue; o.i = rnd(n); }
   if (l[l.length - 1].k === k || l.filter(x => x.k === k).length >= (k === 'one' ? 3 : 1 + (r > 1))) continue; const next = apply(tr, o); if (JSON.stringify(next) === JSON.stringify(tr)) continue; l.push(o); tr = next; }
  if (l.length < L) continue; // every line has to matter
  const end = JSON.stringify(tr); if (range(L - 1).some(i => { try { return JSON.stringify(run(l.filter((_, j) => j !== i + 1))) === end; } catch { return false; } })) continue; if (new Set(tr.map(x => x.join())).size < 2) continue; return { l, end: tr };
 }
}
const lineText = (o, T) => { const F = T('q_op')[o.k], n = T('q_nth'), n2 = T('q_nth2') || n, pl = !!n2[0].match(/ego$/), f = (a, k) => fname(a, k, T), C = s => s[0].toUpperCase() + s.slice(1), R = (...x) => C(x.reduce((s, y, i) => s.split(`{${i}}`).join(y), F)); return o.k === 'base' ? R(T('q_num')[o.n], ...o.v.map((v, a) => f(a, v))) : o.k === 'all' ? R(f(o.a, o.v)) : o.k === 'one' ? R(pl ? n[o.i] : C(n[o.i]), f(o.a, o.v)) : o.k === 'rep' ? R(f(o.a, o.v), f(o.a, o.w)) : o.k === 'swap' ? R(n[o.i], n[o.j]) : o.k === 'del' ? R(n2[o.i]) : o.k === 'dup' ? R(n[o.i]) : R(n[o.i], n[o.j], T('q_pt')[o.a]); };
const pop = m => { let n = 0; for (; m; m &= m - 1) n++; return n; }, xor = (w, on) => w.reduce((m, x, i) => (on >> i & 1 ? m ^ x : m), 0);
function wires(k) { // k switches for each; solvable step by step: there is always a letter that only one undecided switch can change
 for (;;) {
  const n = 2 * k, w = range(n).map(() => { let m = 0; const c = 2 + rnd(2) + (k > 3 ? rnd(2) : 0); while (pop(m) < c) m |= 1 << rnd(9); return m; }); if (new Set(w).size < n) continue; let left = range(n), ok = true, first = 0;
  while (left.length && ok) { const f = range(9).map(b => left.filter(i => w[i] >> b & 1)).filter(l => l.length === 1).map(l => l[0]); if (left.length === n) first = new Set(f).size; if (!f.length) ok = false; else left = left.filter(i => i !== f[0]); }
  if (!ok || first > (k > 3 ? 2 : 3)) continue; const on = rnd(1 << n); if (pop(on) < k - 1 || pop(on) > k + 1 || !(on & (1 << k) - 1) || !(on >> k)) continue; const goal = 511 ^ xor(w, on); if (pop(goal) < 3 || pop(goal) > 7) continue; return { w, on, goal, k };
 }
}
// cups: [A, B, big]; a move is [player, what]
const MV = ['fill', 'dump', 'to', 'big', 'from', 'bdump'];
const cup = (s, z, i, m) => { const c = s.slice(), mv = (a, b) => { const q = Math.min(c[a], z[b] - c[b]); c[a] -= q; c[b] += q; }; if (m === 'fill') c[i] = z[i]; if (m === 'dump') c[i] = 0; if (m === 'to') mv(i, 1 - i); if (m === 'big') mv(i, 2); if (m === 'from') mv(2, i); if (m === 'bdump') c[2] = 0; return c; };
function cups(r) {
 for (;;) {
  const a = 3 + rnd(r ? 6 : 4), b = 3 + rnd(r ? 6 : 4), big = r ? 11 + rnd(3) : 9 + rnd(2); if (Math.abs(a - b) < 1 || (a % 2 === 0 && b % 2 === 0) || (a % 3 === 0 && b % 3 === 0)) continue; const z = [a, b, big], d = { '0,0,0': 0 }, from = {}, q = [[0, 0, 0]];
  for (let h = 0; h < q.length; h++) for (const i of [0, 1]) for (const m of MV) { const n = cup(q[h], z, i, m); if (!(n in d)) { d[n] = d[q[h]] + 1; from[n] = [q[h], i, m]; q.push(n); } }
  const best = {}; for (const s of q) if (best[s[2]] == null || d[s] < d[best[s[2]]]) best[s[2]] = s; const ok = Object.keys(best).filter(T => +T > 0 && +T < big && d[best[T]] >= (r ? 6 : 4) && d[best[T]] <= (r ? 8 : 5)); if (!ok.length) continue; const T = ok[rnd(ok.length)]; let s = best[T]; const way = []; while (String(s) !== '0,0,0') { way.unshift(from[s].slice(1)); s = from[s][0]; } if (!way.some(x => x[0] === 0) || !way.some(x => x[0] === 1)) continue; return { z, T: +T, way };
 }
}
const IW = 9, IH = 6, DR = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] };
const slide = (box, pos, i, k) => { const [a, b] = DR[k]; let x = pos[i] % IW, y = pos[i] / IW | 0; for (;;) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= IW || Y >= IH || box.includes(Y * IW + X) || pos[1 - i] === Y * IW + X) break; x = X; y = Y; } const p = pos.slice(); p[i] = y * IW + x; return p; };
function ice(r) {
 for (;;) {
  const cells = shuffle(range(IW * IH)), box = cells.slice(0, r ? 9 : 8), s = [cells[10], cells[11]], d = { [s]: 0 }, from = {}, q = [s.slice()];
  for (let h = 0; h < q.length; h++) for (const i of [0, 1]) for (const k in DR) { const n = slide(box, q[h], i, k); if (!(n in d)) { d[n] = d[q[h]] + 1; from[n] = [q[h], i, k]; q.push(n); } }
  const lo = r ? 7 : 5, hi = r ? 9 : 6, ok = q.filter(n => d[n] >= lo && d[n] <= hi && n[0] !== s[0] && n[1] !== s[1]); if (!ok.length) continue; const g = ok[rnd(ok.length)], way = []; let c = g; while (String(c) !== String(s)) { way.unshift(from[c].slice(1)); c = from[c][0]; }
  const m0 = way.filter(x => x[0] === 0).length; if (m0 < 2 || way.length - m0 < 2) continue; return { box, s, g, way };
 }
}
const rink = (c, me) => `<svg class="qrk" viewBox="-6 -6 912 612"><rect x="-3" y="-3" width="906" height="606" rx="14" fill="#123a5c" fill-opacity=".9" stroke="#8ff3ff" stroke-width="6"/>${range(54).map(i => `<rect x="${i % 9 * 100 + 4}" y="${(i / 9 | 0) * 100 + 4}" width="92" height="92" rx="10" fill="#cdf6ff" fill-opacity=".${(i + (i / 9 | 0)) % 2 ? 15 : 22}"/>`).join('')}${c.g.map((g, i) => `<g transform="translate(${g % 9 * 100 + 50} ${(g / 9 | 0) * 100 + 50})"><circle r="37" fill="${COL[i]}" fill-opacity=".25" stroke="${COL[i]}" stroke-width="10"/></g>`).join('')}${c.box.map(b => `<g transform="translate(${b % 9 * 100} ${(b / 9 | 0) * 100})"><rect x="8" y="8" width="84" height="84" rx="6" fill="#b98a57" stroke="#3b2412" stroke-width="6"/><path d="M8 34h84M50 8v26M20 8q10 14 22 0M60 92q10-14 24 0" stroke="#eafcff" stroke-width="7" fill="none"/></g>`).join('')}${c.at.map((p, i) => `<g class="pl" style="transform:translate(${p % 9 * 100 + 50}px,${(p / 9 | 0) * 100 + 50}px)"><circle r="${me === i ? 35 : 32}" fill="${COL[i]}" stroke="#fff" stroke-width="${me === i ? 9 : 5}"/><text y="16" text-anchor="middle" font-size="46" fill="#1b0d33">${esc((c.nm[i] || '?')[0].toUpperCase())}</text></g>`).join('')}</svg>`;
const COL = ['#ff5fc4', '#3fe9e0'];

/* ====================================================================== the TV ====================================================================== */
const prog = () => `<div class="tprog v">${ORDER.map(c => `<i class="${G().stamps.includes(c) ? 'on' : ''}"></i>`).join('')}</div>`;
const note = (h, p, c) => `<div class="tnote ${c || ''}"><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</div>`;
const alive = () => { const r = TV.run; return () => r === TV.run; };
const oops = (k, lines) => { const x = G().x; x[k] = (x[k] || 0) + 1; Snd.fx('bad'); K.react(x[k], lines); };
const win = async (ch, line) => { K.done(ch); G().st = 'won'; sync(); const a = alive(); await wait(1300); if (!a()) return; if (line && !(await say(line))) return; if (ch !== 'q_ice') { Snd.fx('plop'); await wait(900); if (!a()) return; } go(ORDER[ORDER.indexOf(ch) + 1] || 'q_out'); };
const CH = {};
CH.q_door = {
 async enter() {
  const g = G(), al = alive(); g.st = 'film'; Snd.music('q_theme'); Snd.amb('q_amb'); Snd.preload(['good', 'bad', 'punch', 'static']); setBg('q_cover', false, true);
  await Promise.all([film('q_intro', true), say('q_in1', 'q_in2')]); if (!al()) return; g.busy = 1; K.el.sub.hidden = true; sync(); await veil(true); if (!al()) return; filmOff(); setBg('q_lot', true); K.el.veil.classList.remove('on'); if (!(await say('q_dr1', 'q_dr2'))) return; g.st = 'form'; g.c = { done: [0, 0] }; g.x.tc = [null, null]; this.draw(); sync();
 },
 draw() { const c = G().c; hud(`<div class="qcards">${[0, 1].map(i => `<div class="${c.done[i] ? 'on' : ''}"><small>${t('q_shift')}</small><b>${c.done[i] ? esc(nm(i)) : '…'}</b><span>${t(c.done[i] ? 'ci_ok' : 'ci_writing')}</span></div>`).join('')}</div>`); },
 view(i) { const g = G(); return g.st === 'form' ? { done: !!g.c.done[i] } : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'form' || g.busy || a.k !== 'qform' || c.done[i]) return; const n = String(a.name || '').trim().slice(0, 14), T = Array.isArray(a.t) ? a.t.map(Number) : []; if (!n || T.length !== 3 || T.some(x => !(x >= 0 && x < 4))) return;
  g.p[i].name = n; g.x.tc[i] = T; c.done[i] = 1; Snd.fx('punch'); this.draw(); sync(); if (!ok2(c.done)) return; if (nm(0).toLowerCase() === nm(1).toLowerCase()) g.p[1].name += ' 2'; const al = alive(); g.st = 'x'; sync(); await wait(1900); if (!al()) return; Snd.fx('static', .5); if (await say('q_dr3')) go('q_order');
 },
};
CH.q_order = {
 async enter() { Snd.music('q_think'); Snd.amb('q_amb'); Snd.preload(['static', 'till', 'plop']); setBg('q_counter', true); hud(prog()); G().st = 'intro'; if (await say('q_or1')) this.round(0); },
 round(r) { const g = G(), o = order(r); g.st = 'play'; g.c = { r, l: o.l, end: o.end, tr: [[null, null, null], [null, null, null]], no: 0, u: (g.c.u || 0) + 1 }; g.x.nt = (g.x.nt || 0) + o.end.length; Snd.fx('static', .4); this.draw(); sync(); },
 draw() { const c = G().c; put(`<div class="qtray">${c.tr.map(x => taco(x)).join('')}</div>`); hud(prog() + `<div class="wcount"><b>${t('q_o_tv', c.r + 1)}</b></div><div class="tip low">${c.no ? t('q_o_no') : t('q_o_tv2')}</div>`); },
 hint: () => (G().st === 'play' ? 'q_order' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'play' ? { l: c.l.map((o, n) => [n, o]).filter(([n]) => n % 2 === (i + c.r) % 2), n: c.l.length, tr: c.tr, u: c.u } : {}; },
 act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'play' || g.busy) return; c.no = 0;
  if (a.k === 'put') { const r = +a.a, v = +a.v, s = +a.s; if (!(r >= 0 && r < 3 && v >= 0 && v < 4 && c.tr[s])) return; c.tr[s][r] = v; Snd.fx('paper', .4); } else if (a.k === 'more') { if (c.tr.length > 3) return; c.tr.push([null, null, null]); } else if (a.k === 'less') { if (c.tr.length < 2) return; c.tr.pop(); }
  else if (a.k === 'serve2' && c.tr.every(x => x.every(y => y != null))) { if (JSON.stringify(c.tr) === JSON.stringify(c.end)) return this.good(); c.u++; c.no = 1; oops('or', ['q_orbad', 'q_orbad2']); } else return; this.draw(); sync();
 },
 async good() { const g = G(), al = alive(); g.st = 'won'; Snd.fx('till'); this.draw(); K.el.scene.querySelector('.qtray').classList.add('go'); sync(); await wait(1700); if (!al()) return; g.c.r < 2 ? this.round(g.c.r + 1) : win('q_order', 'q_orwin'); },
 solve() { const c = G().c; c.tr = c.end.map(x => x.slice()); this.good(); },
};
/* the arcade machine: 160 x 120 pixels. b = the four forbidden foods; each player knows two of them. */
CH.q_arcade = {
 async enter() { Snd.music('q_theme'); Snd.amb('q_amb'); Snd.preload(['pixgood', 'pixbad', 'crash']); setBg('q_arcade'); hud(prog()); put('<canvas class="qcrt" width="160" height="120"></canvas>'); const g = G(); g.st = 'intro'; this.px = new Image(); this.px.src = 'img/q_pix.png'; this.q = null; this.paint(); if (await say('q_ar1', 'q_ar2')) this.level(0); },
 level(v) { const g = G(), b = shuffle(range(8)).slice(0, 4); g.st = 'play'; g.c = { v, b, u: (g.c.u || 0) + 1 }; K.clearLive(); Snd.music('q_arcade'); this.q = { x: 80, tx: 80, lid: 0, o: [], next: 3.2, got: 0, need: [8, 10, 12][v], hp: 3, t: 0, fl: 0, sp: [30, 37, 44][v], last: 0 }; hud(prog()); sync(); },
 hint: () => (G().st === 'play' ? 'q_arcade' : null), mover: () => (G().c.v === 1 ? 1 : 0),
 view(i) { const g = G(), c = g.c; return g.st === 'play' ? { mv: this.mover() === i, b: c.b.slice(i * 2, i * 2 + 2), v: c.v, u: c.u } : {}; },
 live(i, l) { const q = this.q; if (!q || G().st !== 'play') return; if (this.mover() === i) { if (l.v != null) q.tx = 80 + clamp(+l.v || 0, -1, 1) * 62; } else if (l.d != null) q.lid = l.d ? 1 : 0; },
 tick(dt) {
  const g = G(), q = this.q, c = g.c; if (g.ch !== 'q_arcade') return; if (g.st !== 'play' || g.busy || !q) return; q.t += dt; q.x += clamp(q.tx - q.x, -150 * dt, 150 * dt); q.fl = Math.max(0, q.fl - dt);
  if ((q.next -= dt) <= 0) { q.next = [1.25, 1.05, .9][c.v]; const bad = q.last >= 2 ? 1 : Math.random() < .42; q.last = bad ? 0 : q.last + 1; let x = bad && Math.random() < .7 ? q.x + (Math.random() * 24 - 12) : 14 + Math.random() * 132; const good = range(8).filter(k => !c.b.includes(k)); q.o.push({ k: bad ? c.b[rnd(4)] : good[rnd(4)], x: clamp(x, 12, 148), y: -10, vx: 0, vy: q.sp * (.9 + Math.random() * .2) }); }
  for (const o of q.o) { o.x += o.vx * dt; o.y += o.vy * dt; if (o.out) { o.vy += 160 * dt; continue; } if (o.y > 91 && o.y < 101 && Math.abs(o.x - q.x) < 15) { if (q.lid) { o.out = 1; o.vy = -60; o.vx = (o.x < q.x ? -1 : 1) * 45; Snd.fx('hoof', .5); } else if (c.b.includes(o.k)) { o.dead = 1; q.hp--; q.fl = .5; Snd.fx('pixbad'); if (q.hp <= 0) return this.over(); } else { o.dead = 1; q.got++; Snd.fx('pixgood', .8); if (q.got >= q.need) return this.up(); } } }
  q.o = q.o.filter(o => !o.dead && o.y < 130); this.paint();
 },
 paint(msg) {
  const cv = K.el.scene.querySelector('.qcrt'); if (!cv) return; const x = cv.getContext('2d'), q = this.q; x.imageSmoothingEnabled = false; x.fillStyle = q && q.fl > 0 && (q.fl * 12 | 0) % 2 ? '#5a0f2e' : '#0b0620'; x.fillRect(0, 0, 160, 120); x.fillStyle = '#5b3fa8'; for (let i = 0; i < 26; i++) x.fillRect(i * 67 % 160, (i * 41 + (q ? q.t * 6 : 0)) % 104 | 0, 1, 1); x.fillStyle = '#ff5fc4'; x.fillRect(0, 113, 160, 1); x.fillStyle = '#3fe9e0'; x.fillRect(0, 115, 160, 1);
  const T = (s, a, b, c, al) => { x.font = '8px Pix,monospace'; x.fillStyle = c; x.textAlign = al || 'left'; x.fillText(s, a, b); }, im = (r, k, a, b) => { if (this.px && this.px.complete) x.drawImage(this.px, k * 20, r * 20, 20, 20, Math.round(a - 10), Math.round(b - 10), 20, 20); };
  if (q) { for (const o of q.o) im(o.k < 4 ? 1 : 2, o.k % 4, o.x, o.y); im(0, 0, q.x, 103); if (q.lid) { x.fillStyle = '#3fe9e0'; x.fillRect(Math.round(q.x - 14), 91, 28, 3); x.fillRect(Math.round(q.x - 2), 88, 4, 3); } T(`${q.got}/${q.need}`, 4, 11, '#ffe66b'); T('♥'.repeat(Math.max(0, q.hp)), 156, 11, '#ff5fc4', 'right'); T('LV' + (G().c.v + 1), 80, 11, '#8ff3ff', 'center'); }
  if (msg) { x.fillStyle = 'rgba(11,6,32,.8)'; x.fillRect(0, 44, 160, 30); T(msg, 80, 63, '#ffe66b', 'center'); } else if (!q) T('INSERT TACO', 80, 63, '#ffe66b', 'center');
 },
 async up() { const g = G(), al = alive(); g.st = 'x'; sync(); this.q.o = []; Snd.fx('good'); this.paint(g.c.v < 2 ? 'LEVEL UP!' : 'HIGH SCORE!'); await wait(2200); if (!al()) return; if (g.c.v < 2) return this.level(g.c.v + 1); Snd.music('q_theme'); win('q_arcade', 'q_arwin'); },
 async over() { const g = G(), al = alive(); g.st = 'x'; sync(); g.x.ar = (g.x.ar || 0) + 1; this.paint('GAME OVER'); Snd.fx('crash', .5); await wait(1600); if (!al()) return; if (g.x.ar < 3 && !(await say('q_arbad'))) return; this.level(g.c.v); },
 solve() { this.up(); },
};
CH.q_neon = {
 async enter() { Snd.music('q_think'); Snd.amb('q_amb'); Snd.preload(['zap']); setBg('q_sign'); hud(prog()); put(signHtml(511)); const g = G(); g.st = 'intro'; if (await say('q_ne1')) this.round(0); },
 round(r) { const g = G(); g.st = 'play'; g.c = { r, ...wires(r ? 4 : 3), s: 0, n: 0, u: (g.c.u || 0) + 1 }; this.draw(); sync(); },
 lit() { const c = G().c; return 511 ^ xor(c.w, c.s); },
 draw() { const c = G().c; put(signHtml(this.lit())); hud(prog() + `<div class="wcount"><b>${t('q_n_r', c.r + 1)}</b></div><div class="tip low">${t('q_n_tv')}</div>`); },
 hint: () => (G().st === 'play' ? 'q_neon' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'play' ? { i, k: c.k, w: c.w.slice(other(i) * c.k, other(i) * c.k + c.k), s: c.s >> i * c.k & (1 << c.k) - 1, g: i ? c.goal >> 4 : c.goal & 15, u: c.u } : {}; },
 async act(i, a) { const g = G(), c = g.c; if (g.st !== 'play' || g.busy || a.k !== 'flip2' || !(a.v >= 0 && a.v < c.k)) return; c.s ^= 1 << i * c.k + +a.v; c.n++; g.x.sw = (g.x.sw || 0) + 1; Snd.fx('zap', .6); this.draw(); if (this.lit() === c.goal) return this.good(); sync(); if (c.n === 9 && !g.x.nq) { g.x.nq = 1; quip('q_neq'); } },
 async good() { const g = G(), al = alive(); g.st = 'won'; Snd.fx('good'); sync(); K.el.scene.querySelector('.qsign').classList.add('ok'); await wait(2400); if (!al()) return; g.c.r ? win('q_neon', 'q_newin') : this.round(1); },
 solve() { const c = G().c; c.s = c.on; this.draw(); this.good(); },
};
CH.q_soda = {
 async enter() { Snd.music('q_think'); Snd.amb('q_amb'); Snd.preload(['pour', 'splash', 'scale', 'clang']); setBg('q_soda'); hud(prog()); G().st = 'intro'; if (await say('q_so1')) this.round(0); },
 round(r) { const g = G(); g.st = 'play'; g.c = { r, ...cups(r), c: [0, 0, 0], n: 0, msg: null, u: (g.c.u || 0) + 1 }; put(''); this.draw(); sync(); },
 draw() { const c = G().c, H = [20, 20, 29], names = [esc(nm(0)), esc(nm(1)), t('q_s_bigc')]; if (!K.el.scene.querySelector('.qcups')) put(`<div class="qcups">${[0, 2, 1].map(i => `<div class="c${i}"><div class="gl" style="height:${H[i]}em"><i></i></div><b>${names[i]}</b></div>`).join('')}</div>`); [0, 1, 2].forEach(i => { K.el.scene.querySelector(`.c${i} i`).style.height = c.c[i] / c.z[i] * 96 + '%'; }); hud(prog() + `<div class="wcount"><b>${t('q_s_r', c.r + 1)}</b></div><div class="qgoal"><h2>${t('q_s_tv', c.T)}</h2><p>${c.msg != null ? t('q_s_no')[c.msg] : t('q_s_tv2', c.z[2])}</p></div>`); },
 hint: () => (G().st === 'play' ? 'q_soda' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'play' ? { z: c.z[other(i)], f: c.c.map((x, k) => (x === 0 ? 0 : x === c.z[k] ? 2 : 1)), i, u: c.u } : {}; },
 act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'play' || g.busy) return; if (a.k === 'weigh') { if (c.c[2] === c.T) { Snd.fx('scale'); return this.good(); } c.msg = c.c[2] > c.T ? 1 : 0; Snd.fx('clang', .6); g.x.so = (g.x.so || 0) + 1; this.draw(); return sync(); }
  if (a.k !== 'cup' || !MV.includes(a.v)) return; const n = cup(c.c, c.z, i, a.v); if (String(n) === String(c.c)) return; c.c = n; c.n++; c.msg = null; Snd.fx(/dump/.test(a.v) ? 'splash' : 'pour', .7); this.draw(); sync(); if (c.n === 12 && !g.x.sq) { g.x.sq = 1; quip('q_soq'); }
 },
 async good() { const g = G(), al = alive(); g.st = 'won'; Snd.fx('good'); K.el.scene.querySelector('.c2').classList.add('ok'); sync(); await wait(1900); if (!al()) return; g.c.r ? win('q_soda', 'q_sowin') : this.round(1); },
 solve() { const c = G().c; c.c = c.way.reduce((s, [i, m]) => cup(s, c.z, i, m), [0, 0, 0]); this.draw(); this.good(); },
};
CH.q_ice = {
 async enter() { Snd.music('q_think'); Snd.amb('q_amb'); Snd.preload(['slide', 'vault']); setBg('q_ice', true); hud(prog()); G().st = 'intro'; if (await say('q_ic1')) this.round(0); },
 round(r) { const g = G(), q = ice(r); g.st = 'play'; g.c = { r, ...q, at: q.s.slice(), nm: [nm(0), nm(1)], n: 0, u: (g.c.u || 0) + 1 }; this.draw(); sync(); },
 draw() { const c = G().c; hud(prog() + `<div class="qrink">${rink(c)}</div><div class="wcount"><b>${t('q_i_r', c.r + 1)}</b></div><div class="tip low">${t('q_i_tv')}</div>`); },
 hint: () => (G().st === 'play' ? 'q_ice' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'play' ? { i, box: c.box, g: c.g, at: c.at, nm: c.nm, u: c.u } : {}; },
 act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'play' || g.busy) return; if (a.k === 'inew') { c.at = c.s.slice(); Snd.fx('book', .5); } else if (a.k === 'push' && DR[a.v]) { const n = slide(c.box, c.at, i, a.v); if (n[i] === c.at[i]) { Snd.fx('bump', .4); return; } c.at = n; c.n++; g.x.sl = (g.x.sl || 0) + 1; Snd.fx('slide', .7); } else return;
  K.el.hud.querySelectorAll('.pl').forEach((e, k) => { e.style.transform = `translate(${c.at[k] % 9 * 100 + 50}px,${(c.at[k] / 9 | 0) * 100 + 50}px)`; }); if (c.at[0] === c.g[0] && c.at[1] === c.g[1]) return this.good(); sync(); if (c.n === 14 && !g.x.iq) { g.x.iq = 1; quip('q_icq'); }
 },
 async good() { const g = G(), al = alive(); g.st = 'won'; Snd.fx('good'); sync(); await wait(1500); if (!al()) return; if (!g.c.r) { Snd.fx('clang', .6); if (await say('q_ic2')) this.round(1); return; } Snd.music(null); win('q_ice', 'q_icwin'); },
 solve() { const c = G().c; c.at = c.g.slice(); this.draw(); this.good(); },
};
const recipe = () => { const g = G(), x = g.x, R = t('q_v_r'), f = (s, ...a) => a.reduce((q, v, i) => q.replace(`{${i}}`, v), s); return [f(x.or ? R.ord[1] : R.ord[0], x.nt || 9, x.or), f(x.ar ? R.arc[1] : R.arc[0], x.ar), f(R.neon[0], x.sw || 8), R.soda[0], f(R.ice[0], x.sl || 14), f(g.n.hints ? R.hint[1] : R.hint[0], g.n.hints), R.two[0]]; };
CH.q_vault = {
 async enter() {
  const g = G(), al = alive(); Snd.music(null); Snd.preload(['stamp', 'join']); setBg('q_ice', false, true); g.st = 'film'; g.busy = 1; sync(); await film('q_open', true); if (!al()) return; g.busy = 0; setBg('last_q_open', false, true); await wait(700); if (!al()) return; filmOff(); if (!(await say('q_va1', 'q_va2', 'q_va3'))) return; Snd.music('q_end'); if (!(await say('q_va4', 'q_va5'))) return;
  g.st = 'card'; const l = recipe(); hud(`<div class="qcard"><h2>${t('q_v_card')}</h2><ol>${l.map(() => '<li></li>').join('')}</ol></div>`); sync(); const li = [...K.el.hud.querySelectorAll('li')]; for (let i = 0; i < l.length; i++) { await wait(1500); if (!al()) return; li[i].textContent = l[i]; li[i].classList.add('on'); Snd.fx('punch', .6); } await wait(3200); if (!al()) return; if (await say('q_ca1', 'q_mk1')) this.make();
 },
 make() { const g = G(); g.st = 'make'; g.c = { v: [null, null] }; setBg('q_counter', true); hud(note(t('q_m_tv'), t('q_m_tv2'))); sync(); },
 view(i) { const g = G(), c = g.c; return g.st === 'make' ? { v: c.v[i] } : g.st === 'name' ? { w: c.w || '', by: c.by, wait: c.by === i } : {}; }, hint: () => null,
 async act(i, a) {
  const g = G(), c = g.c; if (g.busy) return;
  if (g.st === 'make' && a.k === 'mk' && !c.v[i]) {
   const T = Array.isArray(a.t) ? a.t.map(Number) : []; if (T.length !== 3 || T.some(x => !(x >= 0 && x < 4))) return; c.v[i] = T; Snd.fx('till'); sync(); if (!c.v[0] || !c.v[1]) return; const al = alive(), tc = g.x.tc || [[0, 0, 0], [0, 0, 0]], n = [0, 1].map(j => c.v[j].filter((x, k) => x === tc[other(j)][k]).length); g.st = 'x'; g.x.mk = n; sync();
   hud(`<div class="qserve">${[1, 0].map(j => `<div><h2>${t('q_m_for', esc(nm(other(j))))}</h2>${taco(c.v[j], '')}<p>${t('q_m_ok', n[j])}</p></div>`).join('')}</div>`); await wait(1200); if (!al()) return; const e = [...K.el.hud.querySelectorAll('.qserve>div')]; [1, 0].forEach((j, q) => { [2, 1, 0].forEach((k, z) => e[q].querySelectorAll('.qtc i')[z].classList.add(c.v[j][k] === tc[other(j)][k] ? 'yes' : 'nope')); e[q].classList.add('on'); }); Snd.fx(n[0] + n[1] === 6 ? 'cheer' : 'good'); await wait(3600); if (!al()) return; if (await say(n[0] + n[1] === 6 ? 'q_mkwin' : 'q_mkbad', 'q_nm1')) this.name();
  } else if (g.st === 'name') {
   if (a.k === 'qname' && !c.w) { const w = String(a.w || '').trim().replace(/\s+/g, ' ').slice(0, 26); if (w.length < 2) return; c.w = w; c.by = i; sync(); } else if (a.k === 'qno') { c.w = ''; c.by = null; sync(); } else if (a.k === 'qyes' && c.w && c.by !== i) { g.x.nm = c.w; this.done(); }
  }
 },
 name() { const g = G(); g.st = 'name'; g.c = {}; hud(note(t('q_y_tv'), '')); sync(); },
 async done() { const g = G(), al = alive(); g.st = 'x'; sync(); Snd.fx('stamp'); hud(`<div class="qname"><small>Taco Orbit</small><b>${esc(g.x.nm)}</b></div>`); await wait(3600); if (!al()) return; K.done('q_vault'); await veil(true); if (!al()) return; hud(''); put(''); setBg('q_dawn', false, true); g.busy = 1; sync(); K.el.veil.classList.remove('on'); await Promise.all([film('q_dawn', true), say('q_da1', 'q_da2')]); if (!al()) return; await wait(600); if (al()) go('q_out'); },
};
CH.q_out = {
 async enter() {
  const g = G(), al = alive(); K.saveOff(); Snd.amb(null); Snd.music('q_end', false); if (!g.when) g.when = Date.now(); setBg('last_q_dawn', false, true); const m = Math.round(g.ms / 60000), name = g.x.nm || t('q_title'); g.st = 'page'; g.c = { m, h: g.n.hints, when: g.when }; sync();
  hud(`<div class="page qpage"><h1>${esc(name)}</h1><p class="rank">${t('q_z_by', esc(nm(0)), esc(nm(1)))}</p><ol>${recipe().map(x => `<li>${x}</li>`).join('')}</ol><dl><dt>${t('q_z_t')}</dt><dd>${m} min</dd></dl></div>`); await wait(3500); if (al()) quip('q_end');
 },
 view() { const g = G(); return g.st === 'page' ? { ...g.c, names: [nm(0), nm(1)], nm: g.x.nm || t('q_title') } : {}; }, act(i, a) { if (a.k === 'again') K.again(); },
};
TV.add({ id: 'taco', title: 'q_title', tag: 'q_tag', note: 'q_note', bg: 'q_cover', mark: '1986', first: 'q_door', line: 'q_in1', order: ORDER, quips: ['q_h1', 'q_h2'], solo: 0, music: 'q_theme', amb: 'q_amb' }, CH);
Object.assign(TV.face, { a: 'q_lor', y: 'q_gary' });
Object.assign(TV.vo, { q_door: 'q_in q_dr', q_order: 'q_or', q_arcade: 'q_ar', q_neon: 'q_ne', q_soda: 'q_so', q_ice: 'q_ic', q_vault: 'q_va q_ca q_mk q_nm', q_out: 'q_end' });
Object.assign(Scene.NIGHTS, { q_door: ['q_lot', 'q_lor', 'q_gary'], q_order: ['q_counter', 'q_foods'], q_arcade: ['q_arcade'], q_neon: ['q_sign'], q_soda: ['q_soda'], q_ice: ['q_ice'], q_vault: ['last_q_open', 'q_foods', 'q_dawn'], q_out: ['last_q_dawn'] });
K.idle('taco', ['q_id1', 'q_id2'], ['q_arcade']);
DATA.tacoTest = { order, run, apply, lineText, wires, xor, pop, cups, cup, ice, slide };

/* ====================================================================== the phones ====================================================================== */
const Q = Phone.kit, { $, $$, big, btn, act, live, L, C, ot, buzz } = Q, p = Q.t;
let nameV = [], tcs = [[], []];
const pickT = (v, a) => [0, 1, 2].map(r => `<fieldset><legend>${p('q_part')[r]}</legend><div class="qpick">${range(4).map(k => `<button data-a="${a}" data-f="${r}" data-v="${k}" aria-pressed="${v[r] === k}">${food(r, k)}<b>${fname(r, k, p)}</b></button>`).join('')}</div></fieldset>`).join('');
const SCR = {
 qform: { cls: 'scroll', k: c => c.done, h: c => (c.done ? big(p('q_signed')) : `<div class="cardf"><h1>${p('q_form')}</h1><label>${p('q_name')}<input name="qn" maxlength="14" autocomplete="off" value="${esc(nameV[Q.me()] || (Q.v.p[Q.me()] || {}).n || '')}"></label><p class="lab">${p('q_perf')}</p><p class="small">${p('q_perf2')}</p>${pickT(tcs[Q.me()], 'q-tc')}${btn('q-sign', p('q_sign'), 'main')}</div>`), u: c => { if (!c.done) $('[data-a=q-sign]').disabled = !($('[name=qn]').value.trim() && [0, 1, 2].every(k => tcs[Q.me()][k] != null)); } },
 qorder: { cls: 'scroll', k: c => JSON.stringify([c.u, c.tr, L.s]), h: c => `<h1>${p('q_o_h')}</h1><ol class="qln">${c.l.map(([n, o]) => `<li><b>${n + 1}</b><p>${lineText(o, p)}</p></li>`).join('')}</ol><p class="small">${p('q_o_how')}</p><div class="wpal">${[0, 1, 2].map(a => range(4).map(v => `<button data-a="q-it" data-v="${a}${v}" aria-pressed="${L.s === '' + a + v}" aria-label="${fname(a, v, p)}">${food(a, v)}</button>`).join('')).join('')}</div><div class="qbrd" style="--n:${c.tr.length}">${c.tr.map((x, s) => `<button data-a="q-put" data-v="${s}"><small>${s + 1}</small>${[0, 1, 2].map(a => (x[a] == null ? '<i class="qno"></i>' : food(a, x[a]))).join('')}</button>`).join('')}</div><div class="ctl two">${btn('q-less', p('q_o_less'), 'quiet', c.tr.length < 2 ? ' disabled' : '')}${btn('q-more', p('q_o_more'), 'quiet', c.tr.length > 3 ? ' disabled' : '')}</div>${btn('q-serve', p('q_o_go'), 'main', c.tr.every(r => r.every(x => x != null)) ? '' : ' disabled')}` },
 qarc: { k: c => c.u + '' + c.mv, h: c => `<h1>${p(c.mv ? 'q_a_mv' : 'q_a_ld')}</h1><div class="qbad"><p>${p('q_a_bad')}</p><div>${c.b.map(k => `<span>${food(k < 4 ? 1 : 2, k % 4)}<b>${fname(k < 4 ? 1 : 2, k % 4, p)}</b></span>`).join('')}</div></div><p class="small">${p(c.mv ? 'q_a_mvh' : 'q_a_ldh')}</p>${c.mv ? '<div class="cpad h" data-pad="q-mv"><u></u><i></i></div>' : `<div class="cpad qlid" data-pad="q-ld"><b>${p('q_a_open')}</b></div>`}`, on: c => live(c.mv ? { v: 0 } : { d: 0 }) },
 qneon: { cls: 'scroll', k: c => JSON.stringify([c.u, c.g]), h: c => { const mini = (m, from, to) => `<span class="qmini">${range(to - from).map(k => `<b class="${m >> k + from & 1 ? 'on' : ''}">${SIGN[k + from]}</b>`).join('')}</span>`; return `<h1>${p('q_n_h')}</h1><p class="small">${p('q_n_how', ot())}</p><div class="qsw">${range(c.k).map(k => `<button data-a="q-sw" data-v="${k}"><i></i><b>${k + 1}</b></button>`).join('')}</div><div class="qbox"><p>${p('q_n_oth', ot())}</p>${c.w.map((m, k) => `<div><small>${p('q_n_sw', k + 1)}</small>${mini(m, 0, 4)}${mini(m, 4, 9)}</div>`).join('')}</div><div class="qbox ph"><p>${p('q_n_ph')}</p><div>${c.i ? mini(c.g << 4, 4, 9) : mini(c.g, 0, 4)}</div><small>${p('q_n_ph2')}</small></div>`; }, u: c => $$('.qsw button').forEach((b, k) => b.setAttribute('aria-pressed', !!(c.s >> k & 1))) },
 qsoda: { cls: 'scroll', k: c => c.u + '', h: c => `<h1>${p('q_s_h')}</h1><p class="qsz">${p('q_s_oth', ot(), c.z)}</p>${[['fill', p('q_s_fill')], ['to', p('q_s_to', ot())], ['big', p('q_s_big')], ['from', p('q_s_from')], ['dump', p('q_s_dump')], ['bdump', p('q_s_bdump')]].map(([k, s], n) => btn('q-cup', s, n > 3 ? 'quiet' : '', ` data-v="${k}"`)).join('')}${btn('q-weigh', p('q_s_go'), 'main')}`, u: c => { const [me, he, b] = [c.f[c.i], c.f[1 - c.i], c.f[2]], off = { fill: me === 2, dump: !me, to: !me || he === 2, big: !me || b === 2, from: !b || me === 2, bdump: !b }; $$('[data-a=q-cup]').forEach(e => { e.disabled = off[e.dataset.v]; }); $('[data-a=q-weigh]').disabled = !b; } },
 qice: { cls: 'scroll', k: c => c.u + '', h: c => `<h1 style="color:${COL[c.i]}">${p('q_i_h')}</h1><div class="qmap">${rink(c, c.i)}</div><p class="small">${p('q_i_how', ot())}</p><div class="qarr">${['u', 'l', 'r', 'd'].map(k => `<button data-a="q-go" data-v="${k}" class="a${k}" aria-label="${k}">${{ u: '▲', d: '▼', l: '◀', r: '▶' }[k]}</button>`).join('')}</div>${btn('q-new', p('q_i_new'), 'quiet')}`, u: c => $$('.pl').forEach((e, k) => { e.style.transform = `translate(${c.at[k] % 9 * 100 + 50}px,${(c.at[k] / 9 | 0) * 100 + 50}px)`; }) },
 qmake: { cls: 'scroll', k: c => JSON.stringify([c.v, L.t]), h: c => (c.v ? big(p('q_m_wait', ot())) : `<div class="cardf"><h1>${p('q_m_h', ot())}</h1><p class="small">${p('q_m_how')}</p>${pickT(L.t || [], 'q-mk')}${btn('q-give', p('q_m_go'), 'main', [0, 1, 2].every(k => (L.t || [])[k] != null) ? '' : ' disabled')}</div>`) },
 qname: { k: c => c.w + c.by + c.wait, h: c => (c.w ? (c.wait ? big(`„${esc(c.w)}”`, p('q_y_w', ot()), btn('q-no', p('q_y_n'), 'quiet')) : big(`„${esc(c.w)}”`, p('q_y_c', ot()), btn('q-yes', p('q_y_y'), 'main') + btn('q-no', p('q_y_n'), 'quiet'))) : `<form class="mid" data-f="qname"><h1>${p('q_y_h')}</h1><input name="qw" maxlength="26" autocomplete="off" placeholder="${p('q_y_ph')}"><button class="btn main">${p('q_y_go')}</button></form>`) },
 qout: { cls: 'scroll', k: () => '', h: () => `<div class="mid"><canvas class="keep" width="1080" height="1440"></canvas>${btn('q-save', p('q_save'), 'main')}${btn('again', p('another'), 'quiet')}</div>`, on: c => label(c) },
};
const pads = {
 'q-mv': { down(e, el, d) { this.move(e, el, d); }, move(e, el) { const r = el.getBoundingClientRect(); L.v = clamp(((e.clientX - r.left) / r.width - .5) * 2.4, -1, 1); el.querySelector('i').style.left = 50 + L.v * 40 + '%'; live({ v: +L.v.toFixed(3) }); } },
 'q-ld': { down(e, el) { el.classList.add('shut'); el.firstChild.textContent = p('q_a_shut'); buzz(20); live({ d: 1 }); }, up(e, el) { el.classList.remove('shut'); if (el.firstChild) el.firstChild.textContent = p('q_a_open'); live({ d: 0 }); } },
};
function click(a, x, b, c) {
 if (!a.startsWith('q-')) return false; const m = a.slice(2), re = () => Q.render(), me = Q.me();
 if (m === 'tc') { tcs[me][+b.dataset.f] = +x; $$(`[data-a=q-tc][data-f="${b.dataset.f}"]`).forEach(q => q.setAttribute('aria-pressed', q === b)); SCR.qform.u(c); } else if (m === 'sign') act({ k: 'qform', name: $('[name=qn]').value, t: tcs[me] });
 else if (m === 'it') { L.s = L.s === x ? null : x; re(); } else if (m === 'put') { if (L.s) act({ k: 'put', a: +L.s[0], v: +L.s[1], s: +x }); } else if (m === 'more' || m === 'less') act({ k: m }); else if (m === 'serve') act({ k: 'serve2' });
 else if (m === 'sw') act({ k: 'flip2', v: +x }); else if (m === 'cup') act({ k: 'cup', v: x }); else if (m === 'weigh') act({ k: 'weigh' }); else if (m === 'go') act({ k: 'push', v: x }); else if (m === 'new') act({ k: 'inew' });
 else if (m === 'mk') { const t2 = (L.t || []).slice(); t2[+b.dataset.f] = +x; L.t = t2; re(); } else if (m === 'give') act({ k: 'mk', t: L.t }); else if (m === 'yes') act({ k: 'qyes' }); else if (m === 'no') act({ k: 'qno' });
 else if (m === 'save') Q.savePic($('.keep'), 'extra-hot.png'); return true;
}
Phone.add({ screens: SCR, map: { q_door: { form: 'qform' }, q_order: { play: 'qorder' }, q_arcade: { play: 'qarc' }, q_neon: { play: 'qneon' }, q_soda: { play: 'qsoda' }, q_ice: { play: 'qice' }, q_vault: { make: 'qmake', name: 'qname' }, q_out: { page: 'qout' } }, click, pads });
document.addEventListener('input', e => { if (e.target.name === 'qn') { nameV[Q.me()] = e.target.value; SCR.qform.u(C()); } });
async function label(c) {
 const cv = $('.keep'), g = cv.getContext('2d'), [im] = await Promise.all([Q.load('img/q_bottle.webp'), document.fonts ? document.fonts.load('400 60px Right', 'Aąę').catch(() => {}) : 0]); g.fillStyle = '#2b1350'; g.fillRect(0, 0, 1080, 1440); if (im) g.drawImage(im, 0, 0, 1080, 1440);
 const X = 541, W = 262, A = '400 #px Right', B = '700 #px Aleg'; g.textAlign = 'center'; const fit = (s, y, z, max, f, col) => { g.fillStyle = col; do { g.font = f.replace('#', z); z -= 1; } while (g.measureText(s).width > max && z > 13); g.fillText(s, X, y); return z; };
 fit('TACO ORBIT', 762, 30, W, A, '#e0218a'); g.fillStyle = '#e0218a'; g.fillRect(X - 118, 776, 236, 4); const ws = c.nm.split(' '), ln = ['']; g.font = A.replace('#', 46); for (const w of ws) { const s = (ln[ln.length - 1] + ' ' + w).trim(); if (g.measureText(s).width > W && ln[ln.length - 1]) ln.push(w); else ln[ln.length - 1] = s; } const n = ln.length, y0 = 900 - (n - 1) * 25; ln.forEach((s, i) => fit(s, y0 + i * 50, 46, W, A, '#2b1350')); g.fillStyle = '#17a9a4'; g.fillRect(X - 118, 1016, 236, 4);
 fit(p('q_z_by', c.names[0], c.names[1]), 1052, 24, W, B, '#2b1350'); fit(new Date(c.when).toLocaleDateString(Q.lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), 1082, 21, W, B, '#2b1350'); fit(`${p('q_z_t')}: ${c.m} min   ${p('q_z_hi')}: ${c.h}`, 1108, 19, W, B, '#2b1350'); g.shadowColor = '#2b1350'; g.shadowBlur = 14; fit(p('q_z_f'), 80, 44, 980, A, '#fff');
}
})();
