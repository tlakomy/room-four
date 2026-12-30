// The Stolen Hour. A floating castle of magic, one night. TV chapters first, phone screens below.
(() => {
'use strict';
const K = TV.kit, { esc } = Scene, { rnd, shuffle, other, wait, hud, put, say, quip, sync, setBg, film, filmOff, veil, go, nm, tx } = K, t = K.T;
const G = () => K.G, ok2 = a => a[0] && a[1], full = a => a[0] != null && a[1] != null, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), range = n => Array.from({ length: n }, (_, i) => i);
const ORDER = ['c_stairs', 'c_potion', 'c_library', 'c_fly', 'c_mirror', 'c_clock'];

/* ====================================================================== words ====================================================================== */
Object.assign(TEXT.en, {
 c_title: 'The Stolen Hour', c_tag: 'A floating castle of magic. Somebody has stolen an hour from the clock.', c_note: 'A little over an hour, and tricky. You need both phones.',
 c_book: 'The castle’s book', c_name: 'Your name', c_as: 'You came to study', c_sig: 'Sign here, with a finger', c_sig2: 'Again', c_sign: 'Sign the book', c_signed: 'Signed. Look at the TV.', c_stu: 'student of',
 c_l_for: 'A letter for {0}', c_l_tv: 'It is on one phone. Read it, and remember it.', c_l_ot: '{0} has a letter.', c_l_h: 'To {0}', c_l_ok: 'I will remember', c_l_sig: 'The signature is almost burnt away.',
 c_l: { stair: 'Every stair with this sign is only pretending to be there.', jar: 'Whatever you do, never begin with this.', imp: 'The paper tells lies. He swaps these two.', ring: 'Three rings at the very end. Only this one is real: {0}.' }, c_lr: ['the left one', 'the middle one', 'the right one'],
 c_s_h: 'Stairs', c_s_how: 'Tap your golden stairs to turn them. The crossed-out ones are not really there.', c_s_go: 'Go up', c_s_tv: 'From the bottom left to the tower door, top right', c_s_no: 'It does not lead all the way yet.',
 c_col: ['silver', 'blue', 'green', 'violet', 'red', 'orange', 'white', 'gold'], c_jar: ['Feathers', 'Toad eyes', 'Glowing mushrooms', 'Dragon peppers', 'Golden bees', 'Twisted roots'],
 c_p_h: 'Your three jars', c_p_how: 'If the cauldron has the colour on the left, it turns into the one on the right. Any other colour stays as it is.', c_p_add: 'Put it in', c_p_pour: 'Pour it away and start again', c_p_tv: 'Make it gold', c_p_now: 'Now: {0}', c_p_left: 'It boils over after {0} more',
 c_b_ssh: 'Not one word', c_b_give: '{0} needs this book', c_b_in: 'From {0}', c_b_none: 'Nothing yet', c_b_out: 'Send up to four pictures', c_b_send: 'Send', c_b_mine: 'Which book is mine?', c_b_take: 'Take it', c_b_wait: 'Waiting for {0}', c_b_ok: '{0} of 2 are right', c_b_r: 'Shelf {0} of 3', c_b_sent: 'You sent',
 c_f_x: 'You steer left and right', c_f_y: 'You steer up and down', c_f_how: 'Slide your finger. Watch the TV.', c_f_tv: 'Through the rings', c_f_last: 'Three rings. Which one?', c_f_n: '{0} of {1} rings',
 c_m_h: 'Your maze', c_m_x: 'You decide left and right', c_m_y: 'You decide up and down', c_m_how: 'Every step moves you both. For {0}, left and right are swapped.', c_m_how1: 'Every step moves you both. For you, left and right are swapped.', c_m_tv: 'Both of you, on your star, at the same moment', c_m_l: 'Left', c_m_r: 'Right', c_m_u: 'Up', c_m_d: 'Down', c_m_new: 'Start again', c_m_st: 'Steps: {0}',
 c_w_h: 'Write the letters', c_w_how: 'These are the two that {0} found. Exactly as they were.', c_w_q: { stair: 'Which sign was on the pretend stairs?', jar: 'What must never go in first?', imp: 'Which two pictures did he swap?', ring: 'Which ring was the real one?' }, c_w_go: 'Seal them', c_w_tv: 'Each of you writes the letters the other one found', c_w_bad: 'Something here is not as it was. Ask {0}.',
 c_t_h: ['The hour hand', 'The minute hand'], c_t_how: 'Turn it backwards, against the clock, together with {0}.', c_t_tv: 'Back to eleven, together', c_t_slow: 'Wait for {0}!',
 c_n_h: 'The spell', c_n_how: 'Tap at the very moment the bell strikes. Both of you.', c_n_tv: 'On every stroke, both of you',
 c_o_h: 'Midnight', c_o_s: 'Two people were late tonight. Nobody noticed a thing.', c_o_t: 'Time in the castle', c_o_hi: 'Hints', c_o_f: 'Sixty minutes that never happened', c_o_dip: 'has passed, with an hour to spare', c_save: 'Save the diploma',
});
Object.assign(TEXT.pl, {
 c_title: 'Skradziona godzina', c_tag: 'Zamek magii, który unosi się w powietrzu. Ktoś ukradł z zegara godzinę.', c_note: 'Trochę ponad godzinę i podchwytliwie. Potrzebne są oba telefony.',
 c_book: 'Księga zamku', c_name: 'Twoje imię', c_as: 'Tu się uczysz', c_sig: 'Podpisz się tutaj, palcem', c_sig2: 'Jeszcze raz', c_sign: 'Podpisz księgę', c_signed: 'Podpisane. Patrz na telewizor.', c_stu: 'kierunek:',
 c_l_for: 'List. Adresat: {0}', c_l_tv: 'Jest na jednym telefonie. Przeczytaj i zapamiętaj.', c_l_ot: 'List ma {0}.', c_l_h: 'Adresat: {0}', c_l_ok: 'Zapamiętam', c_l_sig: 'Podpis prawie całkiem się wypalił.',
 c_l: { stair: 'Schody z tym znakiem tylko udają, że tam są.', jar: 'Cokolwiek robicie, nigdy nie zaczynajcie od tego.', imp: 'Papier kłamie. On zamienia te dwa.', ring: 'Na samym końcu trzy obręcze. Prawdziwa jest tylko ta: {0}.' }, c_lr: ['lewa', 'środkowa', 'prawa'],
 c_s_h: 'Schody', c_s_how: 'Dotykaj złotych schodów, żeby je obracać. Tych przekreślonych tak naprawdę nie ma.', c_s_go: 'Idziemy na górę', c_s_tv: 'Z lewego dolnego rogu do drzwi wieży, w prawym górnym', c_s_no: 'To jeszcze nie prowadzi do końca.',
 c_col: ['srebrny', 'niebieski', 'zielony', 'fioletowy', 'czerwony', 'pomarańczowy', 'biały', 'złoty'], c_jar: ['Pióra', 'Ropusze oczy', 'Świecące grzyby', 'Smocze papryczki', 'Złote pszczoły', 'Kręte korzenie'],
 c_p_h: 'Twoje trzy słoje', c_p_how: 'Jeśli w kociołku jest kolor z lewej, zmieni się w ten z prawej. Każdy inny zostaje bez zmian.', c_p_add: 'Wrzuć', c_p_pour: 'Wylej i zacznij od nowa', c_p_tv: 'Ma być złoty', c_p_now: 'Teraz: {0}', c_p_left: 'Składniki, zanim wykipi: {0}',
 c_b_ssh: 'Ani słowa', c_b_give: 'Tej książki potrzebuje {0}', c_b_in: 'Przysyła {0}', c_b_none: 'Jeszcze nic', c_b_out: 'Wyślij do czterech obrazków', c_b_send: 'Wyślij', c_b_mine: 'Która książka jest dla mnie?', c_b_take: 'Biorę ją', c_b_wait: 'Czeka na: {0}', c_b_ok: 'Zgadza się {0} z 2', c_b_r: 'Półka {0} z 3', c_b_sent: 'Od ciebie',
 c_f_x: 'Sterujesz w lewo i w prawo', c_f_y: 'Sterujesz w górę i w dół', c_f_how: 'Przesuwaj palcem. Patrz na telewizor.', c_f_tv: 'Przez obręcze', c_f_last: 'Trzy obręcze. Która?', c_f_n: 'Obręcze: {0} z {1}',
 c_m_h: 'Twój labirynt', c_m_x: 'Decydujesz: w lewo czy w prawo', c_m_y: 'Decydujesz: w górę czy w dół', c_m_how: 'Każdy krok przesuwa was oboje. {0} ma lewo i prawo na odwrót.', c_m_how1: 'Każdy krok przesuwa was oboje. Ty masz lewo i prawo na odwrót.', c_m_tv: 'Oboje na swojej gwieździe, w tej samej chwili', c_m_l: 'W lewo', c_m_r: 'W prawo', c_m_u: 'W górę', c_m_d: 'W dół', c_m_new: 'Od początku', c_m_st: 'Kroki: {0}',
 c_w_h: 'Napisz listy', c_w_how: 'Oba znalazł ktoś inny, a dokładnie {0}. Mają być słowo w słowo takie same.', c_w_q: { stair: 'Jaki znak był na udawanych schodach?', jar: 'Czego nigdy nie wrzucać na początku?', imp: 'Które dwa obrazki zamieniał?', ring: 'Która obręcz była prawdziwa?' }, c_w_go: 'Zapieczętuj', c_w_tv: 'Każde z was pisze listy, które znalazło to drugie', c_w_bad: 'Coś tu jest inaczej, niż było. Wie to {0}.',
 c_t_h: ['Wskazówka godzinowa', 'Wskazówka minutowa'], c_t_how: 'Kręć nią do tyłu, przeciwnie do ruchu zegara, razem z drugą osobą ({0}).', c_t_tv: 'Z powrotem na jedenastą, razem', c_t_slow: 'Poczekaj! Za tobą jest {0}.',
 c_n_h: 'Zaklęcie', c_n_how: 'Dotknij dokładnie wtedy, gdy uderza dzwon. Oboje.', c_n_tv: 'Przy każdym uderzeniu, oboje',
 c_o_h: 'Północ', c_o_s: 'Dwie osoby się dzisiaj spóźniły. Nikt niczego nie zauważył.', c_o_t: 'Czas w zamku', c_o_hi: 'Podpowiedzi', c_o_f: 'Sześćdziesiąt minut, których nigdy nie było', c_o_dip: 'zdaje, z godziną w zapasie', c_save: 'Zapisz dyplom',
});
const H = (en, pl) => ({ en, pl });
const D = DATA.castle = { as: [{ en: 'advanced napping', pl: 'drzemka zaawansowana' }, { en: 'talking to furniture', pl: 'rozmowy z meblami' }, { en: 'defensive baking', pl: 'pieczenie obronne' }, { en: 'dragon paperwork', pl: 'smocza biurokracja' }, { en: 'invisible knitting', pl: 'dzierganie niewidzialne' }, { en: 'mild curses', pl: 'łagodne klątwy' }], letters: [['stair', 0], ['jar', 1], ['imp', 0], ['ring', 1]], signs: [1, 10, 12, 13] };
Object.assign(DATA.hints, {
 c_stairs: H(['First tell each other which stairs are not there. Then nobody turns anything until you have agreed on a way round them.', 'The letter counts too. The signs on the stairs are easy to miss.', 'Build it from both ends: from the bottom left and from the tower door. The gold shows how far you can already walk.'], ['Najpierw powiedzcie sobie, których schodów nie ma. Dopiero gdy ustalicie drogę dookoła, zacznijcie obracać.', 'List też się liczy. Znaki na schodach łatwo przeoczyć.', 'Budujcie z obu końców: od lewego dolnego rogu i od drzwi wieży. Złoto pokazuje, dokąd już da się dojść.']),
 c_potion: H(['Work backwards. Who has a jar that ends in gold, and which colour does it need?', 'Then ask the same about that colour, and so on, until you arrive at the colour in the cauldron now.', 'Write the whole recipe down before you put anything in. And remember the letter.'], ['Idźcie od końca. Kto ma słój, który daje złoty, i jakiego koloru do tego potrzeba?', 'Potem zapytajcie o ten kolor i tak dalej, aż dojdziecie do koloru, który jest teraz w kociołku.', 'Zapiszcie cały przepis, zanim cokolwiek wrzucicie. I pamiętajcie o liście.']),
 c_library: H(['Send what makes the book different from the others on the shelf, not everything you can see.', 'You can send again. If the first letter did not help, try a different idea instead of the same pictures.', 'On the last shelf, watch the TV when a letter flies. The imp shows you which two pictures he is swapping.'], ['Wysyłajcie to, czym książka różni się od innych na półce, a nie wszystko, co widzicie.', 'Można wysyłać kolejne listy. Jeśli pierwszy nie pomógł, spróbujcie innego pomysłu zamiast tych samych obrazków.', 'Przy ostatniej półce patrzcie na telewizor, gdy leci list. Chochlik pokazuje, które dwa obrazki zamienia.']),
 c_fly: H(['Say what you need out loud: “up, up, a bit left”. The next ring is always visible behind the first one.', 'Small, slow movements. The broom follows your finger with a little delay.', 'At the very end there are three rings. One of you has read which one is real.'], ['Mówcie na głos: „wyżej, wyżej, trochę w lewo”. Za pierwszą obręczą zawsze widać już następną.', 'Małe, powolne ruchy. Miotła podąża za palcem z lekkim opóźnieniem.', 'Na samym końcu są trzy obręcze. Jedno z was czytało, która jest prawdziwa.']),
 c_mirror: H(['A wall is useful. Walk one of you against a wall while the other one moves on.', 'First work out where each of you has to go. Then find walls that let one of you wait.', 'Get one of you next to the star, with a wall to lean on, and then bring the other one in.'], ['Ściana się przydaje. Niech jedno idzie w ścianę, a drugie w tym czasie się przesuwa.', 'Najpierw ustalcie, dokąd każde z was musi dojść. Potem szukajcie ścian, przy których jedno może poczekać.', 'Doprowadźcie jedno z was obok gwiazdy, przy ścianie, a potem ściągnijcie drugie.']),
 c_write: H(['You are writing the letters that the other one read tonight. So ask.', 'There were four: one about the stairs, one about the potion, one about the paper and one about the rings.', 'If something flickers, only one of your two answers may be wrong.'], ['Piszecie listy, które dzisiaj czytało to drugie. Więc zapytajcie.', 'Były cztery: o schodach, o eliksirze, o papierze i o obręczach.', 'Jeśli coś zamigotało, zła może być tylko jedna z odpowiedzi.']),
 c_turn: H(['Turn to the left, against the clock, in circles, without lifting your finger.', 'If your hand gets stuck, the other one is behind. Slow down.', 'Count the turns together. Two full ones are enough.'], ['Kręćcie w lewo, przeciwnie do ruchu zegara, bez odrywania palca.', 'Jeśli wskazówka się zacina, druga osoba jest z tyłu. Zwolnijcie.', 'Liczcie obroty razem. Wystarczą dwa pełne.']),
});

/* ====================================================================== pictures ====================================================================== */
const INK = '#17102a', GO = '#e6b95a', CR = '#ece2cf', VI = '#6d4aa0', ST = '#8d87a6', HEX = ['#aeb6c6', '#3c7ee0', '#3fae5c', '#8a4fd0', '#cf3340', '#ee8a2c', '#f6f3ea', '#ffd24a'];
const ico = (k, c) => `<i class="cico ${c || ''}" style="background-position:${k % 6 * 20}% ${(k / 6 | 0) * 50}%"></i>`;
const book = (k, c) => `<i class="cbk ${c || ''}" style="background-position:${k % 6 * 20}% ${(k / 6 | 0) * 33.333}%"></i>`;
const jar = (k, c) => `<i class="cjar ${c || ''}" style="background-position:${k % 3 * 50}% ${(k / 3 | 0) * 100}%"></i>`;
const dot = k => `<i class="cdot" style="background:${HEX[k]}"></i>`;
const sigSvg = (s, part) => `<svg class="csig" viewBox="0 0 ${part ? 34 : 100} 50" preserveAspectRatio="xMinYMid meet">${(s || []).map(l => { let d = ''; for (let i = 0; i < l.length; i += 2) d += (i ? 'L' : 'M') + l[i] + ' ' + l[i + 1]; return `<path d="${d}${l.length < 3 ? 'h.1' : ''}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`; }).join('')}</svg>`;
const what = (k, v, T) => (k === 'stair' ? ico(v) : k === 'jar' ? jar(v) : k === 'imp' ? ico(v[0]) + ico(v[1]) : '');
const letter = (k, v, sig, T, part) => `<div class="clet ${part ? 'burnt' : ''}"><p>${T('c_l')[k].replace('{0}', T('c_lr')[v] || '')}</p><div class="cw">${what(k, v)}</div><div class="cs">${sigSvg(sig, part)}</div></div>`;
// a flight of stairs from above; bits: 1 north, 2 east, 4 south, 8 west
const flight = c => { const b = c.t, arm = (r, on) => (on ? `<g transform="rotate(${r} 50 50)"><path d="M32 0h36v50H32z" fill="${ST}" stroke="${INK}" stroke-width="3"/>${[8, 17, 26, 35].map(y => `<path d="M33 ${y}h34" stroke="${INK}" stroke-width="2" opacity=".6"/>`).join('')}</g>` : ''); return `<svg viewBox="0 0 100 100">${arm(0, b & 1)}${arm(90, b & 2)}${arm(180, b & 4)}${arm(270, b & 8)}<circle cx="50" cy="50" r="23" fill="#b4adc9" stroke="${INK}" stroke-width="3"/></svg>`; };

/* ====================================================================== puzzles ====================================================================== */
const SW = 6, SH = 4, DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]], spin = (b, r) => { for (let i = 0; i < (r % 4 + 4) % 4; i++) b = (b << 1 | b >> 3) & 15; return b; };
function stairs(sign) {
 for (;;) {
  const at = (x, y) => y * SW + x, seen = new Set([at(0, SH - 1)]), p = [[0, SH - 1]]; let g = 0;
  while (g++ < 60) { const [x, y] = p[p.length - 1]; if (x === SW - 1 && y === 0) break; const m = shuffle(DIR).find(([a, b]) => x + a >= 0 && x + a < SW && y + b >= 0 && y + b < SH && !seen.has(at(x + a, y + b))); if (!m) break; p.push([x + m[0], y + m[1]]); seen.add(at(x + m[0], y + m[1])); }
  const e = p[p.length - 1]; if (e[0] !== SW - 1 || e[1] !== 0 || p.length < 10 || p.length > 14) continue;
  const cells = range(SW * SH).map(i => ({ t: [5, 3, 7, 3, 7][rnd(5)], r: rnd(4), o: (i % SW + (i / SW | 0)) % 2, e: D.signs.filter(s => s !== sign)[rnd(3)] }));
  p.forEach(([x, y], i) => { const a = i ? p[i - 1] : [x - 1, y], b = i < p.length - 1 ? p[i + 1] : [x + 1, y], bit = q => 1 << DIR.findIndex(d => d[0] === q[0] - x && d[1] === q[1] - y), need = bit(a) | bit(b), c = cells[at(x, y)]; c.t = [5, 10].includes(need) ? 5 : 3; c.ok = range(4).find(r => spin(c.t, r) === need); c.r = (c.ok + 1 + rnd(c.t === 5 ? 1 : 3)) % 4; });
  const off = shuffle(range(SW * SH).filter(i => !seen.has(i))); if (off.length < 8) continue; const fake = off.slice(0, 8), by = [fake.slice(0, 3), fake.slice(3, 6)]; fake.slice(6).forEach(i => { cells[i].e = sign; }); return { cells, fake, by, path: p.map(([x, y]) => at(x, y)) };
 }
}
// where can you walk from the bottom left? skip = stairs that must not be used
function walk(cells, skip) {
 const open = i => spin(cells[i].t, cells[i].r), s = (SH - 1) * SW, from = {}, q = []; if (!(open(s) & 8) || (skip && skip.includes(s))) return { seen: [], end: null }; q.push(s); from[s] = -1;
 for (let h = 0; h < q.length; h++) { const i = q[h], x = i % SW, y = i / SW | 0; DIR.forEach(([a, b], d) => { const X = x + a, Y = y + b, j = Y * SW + X; if (X < 0 || Y < 0 || X >= SW || Y >= SH || j in from || (skip && skip.includes(j)) || !(open(i) & 1 << d) || !(open(j) & 1 << (d + 2) % 4)) return; from[j] = i; q.push(j); }); }
 const e = SW - 1; if (!(e in from) || !(open(e) & 2)) return { seen: q, end: null }; const way = []; for (let i = e; i !== -1; i = from[i]) way.push(i); return { seen: q, end: way };
}
const reach = (maps, a, goal, first) => { const d = { [a]: 0 }, q = [a]; for (let h = 0; h < q.length; h++) { if (q[h] === goal) return d[goal]; for (let j = 0; j < 6; j++) { if (h === 0 && j === first) continue; const n = maps[j][q[h]]; if (n != null && !(n in d)) { d[n] = d[q[h]] + 1; q.push(n); } } } return goal in d ? d[goal] : 99; };
function brew(r, poison) { // colour -> colour, one table per jar; the shortest way to gold has exactly L steps and needs both players
 const L = r ? 6 : 4; for (;;) {
  const start = r ? 4 : 0, mid = shuffle(range(7).filter(k => k !== start)).slice(0, L - 1), c = [start, ...mid, 7], maps = range(6).map(() => ({})), js = []; for (let i = 0; i < L; i++) { let j; do j = rnd(6); while ((i === 0 && j === poison) || j === js[i - 1]); js.push(j); maps[j][c[i]] = c[i + 1]; }
  const side = js.map(j => j < 3 ? 0 : 1), sw = side.filter((s, i) => i && s !== side[i - 1]).length; if (sw < (r ? 3 : 2)) continue;
  let g = 0; const per = r ? 4 : 3; while (g++ < 400 && maps.some(m => Object.keys(m).length < per)) { const j = maps.findIndex(m => Object.keys(m).length < per), a = rnd(7), b = rnd(7); if (a === b || a in maps[j]) continue; maps[j][a] = b; if (reach(maps, start, 7, poison) < L) delete maps[j][a]; }
  if (maps.some(m => Object.keys(m).length < per) || reach(maps, start, 7, poison) !== L) continue; return { start, maps, js, max: r ? 12 : 9 };
 }
}
const MW = 5, STEP = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] };
const blocked = (m, x, y, a, b) => { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= MW || Y >= MW) return true; return a ? m.v.includes(y * MW + Math.min(x, X)) : m.h.includes(Math.min(y, Y) * MW + x); };
const move = (mz, s, k) => s.map((p, i) => { const [a, b] = STEP[k], A = i ? -a : a, x = p % MW, y = p / MW | 0; return blocked(mz[i], x, y, A, b) ? p : (y + b) * MW + x + A; });
function mazes(lo, hi) {
 for (;;) {
  const mk = () => ({ v: range(25).filter(i => i % MW < MW - 1 && Math.random() < .34), h: range(20).filter(() => Math.random() < .34) }), mz = [mk(), mk()], s = [20 + rnd(5), 20 + rnd(5)], g = [rnd(5), rnd(5)], d = { [s]: 0 }, from = {}, q = [s];
  for (let h = 0; h < q.length; h++) for (const k in STEP) { const n = move(mz, q[h], k); if (!(n in d)) { d[n] = d[q[h]] + 1; from[n] = [q[h], k]; q.push(n); } }
  if (d[g] >= lo && d[g] <= hi) { const way = []; let c = g; while (String(c) !== String(s)) { way.unshift(from[c][1]); c = from[c][0]; } if (way.some(k => 'lr'.includes(k)) && way.some(k => 'ud'.includes(k))) return { mz, s, g, way }; }
 }
}
const mazeSvg = (m, p, g, walls, me) => `<svg class="cmz" viewBox="-6 -6 512 512"><rect x="-2" y="-2" width="504" height="504" rx="10" fill="#241a40" stroke="${GO}" stroke-width="8"/>${range(25).map(i => `<rect x="${i % 5 * 100 + 5}" y="${(i / 5 | 0) * 100 + 5}" width="90" height="90" rx="10" fill="#3b2d63"/>`).join('')}${walls ? m.v.map(i => `<path d="M${(i % 5 + 1) * 100} ${(i / 5 | 0) * 100}v100"/>`).concat(m.h.map(i => `<path d="M${i % 5 * 100} ${((i / 5 | 0) + 1) * 100}h100"/>`)).join('').replace(/<path /g, `<path stroke="${GO}" stroke-width="13" stroke-linecap="round" `) : ''}<path transform="translate(${g % 5 * 100 + 50} ${(g / 5 | 0) * 100 + 50}) scale(1.5)" d="M0-24l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="none" stroke="#fff" stroke-width="3.5"/><g class="who" style="transform:translate(${p % 5 * 100 + 50}px,${(p / 5 | 0) * 100 + 50}px)"><path d="M0-34q22 6 22 32l8 34h-60l8-34q0-26 22-32z" fill="${me ? '#c05a7c' : '#4f86d9'}" stroke="${INK}" stroke-width="4"/><path d="M-12-6q12-16 24 0-2 14-12 14T-12-6z" fill="${INK}"/></g></svg>`;

/* ====================================================================== the TV ====================================================================== */
const prog = () => `<div class="tprog v">${ORDER.map(c => `<i class="${G().stamps.includes(c) ? 'on' : ''}"></i>`).join('')}</div>`;
const note = (h, p, c) => `<div class="tnote ${c || ''}"><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</div>`;
const alive = () => { const r = TV.run; return () => r === TV.run; };
const win = async (ch, line, after) => { K.done(ch); G().st = 'won'; sync(); const a = alive(); await wait(1200); if (!a()) return; if (line && !(await say(line))) return; if (after) return after(); go(ORDER[ORDER.indexOf(ch) + 1] || 'c_out'); };
const sig = i => (G().x.sig || [[], []])[i];
// the letters: number n is on one phone only; whoever has to write it at the end is the other one
const LT = () => { const x = G().x; if (!x.lt) { const p = shuffle(range(18)); x.lt = { stair: D.signs[rnd(4)], jar: rnd(6), imp: [p[0], p[1]], ring: rnd(3) }; } return x.lt; };
const mail = { start(n, next) { const g = G(); this.next = next; g.st = 'mail'; g.c = { n }; Snd.fx('paper'); hud(prog() + note(t('c_l_for', esc(nm(D.letters[n][1]))), t('c_l_tv'), 'env')); sync(); }, view(i) { const n = G().c.n, [k, to] = D.letters[n]; return to === i ? { mine: 1, k, v: LT()[k], sig: sig(other(i)) } : { mine: 0 }; }, async act(i, a) { const g = G(); if (a.k !== 'lok' || D.letters[g.c.n][1] !== i) return; g.st = 'x'; hud(prog()); sync(); go(this.next); } };

const CH = {};
CH.c_gate = {
 async enter() {
  const g = G(), al = alive(); g.st = 'film'; Snd.music('c_theme'); Snd.amb('c_amb'); Snd.preload(['good', 'bad', 'paper']); setBg('c_cover', false, true);
  await Promise.all([film('c_intro', true), say('c_in1', 'c_in2')]); if (!al()) return; g.busy = 1; K.el.sub.hidden = true; sync(); await veil(true); if (!al()) return; filmOff(); setBg('c_door', true); K.el.veil.classList.remove('on'); if (!(await say('c_gt1', 'c_gt2'))) return; g.st = 'book'; g.c = { done: [0, 0] }; g.x.as = [0, 0]; g.x.sig = [[], []]; this.draw(); sync();
 },
 draw() { const c = G().c; hud(`<div class="cbook">${[0, 1].map(i => `<div class="${c.done[i] ? 'done' : ''}">${c.done[i] ? `${sigSvg(sig(i))}<b>${esc(nm(i))}</b><small>${t('c_stu')} ${tx(D.as[G().x.as[i]])}</small>` : `<span>${t('ci_writing')}</span>`}</div>`).join('')}</div>`); },
 view(i) { const g = G(); return g.st === 'book' ? { done: !!g.c.done[i] } : g.st === 'mail' ? mail.view(i) : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.st === 'mail') return mail.act(i, a); if (g.st !== 'book' || g.busy || a.k !== 'cbook' || c.done[i]) return; const n = String(a.name || '').trim().slice(0, 14), s = (Array.isArray(a.sig) ? a.sig : []).slice(0, 24).map(l => (Array.isArray(l) ? l : []).slice(0, 240).map(v => clamp(+v || 0, 0, 100))).filter(l => l.length > 1); if (!n || !s.length || !(a.as >= 0 && a.as < D.as.length)) return;
  g.p[i].name = n; g.x.as[i] = +a.as; g.x.sig[i] = s; c.done[i] = 1; Snd.fx('paper'); this.draw(); sync(); if (!ok2(c.done)) return; if (nm(0).toLowerCase() === nm(1).toLowerCase()) g.p[1].name += ' 2'; const al = alive(); g.st = 'x'; sync(); await wait(2600); if (!al()) return; LT(); if (await say('c_gt3')) mail.start(0, 'c_stairs');
 },
};
CH.c_stairs = {
 async enter() { Snd.music('c_think'); Snd.amb('c_amb'); Snd.preload(['stone']); setBg('c_hall', true); hud(prog()); G().st = 'intro'; if (!(await say('c_st1'))) return; const g = G(); g.st = 'play'; g.c = { ...stairs(LT().stair), gone: [], u: 0, no: 0 }; this.draw(); sync(); },
 draw() { const c = G().c, lit = walk(c.cells, c.gone).seen; hud(prog() + `<div class="cstairs"><b class="in">➜</b><div>${c.cells.map((q, i) => `<i class="${lit.includes(i) ? 'lit' : ''} ${c.gone.includes(i) ? 'gone' : ''}"><span style="transform:rotate(${q.r * 90}deg)">${flight(q)}</span>${ico(q.e)}</i>`).join('')}</div><b class="out">➜</b></div><div class="tip low">${c.no ? t('c_s_no') : t('c_s_tv')}</div>`); },
 hint: () => (G().st === 'play' ? 'c_stairs' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'mail' ? mail.view(i) : g.st === 'play' ? { l: c.cells.map(q => [q.t, q.r, q.o, q.e]), f: c.by[i], g: c.gone, i, u: c.u } : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.st === 'mail') return mail.act(i, a); if (g.st !== 'play' || g.busy) return;
  if (a.k === 'turn') { const q = c.cells[a.v]; if (!q || q.o !== i || c.gone.includes(+a.v)) return; q.r++; c.no = 0; Snd.fx('stone', .5); const e = K.el.hud.querySelectorAll('.cstairs i')[0] && [...K.el.hud.querySelectorAll('.cstairs>div>i')]; if (e) { e[a.v].querySelector('span').style.transform = `rotate(${q.r * 90}deg)`; const lit = walk(c.cells, c.gone).seen; e.forEach((x, k) => x.classList.toggle('lit', lit.includes(k))); } return sync(); }
  if (a.k === 'up') { c.u++; if (walk(c.cells, c.fake).end) return this.good(); const w = walk(c.cells, c.gone).end; if (!w) { c.no = 1; Snd.fx('bad', .6); this.draw(); return sync(); } const k = w.reverse().find(x => c.fake.includes(x)); c.gone.push(k); c.no = 0; g.x.st = (g.x.st || 0) + 1; Snd.fx('crash', .7); this.draw(); sync(); K.react(g.x.st, ['c_stbad', 'c_stbad2']); }
 },
 good() { Snd.fx('stamp'); win('c_stairs', 'c_stwin', () => mail.start(1, 'c_potion')); },
 solve() { const c = G().c; c.path.forEach(i => { c.cells[i].r = c.cells[i].ok; }); this.draw(); this.good(); },
};
CH.c_potion = {
 async enter() { Snd.music('c_think'); Snd.amb('c_amb'); Snd.preload(['plop', 'boom']); setBg('c_potion', true); hud(prog()); this.pot(0); G().st = 'intro'; if (await say('c_po1')) this.round(0); },
 pot(k, fx) { if (!K.el.scene.querySelector('.cpot')) put('<div class="cpot"><i></i><b></b></div>'); const p = K.el.scene.querySelector('.cpot'); p.style.setProperty('--c', HEX[k]); if (fx) { p.classList.remove('go'); void p.offsetWidth; p.classList.add('go'); } },
 round(r) { const g = G(); g.st = 'play'; g.c = { r, ...brew(r, LT().jar), n: 0, u: 0, last: null }; g.c.at = g.c.start; this.pot(g.c.at); this.draw(); sync(); },
 draw() { const c = G().c; hud(prog() + `<div class="cnow">${dot(c.at)}<div><h2>${t('c_p_tv')}</h2><p>${t('c_p_now', t('c_col')[c.at])}</p></div></div><div class="cbub">${range(c.max).map(k => `<i class="${k < c.n ? 'on' : ''}"></i>`).join('')}</div>`); },
 hint: () => (G().st === 'play' ? 'c_potion' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'mail' ? mail.view(i) : g.st === 'play' ? { jars: [0, 1, 2].map(k => { const j = k + i * 3; return [j, Object.entries(c.maps[j]).map(([a, b]) => [+a, b])]; }), at: c.at, left: c.max - c.n, r: c.r, u: c.u } : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.st === 'mail') return mail.act(i, a); if (g.st !== 'play' || g.busy) return; if (a.k === 'pour') { if (!c.n) return; c.at = c.start; c.n = 0; c.u++; Snd.fx('splash', .6); this.pot(c.at, 1); this.draw(); return sync(); }
  if (a.k !== 'jar' || a.u !== c.u || (a.v / 3 | 0) !== i) return; const j = +a.v, first = c.n === 0; c.n++; c.u++; const to = c.maps[j][c.at]; if (first && j === LT().jar) return this.boom(); Snd.fx('plop'); if (to != null) c.at = to; this.pot(c.at, 1); this.draw(); if (c.at === 7) return this.good(); if (c.n >= c.max) return this.boom(); sync();
 },
 async boom() { const g = G(), al = alive(); g.st = 'x'; sync(); Snd.fx('boom'); const p = K.el.scene.querySelector('.cpot'); if (p) { p.classList.remove('boom'); void p.offsetWidth; p.classList.add('boom'); } await wait(1700); if (!al()) return; g.x.po = (g.x.po || 0) + 1; if (g.x.po < 3 && !(await say(g.x.po === 1 ? 'c_pobad' : 'c_pobad2'))) return; const c = g.c; c.at = c.start; c.n = 0; c.u++; this.pot(c.at); g.st = 'play'; this.draw(); sync(); },
 async good() { const g = G(), al = alive(); g.st = 'won'; Snd.fx('good'); sync(); await wait(1900); if (!al()) return; if (g.c.r === 0) { if (await say('c_po2')) this.round(1); return; } win('c_potion', 'c_powin', () => mail.start(2, 'c_library')); },
 solve() { const c = G().c; c.at = 7; this.pot(7, 1); this.draw(); this.good(); },
};
CH.c_library = {
 async enter() { Snd.music('c_think'); Snd.amb('c_amb'); Snd.preload(['paper', 'imp', 'book']); setBg('c_library', true); hud(prog()); G().st = 'intro'; if (await say('c_li1')) this.round(0); },
 round(r) { const g = G(), set = shuffle(range(24)).slice(0, 9), w = shuffle(set).slice(0, 2), sp = LT().imp, rest = shuffle(range(18).filter(k => !sp.includes(k))); g.st = 'play'; g.c = { r, set, w, in: [[], []], v: [null, null], ok: null, sw: r === 2 ? [sp, [rest[0], rest[1]], [rest[2], rest[3]]] : [], ns: 0, u: (g.c.u || 0) + 1 }; this.draw(); sync(); },
 draw() { const c = G().c; hud(prog() + `<div class="cshelf ${c.ok != null ? 'shown' : ''}">${c.set.map(k => `<div class="${c.ok != null && c.w.includes(k) ? 'yes' : ''} ${c.ok != null && c.v.includes(k) ? 'pick' : ''}">${book(k)}</div>`).join('')}</div><div class="cssh"><h2>${t('c_b_ssh')}</h2><p>${c.ok != null ? t('c_b_ok', c.ok) : t('c_b_r', c.r + 1)}</p></div>`); },
 hint: () => (G().st === 'play' ? 'c_library' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'mail' ? mail.view(i) : g.st === 'play' ? { set: c.set, give: c.w[other(i)], in: c.in[i], v: c.v[i], r: c.r, u: c.u } : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.st === 'mail') return mail.act(i, a); if (g.st !== 'play' || g.busy || a.u !== c.u) return;
  if (a.k === 'send') { const l = (Array.isArray(a.l) ? a.l : []).slice(0, 4).map(Number).filter(k => k >= 0 && k < 18); if (!l.length) return; const sw = k => { const p = c.sw.find(q => q.includes(k)); return p ? (p[0] === k ? p[1] : p[0]) : k; }; c.in[other(i)] = l.map(sw); Snd.fx('paper'); this.fly(i); if (c.sw.length) { const hit = c.sw.filter(p => l.some(k => p.includes(k))), p = (hit.length ? hit : c.sw)[c.ns++ % (hit.length || 3)]; this.imp(p); } return sync(); }
  if (a.k !== 'book' || c.v[i] != null || !c.set.includes(+a.v)) return; c.v[i] = +a.v; sync(); if (!full(c.v)) return; const al = alive(); g.st = 'shown'; c.ok = (c.v[0] === c.w[0]) + (c.v[1] === c.w[1]); Snd.fx(c.ok === 2 ? 'good' : 'bad'); this.draw(); sync(); await wait(3400); if (!al()) return; if (c.ok === 2) return this.next();
  g.x.li = (g.x.li || 0) + 1; if (g.x.li < 3 && !(await say(g.x.li === 1 ? 'c_libad' : 'c_libad2'))) return; this.round(c.r);
 },
 fly(i) { K.el.hud.insertAdjacentHTML('beforeend', `<div class="cfly f${i}">✉</div>`); const e = K.el.hud.lastChild; setTimeout(() => e.remove(), 1500); },
 imp(p) { const n = performance.now(), w = Math.max(0, (this.impT || 0) - n); this.impT = n + w + 2600; if (w > 0) { const a = alive(); setTimeout(() => { if (a()) this.imp2(p); }, w); } else this.imp2(p); },
 imp2(p) { Snd.fx('imp'); K.el.hud.insertAdjacentHTML('beforeend', `<div class="cimp"><span>${ico(p[0])}<em>⇄</em>${ico(p[1])}</span><img src="img/c_imp.webp" alt=""></div>`); const e = K.el.hud.lastChild; setTimeout(() => e.remove(), 4600); },
 async next() { const c = G().c; if (c.r === 0) return this.round(1); if (c.r === 1) { if (await say('c_li2')) this.round(2); return; } win('c_library', 'c_liwin', () => mail.start(3, 'c_fly')); },
 solve() { this.next(); },
};
// The flight. Everything has a place x, y (-1..1) and a depth d; the broom flies at depth 1.
CH.c_fly = {
 async enter() { Snd.music('c_fly'); Snd.amb('c_amb'); Snd.preload(['ringfly', 'bump']); setBg('c_sky', true); const g = G(); g.st = 'intro'; this.q = { x: 0, y: 0, tx: 0, ty: 0 }; this.o = []; put('<div class="cair"></div><img class="crid" src="img/c_riders.webp" alt="">'); this.pose(); hud(prog()); if (!(await say('c_fl1'))) return; this.lap(18, 11); },
 lap(n, need) { const g = G(); Object.assign(this.q, { left: n, got: 0, all: n, need, next: .6, px: 0, py: 0, end: 0, said: this.q.said || 0, t: 0 }); this.o.forEach(o => o.e.remove()); this.o = []; g.st = 'play'; g.c = {}; this.count(); sync(); },
 count() { const q = this.q; hud(prog() + `<div class="cring">${q.end ? t('c_f_last') : t('c_f_n', q.got, q.need)}</div>`); },
 hint: () => (G().st === 'play' ? 'c_fly' : null), view: i => ({ i }),
 live(i, l) { if (l.v == null || !this.q) return; if (i === 0) this.q.tx = clamp(+l.v || 0, -1, 1); else this.q.ty = clamp(+l.v || 0, -1, 1); },
 add(o) { const e = document.createElement('div'); e.className = o.b ? 'cbat' : 'chp'; if (o.b) e.innerHTML = '<img src="img/c_bat.webp" alt="">'; K.el.scene.querySelector('.cair').prepend(e); this.o.push({ d: 7, ...o, e }); },
 pose() { const q = this.q, e = K.el.scene.querySelector('.crid'); if (e) e.style.transform = `translate(${50 + q.x * 34}em,${27 + q.y * 16}em) translate(-50%,-46%) rotate(${(q.tx - q.x) * 22}deg)`; },
 tick(dt) {
  const g = G(), q = this.q; if (!q || g.st !== 'play' || g.busy) return; q.t += dt; q.x += (q.tx - q.x) * Math.min(1, dt * 5); q.y += (q.ty - q.y) * Math.min(1, dt * 5); this.pose();
  if ((q.next -= dt) <= 0) { if (q.left > 0) { q.left--; q.next = 2.15; let x, y; do { x = Math.random() * 1.8 - .9; y = Math.random() * 1.8 - .9; } while (Math.hypot(x - q.px, y - q.py) > 1.15 || Math.hypot(x - q.px, y - q.py) < .35); q.px = x; q.py = y; this.add({ x, y }); if (q.left % 4 === 1) this.add({ b: 1, x: x > 0 ? x - .75 : x + .75, y: -y * .6, d: 5.2 }); } else if (q.end === 0 && !this.o.length) { if (q.got < q.need) return this.again(); q.end = 1; q.next = 1; this.count(); } else if (q.end === 1) { q.end = 2; [-.78, 0, .78].forEach((x, k) => this.add({ x, y: 0, k })); } }
  for (const o of this.o.slice()) { o.d -= dt * 1.75; if (o.b) o.x += Math.sin(q.t * 3 + o.y) * dt * .15; const d = Math.max(.55, o.d); o.e.style.transform = `translate(${50 + o.x * 34 / d}em,${27 + o.y * 16 / d}em) translate(-50%,-50%) scale(${1 / d})`; o.e.style.opacity = o.d < .8 ? 0 : clamp((7 - o.d) * 1.5, 0, 1); if (o.d <= 1 && !o.p) { o.p = 1; this.pass(o); } if (o.d < .6) { o.e.remove(); this.o = this.o.filter(z => z !== o); } }
  if (q.said === 0 && q.left < 14 && q.left > 6) { q.said = 1; quip('c_flq1'); }
 },
 pass(o) {
  const g = G(), q = this.q, dx = Math.abs(o.x - q.x), dy = Math.abs(o.y - q.y); if (o.b) { if (dx < .2 && dy < .26) { q.got = Math.max(0, q.got - 1); Snd.fx('bump'); const s = K.el.stage; s.classList.remove('vshake'); void s.offsetWidth; s.classList.add('vshake'); this.count(); if (q.said < 2) { q.said = 2; quip('c_flq2'); } } return; }
  const hit = dx < .29 && dy < .42; if (o.k == null) { if (hit) { q.got++; Snd.fx('ringfly', .8); o.e.classList.add('hit'); this.count(); } return; }
  if (hit && o.k === LT().ring) { o.e.classList.add('hit'); Snd.fx('ringfly'); return this.land(); } if (hit) { Snd.fx('bad'); o.e.classList.add('poof'); } if (o.k === 2 && g.st === 'play') { q.end = 1; q.next = 3.2; }
 },
 async again() { const g = G(), al = alive(); g.st = 'x'; sync(); if (!(await say('c_flbad')) || !al()) return; this.lap(12, 7); },
 land() { const g = G(); g.st = 'x'; sync(); win('c_fly', 'c_flwin'); }, solve() { this.land(); },
};
CH.c_mirror = {
 async enter() { Snd.music('c_think'); Snd.amb('c_amb'); setBg('c_mirror', true); hud(prog()); G().st = 'intro'; if (!(await say('c_mi1'))) return; const g = G(), q = mazes(9, 12); g.st = 'play'; g.c = { ...q, at: q.s.slice(), n: 0, all: 0, u: 0 }; this.draw(); sync(); },
 draw() { const c = G().c; hud(prog() + `<div class="cmir">${[0, 1].map(i => `<figure>${mazeSvg(c.mz[i], c.at[i], c.g[i], 0, i)}<figcaption>${esc(nm(i))}</figcaption></figure>`).join('')}</div><div class="tip low">${t('c_m_tv')}</div>`); },
 hint: () => (G().st === 'play' ? 'c_mirror' : null),
 view(i) { const c = G().c; return G().st === 'play' ? { m: c.mz[i], at: c.at[i], g: c.g[i], i, n: c.n, u: c.u } : {}; },
 act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'play' || g.busy) return; if (a.k === 'anew') { c.at = c.s.slice(); c.n = 0; c.u++; Snd.fx('book', .6); this.draw(); return sync(); } if (a.k !== 'go2' || !(i ? 'ud' : 'lr').includes(a.v) || a.v.length !== 1) return;
  const n = move(c.mz, c.at, a.v), same = n[0] === c.at[0] || n[1] === c.at[1]; c.at = n; c.n++; c.all++; c.u++; Snd.fx(same ? 'bump' : 'step', .5); [...K.el.hud.querySelectorAll('.who')].forEach((e, k) => { e.style.transform = `translate(${n[k] % 5 * 100 + 50}px,${(n[k] / 5 | 0) * 100 + 50}px)`; }); if (n[0] === c.g[0] && n[1] === c.g[1]) { Snd.fx('stamp'); return win('c_mirror', 'c_miwin'); } sync(); if (c.all === 18 && !g.x.mq) { g.x.mq = 1; quip('c_miq'); }
 },
 solve() { const c = G().c; c.at = c.g.slice(); this.draw(); win('c_mirror', 'c_miwin'); },
};
CH.c_clock = {
 async enter() {
  const al = alive(); LT(); Snd.music('c_theme'); Snd.amb('c_amb'); Snd.preload(['tower', 'creak']); setBg('c_clock', true); hud(''); G().st = 'intro'; if (!(await say('c_cl1'))) return; Snd.music(null); await wait(1100); if (!al()) return; if (!(await say('c_cl2'))) return; await wait(900); if (!al()) return; Snd.music('c_think'); hud(this.wall()); Snd.fx('paper'); await wait(1400); if (!al()) return; if (!(await say('c_cl3', 'c_cl4'))) return; this.write(0);
 },
 wall: () => `<div class="cwall">${D.letters.map(([k, to], n) => `<div style="animation-delay:${n * .3}s"><small>${t('c_l_h', esc(nm(to)))}</small>${sigSvg(sig(other(to)))}<b>${esc(nm(other(to)))}</b></div>`).join('')}</div>`,
 hint: () => ({ write: 'c_write', turn: 'c_turn' })[G().st] || null,
 write(u, bad) { const g = G(); g.st = 'write'; const opt = {}, L = LT(); opt.stair = D.signs; opt.jar = range(6); opt.ring = range(3); if (!g.x.wo) g.x.wo = shuffle([...L.imp, ...shuffle(range(18).filter(k => !L.imp.includes(k))).slice(0, 4)]); opt.imp = g.x.wo; g.c = { opt, v: [null, null], u, bad: bad || [0, 0] }; hud(prog() + note(t('c_w_h'), t('c_w_tv'))); sync(); },
 view(i) { const g = G(), c = g.c; if (g.st === 'write') { const ks = D.letters.filter(l => l[1] !== i).map(l => l[0]); return { ks, opt: Object.fromEntries(ks.map(k => [k, c.opt[k]])), v: c.v[i] != null, bad: c.bad[i], u: c.u }; } return g.st === 'turn' ? { i } : {}; },
 act(i, a) { const g = G(); if (g.busy) return; if (g.st === 'write') return this.aWrite(i, a); if (g.st === 'bell' && a.k === 'bell') this.b.t[i].push(performance.now()); },
 async aWrite(i, a) {
  const g = G(), c = g.c, L = LT(); if (a.k !== 'seal' || a.u !== c.u || c.v[i] != null) return; c.v[i] = a.v || {}; Snd.fx('paper'); sync(); if (!full(c.v)) return; const right = (k, v) => (k === 'imp' ? Array.isArray(v) && v.length === 2 && v.slice().sort().join() === L.imp.slice().sort().join() : +v === L[k] && v != null), bad = [0, 1].map(j => D.letters.some(([k, to]) => to !== j && !right(k, c.v[j][k])) ? 1 : 0); g.st = 'x'; sync();
  if (bad[0] || bad[1]) { Snd.fx('bad'); K.el.stage.classList.remove('vshake'); void K.el.stage.offsetWidth; K.el.stage.classList.add('vshake'); g.x.cb = (g.x.cb || 0) + 1; if (g.x.cb % 3 === 1) { if (!(await say('c_clbad'))) return; } return this.write(c.u + 1, bad); } this.sealed();
 },
 async sealed() { const g = G(); g.st = 'x'; Snd.fx('stamp'); hud(this.wall()); sync(); if (await say('c_tu1')) this.turn(); },
 turn() { const g = G(); g.st = 'turn'; g.c = {}; this.p = [0, 0]; hud(`<div class="chands"><i class="hh"></i><i class="mh"></i><b></b></div><div class="tip low">${t('c_t_tv')}</div>`); this.hands(); sync(); },
 hands() { const p = this.p, q = K.el.hud.querySelector('.hh'), m = K.el.hud.querySelector('.mh'); if (q) { q.style.transform = `rotate(${-.5 - p[0] * 29.5 - 0}deg)`; m.style.transform = `rotate(${-6 - (p[1] >= 1 ? 354 : p[1] * 354)}deg)`; } },
 live(i, l) { const g = G(), p = this.p; if (g.st !== 'turn' || l.a == null || g.busy) return; const v = clamp((+l.a || 0) / 720, 0, 1), lim = p[other(i)] + .16, n = clamp(v, p[i], Math.min(1, lim)); if (v > lim + .03 && performance.now() - (this.cr || 0) > 900) { this.cr = performance.now(); Snd.fx('creak', .5); } p[i] = n; this.hands(); if (p[0] >= 1 && p[1] >= 1) this.back(); },
 async back() { const g = G(), al = alive(); g.st = 'x'; Snd.fx('good'); Snd.music(null); sync(); await wait(1500); if (!al()) return; hud(''); g.busy = 1; sync(); await film('c_back', true); if (!al()) return; g.busy = 0; if (!(await say('c_tu2'))) return; await veil(true); if (!al()) return; filmOff(); setBg('c_clock', true); K.el.veil.classList.remove('on'); if (await say('c_mn1')) this.bell(); },
 bell() { const g = G(); g.st = 'bell'; g.c = {}; this.b = { n: 0, bad: 0, next: 1.6, t: [[], []], due: 0 }; hud(`<div class="cbell">${range(12).map(k => `<i style="transform:rotate(${k * 30 + 30}deg) translateY(-12.95em)"></i>`).join('')}</div><div class="tip low">${t('c_n_tv')}</div>`); sync(); },
 tick(dt) {
  const g = G(), b = this.b; if (g.st !== 'bell' || g.busy || !b) return; if (b.due && performance.now() - b.due > 720) { const ok = b.t.map(l => l.some(x => x > b.due - 330 && x < b.due + 700)); b.due = 0; b.t = [[], []]; if (ok[0] && ok[1]) { b.n++; K.el.hud.querySelectorAll('.cbell i').forEach((e, k) => e.classList.toggle('on', k < b.n)); if (b.n >= 12) return this.wake(); } else { b.bad++; if (b.bad === 3 || b.bad === 10) quip('c_mnbad'); } }
  if ((b.next -= dt) <= 0) { b.next = 2.1; b.due = performance.now(); Snd.fx('tower', .9); const e = K.el.hud.querySelector('.cbell'); if (e) { e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); } }
 },
 async wake() { const g = G(), al = alive(); g.st = 'x'; sync(); K.done('c_clock'); await wait(900); if (!al()) return; hud(''); g.busy = 1; sync(); Snd.music('c_end', false); await film('c_wake', true); if (!al()) return; g.busy = 0; if (await say('c_wk1')) go('c_out'); },
 solve() { const g = G(); if (g.st === 'write') return this.sealed(); if (g.st === 'turn') return this.back(); },
};
CH.c_out = {
 async enter() {
  const g = G(), al = alive(); K.saveOff(); Snd.amb(null); Snd.music('c_end', false); if (!g.when) g.when = Date.now(); setBg('last_c_wake', false, true); const m = Math.round(g.ms / 60000); g.st = 'page'; g.c = { m, h: g.n.hints, when: g.when }; sync();
  hud(`<div class="page cpage"><h1>${t('c_o_h')}</h1><div class="csigs">${[0, 1].map(i => `<span>${sigSvg(sig(i))}<b>${esc(nm(i))}</b><small>${t('c_stu')} ${tx(D.as[(g.x.as || [0, 0])[i]])}</small></span>`).join('')}</div><dl><dt>${t('c_o_t')}</dt><dd>${m} min</dd><dt>${t('c_o_hi')}</dt><dd>${g.n.hints}</dd></dl><p class="rank">${t('c_o_s')}</p></div>`); await wait(4500); if (al()) quip('c_end');
 },
 view() { const g = G(); return g.st === 'page' ? { ...g.c, names: [nm(0), nm(1)], as: g.x.as || [0, 0], sig: g.x.sig || [[], []] } : {}; }, act(i, a) { if (a.k === 'again') K.again(); },
};
TV.add({ id: 'castle', title: 'c_title', tag: 'c_tag', note: 'c_note', bg: 'c_cover', mark: 'XI · · · XII', first: 'c_gate', line: 'c_in1', order: ORDER, quips: ['c_h1', 'c_h2'], solo: 0, music: 'c_theme', amb: 'c_amb' }, CH);
Object.assign(TV.face, { g: 'c_grimble', w: 'c_hush', o: 'c_twigg' });
Object.assign(TV.vo, { c_gate: 'c_in c_gt', c_stairs: 'c_st', c_potion: 'c_po', c_library: 'c_li', c_fly: 'c_fl', c_mirror: 'c_mi', c_clock: 'c_cl c_tu c_mn', c_out: 'c_end' });
Object.assign(Scene.NIGHTS, { c_gate: ['c_door', 'c_grimble', 'c_icons'], c_stairs: ['c_hall', 'c_icons'], c_potion: ['c_potion', 'c_jars', 'c_hush'], c_library: ['c_library', 'c_books', 'c_icons', 'c_imp'], c_fly: ['c_sky', 'c_riders', 'c_bat', 'c_twigg'], c_mirror: ['c_mirror'], c_clock: ['c_clock', 'c_icons', 'c_jars', 'last_c_back', 'last_c_wake'], c_out: ['last_c_wake'] });
K.idle('castle', ['c_id1', 'c_id2'], ['c_fly', 'c_library']);
DATA.castleTest = { stairs, walk, brew, mazes, move, reach, SW, SH, D };

/* ====================================================================== the phones ====================================================================== */
const Q = Phone.kit, { $, $$, big, btn, act, live, L, C, ot, buzz } = Q, p = Q.t, ptx = Q.tx;
let nameV = [], as = [], sigs = [[], []];
const SCR = {
 cbook: { cls: 'scroll', k: c => c.done, h: c => (c.done ? big(p('c_signed')) : `<div class="cardf"><h1>${p('c_book')}</h1><label>${p('c_name')}<input name="cn" maxlength="14" autocomplete="off" value="${esc(nameV[Q.me()] || (Q.v.p[Q.me()] || {}).n || '')}"></label><p class="lab">${p('c_sig')}</p><div class="csp" data-pad="c-sig"><div>${sigSvg(sigs[Q.me()])}</div></div>${btn('c-clear', p('c_sig2'), 'quiet')}<fieldset><legend>${p('c_as')}</legend>${D.as.map((a, i) => `<button data-a="c-as" data-v="${i}" aria-pressed="${as[Q.me()] === i}">${ptx(a)}</button>`).join('')}</fieldset>${btn('c-sign', p('c_sign'), 'main')}</div>`), u: c => { if (c.done) return; $('[data-a=c-sign]').disabled = !($('[name=cn]').value.trim() && as[Q.me()] != null && sigs[Q.me()].length); } },
 cmail: { cls: 'scroll', k: c => c.mine + '' + c.k, h: c => (c.mine ? `<div class="mid"><small>${p('c_l_h', Q.nm(Q.me()))}</small>${letter(c.k, c.v, c.sig, p, 1)}<p class="small">${p('c_l_sig')}</p>${btn('c-lok', p('c_l_ok'), 'main')}</div>` : big(p('c_l_ot', ot()))), on: c => { if (c.mine) buzz([40, 60, 40]); } },
 cstairs: { cls: 'scroll', k: c => JSON.stringify([c.f, c.g, c.u]), h: c => `<h1>${p('c_s_h')}</h1><p class="small">${p('c_s_how')}</p><div class="cgrid"><b>➜</b><div>${c.l.map(([b, r, o, e], i) => `<button data-a="c-turn" data-v="${i}" class="${o === c.i ? 'own' : ''} ${c.f.includes(i) || c.g.includes(i) ? 'fake' : ''}" ${o === c.i ? '' : 'tabindex="-1"'}><span>${flight({ t: b })}</span>${ico(e)}</button>`).join('')}</div><b>➜</b></div>${btn('c-up', p('c_s_go'), 'main')}`, u: c => { const e = $$('.cgrid button'); c.l.forEach(([, r], i) => { if (L.r && L.r[i] != null && r >= L.r[i]) delete L.r[i]; const v = L.r && L.r[i] != null ? L.r[i] : r; if (e[i]) e[i].firstChild.style.transform = `rotate(${v * 90}deg)`; }); } },
 cpotion: { cls: 'scroll', k: c => c.r + '|' + c.u, h: c => `<h1>${p('c_p_h')}</h1><p class="small">${p('c_p_how')}</p><div class="cpots">${c.jars.map(([j, l]) => `<div class="cj"><button data-a="c-jar" data-v="${j}">${jar(j)}<b>${p('c_jar')[j]}</b><span>${p('c_p_add')}</span></button><ul>${l.map(([a, b]) => `<li>${dot(a)}<span>${p('c_col')[a]}</span><em>→</em>${dot(b)}<span>${p('c_col')[b]}</span></li>`).join('')}</ul></div>`).join('')}</div><p class="small">${p('c_p_now', p('c_col')[c.at])}. ${p('c_p_left', c.left)}</p>${btn('c-pour', p('c_p_pour'), 'quiet')}` },
 clib: { cls: 'scroll', k: c => JSON.stringify([c.u, c.in, c.v, L.o, L.b, L.s]), h: c => `<div class="cgive">${book(c.give)}<p>${p('c_b_give', ot())}</p></div><p class="lab">${p('c_b_out')}</p><div class="cout">${range(4).map(i => (L.o && L.o[i] != null ? `<button data-a="c-un" data-v="${i}">${ico(L.o[i])}</button>` : '<i></i>')).join('')}${btn('c-send', p('c_b_send'), 'main', (L.o || []).length ? '' : ' disabled')}</div><div class="cpal">${range(18).map(k => `<button data-a="c-ic" data-v="${k}">${ico(k)}</button>`).join('')}</div>${L.s ? `<p class="small csent">${p('c_b_sent')} ${L.s.map(k => ico(k)).join('')}</p>` : ''}<div class="cin"><p>${p('c_b_in', ot())}</p><div>${c.in.length ? c.in.map(k => ico(k)).join('') : `<span>${p('c_b_none')}</span>`}</div></div><p class="lab">${p('c_b_mine')}</p><div class="cset">${c.set.map(k => `<button data-a="c-bk" data-v="${k}" aria-pressed="${(c.v != null ? c.v : L.b) === k}" ${c.v != null ? 'disabled' : ''}>${book(k)}</button>`).join('')}</div>${btn('c-take', c.v != null ? p('c_b_wait', ot()) : p('c_b_take'), 'main', c.v != null || L.b == null ? ' disabled' : '')}`, on: c => { if (L.u !== c.u) { L.u = c.u; const had = L.o || L.b != null || L.s; L.o = null; L.b = null; L.s = null; if (had) Q.render(); } const s = c.in.join(); if (L.is !== s) { L.is = s; if (s) buzz([30, 40, 30]); } } },
 cfly: { k: () => '', h: c => `<h1>${p(c.i ? 'c_f_y' : 'c_f_x')}</h1><p class="small">${p('c_f_how')}</p><div class="cpad ${c.i ? 'v' : 'h'}" data-pad="c-fly"><u></u><i></i></div>`, on: () => { L.v = 0; live({ v: 0 }); } },
 cmir: { cls: 'scroll', k: c => c.u + '', h: c => `<h1>${p('c_m_h')}</h1><p class="small">${c.i ? p('c_m_how1') : p('c_m_how', ot())}</p>${mazeSvg(c.m, c.at, c.g, 1, c.i)}<p class="small">${p(c.i ? 'c_m_y' : 'c_m_x')}</p><div class="ctl two">${(c.i ? ['u', 'd'] : ['l', 'r']).map(k => btn('c-go', p('c_m_' + k), 'vote', ` data-v="${k}"`)).join('')}</div>${btn('c-new', p('c_m_new'), 'quiet')}` },
 cwrite: { cls: 'scroll', k: c => JSON.stringify([c.u, c.v, L.w]), h: c => (c.v ? big(p('c_b_wait', ot())) : `<h1>${p('c_w_h')}</h1><p class="small">${c.bad ? p('c_w_bad', ot()) : p('c_w_how', ot())}</p>${c.ks.map(k => `<div class="cwr"><p>${p('c_w_q')[k]}</p><div class="w-${k}">${c.opt[k].map(o => `<button data-a="c-w" data-f="${k}" data-v="${o}" aria-pressed="${k === 'imp' ? ((L.w || {}).imp || []).includes(o) : (L.w || {})[k] === o}">${k === 'jar' ? jar(o) : k === 'ring' ? p('c_lr')[o] : ico(o)}</button>`).join('')}</div></div>`).join('')}${btn('c-seal', p('c_w_go'), 'main', c.ks.every(k => (k === 'imp' ? ((L.w || {}).imp || []).length === 2 : (L.w || {})[k] != null)) ? '' : ' disabled')}`) },
 cturn: { k: () => '', h: c => `<h1>${p('c_t_h')[c.i]}</h1><p class="small">${p('c_t_how', ot())}</p><div class="cdial" data-pad="c-dial"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" fill="#2f2352" stroke="${GO}" stroke-width="7"/>${range(12).map(k => `<circle cx="100" cy="20" r="5" fill="${GO}" transform="rotate(${k * 30} 100 100)"/>`).join('')}<path d="M52 44a72 72 0 0 0-20 38l-12-8M32 82l10-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><g class="nd"><path d="M93 108V${c.i ? 30 : 52}l7-14 7 14v56z" fill="${GO}" stroke="${INK}" stroke-width="3"/></g><circle cx="100" cy="100" r="11" fill="${GO}" stroke="${INK}" stroke-width="3"/></svg></div>`, on: () => { L.a = 0; } },
 cbell: { k: () => '', h: () => `<h1>${p('c_n_h')}</h1><p class="small">${p('c_n_how')}</p><div class="cpad bell" data-pad="c-bell"><b>✶</b></div>` },
 cout: { cls: 'scroll', k: () => '', h: () => `<div class="mid"><canvas class="keep" width="1080" height="1350"></canvas>${btn('c-save', p('c_save'), 'main')}${btn('again', p('another'), 'quiet')}</div>`, on: c => diploma(c) },
};
const pads = {
 'c-sig': { down(e, el, d) { const r = el.getBoundingClientRect(); d.r = r; d.l = []; const s = sigs[Q.me()]; if (s.length < 24) s.push(d.l); this.move(e, el, d); }, move(e, el, d) { const x = Math.round((e.clientX - d.r.left) / d.r.width * 1000) / 10, y = Math.round((e.clientY - d.r.top) / d.r.height * 500) / 10, n = d.l.length; if (n > 238 || x < 0 || x > 100 || y < 0 || y > 50 || (n && Math.hypot(x - d.l[n - 2], y - d.l[n - 1]) < 1.3)) return; d.l.push(x, y); el.firstChild.innerHTML = sigSvg(sigs[Q.me()]); }, up() { SCR.cbook.u(C()); } },
 'c-fly': { down(e, el, d) { this.move(e, el, d); }, move(e, el) { const r = el.getBoundingClientRect(), v = el.classList.contains('v') ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width; L.v = clamp((v - .5) * 2.5, -1, 1); const i = el.querySelector('i'); i.style[el.classList.contains('v') ? 'top' : 'left'] = 50 + L.v * 40 + '%'; live({ v: +L.v.toFixed(3) }); } },
 'c-dial': { down(e, el, d) { const r = el.getBoundingClientRect(); d.cx = r.left + r.width / 2; d.cy = r.top + r.height / 2; d.a = Math.atan2(e.clientY - d.cy, e.clientX - d.cx); }, move(e, el, d) { const a = Math.atan2(e.clientY - d.cy, e.clientX - d.cx); let q = (d.a - a) * 180 / Math.PI; if (q > 180) q -= 360; if (q < -180) q += 360; d.a = a; L.a = clamp(L.a + q, 0, 760); el.querySelector('.nd').style.transform = `rotate(${-L.a}deg)`; live({ a: Math.round(L.a) }); } },
 'c-bell': { down(e, el) { act({ k: 'bell' }); buzz(30); el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); } },
};
function click(a, x, b, c) {
 if (!a.startsWith('c-')) return false; const m = a.slice(2), re = () => Q.render(), me = Q.me();
 if (m === 'as') { as[me] = +x; $$('[data-a=c-as]').forEach(q => q.setAttribute('aria-pressed', q === b)); SCR.cbook.u(c); }
 else if (m === 'clear') { sigs[me] = []; $('.csp').firstChild.innerHTML = sigSvg([]); SCR.cbook.u(c); } else if (m === 'sign') act({ k: 'cbook', name: $('[name=cn]').value, as: as[me], sig: sigs[me].filter(l => l.length > 1) });
 else if (m === 'lok') act({ k: 'lok' }); else if (m === 'turn') { const q = c.l[+x]; if (q[2] !== c.i || c.g.includes(+x)) return true; L.r = L.r || {}; L.r[x] = (L.r[x] == null ? q[1] : L.r[x]) + 1; act({ k: 'turn', v: +x }); buzz(12); SCR.cstairs.u(c); } else if (m === 'up') act({ k: 'up' });
 else if (m === 'jar') act({ k: 'jar', v: +x, u: c.u }); else if (m === 'pour') act({ k: 'pour' });
 else if (m === 'ic') { L.o = L.o || []; if (L.o.length < 4) L.o.push(+x); re(); } else if (m === 'un') { L.o.splice(+x, 1); re(); } else if (m === 'send') { act({ k: 'send', l: L.o, u: c.u }); L.s = L.o; L.o = null; re(); } else if (m === 'bk') { L.b = +x; re(); } else if (m === 'take') act({ k: 'book', v: L.b, u: c.u });
 else if (m === 'go') act({ k: 'go2', v: x }); else if (m === 'new') act({ k: 'anew' });
 else if (m === 'w') { const f = b.dataset.f; L.w = L.w || {}; if (f === 'imp') { const l = L.w.imp || (L.w.imp = []), i = l.indexOf(+x); if (i >= 0) l.splice(i, 1); else { l.push(+x); if (l.length > 2) l.shift(); } } else L.w[f] = +x; re(); } else if (m === 'seal') act({ k: 'seal', v: L.w, u: c.u });
 else if (m === 'save') Q.savePic($('.keep'), 'stolen-hour.png'); return true;
}
Phone.add({ screens: SCR, map: { c_gate: { book: 'cbook', mail: 'cmail' }, c_stairs: { play: 'cstairs', mail: 'cmail' }, c_potion: { play: 'cpotion', mail: 'cmail' }, c_library: { play: 'clib', mail: 'cmail' }, c_fly: { play: 'cfly' }, c_mirror: { play: 'cmir' }, c_clock: { write: 'cwrite', turn: 'cturn', bell: 'cbell' }, c_out: { page: 'cout' } }, click, pads });
document.addEventListener('input', e => { if (e.target.name === 'cn') { nameV[Q.me()] = e.target.value; SCR.cbook.u(C()); } });
async function diploma(c) {
 const cv = $('.keep'), g = cv.getContext('2d'), W = 1080; g.fillStyle = CR; g.fillRect(0, 0, W, 1350); const [im] = await Promise.all([Q.load('img/last_c_wake.webp'), document.fonts ? document.fonts.load('700 60px Alme', 'Aąę').catch(() => {}) : 0]); if (im) g.drawImage(im, 200, 0, 1520, 1080, 60, 60, 960, 682);
 g.strokeStyle = '#8a6a2a'; g.lineWidth = 6; g.strokeRect(60, 60, 960, 682); g.strokeRect(34, 34, W - 68, 1282); g.textAlign = 'center'; const fit = (s, x, y, z, max, f) => { do { g.font = f.replace('#', z); z -= 2; } while (g.measureText(s).width > max && z > 18); g.fillText(s, x, y); }, A = '700 #px Alme', B = '500 #px Aleg';
 g.fillStyle = '#4a2f78'; fit(p('c_title'), W / 2, 835, 88, 900, A); g.fillStyle = INK; [0, 1].forEach(i => { const x = i ? 780 : 300; g.strokeStyle = '#4a2f78'; g.lineWidth = 6; g.lineCap = g.lineJoin = 'round'; for (const l of c.sig[i]) { g.beginPath(); for (let k = 0; k < l.length; k += 2) g[k ? 'lineTo' : 'moveTo'](x - 200 + l[k] * 4, 875 + l[k + 1] * 3.4); g.stroke(); } g.lineWidth = 2; g.beginPath(); g.moveTo(x - 200, 1050); g.lineTo(x + 200, 1050); g.stroke(); fit(c.names[i], x, 1098, 46, 420, A); fit(`${p('c_stu')} ${ptx(D.as[c.as[i]])}`, x, 1138, 29, 430, B); });
 g.fillStyle = '#4a2f78'; fit(p('c_o_f'), W / 2, 1212, 42, 900, A); g.fillStyle = INK; fit(`${new Date(c.when).toLocaleDateString(Q.lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}   ${p('c_o_t')}: ${c.m} min   ${p('c_o_hi')}: ${c.h}`, W / 2, 1268, 31, 900, B);
}
})();
