// Break a Leg. A Broadway theatre, one night, one necklace. TV chapters first, phone screens below.
(() => {
'use strict';
const K = TV.kit, { esc } = Scene, { rnd, shuffle, other, wait, hud, put, say, quip, sync, setBg, film, filmOff, veil, go, nm, tx } = K, t = K.T;
const G = () => K.G, ok2 = a => a[0] && a[1], full = a => a[0] != null && a[1] != null, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), range = n => Array.from({ length: n }, (_, i) => i);
const ORDER = ['w_ropes', 'w_dress', 'w_horse', 'w_prog', 'w_safe', 'w_stage'];

/* ====================================================================== words ====================================================================== */
Object.assign(TEXT.en, {
 w_title: 'Break a Leg', w_tag: 'Broadway, tonight. Steal a necklace in the middle of a live show.', w_note: 'A little over an hour, and tricky. You need both phones.',
 w_book: 'Stage door', w_name: 'Your name', w_as: 'You work here as', w_q: 'Security question: when something goes wrong, what does the other one of you always say?', w_qph: 'In their words', w_q2: 'Do not show it to them.', w_sign: 'Sign in', w_signed: 'Signed in. Look at the TV.',
 w_r_h: 'You see the top', w_r_h2: 'You see the bottom', w_r_how: 'Every rope ends at a letter. It goes on from there on the TV. Tap a number to pull that rope.', w_r_how2: 'Every rope starts at a number from the TV and ends at a piece of scenery.', w_r_ask: 'Pull up: {0}', w_r_n: 'Scene {0} of 3', w_r_tv: 'The middle of the ropes',
 w_flat: ['the moon', 'the forest', 'the ship', 'the tower', 'the sun', 'the cloud', 'the staircase', 'the piano'],
 w_d_h: 'Your half of the notes', w_d_how: 'Tap a thing, then a place. You are both dressing the same four stands.', w_d_go: 'Show Dot', w_d_tv: 'Dress the four stands', w_d_tv2: 'Stand 1 is on the left',
 w_c: { same: 'Whoever has {0} also has {1}.', diff: '{0} and {1} are on two different people.', next: '{0} is directly to the left of {1}.', left: '{0} is somewhere to the left of {1}.', end: '{0} is on stand 1 or stand 4.', not: '{0} is not on stand {1}.' },
 w_h_h: ['You are the front half', 'You are the back half'], w_h_tell: 'Tell {0}', w_h_none: 'nothing, wait', w_h_then: 'then', w_h_me: 'Your legs', w_h_m: ['Left', 'Right', 'Kick', 'Bow'], w_h_tv: 'On the fourth light', w_h_ready: 'Get into the horse', w_h_miss: '{0} of {1} steps', w_h_v: 'Verse {0} of 2',
 w_p_h: 'Your page has holes', w_p_h2: 'Your page is full of letters', w_p_how: 'Put your page on top of the other one, in your heads. The TV shows where the star has to point.', w_p_how2: 'Six letters show through the holes. Read them like a book: left to right, top to bottom.', w_p_ph: 'The password', w_p_go: 'Say the password', w_p_tv: 'The star points this way', w_p_n: 'Password {0} of 3',
 w_s_h: 'The safe', w_s_a: 'Only you learn how many signs are right, wherever they stand.', w_s_b: 'Only you learn how many signs are in the right place.', w_s_n: ['right signs', 'in place'], w_s_go: 'Turn the handle', w_s_left: 'Tries left: {0}', w_s_none: 'No tries yet.', w_s_log: 'Your notes', w_s_tv: 'Four different signs',
 w_l_say: 'Say this out loud. Loud!', w_l_ok: 'I have said it', w_l_wait: '{0} has the next line. Listen.', w_l_tv: 'A line for {0}', w_l_who: 'as remembered by {0}',
 w_k_h: 'The last stage direction', w_k_kiss: 'We kiss', w_k_bow: 'We bow', w_k_wait: 'You have decided. Now {0}.', w_k_tv: 'They kiss. Or they bow.', w_k_tv2: 'Decide without a word. But decide the same thing.',
 w_b_h: 'Take a bow', w_b_how: 'Pull yourself down with your finger, all the way, at the same time as {0}. Then stand up again.', w_b_tv: 'Both together, all the way down', w_b_n: 'Bow {0} of 3',
 w_o_h: 'The reviews', w_o_t: 'Time on stage', w_o_hi: 'Lines from the prompter', w_o_st: 'Starring', w_o_f: 'One night only', w_o_as: 'as', w_save: 'Save the programme',
 w_rv: { horse0: ['“The horse was flawless. Give it its own show.”', 'The Midtown Owl'], horse1: ['“The horse fell over {0}×. I cried every time.”', 'The Midtown Owl'], rope0: ['“Scenery moved like silk.”', 'The Curtain Weekly'], rope1: ['“I will never forget what they did to that tenor.”', 'The Curtain Weekly'], hint0: ['“Not one forgotten line all night.”', 'A lady in row F'], hint1: ['“The prompter deserves an award.”', 'A lady in row F'], kiss: ['“And that kiss! I dropped my ice cream.”', 'A gentleman, balcony'], bow: ['“They bowed like people who know each other’s knees.”', 'A gentleman, balcony'] },
});
Object.assign(TEXT.pl, {
 w_title: 'Połamania nóg', w_tag: 'Broadway, dziś wieczorem. Ukradnijcie naszyjnik w środku przedstawienia.', w_note: 'Trochę ponad godzinę i podchwytliwie. Potrzebne są oba telefony.',
 w_book: 'Wejście dla artystów', w_name: 'Twoje imię', w_as: 'Pracujesz tu jako', w_q: 'Pytanie kontrolne: co zawsze mówi to drugie z was, kiedy coś pójdzie nie tak?', w_qph: 'Dosłownie', w_q2: 'Nie pokazuj odpowiedzi.', w_sign: 'Wpisz mnie', w_signed: 'Wpisane. Patrz na telewizor.',
 w_r_h: 'Widzisz górę', w_r_h2: 'Widzisz dół', w_r_how: 'Każda lina kończy się przy literze. Dalej biegnie na telewizorze. Dotknij numeru, żeby pociągnąć za linę.', w_r_how2: 'Każda lina zaczyna się przy numerze z telewizora i kończy przy dekoracji.', w_r_ask: 'Do góry: {0}', w_r_n: 'Scena {0} z 3', w_r_tv: 'Środek lin',
 w_flat: ['księżyc', 'las', 'statek', 'wieża', 'słońce', 'chmura', 'schody', 'fortepian'],
 w_d_h: 'Twoja połowa notatek', w_d_how: 'Dotknij rzeczy, a potem miejsca. Ubieracie razem te same cztery stojaki.', w_d_go: 'Pokażcie Dot', w_d_tv: 'Ubierzcie cztery stojaki', w_d_tv2: 'Stojak 1 jest z lewej',
 w_c: { same: 'To ta sama osoba: {0} i {1}.', diff: 'To dwie różne osoby: {0} i {1}.', next: 'Tuż obok siebie, od lewej: {0}, {1}.', left: '{0}: stojak gdzieś na lewo od tego, na którym jest {1}.', end: '{0}: stojak 1 albo 4.', not: '{0}: na pewno nie stojak {1}.' },
 w_h_h: ['Jesteś przodem konia', 'Jesteś tyłem konia'], w_h_tell: 'Mów. Słucha {0}', w_h_none: 'nic, czekamy', w_h_then: 'potem', w_h_me: 'Twoje nogi', w_h_m: ['W lewo', 'W prawo', 'Wierzgaj', 'Ukłon'], w_h_tv: 'Przy czwartym światełku', w_h_ready: 'Wchodźcie do konia', w_h_miss: 'Kroki: {0} z {1}', w_h_v: 'Zwrotka {0} z 2',
 w_p_h: 'Twoja strona ma dziury', w_p_h2: 'Twoja strona jest pełna liter', w_p_how: 'Połóżcie tę stronę na tamtej, w wyobraźni. Telewizor pokazuje, w którą stronę ma być zwrócona gwiazdka.', w_p_how2: 'Przez dziury widać sześć liter. Czytaj je jak książkę: od lewej do prawej, od góry do dołu.', w_p_ph: 'Hasło', w_p_go: 'Podaj hasło', w_p_tv: 'Gwiazdka jest z tej strony', w_p_n: 'Hasło {0} z 3',
 w_s_h: 'Sejf', w_s_a: 'Tylko ty wiesz, ile znaków się zgadza, nieważne, gdzie stoją.', w_s_b: 'Tylko ty wiesz, ile znaków stoi na właściwym miejscu.', w_s_n: ['zgadza się', 'na miejscu'], w_s_go: 'Przekręć pokrętło', w_s_left: 'Zostało prób: {0}', w_s_none: 'Jeszcze żadnej próby.', w_s_log: 'Twoje notatki', w_s_tv: 'Cztery różne znaki',
 w_l_say: 'Powiedz to na głos. Głośno!', w_l_ok: 'Powiedziane', w_l_wait: 'Następną kwestię ma {0}. Słuchaj.', w_l_tv: 'Kwestia. Mówi {0}', w_l_who: 'tak to pamięta {0}',
 w_k_h: 'Ostatnia wskazówka', w_k_kiss: 'Całujemy się', w_k_bow: 'Kłaniamy się', w_k_wait: 'Wybrane. Teraz {0}.', w_k_tv: 'Całują się. Albo się kłaniają.', w_k_tv2: 'Zdecydujcie bez słowa. Ale tak samo.',
 w_b_h: 'Ukłon', w_b_how: 'Przeciągnij palcem w dół, do końca, w tej samej chwili co {0}. Potem się wyprostuj.', w_b_tv: 'Razem, do samej ziemi', w_b_n: 'Ukłon {0} z 3',
 w_o_h: 'Recenzje', w_o_t: 'Czas na scenie', w_o_hi: 'Podpowiedzi suflera', w_o_st: 'W rolach głównych', w_o_f: 'Tylko jeden wieczór', w_o_as: 'jako', w_save: 'Zapisz program',
 w_rv: { horse0: ['„Koń bezbłędny. Dajcie mu własne przedstawienie”.', 'Sowa z Manhattanu'], horse1: ['„Upadki konia: {0}. Płakałem za każdym razem”.', 'Sowa z Manhattanu'], rope0: ['„Dekoracje sunęły jak jedwab”.', 'Tygodnik Kurtyna'], rope1: ['„Nigdy nie zapomnę, co spotkało tego tenora”.', 'Tygodnik Kurtyna'], hint0: ['„Przez cały wieczór ani jednej zapomnianej kwestii”.', 'Pani z rzędu F'], hint1: ['„Nagroda należy się suflerowi”.', 'Pani z rzędu F'], kiss: ['„A ten pocałunek! Upuściłem lody”.', 'Pan z balkonu'], bow: ['„Kłaniali się jak ludzie, którzy znają swoje kolana”.', 'Pan z balkonu'] },
});
const H = (en, pl) => ({ en, pl });
const IT = [ // hats, coats, props
 [H('the top hat', 'cylinder'), H('the red wig', 'ruda peruka'), H('the crown', 'korona'), H('the sailor hat', 'marynarska czapka')],
 [H('the red uniform', 'czerwony mundur'), H('the blue cape', 'niebieska peleryna'), H('the gold jacket', 'złota marynarka'), H('the white tailcoat', 'biały frak')],
 [H('the umbrella', 'parasol'), H('the rose', 'róża'), H('the sword', 'miecz'), H('the trumpet', 'trąbka')]];
const D = DATA.stage = { as: [H('second tree', 'drugie drzewo'), H('wig whisperer', 'zaklinacz peruk'), H('fog technician', 'operator mgły'), H('emergency tap dancer', 'awaryjny stepujący'), H('third sailor', 'trzeci marynarz'), H('glitter supervisor', 'nadzór brokatu')],
 words: { en: 'ACTORS ENCORE BALLET LIGHTS TICKET VELVET POSTER COMEDY VIOLIN MAKEUP SINGER DANCER SCRIPT PROMPT MIRROR SEQUIN TROUPE CHORUS MELODY PUPPET WIZARD AUTHOR GUITAR COSTAR'.split(' '), pl: 'BALKON SUFLER TANIEC PERUKA BILETY FOTELE KWIATY MUZYKA PARTER REFREN PLAKAT LUSTRO DRAMAT WIERSZ KULISY AFISZE ORGANY SOPRAN BALETY KORONA MASECZ ANTENA GITARA KABINA'.split(' ').filter(w => w !== 'MASECZ') }, items: IT };
Object.assign(DATA.hints, {
 w_ropes: H(['Start from the scenery Dot wants. Follow its rope upwards, and say the number where it leaves your phone.', 'Then find that number at the bottom of the TV and follow the rope up to a letter. Use a finger, it helps.', 'The one with the top now follows that letter up to a number, and pulls.'], ['Zacznijcie od dekoracji, której chce Dot. Idźcie po jej linie do góry i powiedzcie numer, przy którym znika z telefonu.', 'Potem znajdźcie ten numer na dole telewizora i idźcie po linie w górę, do litery. Palcem jest łatwiej.', 'Osoba, która widzi górę, idzie od tej litery do numeru i ciągnie.']),
 w_dress: H(['Read all the notes out loud first. The ones about two things on the same person are the strongest.', 'Look for a thing with only one place left: “not on stand 2”, “to the left of”, “at the end” together often leave just one.', 'When you are stuck, assume that one thing is on stand 1 and see whether any note breaks.'], ['Najpierw przeczytajcie na głos wszystkie notatki. Najmocniejsze są te o dwóch rzeczach u tej samej osoby.', 'Szukajcie rzeczy, dla której zostało tylko jedno miejsce: „nie stojak 2”, „na lewo od” i „1 albo 4” razem często zostawiają jedno.', 'Gdy utkniecie, załóżcie, że jakaś rzecz jest na stojaku 1, i sprawdźcie, czy któraś notatka przestaje pasować.']),
 w_horse: H(['Say only one word per step, and say it early: “kick!” “left!” Your phone shows three steps ahead.', 'Press on the fourth light, not when you hear the word. A little early is fine, late is not.', 'You do not need every step. The horse only falls over when too many go wrong.'], ['Jedno słowo na krok, i to wcześnie: „wierzgaj!”, „lewo!”. Telefon pokazuje trzy kroki do przodu.', 'Naciskajcie przy czwartym światełku, a nie wtedy, gdy słyszycie słowo. Trochę za wcześnie jest w porządku, za późno nie.', 'Nie trzeba trafić każdego kroku. Koń przewraca się dopiero wtedy, gdy za dużo pójdzie źle.']),
 w_prog: H(['Give the holes addresses: count rows from the top and columns from the left.', 'If the star does not point up, turn the page with the holes first. You can really turn the phone.', 'Turn first, count afterwards. Then read out all six addresses in reading order, row by row.'], ['Nadajcie dziurom adresy: liczcie rzędy od góry, a kolumny od lewej.', 'Jeśli gwiazdka nie jest u góry, najpierw obróćcie stronę z dziurami. Można naprawdę obrócić telefon.', 'Najpierw obracajcie, potem liczcie. A potem podajcie sześć adresów w kolejności czytania, rząd po rzędzie.']),
 w_safe: H(['Say both numbers out loud after every try, and say which one is which.', 'Change only one or two signs at a time. Then you know what made the number change.', 'If only three signs are right, one of yours is wrong, and one of the two you left out belongs in.'], ['Po każdej próbie mówcie na głos obie liczby i która jest która.', 'Zmieniajcie jeden albo dwa znaki naraz. Wtedy wiadomo, od czego zmieniła się liczba.', 'Jeśli zgadzają się tylko trzy znaki, jeden z waszych jest zły, a jeden z dwóch pominiętych powinien wejść.']),
});

/* ====================================================================== pictures ====================================================================== */
const sp = (cls, k, cols, rows) => `<i class="${cls}" style="background-position:${k % cols * 100 / (cols - 1)}% ${(k / cols | 0) * 100 / (rows - 1)}%"></i>`;
const flat = k => sp('wfl', k, 4, 2), item = (a, k) => sp('wit', a * 4 + k, 4, 3), sym = k => sp('wsy', k, 3, 2);
const ROM = ['1', '2', '3', '4', '5', '6', '7'], LET = 'ABCDEFG';
// ropes that swap places on their way down; every level is one permutation
const comp = lv => range(lv[0].length).map(i => lv.reduce((x, p) => p[x], i));
function level(n) { for (;;) { const p = shuffle(range(n)); if (p.every((x, i) => Math.abs(x - i) <= (n > 5 ? 3 : 2)) && p.filter((x, i) => x !== i).length >= n - 1) return p; } }
const tangle = (lv, h, hot) => {
 const n = lv[0].length, X = i => (i + .5) / n * 100, dy = h / lv.length, at = range(n).map(i => i); let o = '', J = '';
 lv.forEach((p, l) => { const y = l * dy, s = shuffleBy(range(n), l * 7 + n); for (const i of s) { const a = X(at[i]), b = X(p[at[i]]), d = `M${a.toFixed(2)} ${y.toFixed(2)}C${a.toFixed(2)} ${(y + dy * .5).toFixed(2)} ${b.toFixed(2)} ${(y + dy * .5).toFixed(2)} ${b.toFixed(2)} ${(y + dy).toFixed(2)}`; o += `<path d="${d}" stroke="#0a1020" stroke-width="3.5"/><path d="${d}" stroke="${hot === i ? '#ffd257' : '#cda66b'}" stroke-width="1.8"/><path d="${d}" stroke="#7d5a2e" stroke-width="1.8" stroke-dasharray=".5 1.7" opacity=".6"/>`; } range(n).forEach(i => { at[i] = p[at[i]]; const x = X(at[i]); if (l < lv.length - 1) J += `<path d="M${x} ${(y + dy - 1.2).toFixed(2)}v2.4" stroke="${hot === i ? '#ffd257' : '#cda66b'}" stroke-width="1.8"/>`; }); });
 return `<svg class="wtan" viewBox="0 0 100 ${h}" fill="none">${o}${J}</svg>`;
};
const shuffleBy = (a, s) => a.map((x, i) => [Math.sin(s * 99.1 + i * 7.7), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

/* ====================================================================== puzzles ====================================================================== */
function ropes(r) { const n = [5, 6, 7][r], mk = k => range(k).map(() => level(n)), top = mk(2), mid = mk(r ? 3 : 2), bot = mk(2), sc = shuffle(range(8)).slice(0, n), A = comp(top), B = comp(mid), C = comp(bot), of = range(n).map(i => sc[C[B[A[i]]]]); return { n, top, mid, bot, sc, of, tg: shuffle(sc).slice(0, r ? 2 : 1) }; }
const PERM = (() => { const o = [], f = (a, l) => (l.length ? l.forEach((x, i) => f([...a, x], l.filter((_, j) => j !== i))) : o.push(a)); f([], [0, 1, 2, 3]); return o; })();
// a clue is [kind, [attr, item], [attr, item] or stand]; w[attr][item] = stand
const holds = (w, [k, a, b]) => { const x = w[a[0]][a[1]]; if (k === 'end') return x === 0 || x === 3; if (k === 'not') return x !== b; const y = w[b[0]][b[1]]; return k === 'same' ? x === y : k === 'diff' ? x !== y : k === 'next' ? x + 1 === y : x < y; };
const WORLDS = PERM.flatMap(a => PERM.flatMap(b => PERM.map(c => [a, b, c])));
function dress() {
 for (;;) {
  const w = WORLDS[rnd(WORLDS.length)], th = range(12).map(k => [k / 4 | 0, k % 4]), all = [];
  for (const a of th) { if (holds(w, ['end', a])) all.push(['end', a]); range(4).forEach(s => { if (w[a[0]][a[1]] !== s) all.push(['not', a, s]); }); for (const b of th) { if (a === b) continue; for (const k of ['same', 'diff', 'next', 'left']) { if ((k === 'same' || k === 'diff') && (a[0] >= b[0])) continue; if (holds(w, [k, a, b])) all.push([k, a, b]); } } }
  const cap = { same: 3, diff: 2, next: 2, left: 2, end: 1, not: 2 }, n = {}, cl = []; let left = WORLDS; const pool = ['same', 'next', 'left', 'diff', 'end', 'not'].flatMap(k => shuffle(all.filter(c => c[0] === k)).slice(0, 10)), q = shuffle(pool);
  for (const c of q) { if ((n[c[0]] || 0) >= cap[c[0]]) continue; const l = left.filter(x => holds(x, c)); if (l.length === left.length) continue; left = l; cl.push(c); n[c[0]] = (n[c[0]] || 0) + 1; if (l.length === 1) break; }
  if (left.length !== 1) continue; for (const c of shuffle(cl)) { const r = cl.filter(x => x !== c); if (WORLDS.filter(x => r.every(y => holds(x, y))).length === 1) cl.splice(cl.indexOf(c), 1); }
  if (cl.length < 7 || cl.length > 8 || cl.filter(c => c[0] === 'same').length < 1) continue; const by = [[], []]; shuffle(cl).forEach((c, i) => by[i % 2].push(c)); if (by.some(b => WORLDS.filter(x => b.every(y => holds(x, y))).length < 12)) continue; return { w, cl, by };
 }
}
const M = 6, turn = i => { const x = i % M, y = i / M | 0; return x * M + (M - 1 - y); }, turned = (h, k) => { h = h.slice(); for (let i = 0; i < k; i++) h = h.map(turn); return h.sort((a, b) => a - b); };
function page(lang, k, used) {
 const orb = range(9).map(o => { const x = o % 3, y = o / 3 | 0; let i = y * M + x; const l = []; for (let q = 0; q < 4; q++) { l.push(i); i = turn(i); } return l; }), holes = shuffle(orb).slice(0, 6).map(l => l[rnd(4)]).sort((a, b) => a - b), ws = shuffle(D.words[lang].filter(w => !used.includes(w))).slice(0, 4), g = range(36).map(() => 'AEIOKLMNPRSTWZ'[rnd(14)]);
 range(4).forEach(q => turned(holes, q).forEach((c, i) => { g[c] = ws[q][i]; })); return { holes, k, page: g, word: ws[k] };
}
const judge = (code, g) => ({ s: g.filter(x => code.includes(x)).length, p: g.filter((x, i) => code[i] === x).length });
// one entry per bar: what the front and the back have to do (null = nothing)
function dance(v) { const n = v ? 12 : 6, o = []; let last = [-1, -1]; for (let i = 0; i < n; i++) { const both = v ? i % 3 === 2 : i >= 4, m = [null, null]; [0, 1].forEach(h => { if (both || i % 2 === h) { let x; do x = rnd(4); while (x === last[h]); last[h] = m[h] = x; } }); o.push(m); } return o; }

/* ====================================================================== the TV ====================================================================== */
const prog = () => `<div class="tprog v">${ORDER.map(c => `<i class="${G().stamps.includes(c) ? 'on' : ''}"></i>`).join('')}</div>`;
const note = (h, p, c) => `<div class="tnote ${c || ''}"><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</div>`;
const alive = () => { const r = TV.run; return () => r === TV.run; };
const oops = (k, lines) => { const x = G().x; x[k] = (x[k] || 0) + 1; Snd.fx('laugh', .8); K.react(x[k], lines); };
const win = async (ch, line, after) => { K.done(ch); G().st = 'won'; Snd.fx('clap', .8); sync(); const a = alive(); await wait(1700); if (!a()) return; if (line && !(await say(line))) return; if (after) return after(); go(ORDER[ORDER.indexOf(ch) + 1] || 'w_out'); };
const CH = {};
CH.w_door = {
 async enter() {
  const g = G(), al = alive(); g.st = 'film'; Snd.music('w_theme'); Snd.amb('w_amb'); Snd.preload(['good', 'bad', 'paper', 'laugh', 'clap']); setBg('w_cover', false, true);
  await Promise.all([film('w_intro', true), say('w_in1', 'w_in2')]); if (!al()) return; g.busy = 1; K.el.sub.hidden = true; sync(); await veil(true); if (!al()) return; filmOff(); setBg('w_alley', true); K.el.veil.classList.remove('on'); if (!(await say('w_dr1'))) return; g.st = 'book'; g.c = { done: [0, 0] }; g.x.as = [0, 0]; g.x.say = ['', '']; this.draw(); sync();
 },
 draw() { const c = G().c; hud(`<div class="wlist"><h2>${t('w_book')}</h2>${[0, 1].map(i => `<p class="${c.done[i] ? 'on' : ''}">${c.done[i] ? `<b>${esc(nm(i))}</b><span>${tx(D.as[G().x.as[i]])}</span>` : `<b>…</b><span>${t('ci_writing')}</span>`}</p>`).join('')}</div>`); },
 view(i) { const g = G(); return g.st === 'book' ? { done: !!g.c.done[i] } : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'book' || g.busy || a.k !== 'wbook' || c.done[i]) return; const n = String(a.name || '').trim().slice(0, 14), s = String(a.say || '').trim().replace(/\s+/g, ' ').slice(0, 60); if (!n || s.length < 2 || !(a.as >= 0 && a.as < D.as.length)) return;
  g.p[i].name = n; g.x.as[i] = +a.as; g.x.say[i] = s; c.done[i] = 1; Snd.fx('paper'); this.draw(); sync(); if (!ok2(c.done)) return; if (nm(0).toLowerCase() === nm(1).toLowerCase()) g.p[1].name += ' 2'; const al = alive(); g.st = 'x'; sync(); await wait(2200); if (!al()) return; if (await say('w_dr2')) go('w_ropes');
 },
};
CH.w_ropes = {
 async enter() { Snd.music('w_think'); Snd.amb('w_amb'); Snd.preload(['rope', 'crash', 'laugh', 'clap']); setBg('w_fly', true); hud(prog()); G().st = 'intro'; if (await say('w_rp1')) this.round(0); },
 round(r) { const g = G(); g.st = 'play'; g.c = { r, ...ropes(r), k: 0, up: [], hot: null, u: (g.c.u || 0) + 1 }; this.draw(); sync(); },
 draw() { const c = G().c, T = c.tg[c.k]; hud(prog() + `<div class="wrope"><div class="ends">${range(c.n).map(i => `<b>${LET[i]}</b>`).join('')}</div>${tangle(c.mid, 45, c.hot)}<div class="ends">${range(c.n).map(i => `<b>${ROM[i]}</b>`).join('')}</div></div><div class="wask">${T == null ? '' : flat(T)}<h2>${T == null ? '✓' : t('w_r_ask', t('w_flat')[T])}</h2><p>${t('w_r_n', c.r + 1)}</p></div>`); },
 hint: () => (G().st === 'play' ? 'w_ropes' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'play' ? { top: c.r % 2 === i, n: c.n, lv: c.r % 2 === i ? c.top : c.bot, sc: c.r % 2 === i ? null : c.sc, tg: c.tg[c.k], up: c.up, u: c.u } : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'play' || g.busy || a.k !== 'pull' || c.r % 2 !== i || a.u !== c.u) return; const v = +a.v, s = c.of[v]; if (s == null || c.up.includes(s)) return; c.u++; Snd.fx('rope'); const al = alive();
  c.hot = comp(c.top)[v]; g.st = 'x'; this.draw(); sync(); await wait(1000); if (!al()) return; this.fly(s, s === c.tg[c.k]); if (s !== c.tg[c.k]) { Snd.fx('crash', .6); await wait(700); if (!al()) return; oops('rp', ['w_rpbad', 'w_rpbad2']); await wait(900); if (!al()) return; c.hot = null; g.st = 'play'; this.draw(); return sync(); }
  Snd.fx('good'); c.up.push(s); await wait(1700); if (!al()) return; c.k++; c.hot = null; if (c.k < c.tg.length) { g.st = 'play'; this.draw(); return sync(); } this.next();
 },
 fly(s, ok) { put(`<div class="wflat ${ok ? 'up' : 'down'}">${flat(s)}</div>`); },
 next() { const r = G().c.r; put(''); r < 2 ? this.round(r + 1) : win('w_ropes', 'w_rpwin'); }, solve() { this.next(); },
};
CH.w_dress = {
 async enter() { Snd.music('w_think'); Snd.amb('w_amb'); setBg('w_dress'); hud(prog()); const g = G(); g.st = 'intro'; if (!(await say('w_ds1'))) return; g.st = 'play'; g.c = { ...dress(), p: [[null, null, null, null], [null, null, null, null], [null, null, null, null]], u: 0 }; this.draw(); sync(); },
 draw() { const c = G().c; put(`<div class="wst">${range(4).map(s => `<div>${[0, 1, 2].map(a => (c.p[a][s] == null ? '<i class="wno"></i>' : item(a, c.p[a][s]))).join('')}<b>${s + 1}</b></div>`).join('')}</div>`); hud(prog() + (g => (g ? '' : `<div class="tip low">${t('w_d_tv')}. ${t('w_d_tv2')}.</div>`))(G().st !== 'play')); },
 hint: () => (G().st === 'play' ? 'w_dress' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'play' ? { cl: c.by[i], p: c.p, u: c.u } : {}; },
 act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'play' || g.busy) return;
  if (a.k === 'dress') { const r = +a.a, v = a.v == null ? null : +a.v, s = +a.s; if (!(r >= 0 && r < 3 && s >= 0 && s < 4) || (v != null && !(v >= 0 && v < 4))) return; const at = v == null ? -1 : c.p[r].indexOf(v), old = c.p[r][s]; if (at >= 0) c.p[r][at] = old; c.p[r][s] = v; Snd.fx('paper', .4); this.draw(); return sync(); }
  if (a.k === 'show' && c.p.every(r => r.every(x => x != null))) { c.u++; const w = c.p.map(r => range(4).map(v => r.indexOf(v))); if (c.cl.every(x => holds(w, x))) return this.good(); sync(); oops('ds', ['w_dsbad', 'w_dsbad2']); }
 },
 good() { Snd.fx('good'); win('w_dress', 'w_dswin'); }, solve() { const c = G().c; c.p = c.w.map(r => range(4).map(s => r.indexOf(s))); this.draw(); this.good(); },
};
// the dance: one bar is four beats; steps are due on the fourth
const BEAT = 60 / 98.39, PHASE = .395;
CH.w_horse = {
 async enter() { Snd.music('w_theme'); Snd.amb('w_amb'); Snd.preload(['hoof', 'laugh', 'clap', 'crash']); setBg('w_stage', true); hud(prog()); put(this.pic()); const g = G(); g.st = 'intro'; g.c = { v: 0, n: 0, seq: dance(0), ok: 0, u: 0 }; this.x(); if (await say('w_hr1', 'w_hr2')) this.verse(0); },
 pic: () => '<div class="whorse"><div class="hb"><img src="img/w_horse.webp" alt=""></div><div class="hf"><img src="img/w_horse.webp" alt=""></div></div>',
 x() { const g = G(), c = g.c, p = c.v ? .34 + .66 * c.n / 12 : .34 * c.n / 6, e = K.el.scene.querySelector('.whorse'); if (e) e.style.left = 4 + p * 58 + 'em'; },
 async verse(v) { const g = G(), al = alive(); g.st = 'play'; g.c = { v, n: 0, seq: dance(v), ok: 0, miss: 0, u: (g.c.u || 0) + 1 }; this.q = null; this.draw(); this.x(); sync(); Snd.music(null); await wait(500); if (!al()) return; Snd.music('w_horse'); this.q = { t0: performance.now(), tap: [null, null], b: -1, pzt: 0 }; },
 draw() { const c = G().c; hud(prog() + `<div class="wlights">${range(4).map(() => '<i></i>').join('')}</div><div class="wcount"><b>${t('w_h_v', c.v + 1)}</b><span>${t('w_h_miss', c.n, c.seq.length)}</span></div><div class="tip low">${t('w_h_tv')}</div>`); },
 hint: () => (G().st === 'play' ? 'w_horse' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'play' ? { i, nx: range(3).map(k => (c.seq[c.n + k] ? c.seq[c.n + k][other(i)] : -1)), n: c.n, v: c.v, u: c.u } : {}; },
 act(i, a) { const g = G(); if (g.st !== 'play' || g.busy || a.k !== 'hoof' || !this.q || !(a.v >= 0 && a.v < 4)) return; this.q.tap[i] = +a.v; Snd.fx('hoof', .7); },
 beat() { const q = this.q, m = Snd.mtime; if (m != null) { q.m = 1; return (m - PHASE) / BEAT; } return q.m ? q.b : q.b + .05 / BEAT; },
 tick() {
  const g = G(), q = this.q, c = g.c; if (g.st !== 'play' || g.busy || !q) return; const b = q.b = Math.max(q.b, this.beat()), len = c.v ? 4 : 8, at = 8 + len * c.n + len - 1, k = b - (at - 3); K.el.hud.querySelectorAll('.wlights i').forEach((e, n) => e.classList.toggle('on', b >= 0 && k >= n && k < 4.4));
  if (b < at - 1.7) { q.tap = [null, null]; return; } if (b < at + .95) return;
  const s = c.seq[c.n], r = [0, 1].map(i => (s[i] == null ? null : q.tap[i] === s[i])); q.tap = [null, null]; r.forEach((ok, i) => { if (ok == null) return; if (ok) c.ok++; else c.miss++; this.move(i, ok ? s[i] : 9); }); if (r.includes(false) && Math.random() < .6) Snd.fx('laugh', .5); c.n++; this.x(); this.draw(); if (c.n < c.seq.length) return sync();
  this.q = null; const max = (c.v ? 5 : 3) + (g.x.hf || 0); if (c.miss > max) return this.fall(); this.over();
 },
 move(i, m) { const e = K.el.scene.querySelector(i ? '.hb' : '.hf'); if (!e) return; e.className = i ? 'hb' : 'hf'; void e.offsetWidth; e.classList.add('m' + m); },
 async fall() { const g = G(), al = alive(); g.st = 'x'; sync(); g.x.hf = (g.x.hf || 0) + 1; Snd.fx('crash'); const e = K.el.scene.querySelector('.whorse'); e.classList.add('flop'); Snd.fx('laugh'); await wait(1900); if (!al()) return; if (g.x.hf < 4 && !(await say('w_hrbad'))) return; e.classList.remove('flop'); await wait(500); if (al()) this.verse(g.c.v); },
 async over() { const g = G(), al = alive(); if (g.c.v) { Snd.music('w_theme'); return win('w_horse', 'w_hrwin'); } g.st = 'x'; sync(); Snd.fx('clap'); await wait(1400); if (!al()) return; if (await say('w_hrq1')) this.verse(1); },
 solve() { this.q = null; const g = G(); if (g.c.v) { g.c.n = 12; this.x(); } this.over(); },
};
CH.w_prog = {
 async enter() { Snd.music('w_think'); Snd.amb('w_amb'); setBg('w_desk'); hud(prog()); const g = G(); g.st = 'intro'; if (!(await say('w_pr1'))) return; const q = shuffle([1, 3]); this.ks = [0, q[0], shuffle([2, q[1]])[0]]; g.x.wk = this.ks; g.x.wu = []; this.round(0); },
 round(r) { const g = G(), p = page(g.lang, g.x.wk[r], g.x.wu); g.x.wu.push(p.word); g.st = 'play'; g.c = { r, ...p, bad: 0, u: (g.c.u || 0) + 1 }; this.draw(); sync(); },
 draw(w) { const c = G().c; hud(prog() + `<div class="wturn"><div class="k${c.k}"><i>★</i></div><section><h2>${t('w_p_tv')}</h2><p>${t('w_p_n', c.r + 1)}</p>${w ? `<b>${w}</b>` : ''}</section></div>`); },
 hint: () => (G().st === 'play' ? 'w_prog' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'play' ? (c.r % 2 === i ? { h: c.holes, k: c.k, u: c.u } : { p: c.page, k: c.k, u: c.u, bad: c.bad }) : {}; },
 act(i, a) { const g = G(), c = g.c; if (g.st !== 'play' || g.busy || a.k !== 'pass' || c.r % 2 === i || a.u !== c.u) return; const w = String(a.w || '').toUpperCase().replace(/[^A-Z]/g, ''); if (w.length < 2) return; if (w === c.word) return this.good(); c.bad++; sync(); oops('pr', ['w_prbad']); },
 async good() { const g = G(), al = alive(), c = g.c; g.st = 'won'; Snd.fx('good'); this.draw(c.word); sync(); await wait(2200); if (!al()) return; c.r < 2 ? this.round(c.r + 1) : win('w_prog', 'w_prwin'); },
 solve() { this.good(); },
};
CH.w_safe = {
 async enter() { Snd.music('w_theme'); Snd.amb('w_amb'); Snd.preload(['dial', 'vault']); setBg('w_room', true); hud(prog()); const g = G(); g.st = 'intro'; if (!(await say('w_sf1'))) return; Snd.music('w_think'); if (!(await say('w_sf2'))) return; g.st = 'play'; g.c = { code: shuffle(range(6)).slice(0, 4), g: [null, null, null, null], log: [], left: 8, u: 0 }; this.draw(); sync(); },
 draw() { const c = G().c, row = (g, k) => `<p class="${k || ''}">${g.map(x => (x == null ? '<i class="wsy no"></i>' : sym(x))).join('')}</p>`; hud(prog() + `<div class="wsafe"><h2>${t('w_s_tv')}</h2>${row(c.g, 'now')}<small>${t('w_s_left', c.left)}</small></div><div class="wlog">${c.log.slice(-8).map(x => row(x.g)).join('')}</div>`); },
 hint: () => (G().st === 'play' ? 'w_safe' : null),
 view(i) { const g = G(), c = g.c; return g.st === 'play' ? { i, g: c.g, log: c.log.map(x => [x.g, i ? x.p : x.s]), left: c.left, u: c.u } : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'play' || g.busy) return;
  if (a.k === 'sym') { const v = a.v == null ? null : +a.v, s = +a.s; if (!(s >= 0 && s < 4) || (v != null && !(v >= 0 && v < 6))) return; const at = v == null ? -1 : c.g.indexOf(v); if (at >= 0) c.g[at] = c.g[s]; c.g[s] = v; Snd.fx('scale', .4); this.draw(); return sync(); }
  if (a.k !== 'dial' || a.u !== c.u || c.g.some(x => x == null)) return; const al = alive(), r = judge(c.code, c.g); c.u++; c.left--; g.st = 'x'; Snd.fx('dial'); sync(); await wait(1300); if (!al()) return; if (r.p === 4) return this.good(); c.log.push({ g: c.g.slice(), ...r }); g.st = 'play';
  if (!c.left) { g.st = 'x'; this.draw(); sync(); Snd.fx('laugh', .8); Snd.fx('clang', .7); await wait(900); if (!al()) return; g.x.sf = (g.x.sf || 0) + 1; if (g.x.sf < 3 && !(await say('w_sfbad'))) return; c.left = 8; g.st = 'play'; } this.draw(); sync(); if (c.log.length === 4) quip('w_sfq');
 },
 async good() { const g = G(), al = alive(); g.st = 'won'; K.done('w_safe'); Snd.fx('vault'); this.draw(); sync(); await wait(1500); if (!al()) return; Snd.music(null); if (await say('w_sfwin')) go('w_stage'); },
 solve() { const c = G().c; c.g = c.code.slice(); this.good(); },
};
const man = (i, b) => `<svg viewBox="0 0 120 200" class="wman"><path d="M42 118h36l6 78H64l-4-52-4 52H36z"/><g class="to" style="transform:rotate(${b * 82}deg)"><path d="M40 122q-8-46 6-68h28q14 22 6 68z"/><path d="M42 60q-16 24-14 50l8 1q2-26 14-40zM78 60q16 24 14 50l-8 1q-2-26-14-40z"/><circle cx="60" cy="36" r="17"/>${i ? '<circle cx="60" cy="15" r="9"/>' : ''}</g></svg>`;
CH.w_stage = {
 async enter() {
  const g = G(), al = alive(); Snd.music(null); Snd.amb(null); Snd.preload(['ovation', 'laugh']); setBg('w_room', false, true); g.st = 'film'; g.busy = 1; sync(); await film('w_open', true); if (!al()) return; g.busy = 0; setBg('last_w_open', false, true); await wait(700); if (!al()) return; filmOff(); Snd.fx('ovation', .55); this.two(); await wait(1700); if (!al()) return;
  if (!(await say('w_op1', 'w_op2', 'w_op3'))) return; Snd.music('w_theme'); this.line(0);
 },
 two() { put(`<div class="wtwo">${[0, 1].map(i => man(i, 0)).join('')}</div>`); },
 line(n) { const g = G(); g.st = 'line'; g.c = { n }; hud(note(t('w_l_tv', esc(nm(n))), '')); sync(); },
 hint: () => null,
 view(i) { const g = G(), c = g.c; return g.st === 'line' ? { on: c.n === i, s: c.n === i ? (g.x.say || ['', ''])[other(i)] : '' } : g.st === 'kiss' ? { v: c.v[i] } : g.st === 'bow' ? { n: c.n, u: c.n } : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.busy) return;
  if (g.st === 'line' && a.k === 'said' && c.n === i) { const al = alive(); g.st = 'x'; sync(); hud(`<div class="wquote"><p>“${esc((g.x.say || ['', ''])[other(i)])}”</p><b>${esc(nm(i))}</b><small>${t('w_l_who', esc(nm(other(i))))}</small></div>`); Snd.fx('laugh', 1.3); await wait(1500); if (!al()) return; Snd.fx('ovation', .35); await wait(4200); if (!al()) return; if (c.n === 0) return this.line(1); if (await say('w_li1', 'w_ki1')) this.kiss(); }
  if (g.st === 'kiss' && a.k === 'kiss' && c.v[i] == null) { c.v[i] = a.v ? 1 : 0; sync(); if (!full(c.v)) return; const al = alive(); g.st = 'x'; sync(); await wait(700); if (!al()) return; if (c.v[0] !== c.v[1]) { Snd.fx('laugh'); await wait(1200); if (!al()) return; if (await say('w_kibad')) this.kiss(); return; } g.x.ki = c.v[0]; Snd.fx('ovation', .7); hud(`<div class="wbig">${c.v[0] ? '♥' : '★'}</div>`); await wait(6000); if (!al()) return; hud(''); if (await say('w_kiwin', 'w_bo1')) this.bow(); }
 },
 kiss() { const g = G(); g.st = 'kiss'; g.c = { v: [null, null] }; hud(note(t('w_k_tv'), t('w_k_tv2'))); sync(); },
 bow() { const g = G(); g.st = 'bow'; g.c = { n: 0 }; this.b = [0, 0]; this.dn = 0; K.clearLive(); this.two(); hud(`<div class="wcount"><b>${t('w_b_n', 1)}</b></div><div class="tip top">${t('w_b_tv')}</div>`); sync(); },
 live(i, l) { if (G().st !== 'bow' || l.b == null || !this.b) return; this.b[i] = clamp(+l.b || 0, 0, 1); const e = K.el.scene.querySelectorAll('.wman .to')[i]; if (e) e.style.transform = `rotate(${this.b[i] * 82}deg)`; },
 tick(dt) { const g = G(), b = this.b; if (g.st !== 'bow' || g.busy || !b) return; if (!this.dn) { this.h = b[0] > .85 && b[1] > .85 ? (this.h || 0) + dt : 0; if (this.h > .45) { this.dn = 1; this.h = 0; g.c.n++; Snd.fx('ovation', .5 + g.c.n * .15); if (g.c.n >= 3) return this.dark(); const e = K.el.hud.querySelector('.wcount b'); if (e) e.textContent = t('w_b_n', g.c.n + 1); sync(); } } else if (b[0] < .3 && b[1] < .3) this.dn = 0; },
 async dark() {
  const g = G(), al = alive(); g.st = 'x'; sync(); await wait(3600); if (!al()) return; K.done('w_stage'); hud(''); K.el.veil.classList.add('on'); Snd.music(null); Snd.fx('dark'); await wait(1500); if (!al()) return; if (!(await say('w_tw1'))) return; await wait(700); if (!al()) return; put(''); setBg('w_dawn', false, true); await wait(200); if (!al()) return;
  Snd.music('w_end', false); g.busy = 1; sync(); K.el.veil.classList.remove('on'); await Promise.all([film('w_dawn', true), say('w_tw2')]); if (!al()) return; if (await say('w_tw3')) go('w_out');
 },
};
CH.w_out = {
 async enter() {
  const g = G(), al = alive(), x = g.x; K.saveOff(); Snd.amb(null); Snd.music('w_end', false); if (!g.when) g.when = Date.now(); setBg('last_w_dawn', false, true); const m = Math.round(g.ms / 60000), R = t('w_rv'), rv = [x.hf ? [R.horse1[0].replace('{0}', x.hf), R.horse1[1]] : R.horse0, x.rp ? R.rope1 : R.rope0, x.ki ? R.kiss : R.bow, g.n.hints ? R.hint1 : R.hint0]; g.st = 'page'; g.c = { m, h: g.n.hints, when: g.when }; sync();
  hud(`<div class="page wpage"><h1>${t('w_o_h')}</h1>${rv.map(r => `<blockquote><p>${r[0]}</p><cite>${r[1]}</cite></blockquote>`).join('')}<dl><dt>${t('w_o_t')}</dt><dd>${m} min</dd><dt>${t('w_o_hi')}</dt><dd>${g.n.hints}</dd></dl></div>`); await wait(3500); if (al()) quip('w_end');
 },
 view() { const g = G(); return g.st === 'page' ? { ...g.c, names: [nm(0), nm(1)], as: g.x.as || [0, 0], say: g.x.say || ['', ''] } : {}; }, act(i, a) { if (a.k === 'again') K.again(); },
};
TV.add({ id: 'stage', title: 'w_title', tag: 'w_tag', note: 'w_note', bg: 'w_cover', mark: '★ ★ ★', first: 'w_door', line: 'w_in1', order: ORDER, quips: ['w_h1', 'w_h2'], solo: 0, music: 'w_theme', amb: 'w_amb' }, CH);
Object.assign(TV.face, { d: 'w_dot', v: 'w_viv' });
Object.assign(TV.vo, { w_door: 'w_in w_dr', w_ropes: 'w_rp', w_dress: 'w_ds', w_horse: 'w_hr', w_prog: 'w_pr', w_safe: 'w_sf', w_stage: 'w_op w_li w_ki w_bo w_tw', w_out: 'w_end' });
Object.assign(Scene.NIGHTS, { w_door: ['w_alley', 'w_dot'], w_ropes: ['w_fly', 'w_flats'], w_dress: ['w_dress', 'w_items'], w_horse: ['w_stage', 'w_horse'], w_prog: ['w_desk'], w_safe: ['w_room', 'w_syms', 'w_viv'], w_stage: ['last_w_open', 'w_dawn'], w_out: ['last_w_dawn'] });
K.idle('stage', ['w_id1', 'w_id2'], ['w_horse']);
DATA.stageTest = { ropes, comp, dress, holds, WORLDS, page, turned, judge, dance, D };

/* ====================================================================== the phones ====================================================================== */
const Q = Phone.kit, { $, $$, big, btn, act, live, L, C, ot, buzz } = Q, p = Q.t, ptx = Q.tx;
let nameV = [], sayV = [], as = [];
const clue = ([k, a, b]) => { const w = x => ptx(IT[x[0]][x[1]]), s = p('w_c')[k].replace('{0}', w(a)).replace('{1}', Array.isArray(b) ? w(b) : b + 1); return `<li><span>${item(...a)}${Array.isArray(b) ? item(...b) : ''}</span><p>${s[0].toUpperCase() + s.slice(1)}</p></li>`; };
const ARW = ['⬅', '➡', '⚡', '⤵'];
const SCR = {
 wbook: { cls: 'scroll', k: c => c.done, h: c => (c.done ? big(p('w_signed')) : `<div class="cardf"><h1>${p('w_book')}</h1><label>${p('w_name')}<input name="wn" maxlength="14" autocomplete="off" value="${esc(nameV[Q.me()] || (Q.v.p[Q.me()] || {}).n || '')}"></label><fieldset><legend>${p('w_as')}</legend>${D.as.map((a, i) => `<button data-a="w-as" data-v="${i}" aria-pressed="${as[Q.me()] === i}">${ptx(a)}</button>`).join('')}</fieldset><label>${p('w_q')}<input name="ws" maxlength="60" autocomplete="off" placeholder="${p('w_qph')}" value="${esc(sayV[Q.me()] || '')}"></label><p class="small">${p('w_q2')}</p>${btn('w-sign', p('w_sign'), 'main')}</div>`), u: c => { if (!c.done) $('[data-a=w-sign]').disabled = !($('[name=wn]').value.trim() && as[Q.me()] != null && $('[name=ws]').value.trim().length > 1); } },
 wropes: { cls: 'scroll', k: c => JSON.stringify([c.u, c.top, c.tg]), h: c => `<h1>${p(c.top ? 'w_r_h' : 'w_r_h2')}</h1><p class="small">${p(c.top ? 'w_r_how' : 'w_r_how2')}</p><div class="wph" style="--n:${c.n}"><div>${range(c.n).map(i => (c.top ? `<button data-a="w-pull" data-v="${i}">${i + 1}</button>` : `<b>${ROM[i]}</b>`)).join('')}</div>${tangle(c.lv, 92)}<div>${range(c.n).map(i => (c.top ? `<b>${LET[i]}</b>` : `<span class="${c.up.includes(c.sc[i]) ? 'gone' : ''}">${flat(c.sc[i])}</span>`)).join('')}</div></div><div class="wneed">${flat(c.tg)}<p>${p('w_r_ask', p('w_flat')[c.tg])}</p></div>` },
 wdress: { cls: 'scroll', k: c => JSON.stringify([c.u, c.p, L.s]), h: c => `<h1>${p('w_d_h')}</h1><ul class="wcl">${c.cl.map(clue).join('')}</ul><p class="small">${p('w_d_how')}</p><div class="wpal">${[0, 1, 2].map(a => range(4).map(v => `<button data-a="w-it" data-v="${a}${v}" class="${c.p[a].includes(v) ? 'in' : ''}" aria-pressed="${L.s === '' + a + v}">${item(a, v)}</button>`).join('')).join('')}</div><div class="wbrd">${range(4).map(s => `<b>${s + 1}</b>`).join('')}${[0, 1, 2].map(a => range(4).map(s => `<button data-a="w-put" data-f="${a}" data-v="${s}" class="${L.s && +L.s[0] === a ? 'can' : ''}">${c.p[a][s] == null ? '' : item(a, c.p[a][s])}</button>`).join('')).join('')}</div>${btn('w-show', p('w_d_go'), 'main', c.p.every(r => r.every(x => x != null)) ? '' : ' disabled')}` },
 whorse: { k: c => c.u + '|' + c.n, h: c => `<h1>${p('w_h_h')[c.i]}</h1><div class="wcall"><small>${p('w_h_tell', ot())}</small><b class="${c.nx[0] === null ? 'rest' : ''}">${c.nx[0] === -1 ? '★' : c.nx[0] === null ? p('w_h_none') : `${ARW[c.nx[0]]} ${p('w_h_m')[c.nx[0]]}`}</b><p>${c.nx.slice(1).filter(x => x !== -1).map(x => `<span>${p('w_h_then')} ${x === null ? '…' : ARW[x] + ' ' + p('w_h_m')[x]}</span>`).join('')}</p></div><p class="lab">${p('w_h_me')}</p><div class="whoof">${range(4).map(k => `<button data-pad="w-hoof" data-v="${k}"><i>${ARW[k]}</i><b>${p('w_h_m')[k]}</b></button>`).join('')}</div>` },
 wprog: { cls: 'scroll', k: c => c.u + '' + c.bad + !!c.h, h: c => (c.h ? `<h1>${p('w_p_h')}</h1><p class="small">${p('w_p_how')}</p><div class="wgr"><i class="st">★</i><div>${range(36).map(i => `<span class="${c.h.includes(i) ? 'ho' : ''}"></span>`).join('')}</div></div>` : `<h1>${p('w_p_h2')}</h1><p class="small">${p('w_p_how2')}</p><div class="wgr let"><div>${c.p.map(x => `<span>${x}</span>`).join('')}</div></div><form class="wpass" data-f="wpass"><input name="wp" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${p('w_p_ph')}"><button class="btn main">${p('w_p_go')}</button></form>`) },
 wsafe: { cls: 'scroll', k: c => JSON.stringify([c.u, c.g, L.at]), h: c => { const at = L.at != null ? L.at : c.g.indexOf(null); return `<h1>${p('w_s_h')}</h1><p class="small">${p(c.i ? 'w_s_b' : 'w_s_a')}</p><div class="wslot">${c.g.map((x, i) => `<button data-a="w-slot" data-v="${i}" aria-pressed="${at === i}">${x == null ? '' : sym(x)}</button>`).join('')}</div><div class="wsym">${range(6).map(k => `<button data-a="w-sym" data-v="${k}" class="${c.g.includes(k) ? 'in' : ''}">${sym(k)}</button>`).join('')}</div>${btn('w-dial', p('w_s_go'), 'main', c.g.includes(null) ? ' disabled' : '')}<p class="small">${p('w_s_left', c.left)}</p><p class="lab">${p('w_s_log')}</p><div class="wnotes">${c.log.length ? c.log.slice().reverse().map(([g, n]) => `<div>${g.map(sym).join('')}<b>${n}</b><small>${p('w_s_n')[c.i]}</small></div>`).join('') : `<small>${p('w_s_none')}</small>`}</div>`; } },
 wline: { k: c => c.on + c.s, h: c => (c.on ? `<div class="mid"><small>${p('w_l_say')}</small><h1 class="wsay">“${esc(c.s)}”</h1>${btn('w-said', p('w_l_ok'), 'main')}</div>` : big(p('w_l_wait', ot()))), on: c => { if (c.on) buzz([60, 50, 60]); } },
 wkiss: { k: c => c.v, h: c => (c.v == null ? big(p('w_k_h'), '', btn('w-kiss', p('w_k_kiss'), '', ' data-v="1"') + btn('w-kiss', p('w_k_bow'), '', ' data-v="0"')) : big(p('w_k_wait', ot()))) },
 wbow: { k: () => '', h: () => `<h1>${p('w_b_h')}</h1><p class="small">${p('w_b_how', ot())}</p><div class="cpad v wbowp" data-pad="w-bow">${man(Q.me(), 0)}</div>`, on: () => live({ b: 0 }) },
 wout: { cls: 'scroll', k: () => '', h: () => `<div class="mid"><canvas class="keep" width="1080" height="1440"></canvas>${btn('w-save', p('w_save'), 'main')}${btn('again', p('another'), 'quiet')}</div>`, on: c => programme(c) },
};
const pads = {
 'w-hoof': { down(e, el) { act({ k: 'hoof', v: +el.dataset.v }); buzz(25); el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); } },
 'w-bow': { down(e, el, d) { d.y = e.clientY; d.len = el.clientHeight * .5; }, move(e, el, d) { this.to(el, clamp((e.clientY - d.y) / d.len, 0, 1)); }, up(e, el) { this.to(el, 0); }, to(el, b) { const m = el.querySelector('.to'); if (m) m.style.transform = `rotate(${b * 82}deg)`; if ((b > .85) !== L.dp) { L.dp = b > .85; if (L.dp) buzz(40); } live({ b: +b.toFixed(2) }); } },
};
function click(a, x, b, c) {
 if (!a.startsWith('w-')) return false; const m = a.slice(2), re = () => Q.render(), me = Q.me();
 if (m === 'as') { as[me] = +x; $$('[data-a=w-as]').forEach(q => q.setAttribute('aria-pressed', q === b)); SCR.wbook.u(c); } else if (m === 'sign') act({ k: 'wbook', name: $('[name=wn]').value, as: as[me], say: $('[name=ws]').value });
 else if (m === 'pull') act({ k: 'pull', v: +x, u: c.u });
 else if (m === 'it') { L.s = L.s === x ? null : x; re(); } else if (m === 'put') { const f = +b.dataset.f, s = +x; if (L.s && +L.s[0] === f) { act({ k: 'dress', a: f, v: +L.s[1], s }); L.s = null; re(); } else if (c.p[f][s] != null) { L.s = '' + f + c.p[f][s]; re(); } } else if (m === 'show') act({ k: 'show' });
 else if (m === 'slot') { L.at = +x; if (c.g[+x] != null) act({ k: 'sym', s: +x, v: null }); re(); } else if (m === 'sym') { const s = L.at != null ? L.at : c.g.indexOf(null); if (s < 0) return true; act({ k: 'sym', s, v: +x }); L.at = null; re(); } else if (m === 'dial') { L.at = null; act({ k: 'dial', u: c.u }); }
 else if (m === 'said') act({ k: 'said' }); else if (m === 'kiss') act({ k: 'kiss', v: +x }); else if (m === 'save') Q.savePic($('.keep'), 'break-a-leg.png'); return true;
}
Phone.add({ screens: SCR, map: { w_door: { book: 'wbook' }, w_ropes: { play: 'wropes' }, w_dress: { play: 'wdress' }, w_horse: { play: 'whorse' }, w_prog: { play: 'wprog' }, w_safe: { play: 'wsafe' }, w_stage: { line: 'wline', kiss: 'wkiss', bow: 'wbow' }, w_out: { page: 'wout' } }, click, pads });
document.addEventListener('input', e => { const n = e.target.name; if (n === 'wn') nameV[Q.me()] = e.target.value; else if (n === 'ws') sayV[Q.me()] = e.target.value; else return; SCR.wbook.u(C()); });
document.addEventListener('submit', e => { if (e.target.dataset.f !== 'wpass') return; e.preventDefault(); const w = e.target.elements[0].value.trim(); if (w) { act({ k: 'pass', w, u: C().u }); document.activeElement.blur(); } });
async function programme(c) {
 const cv = $('.keep'), g = cv.getContext('2d'), W = 1080, [im] = await Promise.all([Q.load('img/w_stage.webp'), document.fonts ? document.fonts.load('400 60px Slab', 'Aąę').catch(() => {}) : 0]); g.fillStyle = '#0d1424'; g.fillRect(0, 0, W, 1440); if (im) g.drawImage(im, 380, 0, 1160, 1080, 0, 230, W, 1006);
 g.fillStyle = '#c22a30'; g.fillRect(0, 0, W, 250); g.fillStyle = '#f3e6cd'; g.fillRect(0, 960, W, 480); g.textAlign = 'center'; const fit = (s, y, z, max, f, col) => { g.fillStyle = col; do { g.font = f.replace('#', z); z -= 2; } while (g.measureText(s).width > max && z > 18); g.fillText(s, W / 2, y); }, A = '400 #px Slab', B = '500 #px Aleg';
 fit(p('w_title'), 165, 128, 980, A, '#f3e6cd'); g.fillStyle = '#f2b632'; for (let k = 0; k < 18; k++) { for (const y of [24, 226]) { g.beginPath(); g.arc(36 + k * 59.3, y, 9, 0, 7); g.fill(); } }
 fit(p('w_o_st'), 1022, 36, 900, B, '#c22a30'); [0, 1].forEach(i => { fit(c.names[i], 1092 + i * 146, 66, 940, A, '#141a2c'); fit(`${p('w_o_as')} „${ptx(D.as[c.as[i]])}”`.replace('„', Q.lang === 'pl' ? '„' : '“'), 1138 + i * 146, 34, 900, B, '#141a2c'); });
 fit(p('w_o_f'), 1340, 42, 900, A, '#c22a30'); fit(`${new Date(c.when).toLocaleDateString(Q.lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}   ${p('w_o_t')}: ${c.m} min   ${p('w_o_hi')}: ${c.h}`, 1394, 31, 960, B, '#141a2c');
}
})();
