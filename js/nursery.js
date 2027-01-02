// Any Day Now. A nursery at midnight, made of felt and wood. TV chapters first, phone screens below.
(() => {
'use strict';
const K = TV.kit, { esc } = Scene, { rnd, shuffle, other, wait, hud, put, say, quip, sync, setBg, film, filmOff, veil, go, nm } = K, t = K.T;
const G = () => K.G, ok2 = a => a[0] && a[1], clamp = (v, a, b) => Math.max(a, Math.min(b, v)), range = n => Array.from({ length: n }, (_, i) => i), sum = a => a.reduce((x, y) => x + y, 0);
const ORDER = ['n_floor', 'n_boat', 'n_box1', 'n_shadow', 'n_quilt', 'n_mobile', 'n_box2', 'n_cry', 'n_blocks', 'n_box3', 'n_song'], PUZ = ORDER.filter(c => !/box/.test(c));

/* ====================================================================== words ====================================================================== */
Object.assign(TEXT.en, {
 n_title: 'Any Day Now', n_tag: 'A nursery at midnight. Somebody is coming, and the room is not ready yet.', n_note: 'About an hour and a half, and tricky. You need both phones. You can stop at any time and go on another day.',
 n_form: 'For Mr Button', n_name: 'Your name', n_toy: 'Which toy are you tonight?', n_give: 'Hand it over', n_given: 'Got it. Look at the TV.', n_part: 'Particulars', n_toys: ['fox', 'duck', 'elephant', 'robot', 'hedgehog', 'snake', 'penguin', 'rabbit'],
 n_b_h: 'Who are we waiting for?', n_b_ph: 'A name or a nickname', n_b_kind: ['A girl', 'A boy', 'We do not know'], n_b_go: 'That is who', n_b_w: '{0} has to agree.', n_b_c: '{0} wrote this. Is it right?', n_b_y: 'That is right', n_b_n: 'Change it', n_b_tv: 'Who are we waiting for?', n_b_tv2: 'A name or a nickname, on your phones',
 n_f_h: 'Your half of the numbers', n_f_how: 'A number says how many of the eight boards around it creak. Walk up, down, left or right.', n_f_walk: 'Walk', n_f_mark: 'Mark', n_f_tv: 'From the cradle to the door', n_f_tv2: '{0} of the boards creak', n_f_r: 'Floor {0} of 2', n_f_mk: 'Tap a board: it creaks, it is safe, no mark. You both see the marks.',
 n_o_h: 'You two row', n_o_bad: 'Cannot be left alone together', n_o_bad2: 'The other quarrels are on the other phone.', n_o_who: 'Who comes along? Two at most.', n_o_go: 'Row across', n_o_back: 'Row back', n_o_new: 'Start again', n_o_tv: 'Everybody to the books', n_o_n: 'Crossings: {0}', n_o_r: 'Trip {0} of 2',
 n_x_q: ['What do you want to show {0} first?', 'What do you hope {0} gets from {1}?', 'What should {0} know about tonight?'], n_x_ph: 'Write it here', n_x_go: 'Put it in the box', n_x_w: 'It is in the box. {0} is still writing.', n_x_tv: 'A note for the box', n_x_tv2: 'One from each of you. No need to show it.', n_x_in: 'In the box', n_x_of: 'Writing…',
 n_s_y: 'You turn the fluff', n_s_p: 'You tilt the fluff', n_s_how: 'Slide your finger slowly. Watch the wall.', n_s_tv: 'From one angle it makes a picture', n_s_r: 'Shadow {0} of 3', n_s_it: ['a moon', 'a star', 'a heart', 'a house', 'a fish', 'a boat', 'a tree', 'a duck', 'a bear', 'a rabbit', 'a cat', 'a mushroom'],
 n_q_f: 'How the blanket was folded', n_q_f2: 'Only you can see this. Each picture shows the bundle from above, before the fold.', n_q_hole: 'Then the moth came', n_q_m: 'The blanket, spread out', n_q_m2: 'Mark every patch that has a hole. {0} knows how it was folded.', n_q_go: 'Sew them up', n_q_tv: 'Which patches have a hole?', n_q_r: 'Blanket {0} of 3', n_q_no: 'Wrong patches: {0}', n_q_st: 'Fold {0}', n_q_tell: 'The patches are marked on the phone of {0}. You see them on the TV.',
 n_m_h: 'What you know', n_m_how: 'Tap a toy, then a hook. {0} knows the other three weights. One bead is one step from the middle.', n_m_tv: 'Every arm level', n_m_off: 'Take it down',
 n_c_h: 'Your book of cries', n_c_btn: 'What you can do', n_c_how: 'Short or long, rising, falling or level. You have half of the book and half of the buttons.', n_c_tv: 'Listen', n_c_care: ['Bottle', 'Nappy', 'Blanket', 'Dummy', 'Rattle', 'Song'], n_c_go: 'We are ready', n_c_wt: 'Ready. Waiting for {0}.',
 n_k_f: 'You see it from the front', n_k_l: 'You see it from the left', n_k_how: 'Yellow: how many blocks stand in that line altogether. Tap the plan to stack blocks. You share it.', n_k_go: 'Climb up', n_k_tv: 'Build it from both sides', n_k_r: 'Tower {0} of 2', n_k_front: 'front', n_k_left: 'left',
 n_g_h: 'Your pins', n_g_how: 'Every other note is yours. Higher is higher.', n_g_a: 'Hear the tune', n_g_a1: 'First half', n_g_a2: 'Second half', n_g_b: 'Hear ours', n_g_tv: 'Listen, then set the pins', n_g_n: '{0} of 8 sound right', n_g_play: ['The tune', 'Ours'],
 n_z_h: 'Dear {0} and {1},', n_z_1: (a, b, c, x = n => (n === 1 ? 'once' : n === 2 ? 'twice' : n + ' times')) => `I know this story by heart. That night the floor ${a ? 'creaked ' + x(a) : 'never creaked at all'}, there ${b ? (b === 1 ? 'was one quarrel' : `were ${b} quarrels`) : 'was not a single quarrel'} on the boat, and the flour ${c ? 'woke the whole house ' + x(c) : 'woke nobody up'}.`, n_z_2: 'These were in the box:', n_z_3: 'Thank you for the room.', n_z_t: 'The night', n_z_hi: 'Hints', n_save: 'Save the letter', n_z_tune: 'My name, as a tune',
});
Object.assign(TEXT.pl, {
 n_title: 'Lada dzień', n_tag: 'Pokój dziecięcy o północy. Ktoś już jest w drodze, a tu jeszcze nic nie jest gotowe.', n_note: 'Około półtorej godziny i podchwytliwie. Potrzebne są oba telefony. W każdej chwili można przerwać i dokończyć innego dnia.',
 n_form: 'Dla Pana Guzika', n_name: 'Twoje imię', n_toy: 'Którą zabawką dziś jesteś?', n_give: 'Oddaj', n_given: 'Przyjęte. Patrz na telewizor.', n_part: 'Dane osobowe', n_toys: ['lis', 'kaczka', 'słoń', 'robot', 'jeż', 'wąż', 'pingwin', 'królik'],
 n_b_h: 'Na kogo czekamy?', n_b_ph: 'Imię albo pseudonim', n_b_kind: ['Dziewczynka', 'Chłopiec', 'Nie wiemy'], n_b_go: 'To właśnie ta osoba', n_b_w: '{0} musi się zgodzić.', n_b_c: 'Tak pisze {0}. Zgadza się?', n_b_y: 'Zgadza się', n_b_n: 'Zmień', n_b_tv: 'Na kogo czekamy?', n_b_tv2: 'Imię albo pseudonim, na telefonach',
 n_f_h: 'Twoja połowa liczb', n_f_how: 'Liczba mówi, ile z ośmiu desek dookoła skrzypi. Chodzi się w górę, w dół, w lewo i w prawo.', n_f_walk: 'Idź', n_f_mark: 'Zaznacz', n_f_tv: 'Od kołyski do drzwi', n_f_tv2: 'Skrzypiących desek: {0}', n_f_r: 'Podłoga {0} z 2', n_f_mk: 'Dotknij deski: skrzypi, bezpieczna, bez znaku. Znaki widzicie oboje.',
 n_o_h: 'Wy wiosłujecie', n_o_bad: 'Nie mogą zostać razem bez opieki', n_o_bad2: 'Pozostałe kłótnie są na drugim telefonie.', n_o_who: 'Kto płynie? Najwyżej dwoje.', n_o_go: 'Na drugi brzeg', n_o_back: 'Z powrotem', n_o_new: 'Od początku', n_o_tv: 'Wszyscy do książek', n_o_n: 'Przeprawy: {0}', n_o_r: 'Rejs {0} z 2',
 n_x_q: ['Co chcesz pokazać jako pierwsze?', 'Co dobrego warto mieć po tej osobie: {1}?', 'Co trzeba wiedzieć o dzisiejszej nocy?'], n_x_ph: 'Napisz tutaj', n_x_go: 'Do skrzynki', n_x_w: 'Jest w skrzynce. {0} jeszcze pisze.', n_x_tv: 'Liścik do skrzynki', n_x_tv2: 'Jeden od każdego z was. Nie trzeba go pokazywać.', n_x_in: 'W skrzynce', n_x_of: 'Pisze…',
 n_s_y: 'Obracasz kłębki', n_s_p: 'Przechylasz kłębki', n_s_how: 'Przesuwaj palcem powoli. Patrz na ścianę.', n_s_tv: 'Pod jednym kątem robi się z tego obrazek', n_s_r: 'Cień {0} z 3', n_s_it: ['księżyc', 'gwiazda', 'serce', 'dom', 'ryba', 'łódka', 'drzewo', 'kaczka', 'miś', 'królik', 'kot', 'grzyb'],
 n_q_f: 'Jak był złożony kocyk', n_q_f2: 'Widzisz to tylko ty. Każdy obrazek pokazuje pakunek z góry, tuż przed złożeniem.', n_q_hole: 'A potem przyleciał mól', n_q_m: 'Rozłożony kocyk', n_q_m2: 'Zaznacz wszystkie łatki z dziurą. Jak był złożony, wie tylko {0}.', n_q_go: 'Zaszyjcie', n_q_tv: 'W których łatkach jest dziura?', n_q_r: 'Kocyk {0} z 3', n_q_no: 'Złych łatek: {0}', n_q_st: 'Złożenie {0}', n_q_tell: 'Łatki zaznacza {0} na swoim telefonie. Widać je na telewizorze.',
 n_m_h: 'Co wiesz', n_m_how: 'Dotknij zabawki, a potem haczyka. Pozostałe trzy wagi zna {0}. Jeden koralik to jeden krok od środka.', n_m_tv: 'Każde ramię w poziomie', n_m_off: 'Zdejmij',
 n_c_h: 'Twoja książka o płaczu', n_c_btn: 'Co możesz zrobić', n_c_how: 'Krótko albo długo, w górę, w dół albo równo. Masz połowę książki i połowę przycisków.', n_c_tv: 'Słuchajcie', n_c_care: ['Butelka', 'Pielucha', 'Kocyk', 'Smoczek', 'Grzechotka', 'Kołysanka'], n_c_go: 'Możemy zaczynać', n_c_wt: 'Jeszcze chwila. {0} też musi potwierdzić.',
 n_k_f: 'Widzisz to od przodu', n_k_l: 'Widzisz to od lewej', n_k_how: 'Na żółto: ile klocków stoi razem w tym rzędzie. Dotykaj planu, żeby dokładać. Jest wspólny.', n_k_go: 'Wspinamy się', n_k_tv: 'Zgodnie z obiema stronami', n_k_r: 'Wieża {0} z 2', n_k_front: 'przód', n_k_left: 'lewa',
 n_g_h: 'Twoje bolce', n_g_how: 'Co druga nuta jest twoja. Wyżej znaczy wyżej.', n_g_a: 'Posłuchaj melodii', n_g_a1: 'Pierwsza połowa', n_g_a2: 'Druga połowa', n_g_b: 'Posłuchaj naszej', n_g_tv: 'Posłuchajcie i ustawcie bolce', n_g_n: 'Dobrze brzmi {0} z 8', n_g_play: ['Melodia', 'Nasza'],
 n_z_h: 'Kochani {0} i {1}!', n_z_1: (a, b, c, x = n => (n === 1 ? 'raz' : n === 2 ? 'dwa razy' : n + ' razy')) => `Znam tę historię na pamięć. Tamtej nocy podłoga ${a ? 'skrzypnęła ' + x(a) : 'nie skrzypnęła ani razu'}, na łódce ${b ? (b === 1 ? 'była jedna kłótnia' : `kłócono się ${x(b)}`) : 'nikt się nie pokłócił'}, a mąka ${c ? 'obudziła cały dom ' + x(c) : 'nie obudziła nikogo'}.`, n_z_2: 'To było w skrzynce:', n_z_3: 'Dziękuję za pokój.', n_z_t: 'Noc', n_z_hi: 'Podpowiedzi', n_save: 'Zapisz list', n_z_tune: 'Moje imię jako melodia',
});
const H = (en, pl) => ({ en, pl });
Object.assign(DATA.hints, {
 n_floor: H(['Start with the small numbers and the corners. A zero makes everything around it safe, and a number that already has all its creaky boards makes the rest safe.', 'Use the marks. When one of you has proved a board, mark it, so that the other one can go on from there.', 'Compare two numbers that stand side by side, one from each phone. They share most of their boards, so the difference has to come from the few they do not share.'], ['Zacznijcie od małych liczb i od rogów. Zero oznacza, że wszystko dookoła jest bezpieczne. A gdy liczba ma już wszystkie swoje skrzypiące deski, to reszta jest bezpieczna.', 'Używajcie znaków. Gdy jedno z was coś udowodni, niech to zaznaczy, żeby drugie mogło myśleć dalej.', 'Porównajcie dwie sąsiednie liczby, po jednej z każdego telefonu. Większość desek mają wspólną, więc różnica bierze się z tych kilku pozostałych.']),
 n_boat: H(['Read all the quarrels to each other first. Somebody appears in them more often than the others. That one is the key.', 'Nobody says that a passenger has to stay on the far side. You may take somebody back again.', 'Before every trip, look at the side that you are leaving, and not at the one you are going to. It must be peaceful without you.'], ['Najpierw przeczytajcie sobie wszystkie kłótnie. Ktoś pojawia się w nich częściej niż inni. To jest klucz.', 'Nikt nie powiedział, że pasażer musi zostać na drugim brzegu. Można kogoś zabrać z powrotem.', 'Przed każdym rejsem patrzcie na brzeg, który opuszczacie, a nie na ten, do którego płyniecie. Musi tam być spokój bez was.']),
 n_shadow: H(['Take turns. One of you stops completely, and the other one goes all the way round, slowly.', 'When the shadow is at its narrowest or looks like stripes, you are close. Now the other one moves, only a little.', 'The last bit is tiny. Say stop when an edge becomes smooth, and then move by a hair at a time.'], ['Zmieniajcie się. Jedno niech zupełnie się zatrzyma, a drugie powoli zrobi pełny obrót.', 'Gdy cień układa się w paski albo jest najwęższy, jesteście blisko. Teraz rusza się drugie z was, tylko troszkę.', 'Na końcu chodzi o drobiazg. Powiedzcie „stop”, gdy brzeg cienia robi się gładki, i dalej już tylko po milimetrze.']),
 n_quilt: H(['Agree on names first. Rows from the top are A to E, columns from the left are 1 to 5.', 'Go backwards. Start with the hole in the last picture and unfold once. On the other side of the fold there is a second hole, at the same distance from the line.', 'Each time you unfold, mirror every hole you have so far. A hole that would land outside the bundle of the picture before does not exist.'], ['Najpierw ustalcie nazwy. Rzędy od góry to A do E, kolumny od lewej to 1 do 5.', 'Idźcie od końca. Zacznijcie od dziury na ostatnim obrazku i rozłóżcie raz. Po drugiej stronie linii jest druga dziura, w tej samej odległości.', 'Przy każdym rozkładaniu odbijcie wszystkie dziury, które już macie. Dziura, która wypada poza pakunkiem z poprzedniego obrazka, nie istnieje.']),
 n_mobile: H(['Weight times distance. A toy of 3 on the second bead pulls as hard as a toy of 6 on the first.', 'Begin with the big arm at the top. It only asks how much hangs on the left altogether and how much on the right. Add up all six, and split the sum.', 'On each small arm, one side has one toy and the other side has two. Try the heaviest toy close to the middle.'], ['Waga razy odległość. Zabawka o wadze 3 na drugim koraliku ciągnie tak samo jak zabawka o wadze 6 na pierwszym.', 'Zacznijcie od dużego ramienia na górze. Liczy się tylko, ile razem wisi z lewej, a ile z prawej. Dodajcie wszystkie sześć wag i podzielcie.', 'Na każdym małym ramieniu po jednej stronie jest jedna zabawka, a po drugiej dwie. Spróbujcie najcięższą powiesić blisko środka.']),
 n_cry: H(['Describe what you hear in three words, like “short up, long down, short flat”. Say it out loud, every time.', 'The one with the page shouts the remedy, and the one with the button presses it. Do not explain, just shout.', 'Nothing comes free: a wrong button costs more than a late one. If you are not sure, wait, the cry comes again.'], ['Opiszcie to, co słychać, trzema słowami, na przykład „krótko w górę, długo w dół, krótko równo”. Za każdym razem na głos.', 'Kto ma stronę, ten krzyczy, co pomoże, a kto ma przycisk, ten naciska. Nie tłumaczcie, po prostu krzyczcie.', 'Zły przycisk kosztuje więcej niż spóźnienie. Gdy nie macie pewności, poczekajcie, płacz się powtórzy.']),
 n_blocks: H(['Look for lines that are easy: a total of zero, or a total that only works one way. Three towers, at most 1 high, 3 blocks altogether: that is 1, 1, 1.', 'Every square belongs to both of you. It can never be higher than the lower one of your two heights.', 'Where a height of 3 is needed, ask both sides: in which squares could it stand at all? Often only one is left.'], ['Szukajcie łatwych rzędów: suma zero albo suma, która wychodzi tylko w jeden sposób. Trzy wieże, najwyżej 1 wysokości i razem 3 klocki, to 1, 1, 1.', 'Każde pole należy do was obojga. Nie może być wyższe niż mniejsza z waszych dwóch wysokości.', 'Gdy gdzieś potrzeba wysokości 3, zapytajcie obie strony, na których polach w ogóle może stać. Często zostaje jedno.']),
 n_song: H(['Listen only to the first half and sing it. Singing helps, even badly.', 'Do not look for the exact pin. Ask only: is the next note higher, lower or the same? Get the shape right first.', 'After every try you hear how many are right. Change one single pin and listen again. Then you know everything about that pin.'], ['Słuchajcie tylko pierwszej połowy i zaśpiewajcie ją. Śpiewanie pomaga, nawet fałszywe.', 'Nie szukajcie od razu właściwego bolca. Zapytajcie tylko, czy następna nuta jest wyższa, niższa czy taka sama. Najpierw kształt.', 'Po każdej próbie wiadomo, ile nut się zgadza. Zmieńcie jeden jedyny bolec i posłuchajcie znowu. Wtedy wiecie o nim wszystko.']),
});

/* ====================================================================== pictures ====================================================================== */
const toy = (k, c, st) => `<i class="ntoy ${c || ''}" style="background-position:${k % 4 * 33.333}% ${(k / 4 | 0) * 100}%;${st || ''}"></i>`, care = k => `<i class="ncare" style="background-position:${k % 3 * 50}% ${(k / 3 | 0) * 100}%"></i>`;
const baby = () => G().x.baby || '…', NV = id => id + (G().x.vx || '');
const fit = (tpl, ...a) => a.reduce((s, v, i) => s.split(`{${i}}`).join(v), tpl);

/* ====================================================================== puzzles ====================================================================== */
// 1. The floor. cl = [board, number]; only boards that do not creak carry a number.
const around = (W, H2, k) => { const x = k % W, y = k / W | 0, o = []; for (let j = y - 1; j <= y + 1; j++) for (let i = x - 1; i <= x + 1; i++) if ((i !== x || j !== y) && i >= 0 && j >= 0 && i < W && j < H2) o.push(j * W + i); return o; };
const beside = (W, H2, k) => { const x = k % W, y = k / W | 0, o = []; if (x) o.push(k - 1); if (x < W - 1) o.push(k + 1); if (y) o.push(k - W); if (y < H2 - 1) o.push(k + W); return o; };
// what two people can prove: single numbers, and (deep) one number inside another. 1 = safe, 2 = creaks
function prove(W, H2, cl, deep) {
 const s = Array(W * H2).fill(0); cl.forEach(([k]) => { s[k] = 1; });
 for (let ch = true; ch;) {
  ch = false; const C = []; for (const [k, n] of cl) { const a = around(W, H2, k), u = a.filter(q => !s[q]), m = n - a.filter(q => s[q] === 2).length; if (!u.length) continue; if (m === 0 || m === u.length) { u.forEach(q => { s[q] = m ? 2 : 1; }); ch = true; } else C.push([u, m]); }
  if (!ch && deep) for (const [a, m] of C) for (const [b, n] of C) { if (ch || a === b || a.length >= b.length || !a.every(q => b.includes(q))) continue; const d = b.filter(q => !a.includes(q)), v = n - m; if (v === 0 || v === d.length) { d.forEach(q => { s[q] = v ? 2 : 1; }); ch = true; } }
 }
 return s;
}
const walkable = (W, H2, ok, door) => { const q = range(H2).map(y => y * W).filter(ok), seen = new Set(q), from = {}; for (const k of q) { if (k === door) { const w = [k]; while (from[w[0]] != null) w.unshift(from[w[0]]); return w; } for (const n of beside(W, H2, k)) if (!seen.has(n) && ok(n)) { seen.add(n); from[n] = k; q.push(n); } } return null; };
function floor(r) {
 const W = [6, 7][r], H2 = [5, 6][r];
 for (;;) {
  const N = W * H2, n = Math.round(N * (.3 + Math.random() * .05)), bad = new Set(shuffle(range(N)).slice(0, n)), door = (rnd(H2 - 2) + 1) * W + W - 1; if (bad.has(door)) continue;
  const safe = shuffle(range(N).filter(k => !bad.has(k))), cl = safe.slice(0, Math.round(safe.length * (r ? .52 : .55))).map(k => [k, around(W, H2, k).filter(q => bad.has(q)).length]), h = [0, 1].map(i => cl.filter((_, j) => j % 2 === i)); // two halves, and neither is enough
  const s = prove(W, H2, cl, !!r), way = walkable(W, H2, k => s[k] === 1, door); if (!way || way.length < W + 1) continue; if (walkable(W, H2, k => cl.some(c => c[0] === k), door)) continue;
  if (h.some(q => { const z = prove(W, H2, q, true); return walkable(W, H2, k => z[k] === 1, door); })) continue; if (r) { const z = prove(W, H2, cl, false); if (walkable(W, H2, k => z[k] === 1, door)) continue; }
  return { W, H: H2, bad: [...bad], door, h, way };
 }
}
// 2. The boat. m = who is on the far side (bits), b = where the boat is
const peace = (e, set) => e.every(([a, b]) => !(set >> a & 1 && set >> b & 1));
function boat(r) {
 const n = r ? 6 : 5, all = (1 << n) - 1;
 for (;;) {
  const pairs = shuffle(range(n * n).map(k => [k / n | 0, k % n]).filter(([a, b]) => a < b)), e = pairs.slice(0, r ? 6 + rnd(2) : 4 + rnd(2)); if (range(n).some(k => !e.some(x => x.includes(k)) && Math.random() < .7)) continue;
  const d = { '0,0': 0 }, from = {}, q = [[0, 0]]; let end = null;
  for (let h = 0; h < q.length && !end; h++) { const [m, b] = q[h], here = range(n).filter(k => (m >> k & 1) === b), loads = [0]; here.forEach((x, i) => { loads.push(1 << x); here.slice(i + 1).forEach(y => loads.push(1 << x | 1 << y)); }); for (const l of loads) { const M = m ^ l, left = b ? M : all & ~M; if (!peace(e, left)) continue; const s = [M, 1 - b]; if (s in d) continue; d[s] = d[q[h]] + 1; from[s] = [q[h], l]; q.push(s); if (M === all && s[1] === 1) { end = s; break; } } }
  if (!end || d[end] < (r ? 9 : 7) || d[end] > (r ? 13 : 9)) continue; const way = []; let s = end; while (String(s) !== '0,0') { way.unshift(from[s][1]); s = from[s][0]; }
  return { n, e, h: [0, 1].map(i => e.filter((_, j) => j % 2 === i)), way };
 }
}
// 3. Shadows. A picture is a test for a point; the balls keep the picture from one direction only.
const poly = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [d, e] = P[j]; if (b > y !== e > y && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; }, disc = (x, y, a, b, r, s) => ((x - a) / r) ** 2 + ((y - b) / (s || r)) ** 2 < 1;
const STAR = range(10).map(i => [Math.sin(i * Math.PI / 5) * (i % 2 ? .44 : 1), Math.cos(i * Math.PI / 5) * (i % 2 ? .44 : 1)]);
const SHAPE = [
 (x, y) => disc(x, y, 0, 0, .95) && !disc(x, y, .42, .18, .76),
 (x, y) => poly(STAR, x, y),
 (x, y) => { const a = x * 1.18, b = y * 1.18 + .12; return (a * a + b * b - .8) ** 3 - a * a * b ** 3 * 1.3 < 0; },
 (x, y) => poly([[-1, .1], [0, .95], [1, .1]], x, y) || (Math.abs(x) < .72 && y > -.9 && y < .15 && !(Math.abs(x) < .2 && y < -.25)) || (x > .42 && x < .68 && y > 0 && y < .85),
 (x, y) => (disc(x, y, .22, 0, .78, .56) && !disc(x, y, .62, .13, .07) && !poly([[.7, -.1], [1.1, .05], [1.1, -.25]], x, y)) || poly([[-.3, 0], [-1, .62], [-.82, 0], [-1, -.62]], x, y),
 (x, y) => poly([[-.95, -.35], [.95, -.35], [.6, -.85], [-.6, -.85]], x, y) || poly([[-.06, .95], [-.06, -.2], [-.8, -.2]], x, y) || poly([[.1, .8], [.1, -.2], [.72, -.2]], x, y),
 (x, y) => poly([[0, 1], [-.55, .35], [.55, .35]], x, y) || poly([[0, .6], [-.72, -.1], [.72, -.1]], x, y) || poly([[0, .2], [-.9, -.62], [.9, -.62]], x, y) || (Math.abs(x) < .16 && y > -.98 && y < -.5),
 (x, y) => disc(x, y, .32, .46, .4) || disc(x, y, -.12, -.35, .78, .52) || poly([[.6, .62], [1, .42], [.6, .32]], x, y) || poly([[-.6, -.2], [-1, .28], [-.95, -.4]], x, y),
 (x, y) => disc(x, y, 0, -.12, .8, .74) || disc(x, y, -.62, .62, .33) || disc(x, y, .62, .62, .33),
 (x, y) => disc(x, y, 0, -.42, .66, .56) || disc(x, y, -.3, .5, .2, .52) || disc(x, y, .3, .5, .2, .52),
 (x, y) => disc(x, y, 0, -.15, .74, .66) || poly([[-.8, -.1], [-.74, 1.02], [-.08, .4]], x, y) || poly([[.8, -.1], [.74, 1.02], [.08, .4]], x, y),
 (x, y) => (disc(x, y, 0, .12, .95, .8) && y > .1) || (Math.abs(x) < .27 && y > -.9 && y < .15),
];
const GR = 17, turn = ([x, y, z], yaw, pit) => { const a = x * Math.cos(yaw) + z * Math.sin(yaw), b = -x * Math.sin(yaw) + z * Math.cos(yaw); return [a, y * Math.cos(pit) - b * Math.sin(pit), y * Math.sin(pit) + b * Math.cos(pit)]; }, back = ([x, y, z], yaw, pit) => { const Y = y * Math.cos(pit) + z * Math.sin(pit), b = -y * Math.sin(pit) + z * Math.cos(pit); return [x * Math.cos(yaw) - b * Math.sin(yaw), Y, x * Math.sin(yaw) + b * Math.cos(yaw)]; };
function shadow(k) { const P = [], yaw = (rnd(300) + 30) * Math.PI / 180, pit = (rnd(50) - 25) * Math.PI / 180; for (let i = 0; i < GR; i++) for (let j = 0; j < GR; j++) { const x = (i / (GR - 1)) * 2 - 1, y = (j / (GR - 1)) * 2 - 1; if (SHAPE[k](x, y)) { const z = (Math.random() * 2 - 1) * .95; P.push([...back([x, y, z], yaw, pit).map(v => Math.round(v * 1000) / 1000), rnd(5)]); } } return { k, P, yaw, pit }; }
const ang = d => Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) * 180 / Math.PI, offBy = (q, y, p) => Math.min(Math.max(ang(y - q.yaw), ang(p - q.pit)), Math.max(ang(y - q.yaw - Math.PI), ang(p + q.pit))); // seen from behind it is the same shadow, mirrored
// 4. The blanket. Every patch remembers where it lies now.
const foldTo = (P, f) => P.map(([x, y]) => { const v = f.a ? y : x, n = (f.d ? v >= f.k : v < f.k) ? 2 * f.k - 1 - v : v; return f.a ? [x, n] : [n, y]; });
function quilt(r) {
 const F = [2, 3, 3][r], B = [1, 1, 2][r];
 for (;;) {
  let P = range(25).map(k => [k % 5, k / 5 | 0]); const st = []; let ok = true;
  for (let i = 0; i < F && ok; i++) { const a = i ? (Math.random() < .75 ? 1 - st[i - 1].f.a : st[i - 1].f.a) : rnd(2), v = P.map(p => p[a]), lo = Math.min(...v), hi = Math.max(...v); if (hi - lo < 1) { ok = false; break; } const f = { a, k: lo + 1 + rnd(hi - lo), d: rnd(2) }; st.push({ f, s: [...new Set(P.map(String))] }); P = foldTo(P, f); }
  if (!ok) continue; const cells = [...new Set(P.map(String))]; if (cells.length < 4) continue; const bite = shuffle(cells).slice(0, B), hole = range(25).filter(k => bite.includes(String(P[k]))), n = hole.length; if (n < [3, 4, 6][r] || n > [4, 8, 10][r]) continue;
  return { st: st.map(x => ({ f: x.f, s: x.s.map(q => q.split(',').map(Number)) })), fin: cells.map(q => q.split(',').map(Number)), bite: bite.map(q => q.split(',').map(Number)), hole };
 }
}
const foldSvg = (s, f, bite) => { const X = s.map(c => c[0]), Y = s.map(c => c[1]); let x0 = Math.min(...X), x1 = Math.max(...X) + 1, y0 = Math.min(...Y), y1 = Math.max(...Y) + 1; const S = 24, px = x => (x - x0) * S + 20, py = y => (y - y0) * S + 20, W = (x1 - x0) * S + 40, H2 = (y1 - y0) * S + 40; let g = '';
 if (f) { const L = f.a ? py(f.k) : px(f.k), m = (f.a ? W : H2) / 2, sg = f.d ? -1 : 1, near = f.d ? (f.a ? py(y1) : px(x1)) : (f.a ? py(y0) : px(x0)), from = (near + L) / 2, to = L + (L - from), b = m - 26, arc = f.a ? `M${m} ${from}C${b - 14} ${from} ${b - 14} ${to} ${m - 7} ${to}` : `M${from} ${m}C${from} ${b - 14} ${to} ${b - 14} ${to} ${m - 7}`; const sel = s.filter(c => (f.d ? c[f.a] >= f.k : c[f.a] < f.k)); g = sel.map(c => `<rect x="${px(c[0])}" y="${py(c[1])}" width="${S}" height="${S}" fill="#b5523b" opacity=".5"/>`).join('') + (f.a ? `<path d="M4 ${L}H${W - 4}" class="fl"/>` : `<path d="M${L} 4V${H2 - 4}" class="fl"/>`) + `<path d="${arc}" class="fa"/>` + (f.a ? `<path d="M${m - 9} ${to - 6 * 1}l9 6-9 6z" class="fh"/>` : `<path d="M${to - 6} ${m - 9}l6 9 6-9z" class="fh"/>`); void sg; }
 return `<svg class="nfold" viewBox="0 0 ${W} ${H2}" style="--w:${W}">${s.map(c => `<rect x="${px(c[0])}" y="${py(c[1])}" width="${S}" height="${S}" fill="#dfe6ee" stroke="#6d83a8" stroke-width="1.6"/>`).join('')}${g}${(bite || []).map(c => `<circle cx="${px(c[0]) + S / 2}" cy="${py(c[1]) + S / 2}" r="8" fill="#1a1420"/>`).join('')}</svg>`; };
// 5. The mobile. hooks 0-2 hang on the left arm, 3-5 on the right; h = steps from the middle, arms = the big arm
const pull = (q, at) => { const w = k => (at[k] == null ? 0 : q.w[at[k]]), L = sum([0, 1, 2].map(k => w(k) * q.h[k])), R = sum([3, 4, 5].map(k => w(k) * q.h[k])), T = q.arm[1] * sum([3, 4, 5].map(w)) - q.arm[0] * sum([0, 1, 2].map(w)); return [T, L, R]; };
const perms = l => (l.length < 2 ? [l] : l.flatMap((x, i) => perms([...l.slice(0, i), ...l.slice(i + 1)]).map(p2 => [x, ...p2])));
const P6 = perms(range(6));
function mobile() {
 for (;;) {
  const w = shuffle(range(9)).slice(0, 6).map(x => x + 1), side = () => { const a = [1, 3], b = [1 + rnd(3)], f = rnd(2); return f ? [-3, -1, b[0]] : [-b[0], ...a]; }, h = [...side(), ...side()], arm = [[2, 3], [3, 2], [2, 4], [4, 2], [3, 4], [4, 3]][rnd(6)], q = { w, h, arm }; if (sum(w) * arm[1] % (arm[0] + arm[1])) continue;
  const S = P6.filter(a => { const z = pull(q, a); return !z[0] && !z[1] && !z[2]; }); if (S.length !== 1) continue; return { ...q, sol: S[0] };
 }
}
// 6. Cries: three sounds, each 0-2 short / 3-5 long, up / down / level
function cries() { const all = shuffle(range(216).map(k => [k % 6, (k / 6 | 0) % 6, k / 36 | 0]).filter(p2 => new Set(p2).size > 1)), l = []; for (const q of all) { if (l.length === 12) break; l.push(q); } return l.map((s, i) => ({ s, c: i % 6 })); }
const wave = (s, lit) => { let x = 4, d = ''; s.forEach((k, i) => { const w = k > 2 ? 38 : 17, c = k % 3, a = c === 0 ? 33 : c === 1 ? 7 : 20, b = c === 0 ? 7 : c === 1 ? 33 : 20; d += `<path class="${lit == null || lit >= i ? 'on' : ''}" d="M${x} ${a}C${x + w * .5} ${a} ${x + w * .5} ${b} ${x + w} ${b}"/>`; x += w + 13; }); return `<svg class="nwave" viewBox="0 0 146 40">${d}</svg>`; };
// 7. Blocks. hg[r][c], row 0 is at the back. front = per column, left = per row: [highest, how many]
const LINES = {}; const lines = n => LINES[n] || (LINES[n] = range(4 ** n).map(k => range(n).map(i => (k >> i * 2) & 3)));
const views = hg => { const n = hg.length, s = l => [Math.max(...l), sum(l)]; return [range(n).map(c => s(hg.map(r => r[c]))), hg.map(s)]; };
function deduce([F, L]) { const n = F.length, D = range(n * n).map(() => [0, 1, 2, 3]); for (let ch = true; ch;) { ch = false; for (let k = 0; k < 2 * n; k++) { const cells = range(n).map(i => (k < n ? i * n + k : (k - n) * n + i)), [m, s] = k < n ? F[k] : L[k - n], ok = lines(n).filter(l => Math.max(...l) === m && sum(l) === s && l.every((v, i) => D[cells[i]].includes(v))); cells.forEach((c, i) => { const d = D[c].filter(v => ok.some(l => l[i] === v)); if (d.length < D[c].length) { D[c] = d; ch = true; } }); } } return D; }
function blocks(r) { const n = 3 + r; for (;;) { const hg = range(n).map(() => range(n).map(() => Math.max(0, rnd(5) - 1))), v = views(hg); if (sum(hg.flat()) < n * n * .8 || sum(hg.flat()) > n * n * 1.9) continue; const D = deduce(v); if (D.some(d => d.length !== 1)) continue; const first = range(2 * n).filter(k => { const [m, s] = (k < n ? v[0][k] : v[1][k - n]); return lines(n).filter(l => Math.max(...l) === m && sum(l) === s).length === 1; }).length; if (first > (r ? 3 : 3)) continue; return { n, hg, F: v[0], L: v[1] }; } }
const iso = (hg, lab) => { const n = hg.length, U = 52, V = 27, Z = 50, ox = 500, oy = 560, P = (c, b, z) => [ox + (c - b) * U, oy - (c + b) * V - z * Z], J = a => a.map(p2 => p2.join()).join(' '); let g = `<polygon points="${J([P(0, 0, 0), P(n, 0, 0), P(n, n, 0), P(0, n, 0)])}" fill="#8aa0c8" fill-opacity=".28" stroke="#dfe6ee" stroke-width="3"/>`; const col = [['#e8c79a', '#c79a63', '#a97b48'], ['#a9c6d8', '#7fa3bd', '#5f839f'], ['#e0a08c', '#bf7762', '#9c5a48']], order = range(n * n).map(k => [k / n | 0, k % n]).sort((a, b) => b[1] + (n - 1 - b[0]) - a[1] - (n - 1 - a[0]));
 for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g += `<polygon points="${J([P(i, j, 0), P(i + 1, j, 0), P(i + 1, j + 1, 0), P(i, j + 1, 0)])}" fill="none" stroke="#dfe6ee" stroke-opacity=".5" stroke-width="2"/>`;
 for (const [r, c] of order) { const b = n - 1 - r; for (let z = 0; z < hg[r][c]; z++) { const K2 = col[z]; g += `<g stroke="#2b2018" stroke-width="2.5" stroke-linejoin="round"><polygon fill="${K2[1]}" points="${J([P(c, b, z), P(c, b + 1, z), P(c, b + 1, z + 1), P(c, b, z + 1)])}"/><polygon fill="${K2[2]}" points="${J([P(c, b, z), P(c + 1, b, z), P(c + 1, b, z + 1), P(c, b, z + 1)])}"/><polygon fill="${K2[0]}" points="${J([P(c, b, z + 1), P(c + 1, b, z + 1), P(c + 1, b + 1, z + 1), P(c, b + 1, z + 1)])}"/></g>`; } }
 const a = P(n / 2, 0, 0), b2 = P(0, n / 2, 0); return `<svg class="niso" viewBox="180 90 640 520">${g}<g font-size="30" fill="#f4e6cd" text-anchor="middle"><text x="${a[0] + 46}" y="${a[1] + 44}">${lab[0]}</text><text x="${b2[0] - 46}" y="${b2[1] + 44}">${lab[1]}</text></g></svg>`; };
// 8. The tune: eight notes out of the letters of the name, on five tones
const TONES = [523.25, 587.33, 659.25, 783.99, 880];
const letters = s => { const l = [...String(s)].filter(c => /[\p{L}\p{N}]/u.test(c)); return l.length ? l : [...'baby']; };
const tune = s => { const l = letters(s); return range(8).map(i => { const c = l[i % l.length].normalize('NFD')[0].toLowerCase(), k = c.codePointAt(0); return (k >= 97 ? k - 97 : k) % 5; }); };

/* ====================================================================== the TV ====================================================================== */
const prog = () => `<div class="tprog v">${PUZ.map(c => `<i class="${G().stamps.includes(c) ? 'on' : ''}"></i>`).join('')}</div>`;
const note = (h, p2, c) => `<div class="tnote ${c || ''}"><h2>${h}</h2>${p2 ? `<p>${p2}</p>` : ''}</div>`;
const top = (k, tip, low) => hud(prog() + (k ? `<div class="wcount"><b>${k}</b></div>` : '') + (tip ? `<div class="tip ${low == null ? 'low' : low}">${tip}</div>` : ''));
const alive = () => { const r = TV.run; return () => r === TV.run; };
const oops = (k, l) => { const x = G().x; x[k] = (x[k] || 0) + 1; K.react(x[k], l); };
const at = ch => (G().x.rd && G().x.rd[ch]) || 0, mark = (ch, r) => { const x = G().x; x.rd = { ...(x.rd || {}), [ch]: r }; }; // a game that is picked up later goes on with the same round
const win = async (ch, line) => { K.done(ch); G().st = 'won'; sync(); const a = alive(); await wait(1200); if (!a()) return; if (line && !(await say(...[].concat(line)))) return; go(ORDER[ORDER.indexOf(ch) + 1] || 'n_end'); };
const two = (c, st) => `<i class="npair ${c || ''}" style="${st || ''}">${G().x.toy.map(k => toy(k)).join('')}</i>`;
const CH = {};
CH.n_door = {
 async enter() { const g = G(); g.x = { rd: {}, notes: [] }; Snd.music('n_theme'); Snd.amb('n_amb'); Snd.preload(['good', 'bad', 'paper']); setBg('n_cover', true, true); g.st = 'intro'; if (!(await say('n_hi1'))) return; g.st = 'form'; g.c = { done: [0, 0], toy: [null, null] }; this.draw(); sync(); },
 draw() { const c = G().c; hud(`<div class="ncards">${[0, 1].map(i => `<div class="${c.done[i] ? 'on' : ''}"><small>${t('n_part')}</small>${c.done[i] ? toy(c.toy[i]) : '<i class="ntoy no"></i>'}<b>${c.done[i] ? esc(nm(i)) : '…'}</b></div>`).join('')}</div>`); },
 view(i) { const g = G(), c = g.c; return g.st === 'form' ? { done: !!c.done[i], tk: c.done[other(i)] ? c.toy[other(i)] : null } : g.st === 'baby' ? { w: c.w || '', kd: c.kd, by: c.by, wait: c.by === i } : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.busy) return;
  if (g.st === 'form' && a.k === 'nform' && !c.done[i]) {
   const s = String(a.name || '').trim().slice(0, 14), k = +a.t; if (!s || !(k >= 0 && k < 8) || (c.done[other(i)] && c.toy[other(i)] === k)) return; g.p[i].name = s; c.toy[i] = k; c.done[i] = 1; Snd.fx('paper'); this.draw(); sync(); if (!ok2(c.done)) return;
   if (nm(0).toLowerCase() === nm(1).toLowerCase()) g.p[1].name += ' 2'; g.x.toy = c.toy.slice(); const al = alive(); await wait(1500); if (!al()) return; g.st = 'baby'; g.c = {}; hud(note(t('n_b_tv'), t('n_b_tv2'))); sync();
  } else if (g.st === 'baby') {
   if (a.k === 'nbaby' && !c.w) { const w = String(a.w || '').trim().replace(/\s+/g, ' ').slice(0, 16), kd = +a.kd; if (!w || !(kd >= 0 && kd < 3)) return; Object.assign(c, { w, kd, by: i }); Snd.fx('paper'); sync(); } else if (a.k === 'nno') { c.old = c.w; c.w = ''; c.by = null; sync(); }
   else if (a.k === 'nyes' && c.w && (c.by !== i || K.cid(0) === K.cid(1))) { g.x.baby = c.w; g.x.vx = c.kd === 1 || (c.kd === 2 && Math.random() < .5) ? 'm' : ''; this.story(); }
  }
 },
 async story() { const g = G(), al = alive(); g.st = 'x'; sync(); Snd.fx('good'); hud(`<div class="nbaby"><b>${esc(g.x.baby)}</b></div>`); await wait(1600); if (!al()) return; if (!(await say('n_hi2'))) return; g.busy = 1; sync(); await veil(true); if (!al()) return; hud(''); setBg('last_n_intro', false, true); Snd.preload(['film_n_intro']); g.st = 'film'; K.el.veil.classList.remove('on'); await Promise.all([film('n_intro', true), say(NV('n_na1'), NV('n_na2'))]); if (al()) go('n_floor'); },
};
CH.n_floor = {
 async enter() { Snd.music('n_think'); Snd.amb('n_amb'); Snd.preload(['creakboard', 'steps', 'good']); setBg('n_floor'); hud(prog()); G().st = 'intro'; if (await say('n_fl1', 'n_fl2')) this.round(at('n_floor')); },
 round(r) { const g = G(), f = floor(r); mark('n_floor', r); g.st = 'play'; g.c = { r, ...f, at: -1, hit: [], mk: {}, tr: [], u: (g.c.u || 0) + 1 }; this.draw(); sync(); },
 draw() {
  const c = G().c, x = c.at < 0 ? -.9 : c.at % c.W, y = c.at < 0 ? c.H / 2 - .5 : c.at / c.W | 0; top(t('n_f_r', c.r + 1), `${t('n_f_tv')}. ${t('n_f_tv2', c.bad.length)}`);
  put(`<div class="nfl" style="--w:${c.W};--h:${c.H}"><div>${range(c.W * c.H).map(k => `<i class="${c.hit.includes(k) ? 'bad' : ''} ${c.tr.includes(k) ? 'tr' : ''} m${c.mk[k] || 0}"></i>`).join('')}</div><em style="top:${(c.door / c.W | 0) * 6.6 + .9}em">➜</em>${two('', `left:${x * 7.6 + .2}em;top:${y * 6.6 - 1}em`)}</div>`);
 },
 move() { const c = G().c, e = K.el.scene.querySelector('.npair'); if (!e) return; e.style.left = (c.at < 0 ? -.9 : c.at % c.W) * 7.6 + .2 + 'em'; e.style.top = (c.at < 0 ? c.H / 2 - .5 : c.at / c.W | 0) * 6.6 - 1 + 'em'; K.el.scene.querySelectorAll('.nfl>div>i').forEach((b, k) => { b.className = `${c.hit.includes(k) ? 'bad' : ''} ${c.tr.includes(k) ? 'tr' : ''} m${c.mk[k] || 0}`; }); },
 hint: () => (G().st === 'play' ? 'n_floor' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'play' ? { W: c.W, H: c.H, n: c.h[(i + c.r) % 2], at: c.at, hit: c.hit, mk: c.mk, tr: c.tr, door: c.door, u: c.u } : {}; },
 async act(i, a) {
  const g = G(), c = g.c, k = +a.v; if (g.st !== 'play' || g.busy || !(k >= 0 && k < c.W * c.H)) return;
  if (a.k === 'nmark') { if (c.hit.includes(k)) return; c.mk[k] = ((c.mk[k] || 0) + 1) % 3; Snd.fx('paper', .3); this.move(); return sync(); }
  if (a.k !== 'nstep' || !(c.at < 0 ? k % c.W === 0 : beside(c.W, c.H, c.at).includes(k)) || c.hit.includes(k) || c.mk[k] === 1) return; c.at = k;
  if (!c.bad.includes(k)) { Snd.fx('stone', .25); if (!c.tr.includes(k)) c.tr.push(k); this.move(); if (k === c.door) return this.good(); return sync(); }
  const al = alive(); c.hit.push(k); delete c.mk[k]; g.st = 'x'; Snd.fx('creakboard'); this.move(); sync(); await wait(1300); if (!al()) return; oops('fl', ['n_flbad', 'n_flbad2']); c.at = -1; this.move(); g.st = 'play'; sync();
 },
 async good() { const g = G(), al = alive(); g.st = 'won'; Snd.fx('good'); sync(); await wait(1500); if (!al()) return; g.c.r ? win('n_floor', 'n_flwin') : this.round(1); },
 solve() { const c = G().c; c.at = c.door; this.move(); this.good(); },
};
CH.n_boat = {
 async enter() { Snd.music('n_think'); Snd.amb('n_amb'); Snd.preload(['oars', 'scuffle', 'good']); setBg('n_rug', true); hud(prog()); G().st = 'intro'; if (await say(...(at('n_boat') ? ['n_bo1'] : [NV('n_bo0'), 'n_bo1']))) this.round(at('n_boat')); },
 round(r) { const g = G(), b = boat(r); mark('n_boat', r); g.st = 'play'; g.c = { r, ...b, t: shuffle(range(8).filter(k => !g.x.toy.includes(k))).slice(0, b.n), m: 0, b: 0, l: [], c: 0, u: (g.c.u || 0) + 1 }; this.draw(); sync(); },
 spot(k) { const c = G().c; if (c.l.includes(k)) { const i = c.l.indexOf(k); return [(c.b ? 47.5 : 29.5) + (i ? 15.2 : 2.2), 22.6]; } const f = c.m >> k & 1; return [(f ? 76.6 : 2.2) + k % 3 * 7 + (k > 2 ? (f ? .6 : 2.8) : 0), k > 2 ? 21.5 : 10.5]; },
 draw() {
  const g = G(), c = g.c; top(t('n_o_r', c.r + 1), `${t('n_o_tv')}. ${t('n_o_n', c.c)}`); put(`<div class="nsea">${range(c.n).map(k => toy(c.t[k], 't' + k)).join('')}<div class="nboat">${two()}<img src="img/n_boat.webp" alt=""></div></div>`); this.place();
 },
 place() { const c = G().c, S = K.el.scene, b = S.querySelector('.nboat'); if (!b) return; b.style.left = (c.b ? 47.5 : 29.5) + 'em'; range(c.n).forEach(k => { const e = S.querySelector('.t' + k), [x, y] = this.spot(k); e.style.left = x + 'em'; e.style.top = y + 'em'; }); },
 hint: () => (G().st === 'play' ? 'n_boat' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'play' ? { t: c.t, e: c.h[(i + c.r) % 2], here: range(c.n).filter(k => (c.m >> k & 1) === c.b), l: c.l, b: c.b, u: c.u } : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'play' || g.busy) return;
  if (a.k === 'nload') { const k = +a.v; if (!(k >= 0 && k < c.n) || (c.m >> k & 1) !== c.b) return; if (c.l.includes(k)) c.l = c.l.filter(x => x !== k); else if (c.l.length < 2) c.l.push(k); else return; Snd.fx('stone', .3); this.place(); return sync(); }
  if (a.k === 'nnew') { c.m = c.b = c.c = 0; c.l = []; Snd.fx('paper', .5); this.draw(); return sync(); }
  if (a.k !== 'nrow') return; const al = alive(), old = [c.m, c.b, c.l.slice()]; c.l.forEach(k => { c.m ^= 1 << k; }); const all = (1 << c.n) - 1, left = c.b ? c.m : all & ~c.m; g.st = 'x'; sync(); Snd.fx('oars'); c.b = 1 - c.b; this.place(); await wait(1500); if (!al()) return;
  const bad = c.e.find(([x, y]) => left >> x & 1 && left >> y & 1); if (bad) { bad.forEach(k => K.el.scene.querySelector('.t' + k).classList.add('mad')); Snd.fx('scuffle'); await wait(1700); if (!al()) return; oops('bo', ['n_bobad', 'n_bobad2']); [c.m, c.b] = old; c.l = old[2]; this.draw(); g.st = 'play'; return sync(); }
  c.l = []; c.c++; this.draw(); if (c.m === all && c.b) return this.good(); g.st = 'play'; sync();
 },
 async good() { const g = G(), al = alive(); g.st = 'won'; Snd.fx('good'); sync(); await wait(1500); if (!al()) return; g.c.r ? win('n_boat', 'n_bowin') : this.round(1); },
 solve() { const c = G().c; c.m = (1 << c.n) - 1; c.b = 1; c.l = []; this.draw(); this.good(); },
};
// the old box: two notes each time, and nobody reads them
const box = k => ({
 async enter() { Snd.music('n_theme'); Snd.amb('n_amb'); Snd.preload(['paper']); setBg('n_cover', true); G().st = 'intro'; if (!(await say('n_bx' + (k + 1)))) return; const g = G(); g.st = 'write'; g.c = { d: [0, 0] }; g.x.notes[k] = ['', '']; this.draw(); sync(); },
 draw() { const c = G().c; hud(prog() + note(t('n_x_tv'), t('n_x_tv2')) + `<div class="nwr">${[0, 1].map(i => `<div class="${c.d[i] ? 'on' : ''}"><b>${esc(nm(i))}</b><span>${t(c.d[i] ? 'n_x_in' : 'n_x_of')}</span></div>`).join('')}</div>`); },
 view(i) { const g = G(); return g.st === 'write' ? { q: k, b: baby(), d: g.c.d[i] } : {}; },
 async act(i, a) { const g = G(), c = g.c; if (g.st !== 'write' || a.k !== 'nnote' || c.d[i]) return; const w = String(a.w || '').trim().replace(/\s+/g, ' ').slice(0, 140); if (!w) return; g.x.notes[k][i] = w; c.d[i] = 1; Snd.fx('paper'); this.draw(); sync(); if (!ok2(c.d)) return; const al = alive(); K.done('n_box' + (k + 1)); await wait(1500); if (al()) { g.st = 'x'; go(ORDER[ORDER.indexOf('n_box' + (k + 1)) + 1]); } },
});
CH.n_box1 = box(0); CH.n_box2 = box(1); CH.n_box3 = box(2);
const FLUFF = ['#e9a15b', '#8fb7cf', '#d9806c', '#a9c08f', '#efe3cd'];
CH.n_shadow = {
 async enter() { Snd.music('n_think'); Snd.amb('n_amb'); Snd.preload(['good', 'bloom']); setBg('n_wall'); hud(prog()); const g = G(); g.st = 'intro'; if (await say('n_sh0', 'n_sh1')) this.round(at('n_shadow')); },
 round(r) { const g = G(); mark('n_shadow', r); g.x.sh = r ? g.x.sh || [] : []; const k = shuffle(range(SHAPE.length).filter(x => !g.x.sh.includes(x)))[0]; g.x.sh = [...g.x.sh, k]; let y0, p0; const q = shadow(k); do { y0 = Math.random() * 6.283; p0 = (Math.random() * 1.7 - .85); } while (offBy(q, y0, p0) < 55); g.st = 'play'; g.c = { r, v0: [y0, p0], u: (g.c.u || 0) + 1 }; K.clearLive(); this.q = { ...q, y: y0, p: p0, ty: y0, tp: p0, hold: 0 }; put('<canvas class="nshc" width="720" height="405"></canvas><div class="nhold"><i></i></div>'); top(t('n_s_r', r + 1), t('n_s_tv')); sync(); cancelAnimationFrame(this.raf); const al = alive(), me = this.q, f = () => { if (!al() || this.q !== me) return; this.paint(); this.raf = requestAnimationFrame(f); }; f(); },
 yawer: () => (G().c.r % 2 ? 1 : 0), hint: () => (G().st === 'play' ? 'n_shadow' : null),
 view(i) { const g = G(), c = g.c, w = this.yawer() === i ? 0 : 1; return g.st === 'play' ? { w, v0: c.v0[w], u: c.u } : {}; },
 live(i, l) { const q = this.q; if (!q || G().st !== 'play' || l.u !== G().c.u || !isFinite(l.v)) return; if (this.yawer() === i) q.ty = +l.v; else q.tp = clamp(+l.v, -1, 1); },
 tick(dt) { const g = G(), q = this.q; if (g.st !== 'play' || g.busy || !q) return; const e = offBy(q, q.y, q.p), d = Math.max(Math.abs(q.ty - q.y), Math.abs(q.tp - q.p)); q.hold = e < 6.5 && d < .06 ? q.hold + dt : Math.max(0, q.hold - dt * 2); const b = K.el.scene.querySelector('.nhold'); if (b) { b.style.opacity = q.hold > .15 ? 1 : 0; b.firstChild.style.transform = `scaleX(${Math.min(1, q.hold / 1.3)})`; } if (q.hold >= 1.3) this.good(); },
 paint() {
  const q = this.q, cv = K.el.scene.querySelector('.nshc'); if (!cv || !q || G().pz) return; const x = cv.getContext('2d'), m = q.done ? .12 : .2; q.y += (q.ty - q.y) * m; q.p += (q.tp - q.p) * m; x.clearRect(0, 0, 720, 405);
  const P = q.P.map(b => [...turn(b, q.y, q.p), b[3]]), R = 128; x.fillStyle = 'rgba(38,24,20,.86)'; x.beginPath(); for (const [a, b] of P) { const X = 360 + a * R, Y = 172 - b * R; x.moveTo(X + 11, Y); x.arc(X, Y, 11, 0, 6.3); } x.fill();
  P.sort((a, b) => a[2] - b[2]); for (const [a, b, c, k] of P) { const s = 1 + c * .18, X = 628 + c * 52 * .5 + a * 40, Y = 318 - b * 46, r = 4.6 * s; x.fillStyle = FLUFF[k]; x.globalAlpha = .55 + .22 * (c + 1); x.beginPath(); x.arc(X, Y, r, 0, 6.3); x.fill(); } x.globalAlpha = 1;
 },
 async good() { const g = G(), q = this.q, al = alive(); g.st = 'won'; q.done = 1; const near = ang(q.y - q.yaw) < 90 ? [q.yaw, q.pit] : [q.yaw + Math.PI, -q.pit]; q.ty = q.y + Math.atan2(Math.sin(near[0] - q.y), Math.cos(near[0] - q.y)); q.tp = near[1]; Snd.fx('bloom'); sync(); top(t('n_s_r', g.c.r + 1), t('n_s_it')[q.k]); await wait(2600); if (!al()) return; if (g.c.r === 0 && !(await say('n_shq'))) return; g.c.r < 2 ? this.round(g.c.r + 1) : win('n_shadow', 'n_shwin'); },
 solve() { const q = this.q; q.y = q.ty = q.yaw; q.p = q.tp = q.pit; this.good(); },
};
CH.n_quilt = {
 async enter() { Snd.music('n_think'); Snd.amb('n_amb'); Snd.preload(['stitch', 'good']); setBg('n_sew'); hud(prog()); G().st = 'intro'; if (await say('n_qu1')) this.round(at('n_quilt')); },
 round(r) { const g = G(), q = quilt(r); mark('n_quilt', r); g.st = 'play'; g.c = { r, ...q, pat: shuffle([...range(25)]).map(k => k % 6), s: [], no: 0, u: (g.c.u || 0) + 1 }; this.draw(); sync(); },
 draw(ok) { const c = G().c; top(t('n_q_r', c.r + 1), c.no ? t('n_q_no', c.no) : t('n_q_tv')); put(`<div class="nquilt ${ok ? 'ok' : ''}"><b></b>${range(5).map(k => `<b>${k + 1}</b>`).join('')}${range(5).map(y => `<b>${'ABCDE'[y]}</b>${range(5).map(x => { const k = y * 5 + x; return `<i class="p${c.pat[k]} ${c.s.includes(k) ? 'on' : ''}"></i>`; }).join('')}`).join('')}</div>`); },
 hint: () => (G().st === 'play' ? 'n_quilt' : null), marker: () => (G().c.r % 2 ? 0 : 1),
 view(i) { const g = G(), c = g.c; return g.st !== 'play' ? {} : this.marker() === i ? { mk: 1, s: c.s, pat: c.pat, u: c.u } : { mk: 0, st: c.st, fin: c.fin, bite: c.bite, u: c.u }; },
 act(i, a) { const g = G(), c = g.c; if (g.st !== 'play' || g.busy || this.marker() !== i) return; if (a.k === 'npatch') { const k = +a.v; if (!(k >= 0 && k < 25)) return; c.s = c.s.includes(k) ? c.s.filter(x => x !== k) : [...c.s, k]; c.no = 0; Snd.fx('paper', .3); this.draw(); return sync(); } if (a.k !== 'nsew' || !c.s.length) return; c.no = c.s.filter(k => !c.hole.includes(k)).length + c.hole.filter(k => !c.s.includes(k)).length; if (!c.no) return this.good(); Snd.fx('bad', .7); this.draw(); sync(); oops('qu', ['n_qubad']); },
 async good() { const g = G(), al = alive(); g.st = 'won'; Snd.fx('stitch'); this.draw(true); sync(); await wait(500); if (!al()) return; Snd.fx('good'); await wait(1600); if (!al()) return; g.c.r < 2 ? this.round(g.c.r + 1) : win('n_quilt', 'n_quwin'); },
 solve() { const c = G().c; c.s = c.hole.slice(); c.no = 0; this.good(); },
};
const mobSvg = (c, ph) => {
 const A = Math.max(...c.arm) > 3 ? 70 : 80, B = ph ? 46 : 50, [T, L, R] = c.an, cx = 500, cy = ph ? 30 : 46, sin = Math.sin, cos = Math.cos, arm = (x, y, a, l, r, w) => `<g transform="translate(${x} ${y}) rotate(${a * 180 / Math.PI})"><rect x="${-l - 10}" y="${-w / 2}" width="${l + r + 20}" height="${w}" rx="${w / 2}" fill="#c99a63" stroke="#4a3018" stroke-width="3"/>`, beads = (n, u, w) => range(Math.abs(n)).map(i => `<circle cx="${Math.sign(n) * (i + 1) * u}" r="${w}" fill="#b5523b" stroke="#4a3018" stroke-width="2.5"/>`).join(''), ty = cy + 62; let g = `<path d="M${cx} ${ph ? 4 : 62}V${ty}" class="st"/>`;
 [0, 1].forEach(s => { const d = (s ? c.arm[1] : -c.arm[0]) * A, x = cx + d * cos(T), y0 = ty + d * sin(T), y = y0 + 92, a = s ? R : L, h = c.h.slice(s * 3, s * 3 + 3), lo = Math.max(...h.map(v => -v), 0), hi = Math.max(...h, 0); g += `<path d="M${x} ${y0}V${y}" class="st"/>`; h.forEach((v, j) => { const k = s * 3 + j, hx = x + v * B * cos(a), hy = y + v * B * sin(a), q = c.at[k], S2 = 92, len = 44; g += `<path d="M${hx} ${hy}V${hy + len}" class="st"/>` + (q != null ? `<svg x="${hx - S2 / 2}" y="${hy + len - 8}" width="${S2}" height="${S2}" viewBox="${c.t[q] % 4 * 280} ${(c.t[q] / 4 | 0) * 280} 280 280"><image href="img/n_toys.webp" width="1120" height="560"/></svg>` : `<path d="M${hx} ${hy + len}q16 4 12 20t-22 6" class="hk"/>`) + (ph ? `<rect class="tap ${c.sel != null ? 'sel' : ''}" data-a="n-hook" data-v="${k}" x="${hx - 46}" y="${hy + 6}" width="92" height="150" rx="14"/>` : ''); }); g += arm(x, y, a, lo * B, hi * B, 13) + h.map(v => beads(v, B, 9)).sort((p2, q2) => q2.length - p2.length).join('') + '</g>'; });
 g += arm(cx, ty, T, c.arm[0] * A, c.arm[1] * A, 17) + beads(-c.arm[0], A, 12) + beads(c.arm[1], A, 12) + '<circle r="9" fill="#f4b860" stroke="#4a3018" stroke-width="3"/></g>'; return g;
};
CH.n_mobile = {
 async enter() { Snd.music('n_think'); Snd.amb('n_amb'); Snd.preload(['good', 'bell']); setBg('n_hook'); hud(prog()); const g = G(); g.st = 'intro'; if (!(await say(NV('n_mo0'), 'n_mo1'))) return; const q = mobile(); g.st = 'play'; g.c = { ...q, t: shuffle(range(8).filter(k => !g.x.toy.includes(k))), at: Array(6).fill(null), an: [0, 0, 0], u: (g.c.u || 0) + 1 }; this.ang = [0, 0, 0]; this.tgt = [0, 0, 0]; top('', t('n_m_tv')); this.paint(); sync(); },
 paint() { const c = G().c; let e = K.el.scene.querySelector('.nmob'); if (!e) { put('<svg class="nmob" viewBox="0 0 1000 562.5"></svg>'); e = K.el.scene.querySelector('.nmob'); } e.innerHTML = mobSvg({ ...c, an: this.ang }); },
 aim() { const c = G().c, z = pull(c, c.at); this.tgt = [clamp(z[0] * .011, -.2, .2), clamp(z[1] * .02, -.4, .4), clamp(z[2] * .02, -.4, .4)]; },
 tick(dt) { const g = G(); if (!this.ang || !g.c.t) return; let m = 0; this.ang = this.ang.map((a, i) => { const d = this.tgt[i] - a; m = Math.max(m, Math.abs(d)); return Math.abs(d) < .0008 ? this.tgt[i] : a + d * Math.min(1, dt * 4); }); if (m > .0008) this.paint(); },
 hint: () => (G().st === 'play' ? 'n_mobile' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'play' ? { t: c.t.slice(0, 6), w: [0, 1, 2].map(k => [k + i * 3, c.w[k + i * 3]]), h: c.h, arm: c.arm, at: c.at, u: c.u } : {}; },
 act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'play' || g.busy) return; const k = +a.h, q = a.q == null ? null : +a.q; if (a.k !== 'nhang' || !(k >= 0 && k < 6) || (q != null && !(q >= 0 && q < 6))) return; const o = q == null ? -1 : c.at.indexOf(q), was = c.at[k]; if (o >= 0) c.at[o] = was; c.at[k] = q; if (o === k) c.at[k] = q; Snd.fx('stone', .4); this.aim(); this.paint(); sync(); if (c.at.every(x => x != null)) { const z = pull(c, c.at); if (!z[0] && !z[1] && !z[2]) this.good(); }
 },
 async good() { const g = G(), al = alive(); g.st = 'won'; sync(); this.aim(); await wait(1500); if (!al()) return; Snd.fx('good'); win('n_mobile', 'n_mowin'); },
 solve() { const c = G().c; c.at = c.sol.slice(); this.aim(); this.paint(); this.good(); },
};
const SHORT = .3, LONG = .78, GAP = .13, durs = s => s.map(k => (k > 2 ? LONG : SHORT));
CH.n_cry = {
 goal: 10,
 async enter() { Snd.music('n_march'); Snd.amb(null); Snd.preload(['good', 'bad', 'crash']); setBg('n_cot', true); hud(prog()); const g = G(); g.st = 'intro'; if (await say('n_cr1', 'n_cr2')) this.begin(); },
 begin() { const g = G(), l = cries(), b = shuffle(range(6)); g.st = 'ready'; g.c = { l, pg: shuffle(range(12)), b: [b.slice(0, 3), b.slice(3)], cal: 3, got: 0, rd: [0, 0], q: null, u: (g.c.u || 0) + 1 }; hud(prog()); this.draw(); sync(); },
 draw() { const c = G().c; if (!K.el.hud.querySelector('.ncalm')) hud(prog() + `<div class="ncalm">${range(this.goal).map(() => '<i></i>').join('')}</div><div class="nheard"></div><div class="nleft"><i></i></div><div class="tip low">${t('n_c_tv')}</div>`); K.el.hud.querySelectorAll('.ncalm i').forEach((e, k) => { e.className = k < c.cal ? 'on' : ''; }); },
 book(i) { const c = G().c; return c.pg.slice(i * 6, i * 6 + 6).map(k => [c.l[k].s, c.l[k].c]); },
 hint: () => (['play', 'ready'].includes(G().st) ? 'n_cry' : null),
 view(i) { const g = G(), c = g.c; return ['play', 'ready'].includes(g.st) ? { bk: this.book(i), b: c.b[i], rd: g.st === 'ready' ? (c.rd[i] ? 2 : 1) : 0, u: c.u, no: c.no || 0 } : {}; },
 next() { const g = G(), c = g.c; let k; do k = rnd(12); while (c.q && c.q.k === k); c.n2 = (c.n2 || 0) + 1; const T = Math.max(9, 17 - c.got * .8) + 2.5 * Math.min(4, g.x.cr || 0); this.w = { left: T, all: T, rep: 0, t: 0, lit: -1 }; c.q = { k }; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.busy) return; if (g.st === 'ready' && a.k === 'ready') { c.rd[i] = 1; if (K.cid(0) === K.cid(1)) c.rd = [1, 1]; sync(); if (ok2(c.rd)) { g.st = 'play'; this.next(); sync(); } return; }
  if (g.st !== 'play' || a.k !== 'ncare' || !c.q || !c.b[i].includes(+a.v) || this.w.rest > 0) return;
  if (+a.v === c.l[c.q.k].c) { c.cal++; c.got++; Snd.fx('good', .7); this.draw(); if (c.cal >= this.goal) return this.good(); if (c.got === 5 && !g.x.cq) { g.x.cq = 1; quip('n_crq'); } this.next(); this.w.rest = 1.3; this.show(); } else this.miss(2); sync();
 },
 miss(n) { const g = G(), c = g.c; c.cal -= n; c.no = (c.no || 0) + 1; Snd.fx('bad', .7); if (c.cal < 0) return this.fail(); this.draw(); this.next(); this.w.rest = 1.3; this.show(); },
 show() { const e = K.el.hud.querySelector('.nheard'), c = G().c, w = this.w; if (!e) return; const on = w.lit >= 0; e.innerHTML = on ? wave(c.l[c.q.k].s.slice(0, w.lit + 1), 9) : ''; },
 tick(dt) {
  const g = G(), c = g.c, w = this.w; if (g.st !== 'play' || g.busy || !w || !c.q) return; if (w.rest > 0) { w.rest -= dt; return; } w.left -= dt; w.rep -= dt; const s = c.l[c.q.k].s, D = durs(s);
  if (w.rep <= 0) { w.t = 0; w.rep = sum(D) + GAP * 2 + 2.6; Snd.cry(s.map((k, i) => [k % 3, D[i], GAP])); }
  w.t += dt; let x = 0, lit = -1; s.forEach((_, i) => { if (w.t >= x) lit = i; x += D[i] + GAP; }); if (w.t > x + .5) lit = -1; if (lit !== w.lit) { w.lit = lit; this.show(); }
  const b = K.el.hud.querySelector('.nleft i'); if (b) b.style.transform = `scaleX(${Math.max(0, w.left / w.all)})`; if (w.left <= 0) { this.miss(1); if (G().st === 'play') sync(); }
 },
 async fail() { const g = G(), al = alive(); g.st = 'x'; g.x.cr = (g.x.cr || 0) + 1; g.c.q = null; Snd.cry(null); Snd.fx('crash', .6); hud(prog()); sync(); await wait(900); if (!al()) return; if (await say('n_crbad')) this.begin(); },
 async good() { const g = G(), al = alive(); g.st = 'won'; g.c.q = null; Snd.cry(null); Snd.music(null); const e = K.el.hud; ['.nheard', '.nleft', '.tip'].forEach(q => { const x = e.querySelector(q); if (x) x.remove(); }); sync(); await wait(1700); if (al()) win('n_cry', 'n_crwin'); },
 solve() { const c = G().c; c.cal = this.goal; this.draw(); this.good(); },
};
CH.n_blocks = {
 async enter() { Snd.music('n_think'); Snd.amb('n_amb'); Snd.preload(['block', 'crash', 'good']); setBg('n_shelf'); hud(prog()); G().st = 'intro'; if (await say('n_bl1')) this.round(at('n_blocks')); },
 round(r) { const g = G(), b = blocks(r); mark('n_blocks', r); g.st = 'play'; g.c = { r, n: b.n, sol: b.hg, F: b.F, L: b.L, hg: b.hg.map(x => x.map(() => 0)), u: (g.c.u || 0) + 1 }; this.draw(); sync(); },
 draw() { const c = G().c; top(t('n_k_r', c.r + 1), t('n_k_tv'), 'nlft'); put(`<div class="nblk">${iso(c.hg, [t('n_k_front'), t('n_k_left')])}</div>`); },
 hint: () => (G().st === 'play' ? 'n_blocks' : null),
 view(i) { const g = G(), c = g.c, f = (i + c.r) % 2 === 0; return g.st === 'play' ? { f, v: f ? c.F : c.L, hg: c.hg, u: c.u } : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'play' || g.busy) return; if (a.k === 'nblk') { const k = +a.v; if (!(k >= 0 && k < c.n * c.n)) return; const r = k / c.n | 0, q = k % c.n; c.hg[r][q] = (c.hg[r][q] + 1) % 4; Snd.fx(c.hg[r][q] ? 'block' : 'paper', .6); this.draw(); return sync(); }
  if (a.k !== 'nclimb') return; if (JSON.stringify(views(c.hg)) === JSON.stringify([c.F, c.L])) return this.good(); Snd.fx('crash', .4); K.el.scene.querySelector('.nblk').classList.add('wob'); oops('bl', ['n_blbad']);
 },
 async good() { const g = G(), al = alive(); g.st = 'won'; Snd.fx('good'); sync(); await wait(1700); if (!al()) return; g.c.r ? win('n_blocks', 'n_blwin') : this.round(1); },
 solve() { const c = G().c; c.hg = c.sol.map(x => x.slice()); this.draw(); this.good(); },
};
const STEP = 460;
CH.n_song = {
 async enter() { Snd.music(null); Snd.amb('n_amb'); Snd.preload(['windup', 'good']); setBg('n_box'); hud(prog()); const g = G(); g.st = 'intro'; Snd.fx('windup', .7); if (!(await say('n_so1'))) return; g.st = 'play'; g.c = { e: tune(baby()), v: Array(8).fill(null), n: 0, ok: null, pl: null, u: (g.c.u || 0) + 1 }; this.draw(); sync(); this.play(0, 0, 8); },
 draw(names) { const c = G().c, l = names ? letters(baby()) : null; top('', c.pl ? t('n_g_play')[c.pl.w] : c.ok != null ? t('n_g_n', c.ok) : t('n_g_tv')); put(`<div class="npins ${names ? 'won' : ''}">${range(8).map(x => `<div data-s="${x}">${[4, 3, 2, 1, 0].map(y => `<i class="${c.v[x] === y ? 'on' : ''}"></i>`).join('')}<b>${l ? esc(l[x % l.length]) : x + 1}</b></div>`).join('')}</div>`); },
 hint: () => (G().st === 'play' ? 'n_song' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'play' ? { i, v: c.v, pl: !!c.pl, u: c.u } : {}; },
 async play(w, a, b) {
  const g = G(), c = g.c, al = alive(), me = c.pl = { w }; this.draw(); sync(); await wait(350); for (let k = a; k < b; k++) { if (!al() || c.pl !== me) return false; const v = w ? c.v[k] : c.e[k], e = K.el.scene.querySelector(`[data-s="${k}"]`); if (e) e.classList.add('now'); if (v != null) Snd.tone(TONES[v], 1.3); await wait(STEP); if (e) e.classList.remove('now'); }
  if (!al() || c.pl !== me) return false; c.pl = null; if (w) c.ok = c.v.filter((v, k) => v === c.e[k]).length; if (g.st === 'play') { this.draw(); sync(); } return true;
 },
 async act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'play' || g.busy) return;
  if (a.k === 'npin') { const x = +a.x, y = +a.y; if (!(x >= 0 && x < 8 && y >= 0 && y < 5) || (x % 2 !== i && K.cid(0) !== K.cid(1)) || c.pl) return; c.v[x] = c.v[x] === y ? null : y; c.ok = null; if (c.v[x] != null) Snd.tone(TONES[y], 1); this.draw(); return sync(); }
  if (a.k === 'nhear' && !c.pl) { const [s, e] = [[0, 8], [0, 4], [4, 8]][+a.v] || [0, 8]; return this.play(0, s, e); }
  if (a.k === 'nours' && !c.pl && c.v.some(v => v != null)) { c.n++; g.x.so = (g.x.so || 0) + 1; if (!(await this.play(1, 0, 8))) return; if (g.st === 'play' && c.ok === 8) return this.good(); if (c.n === 4 && !g.x.sq) { g.x.sq = 1; quip('n_soq'); } }
 },
 async good() { const g = G(), al = alive(); g.st = 'won'; g.c.pl = null; g.c.v = g.c.e.slice(); Snd.fx('good'); sync(); await wait(1300); if (!al()) return; if (!(await this.play(1, 0, 8)) || !al()) return; this.draw(true); K.done('n_song'); hud(prog()); if (!(await say('n_sowin'))) return; await wait(900); if (al()) go('n_end'); },
 solve() { G().c.pl = null; this.good(); },
};
const sheet = (k, i) => { const g = G(), n = (g.x.notes[k] || [])[i] || ''; return `<div class="nold h${i} t${(k * 2 + i) % 4}"><small>${fit(t('n_x_q')[k], esc(baby()), esc(nm(other(i))))}</small><p style="font-size:${n.length > 90 ? 3.6 : n.length > 45 ? 4.4 : 5.4}em">${esc(n)}</p><b>${esc(nm(i))}</b></div>`; };
CH.n_end = {
 async enter() {
  const g = G(), al = alive(); Snd.music(null); Snd.amb(null); Snd.preload(['film_n_dawn', 'film_n_later', 'paper']); setBg('last_n_dawn', false, true); g.st = 'film'; g.busy = 1; sync(); Snd.music('n_theme'); await Promise.all([film('n_dawn', true), say('n_en1', 'n_en2')]); if (!al()) return; g.busy = 1; sync(); await wait(900); if (!al()) return;
  Snd.music('n_end'); filmOff(); K.el.stage.classList.add('dim'); if (!(await say(NV('n_tw1'), NV('n_tw2')))) return; g.busy = 1; sync(); await veil(true); if (!al()) return; K.el.stage.classList.remove('dim'); setBg('n_later', false, true); await wait(700); if (!al()) return; K.el.veil.classList.remove('on'); await wait(1600); if (!al()) return; if (!(await say(NV('n_tw3')))) return;
  g.st = 'read'; sync(); for (let k = 0; k < 3; k++) for (let i = 0; i < 2; i++) { if (!((g.x.notes[k] || [])[i])) continue; hud(sheet(k, i)); Snd.fx('paper'); await wait(4200 + Math.min(5200, g.x.notes[k][i].length * 55)); if (!al()) return; } hud(''); await wait(500); if (!al()) return;
  g.st = 'x'; if (!(await say(NV('n_tw4'), NV('n_tw5')))) return; g.busy = 1; sync(); await Promise.all([film('n_later', true), wait(1500).then(() => al() && say(NV('n_tw6')))]); if (!al()) return; await wait(900); if (al()) go('n_out');
 },
 view: () => ({}), hint: () => null, act() {},
};
const letter = () => { const g = G(), x = g.x; return { hd: t('n_z_h', esc(nm(0)), esc(nm(1))), s: t('n_z_1')(x.fl || 0, x.bo || 0, x.cr || 0) }; };
CH.n_out = {
 async enter() {
  const g = G(), al = alive(); K.saveOff(); Snd.amb(null); Snd.music('n_end', false); if (!g.when) g.when = Date.now(); setBg('last_n_later', false, true); const m = Math.round(g.ms / 60000), L = letter(); g.st = 'page'; g.c = { m, h: g.n.hints, when: g.when }; sync();
  hud(`<div class="page npage"><h1>${L.hd}</h1><p>${L.s}</p><p>${t('n_z_2')}</p><ul>${(g.x.notes || []).flatMap((n, k) => [0, 1].map(i => (n && n[i] ? `<li class="h${i}">${esc(n[i])}</li>` : ''))).join('')}</ul><p>${t('n_z_3')}</p><b>${esc(baby())}</b></div>`); const pg = K.el.hud.querySelector('.npage'), fz = parseFloat(getComputedStyle(pg).fontSize); for (let z = 1; z > .5 && pg.offsetHeight > fz * 51; z -= .04) { pg.style.fontSize = z + 'em'; pg.style.width = 50 / z + 'em'; } await wait(4500); if (al()) quip('n_end');
 },
 view() { const g = G(), L = g.st === 'page' ? letter() : 0; return L ? { ...g.c, ...L, b: baby(), nt: g.x.notes || [], e: tune(baby()) } : {}; }, act(i, a) { if (a.k === 'again') K.again(); },
};
TV.add({ id: 'nursery', title: 'n_title', tag: 'n_tag', note: 'n_note', bg: 'n_cover', mark: '☾', first: 'n_door', get line() { return NV('n_na1'); }, order: ORDER, quips: ['n_h1', 'n_h2'], solo: 0, music: 'n_theme', amb: 'n_amb' }, CH);
Object.assign(TV.face, { e: 'n_bear', i: 'n_mon', u: 'n_gus' });
Object.assign(TV.vo, { n_door: 'n_hi n_na', n_floor: 'n_fl', n_boat: 'n_bo', n_box1: 'n_bx1', n_shadow: 'n_sh', n_quilt: 'n_qu', n_mobile: 'n_mo', n_box2: 'n_bx2', n_cry: 'n_cr', n_blocks: 'n_bl', n_box3: 'n_bx3', n_song: 'n_so', n_end: 'n_en', n_out: 'n_end' });
Object.assign(Scene.NIGHTS, { n_door: ['n_bear', 'n_mon', 'n_gus', 'n_toys', 'last_n_intro'], n_floor: ['n_floor', 'n_toys'], n_boat: ['n_rug', 'n_boat'], n_box1: ['n_cover'], n_shadow: ['n_wall'], n_quilt: ['n_sew'], n_mobile: ['n_hook'], n_box2: ['n_cover'], n_cry: ['n_cot', 'n_care'], n_blocks: ['n_shelf'], n_box3: ['n_cover'], n_song: ['n_box'], n_end: ['last_n_dawn', 'n_later', 'last_n_later'], n_out: ['last_n_later'] });
K.idle('nursery', ['n_id1', 'n_id2'], ['n_cry']);
DATA.nurseryTest = { floor, prove, walkable, around, beside, boat, peace, shadow, SHAPE, turn, back, offBy, quilt, foldTo, mobile, pull, cries, blocks, views, deduce, tune, letters };

/* ====================================================================== the phones ====================================================================== */
const Q = Phone.kit, { $, $$, big, btn, act, live, L, C, ot, buzz } = Q, p = Q.t;
let nameV = [], toyV = [], babyV = '', kindV = null, noteV = {};
const SCR = {
 nform: { cls: 'scroll', k: c => c.done + '' + c.tk, h: c => (c.done ? big(p('n_given')) : `<div class="cardf"><h1>${p('n_form')}</h1><label>${p('n_name')}<input name="nn" maxlength="14" autocomplete="off" value="${esc(nameV[Q.me()] || (Q.v.p[Q.me()] || {}).n || '')}"></label><p class="lab">${p('n_toy')}</p><div class="ntoys">${range(8).map(k => `<button data-a="n-toy" data-v="${k}" aria-pressed="${toyV[Q.me()] === k && c.tk !== k}" ${c.tk === k ? 'disabled' : ''}>${toy(k)}<b>${p('n_toys')[k]}</b></button>`).join('')}</div>${btn('n-sign', p('n_give'), 'main')}</div>`), u: c => { if (!c.done) $('[data-a=n-sign]').disabled = !($('[name=nn]').value.trim() && toyV[Q.me()] != null && toyV[Q.me()] !== c.tk); } },
 nbaby: { cls: 'scroll', k: c => c.w + c.by + c.wait, h: c => (c.w ? big(esc(c.w), `${p('n_b_kind')[c.kd]}<br>${c.wait ? p('n_b_w', ot()) : p('n_b_c', ot())}`, (c.wait ? '' : btn('n-yes', p('n_b_y'), 'main')) + btn('n-no', p('n_b_n'), 'quiet')) : `<div class="cardf"><h1>${p('n_b_h')}</h1><label>${p('n_b_ph')}<input name="nb" maxlength="16" autocomplete="off" value="${esc(babyV)}"></label><div class="nkind">${[0, 1, 2].map(k => `<button data-a="n-kind" data-v="${k}" aria-pressed="${kindV === k}">${p('n_b_kind')[k]}</button>`).join('')}</div>${btn('n-baby', p('n_b_go'), 'main')}</div>`), u: c => { if (!c.w) $('[data-a=n-baby]').disabled = !($('[name=nb]').value.trim() && kindV != null); } },
 nfloor: { cls: 'scroll', k: c => c.u + '', h: c => `<h1>${p('n_f_h')}</h1><div class="nseg"><button data-a="n-mode" data-v="0">${p('n_f_walk')}</button><button data-a="n-mode" data-v="1">${p('n_f_mark')}</button></div><div class="ngrid" style="--w:${c.W}">${range(c.W * c.H).map(k => { const n = c.n.find(q => q[0] === k); return `<button data-a="n-tile" data-v="${k}">${n ? `<b>${n[1]}</b>` : ''}</button>`; }).join('')}</div><p class="small" data-x></p>`,
  u: c => { const m = L.mode || 0; $$('.nseg button').forEach((b, i) => b.setAttribute('aria-pressed', i === m)); $('[data-x]').textContent = p(m ? 'n_f_mk' : 'n_f_how'); const near = c.at < 0 ? range(c.H).map(y => y * c.W) : beside(c.W, c.H, c.at); $$('.ngrid button').forEach((b, k) => { b.className = `${c.hit.includes(k) ? 'bad' : ''} ${c.tr.includes(k) ? 'tr' : ''} m${c.mk[k] || 0} ${k === c.at ? 'me' : ''} ${!m && near.includes(k) && !c.hit.includes(k) ? 'near' : ''} ${k === c.door ? 'door' : ''}`; }); } },
 nboat: { cls: 'scroll', k: c => c.u + '|' + c.b + c.here, h: c => `<h1>${p('n_o_h')}</h1><div class="nfeud"><p>${p('n_o_bad')}</p><div>${c.e.map(([a, b]) => `<span>${toy(c.t[a])}<em>⚡</em>${toy(c.t[b])}</span>`).join('')}</div><small>${p('n_o_bad2')}</small></div><p class="small">${p('n_o_who')}</p><div class="nload">${c.here.map(k => `<button data-a="n-load" data-v="${k}">${toy(c.t[k])}<b>${p('n_toys')[c.t[k]]}</b></button>`).join('')}</div>${btn('n-row', p(c.b ? 'n_o_back' : 'n_o_go'), 'main')}${btn('n-new', p('n_o_new'), 'quiet')}`, u: c => $$('.nload button').forEach(b => b.setAttribute('aria-pressed', c.l.includes(+b.dataset.v))) },
 nnote: { k: c => c.q + '' + c.d, h: c => (c.d ? big(p('n_x_w', ot())) : `<div class="nwrite"><small>${Q.lang === 'pl' ? esc(c.b) : ''}</small><h1>${fit(p('n_x_q')[c.q], esc(c.b), ot())}</h1><textarea name="nt" class="h${Q.me()}" maxlength="140" rows="4" placeholder="${p('n_x_ph')}">${esc(noteV[c.q + '' + Q.me()] || '')}</textarea>${btn('n-note', p('n_x_go'), 'main')}</div>`), u: c => { if (!c.d) $('[data-a=n-note]').disabled = !$('[name=nt]').value.trim(); } },
 nshadow: { k: c => c.u + '', h: c => `<h1>${p(c.w ? 'n_s_p' : 'n_s_y')}</h1><p class="small">${p('n_s_how')}</p><div class="cpad ${c.w ? 'v' : 'h'} nball" data-pad="n-turn"><u></u><b></b></div>`, on: c => { if (L.u !== c.u) { L.u = c.u; L.v = c.v0; } ball(c); live({ v: +L.v.toFixed(4), u: c.u }); } },
 nquilt: { cls: 'scroll', k: c => c.u + '' + c.mk, h: c => (c.mk ? `<h1>${p('n_q_m')}</h1><p class="small">${p('n_q_m2', ot())}</p><div class="nqm"><b></b>${range(5).map(k => `<b>${k + 1}</b>`).join('')}${range(5).map(y => `<b>${'ABCDE'[y]}</b>${range(5).map(x => `<button data-a="n-patch" data-v="${y * 5 + x}" class="p${c.pat[y * 5 + x]}"></button>`).join('')}`).join('')}</div>${btn('n-sew', p('n_q_go'), 'main')}` : `<h1>${p('n_q_f')}</h1><p class="small">${p('n_q_f2')}</p><div class="nfolds">${c.st.map((s, i) => `<figure><figcaption>${p('n_q_st', i + 1)}</figcaption>${foldSvg(s.s, s.f)}</figure>`).join('')}<figure><figcaption>${p('n_q_hole')}</figcaption>${foldSvg(c.fin, null, c.bite)}</figure></div><p class="small">${p('n_q_tell', ot())}</p>`), u: c => { if (!c.mk) return; $$('.nqm button').forEach((b, k) => b.setAttribute('aria-pressed', c.s.includes(k))); $('[data-a=n-sew]').disabled = !c.s.length; } },
 nmobile: { cls: 'scroll', k: c => JSON.stringify([c.u, c.at, L.s]), h: c => `<h1>${p('n_m_h')}</h1><div class="nwt">${c.w.map(([k, w]) => `<span>${toy(c.t[k])}<b>${w}</b></span>`).join('')}</div><p class="small">${p('n_m_how', ot())}</p><svg class="nmobp" viewBox="8 0 984 420">${mobSvg({ ...c, an: [0, 0, 0], sel: L.s }, true)}</svg><div class="nload n6">${c.t.map((k, i) => `<button data-a="n-tk" data-v="${i}" aria-pressed="${L.s === i}" class="${c.at.includes(i) ? 'in' : ''}">${toy(k)}</button>`).join('')}</div>${btn('n-off', p('n_m_off'), 'quiet', L.s != null && c.at.includes(L.s) ? '' : ' disabled')}` },
 ncry: { k: c => c.u + '|' + c.rd, h: c => `<h1>${p('n_c_h')}</h1><div class="nbook">${c.bk.map(([s, k]) => `<div>${wave(s)}${care(k)}</div>`).join('')}</div>${c.rd ? `<p class="small">${p('n_c_how')}</p>` + (c.rd === 2 ? `<p class="small">${p('n_c_wt', ot())}</p>` : btn('ready', p('n_c_go'), 'main')) : ''}<p class="lab">${p('n_c_btn')}</p><div class="ncbt">${c.b.map(k => `<button data-a="n-care" data-v="${k}" ${c.rd ? 'disabled' : ''}>${care(k)}<b>${p('n_c_care')[k]}</b></button>`).join('')}</div>` },
 nblocks: { cls: 'scroll', k: c => c.u + '', h: c => { const n = c.v.length, l = k => (c.f ? k + 1 : 'ABCD'[k]); return `<h1>${p(c.f ? 'n_k_f' : 'n_k_l')}</h1><div class="nsil" style="--w:${n}">${c.v.map(([m]) => `<div>${range(m).map(z => `<i class="z${z}"></i>`).join('')}</div>`).join('')}${c.v.map(([, s], k) => `<b>${l(k)}</b>`).join('')}${c.v.map(([, s]) => `<em>${s}</em>`).join('')}</div><p class="small">${p('n_k_how')}</p><div class="nplan" style="--w:${n}"><b></b>${range(n).map(k => `<b>${k + 1}</b>`).join('')}${range(n).map(r => `<b>${'ABCD'[r]}</b>${range(n).map(q => `<button data-a="n-blk" data-v="${r * n + q}"></button>`).join('')}`).join('')}<span>${p('n_k_front')}</span></div>${btn('n-climb', p('n_k_go'), 'main')}`; }, u: c => $$('.nplan button').forEach((b, k) => { const h = c.hg[k / c.v.length | 0][k % c.v.length]; b.textContent = h || ''; b.className = 'z' + (h - 1); }) },
 nsong: { cls: 'scroll', k: c => c.u + '', h: c => `<h1>${p('n_g_h')}</h1><p class="small">${p('n_g_how')}</p><div class="npp">${range(8).map(x => `<div class="${x % 2 === c.i ? 'my' : ''}">${[4, 3, 2, 1, 0].map(y => `<button data-a="n-pin" data-x="${x}" data-y="${y}" ${x % 2 === c.i ? '' : 'tabindex="-1"'} aria-label="${x + 1}, ${y + 1}"></button>`).join('')}<b>${x + 1}</b></div>`).join('')}</div><div class="ctl two">${btn('n-hear', p('n_g_a1'), '', ' data-v="1"')}${btn('n-hear', p('n_g_a2'), '', ' data-v="2"')}</div>${btn('n-hear', p('n_g_a'), '', ' data-v="0"')}${btn('n-ours', p('n_g_b'), 'main')}`, u: c => { $$('.npp button').forEach(b => b.setAttribute('aria-pressed', c.v[b.dataset.x] === +b.dataset.y)); $$('[data-a=n-hear],[data-a=n-ours]').forEach(b => { b.disabled = c.pl || (b.dataset.a === 'n-ours' && c.v.every(x => x == null)); }); } },
 nout: { cls: 'scroll', k: () => '', h: () => `<div class="mid"><canvas class="keep" width="1080" height="1440"></canvas>${btn('n-save', p('n_save'), 'main')}${btn('again', p('another'), 'quiet')}</div>`, on: c => keep(c) },
};
const ball = c => { const e = $('.nball b'); if (e) e.style.transform = c.w ? `translate(-50%,-50%) rotateX(${-L.v * 90}deg)` : `translate(-50%,-50%) rotate(${L.v * 57.3}deg)`; };
const pads = { 'n-turn': { down(e, el, d) { d.x = e.clientX; d.y = e.clientY; d.v0 = L.v; }, move(e, el, d) { const c = C(), r = el.getBoundingClientRect(); if (c.w == null) return; L.v = c.w ? clamp(d.v0 - (e.clientY - d.y) / r.height * 1.5, -1, 1) : d.v0 + (e.clientX - d.x) / r.width * 2.6; ball(c); live({ v: +L.v.toFixed(4), u: c.u }); } } };
function click(a, x, b, c) {
 if (!a.startsWith('n-')) return false; const m = a.slice(2), re = () => Q.render(), me = Q.me();
 if (m === 'toy') { toyV[me] = +x; $$('[data-a=n-toy]').forEach(q => q.setAttribute('aria-pressed', q === b)); SCR.nform.u(c); } else if (m === 'sign') act({ k: 'nform', name: $('[name=nn]').value, t: toyV[me] });
 else if (m === 'kind') { kindV = +x; $$('[data-a=n-kind]').forEach(q => q.setAttribute('aria-pressed', q === b)); SCR.nbaby.u(c); } else if (m === 'baby') act({ k: 'nbaby', w: $('[name=nb]').value, kd: kindV }); else if (m === 'yes') act({ k: 'nyes' }); else if (m === 'no') act({ k: 'nno' });
 else if (m === 'mode') { L.mode = +x; SCR.nfloor.u(c); } else if (m === 'tile') act({ k: L.mode ? 'nmark' : 'nstep', v: +x });
 else if (m === 'load') act({ k: 'nload', v: +x }); else if (m === 'row') act({ k: 'nrow' }); else if (m === 'new') act({ k: 'nnew' }); else if (m === 'note') act({ k: 'nnote', w: $('[name=nt]').value });
 else if (m === 'patch') act({ k: 'npatch', v: +x }); else if (m === 'sew') act({ k: 'nsew' });
 else if (m === 'tk') { L.s = L.s === +x ? null : +x; re(); } else if (m === 'hook') { if (L.s != null) { act({ k: 'nhang', h: +x, q: L.s }); L.s = null; } else if (c.at[+x] != null) L.s = c.at[+x]; re(); } else if (m === 'off') { const h = c.at.indexOf(L.s); if (h >= 0) act({ k: 'nhang', h, q: null }); L.s = null; re(); }
 else if (m === 'care') { buzz(30); act({ k: 'ncare', v: +x }); } else if (m === 'blk') act({ k: 'nblk', v: +x }); else if (m === 'climb') act({ k: 'nclimb' }); else if (m === 'pin') { if (+b.dataset.x % 2 === c.i) act({ k: 'npin', x: +b.dataset.x, y: +b.dataset.y }); } else if (m === 'hear') act({ k: 'nhear', v: +x }); else if (m === 'ours') act({ k: 'nours' });
 else if (m === 'save') Q.savePic($('.keep'), Q.lang === 'pl' ? 'lada-dzien.png' : 'any-day-now.png'); return true;
}
Phone.add({ screens: SCR, map: { n_door: { form: 'nform', baby: 'nbaby' }, n_floor: { play: 'nfloor' }, n_boat: { play: 'nboat' }, n_box1: { write: 'nnote' }, n_box2: { write: 'nnote' }, n_box3: { write: 'nnote' }, n_shadow: { play: 'nshadow' }, n_quilt: { play: 'nquilt' }, n_mobile: { play: 'nmobile' }, n_cry: { ready: 'ncry', play: 'ncry' }, n_blocks: { play: 'nblocks' }, n_song: { play: 'nsong' }, n_out: { page: 'nout' } }, click, pads });
document.addEventListener('input', e => { const n = e.target.name, c = C(); if (n === 'nn') { nameV[Q.me()] = e.target.value; SCR.nform.u(c); } if (n === 'nb') { babyV = e.target.value; SCR.nbaby.u(c); } if (n === 'nt') { noteV[c.q + '' + Q.me()] = e.target.value; SCR.nnote.u(c); } });
// the letter to keep, on paper that has been folded and unfolded many times
async function keep(c) {
 const cv = $('.keep'), g = cv.getContext('2d'), un = s => { const e = document.createElement('i'); e.innerHTML = s; return e.textContent; }; await Promise.all(['400 60px Corben', '700 40px HandA', '400 40px HandB', '500 30px Aleg'].map(f => (document.fonts ? document.fonts.load(f, 'Aąęż').catch(() => {}) : 0)));
 const W = 1080, H2 = 1440; g.fillStyle = '#ecdcb8'; g.fillRect(0, 0, W, H2); let q = g.createRadialGradient(W / 2, H2 / 2, 300, W / 2, H2 / 2, 950); q.addColorStop(0, 'rgba(255,246,222,.75)'); q.addColorStop(1, 'rgba(150,105,55,.42)'); g.fillStyle = q; g.fillRect(0, 0, W, H2);
 for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(110,75,40,${Math.random() * .09})`; g.fillRect(Math.random() * W, Math.random() * H2, 1 + Math.random() * 3, 1 + Math.random() * 3); } for (const [a, b, d, e] of [[0, H2 / 3, W, 0], [0, H2 * 2 / 3, W, 0], [W / 2, 0, 0, H2]]) { const s = d ? g.createLinearGradient(0, b - 16, 0, b + 16) : g.createLinearGradient(a - 16, 0, a + 16, 0); s.addColorStop(0, 'rgba(90,60,30,0)'); s.addColorStop(.48, 'rgba(90,60,30,.2)'); s.addColorStop(.52, 'rgba(255,250,235,.55)'); s.addColorStop(1, 'rgba(255,250,235,0)'); g.fillStyle = s; d ? g.fillRect(0, b - 16, W, 32) : g.fillRect(a - 16, 0, 32, H2); void e; }
 const X = 90, M = W - 180, wrap = (s, f, lh, y, col, x0) => { g.font = f; g.fillStyle = col; let l = ''; for (const w of s.split(' ')) { const n = (l + ' ' + w).trim(); if (g.measureText(n).width > M - (x0 || 0) && l) { g.fillText(l, X + (x0 || 0), y); y += lh; l = w; } else l = n; } g.fillText(l, X + (x0 || 0), y); return y + lh; };
 const body = z => { let y = 130; g.textAlign = 'left'; y = wrap(un(c.hd), `400 ${60 * z}px Corben`, 68 * z, y, '#3a2a1c') + 8; y = wrap(c.s, `500 ${33 * z}px Aleg`, 42 * z, y, '#3a2a1c') + 10; y = wrap(p('n_z_2'), `500 ${33 * z}px Aleg`, 42 * z, y, '#3a2a1c') + 12; (c.nt || []).forEach(n => [0, 1].forEach(i => { if (n && n[i]) y = wrap(n[i], i ? `400 ${38 * z}px HandB` : `700 ${46 * z}px HandA`, 46 * z, y, i ? '#7a3326' : '#28466e', 34) + 9; })); y = wrap(p('n_z_3'), `500 ${33 * z}px Aleg`, 42 * z, y + 8, '#3a2a1c') + 20; g.font = `400 ${74 * z}px Corben`; g.fillStyle = '#b5523b'; g.fillText(c.b, X, y + 34); return y + 70; };
 const bg = g.getImageData(0, 0, W, H2); let z = 1.12; for (; z > .5; z -= .05) { g.putImageData(bg, 0, 0); if (body(z) < 1215) break; }
 const sy = 1262, sx = X, sw = M; g.strokeStyle = 'rgba(58,42,28,.55)'; g.lineWidth = 2; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(sx, sy + i * 15); g.lineTo(sx + sw, sy + i * 15); g.stroke(); } const lt = letters(c.b); c.e.forEach((n, i) => { const nx = sx + 62 + i * (sw - 100) / 7.4, ny = sy + 60 - n * 11; g.fillStyle = '#3a2a1c'; g.save(); g.translate(nx, ny); g.rotate(-.35); g.beginPath(); g.ellipse(0, 0, 12, 9, 0, 0, 6.3); g.fill(); g.restore(); g.fillRect(nx + 9, ny - 50, 3, 50); g.font = '400 30px Corben'; g.textAlign = 'center'; g.fillText(lt[i % lt.length], nx, sy + 102); });
 g.textAlign = 'right'; g.font = '500 25px Aleg'; g.fillStyle = 'rgba(58,42,28,.85)'; g.fillText(`${new Date(c.when).toLocaleDateString(Q.lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}   ${p('n_z_t')}: ${c.m} min   ${p('n_z_hi')}: ${c.h}`, W - X, 1408);
}
})();
