// The Other Half. Venice, the last night of carnival. TV chapters first, phone screens below.
(() => {
'use strict';
const K = TV.kit, { esc } = Scene, { rnd, shuffle, other, wait, hud, put, say, quip, sync, setBg, film, filmOff, veil, go, nm, tx } = K, t = K.T, G = () => K.G, ok2 = a => a[0] && a[1];
const ORDER = ['v_canal', 'v_glass', 'v_books', 'v_gallery', 'v_scales', 'v_end'];

/* ====================================================================== words ====================================================================== */
Object.assign(TEXT.en, {
 v_title: 'The Other Half', v_tag: 'Venice, the last night of carnival. This time, you are the ones breaking in.', v_note: 'About an hour, and harder than Room Four. You need both phones. Never show each other yours.',
 v_card: 'Your disguise', v_name: 'A name you can live with', v_mask: 'Your mask', v_in: 'Put it on', v_wait: 'Mask on. Look at the TV.', v_dress: 'Dressing',
 v_c_oar: 'You have the oar. This is what you see from the gondola.', v_c_map: 'You have the map. Where are you?', v_c_leg: ['First, to the mask maker', 'Now, to the palace'], v_c_f: 'Ahead', v_c_l: 'Left', v_c_r: 'Right', v_c_b: 'Back', v_c_wall: 'Wall', v_c_tv: 'You start somewhere in the fog. Compare what the one with the oar sees with what is on the map.', v_c_log: 'So far', v_c_goal: 'You want to get here', v_c_pat: 'Night watch. Keep out.', v_c_none: 'not a stroke yet', v_c_help: 'The marks stand on the canals between two crossings. Nobody knows which way is north, not even the map.',
 v_g_col: 'You are inside. You see the colours.', v_g_pic: 'You are outside. You see the pictures.', v_g_how: 'Hold a finger on the pane. Both on the same one, at the same time.', v_g_two: 'Two fingers, two different panes', v_g_n: 'Lock {0} of 5', v_g_in: '{0} is inside, {1} is outside.',
 v_em: { fish: 'the fish', key: 'the key', moon: 'the moon', crown: 'the crown', bird: 'the bird', rose: 'the rose', ship: 'the ship', eye: 'the eye' }, v_co: { red: 'red', blue: 'blue', green: 'green', gold: 'gold', violet: 'violet' },
 v_b_h: 'Your half of the reminder', v_b_cat: 'You also remember', v_b_swap: 'Tap two books to swap them. The shelf on the TV is the same shelf.', v_b_go: 'Pull the candlestick', v_b_left: 'Left', v_b_right: 'Right',
 v_l_h: 'Your half of the letter', v_l_ok: 'I have read it', v_l_tv: 'Each of you, on your own phone. Keep it to yourself.', v_l_wait: 'Folded away. Waiting for {0}.',
 v_a_how: 'Drag to look around. Tap to put your finger somewhere.', v_a_n: 'Found {0} of 6', v_a_tv: 'Two paintings, six differences', v_a_far: 'Your fingers are in different places.', v_a_same: 'Same place. But there is no difference here.', v_a_hit: 'There! {0}.', v_a_one: '{0} has a finger on something.',
 v_s_you: 'Your weights. Choose two.', v_s_note: 'What you know about the weights of {0}', v_s_go: 'Let go of the scales', v_s_tv: 'The saint weighs forty. Two weights each.', v_s_hi: 'Too light. The saint sinks.', v_s_lo: 'Too heavy. The saint goes up.', v_s_need: 'Two weights each first.',
 v_e_lock: 'Four seals, in the order in which they stand in the letter', v_e_letter: 'The letter', v_e_seals: 'The lock', v_e_tv: 'The lock has twelve seals. Press the right four, from the top of the letter down.', v_e_hold: 'Hold {0} hand', v_e_her: 'her', v_e_his: 'his', v_e_holdtv: 'Take their hands. Both of you, at the same time.', v_e_on: 'Hold on…',
 v_out_h: 'Together again', v_out_s: 'Two hundred years, one wall, and you two.', v_out_time: 'Time in Venice', v_out_h2: 'Hints', v_out_v: 'What she says about you', v_rank: ['The best thieves I have ever hung about with.', 'You look at things. Properly. Keep doing that.', 'Slow. But so was he, and look how that turned out.'], v_save: 'Save the picture', v_go: 'Go on',
});
Object.assign(TEXT.pl, {
 v_title: 'Druga połówka', v_tag: 'Wenecja, ostatnia noc karnawału. Tym razem to wy się włamujecie.', v_note: 'Około godziny i trudniej niż w pokoju numer cztery. Potrzebne są oba telefony. Nigdy nie pokazujcie sobie ekranów.',
 v_card: 'Twoje przebranie', v_name: 'Imię, z którym da się żyć', v_mask: 'Twoja maska', v_in: 'Załóż', v_wait: 'Maska założona. Spójrz na telewizor.', v_dress: 'Przebiera się',
 v_c_oar: 'Masz wiosło. To widzisz z gondoli.', v_c_map: 'Masz mapę. Gdzie jesteście?', v_c_leg: ['Najpierw do wytwórcy masek', 'A teraz do pałacu'], v_c_f: 'Prosto', v_c_l: 'W lewo', v_c_r: 'W prawo', v_c_b: 'Z powrotem', v_c_wall: 'Mur', v_c_tv: 'Zaczynacie gdzieś we mgle. Porównajcie to, co widać z gondoli, z tym, co jest na mapie.', v_c_log: 'Do tej pory', v_c_goal: 'Tu chcecie dopłynąć', v_c_pat: 'Straż nocna. Omijać.', v_c_none: 'ani jednego ruchu', v_c_help: 'Znaki stoją przy kanałach, między dwoma skrzyżowaniami. Nikt nie wie, gdzie jest północ. Mapa też nie.',
 v_g_col: 'Jesteś w środku. Widzisz kolory.', v_g_pic: 'Jesteś na zewnątrz. Widzisz obrazki.', v_g_how: 'Przytrzymaj palec na szybce. Oboje na tej samej, w tej samej chwili.', v_g_two: 'Dwa palce, dwie różne szybki', v_g_n: 'Zamek {0} z 5', v_g_in: 'W środku: {0}. Na zewnątrz: {1}.',
 v_em: { fish: 'ryba', key: 'klucz', moon: 'księżyc', crown: 'korona', bird: 'ptak', rose: 'róża', ship: 'statek', eye: 'oko' }, v_co: { red: 'czerwone', blue: 'niebieskie', green: 'zielone', gold: 'złote', violet: 'fioletowe' },
 v_b_h: 'Twoja połowa ściągi', v_b_cat: 'Pamiętasz też, że', v_b_swap: 'Dotknij dwóch książek, żeby je zamienić. To ta sama półka co na telewizorze.', v_b_go: 'Pociągnij za świecznik', v_b_left: 'Lewa', v_b_right: 'Prawa',
 v_l_h: 'Twoja połowa listu', v_l_ok: 'Przeczytane', v_l_tv: 'Każde z was na swoim telefonie. Zachowajcie to dla siebie.', v_l_wait: 'Schowane. Czeka na: {0}.',
 v_a_how: 'Przesuwaj, żeby się rozejrzeć. Dotknij, żeby położyć palec.', v_a_n: 'Znalezione: {0} z 6', v_a_tv: 'Dwa obrazy, sześć różnic', v_a_far: 'Wasze palce są w różnych miejscach.', v_a_same: 'To samo miejsce. Ale tu nie ma różnicy.', v_a_hit: 'Jest! {0}.', v_a_one: '{0} trzyma na czymś palec.',
 v_s_you: 'Twoje odważniki. Wybierz dwa.', v_s_note: 'Co wiesz o odważnikach, które ma {0}', v_s_go: 'Puśćcie wagę', v_s_tv: 'Święty waży czterdzieści. Po dwa odważniki.', v_s_hi: 'Za lekko. Święty opada.', v_s_lo: 'Za ciężko. Święty idzie w górę.', v_s_need: 'Najpierw po dwa odważniki.',
 v_e_lock: 'Cztery pieczęcie, w takiej kolejności, w jakiej stoją w liście', v_e_letter: 'List', v_e_seals: 'Zamek', v_e_tv: 'Na zamku jest dwanaście pieczęci. Naciśnijcie właściwe cztery, od góry listu do dołu.', v_e_hold: 'Trzymaj {0} dłoń', v_e_her: 'jej', v_e_his: 'jego', v_e_holdtv: 'Weźcie ich za ręce. Oboje, w tej samej chwili.', v_e_on: 'Nie puszczajcie…',
 v_out_h: 'Znowu razem', v_out_s: 'Dwieście lat, jedna ściana i wy dwoje.', v_out_time: 'Czas w Wenecji', v_out_h2: 'Podpowiedzi', v_out_v: 'Co ona o was mówi', v_rank: ['Najlepsi złodzieje, z jakimi kiedykolwiek wisiałam.', 'Patrzycie na rzeczy. Porządnie. Nie przestawajcie.', 'Powoli. Ale on też był powolny i proszę, jak się to skończyło.'], v_save: 'Zapisz obraz', v_go: 'Dalej',
});
const D = DATA.venice = {
 masks: ['cat', 'sun', 'bird', 'moon', 'jester', 'fox'],
 titles: { red: { en: 'On Poisons', pl: 'O truciznach' }, gold: { en: 'How to Count Money', pl: 'Jak liczyć pieniądze' }, white: { en: 'Ghosts of the Lagoon', pl: 'Duchy laguny' }, violet: { en: 'Sermons for the Deaf', pl: 'Kazania dla głuchych' }, black: { en: 'The Cook’s Revenge', pl: 'Zemsta kucharza' }, blue: { en: 'Love Letters, Unsent', pl: 'Niewysłane listy miłosne' }, green: { en: 'Gardens of Murano', pl: 'Ogrody Murano' } },
 order: ['red', 'gold', 'white', 'violet', 'black', 'blue', 'green'], start: ['blue', 'white', 'green', 'red', 'black', 'gold', 'violet'],
 cname: { red: { en: 'The red book', pl: 'Czerwona książka' }, gold: { en: 'The gold book', pl: 'Złota książka' }, white: { en: 'The white book', pl: 'Biała książka' }, violet: { en: 'The violet book', pl: 'Fioletowa książka' }, black: { en: 'The black book', pl: 'Czarna książka' }, blue: { en: 'The blue book', pl: 'Niebieska książka' }, green: { en: 'The green book', pl: 'Zielona książka' } },
 cat: [['red', 'blue', 'violet'], ['gold', 'white', 'green', 'black']],
 // checked by computer: one order fits all eight, and all eight are needed
 clues: [[
  { en: '“Sermons for the Deaf” stands directly to the left of “The Cook’s Revenge”.', pl: '„Kazania dla głuchych” stoją tuż na lewo od „Zemsty kucharza”.' }, { en: 'Between “Gardens of Murano” and “Sermons for the Deaf” there are exactly two books.', pl: 'Między „Ogrodami Murano” a „Kazaniami dla głuchych” są dokładnie dwie książki.' },
  { en: '“Love Letters, Unsent” stands somewhere to the left of “Gardens of Murano”.', pl: '„Niewysłane listy miłosne” stoją gdzieś na lewo od „Ogrodów Murano”.' }, { en: '“The Cook’s Revenge” does not touch “Ghosts of the Lagoon”. There was an incident.', pl: '„Zemsta kucharza” nie dotyka „Duchów laguny”. Był incydent.' }], [
  { en: 'Neither “How to Count Money” nor “Sermons for the Deaf” stands at an end of the shelf.', pl: 'Ani „Jak liczyć pieniądze”, ani „Kazania dla głuchych” nie stoją na końcu półki.' }, { en: '“Gardens of Murano” is as far from the left end as “On Poisons” is from the right end.', pl: '„Ogrody Murano” stoją tak daleko od lewego końca, jak „O truciznach” od prawego.' },
  { en: 'Between “How to Count Money” and “Sermons for the Deaf” there is exactly one book.', pl: 'Między „Jak liczyć pieniądze” a „Kazaniami dla głuchych” jest dokładnie jedna książka.' }, { en: '“How to Count Money” stands somewhere to the left of “Love Letters, Unsent”. Naturally.', pl: '„Jak liczyć pieniądze” stoi gdzieś na lewo od „Niewysłanych listów miłosnych”. Naturalnie.' }]],
 letter: { en: [['I can no longer bear', 'to be a whole room away from you.'], ['I hate', 'every wall between us.'], ['You were the worst', 'thing I could ever have lost.'], ['I never loved you', 'quietly, and I will not start now.'], ['Do not come back', 'late. I count every hour.'], ['Stay away from', 'the window. It is raining, and you never dress for it.'], ['Goodbye', 'is a word I refuse to learn.']],
  pl: [['Nie mogę już znieść', 'tego, że dzieli nas cały pokój.'], ['Nienawidzę', 'każdej ściany między nami.'], ['Jesteś najgorszą', 'stratą, jaka mogłaby mnie spotkać.'], ['Nigdy nie kochałem cię', 'po cichu i nie zamierzam zaczynać.'], ['Nie wracaj', 'późno. Liczę każdą godzinę.'], ['Trzymaj się z daleka od', 'okna. Pada, a ty zawsze ubierasz się za lekko.'], ['Żegnaj', 'to słowo, którego nie chcę się nauczyć.']] },
 rows: [0, 2, 3, 5],
 // the six differences: x0, y0, x1, y1 in % of the painting
 diff: [{ b: [85, 15.5, 96, 27], en: 'The cat', pl: 'Kot' }, { b: [50, 6, 63.5, 26], en: 'The lion', pl: 'Lew' }, { b: [38.6, 24, 49.8, 40.6], en: 'The golden balls', pl: 'Złote kule' }, { b: [33.6, 57, 43.8, 81], en: 'The musician', pl: 'Muzyk' }, { b: [53.8, 68, 62, 84], en: 'The monkey', pl: 'Małpka' }, { b: [10.8, 78, 22, 99], en: 'The dog', pl: 'Pies' }],
 w: [[4, 12, 16, 8, 5], [3, 7, 6, 10, 11]], want: 40,
 wn: [[{ en: 'Key', pl: 'Klucz' }, { en: 'Fish', pl: 'Ryba' }, { en: 'Crown', pl: 'Korona' }, { en: 'Bell', pl: 'Dzwon' }, { en: 'Shell', pl: 'Muszla' }], [{ en: 'Candle', pl: 'Świeca' }, { en: 'Goblet', pl: 'Kielich' }, { en: 'Mask', pl: 'Maska' }, { en: 'Dagger', pl: 'Sztylet' }, { en: 'Mirror', pl: 'Lustro' }]],
 // person 0 holds the notes about person 1's weights, and the other way round
 wt: [[{ en: 'The mask weighs as much as two candles.', pl: 'Maska waży tyle, co dwie świece.' }, { en: 'The goblet is one heavier than the mask.', pl: 'Kielich jest o jeden cięższy od maski.' }, { en: 'The dagger weighs as much as the goblet and the candle together.', pl: 'Sztylet waży tyle, co kielich i świeca razem.' }, { en: 'The candle and the dagger weigh thirteen together.', pl: 'Świeca i sztylet ważą razem trzynaście.' }, { en: 'The mirror is one heavier than the dagger.', pl: 'Lustro jest o jeden cięższe od sztyletu.' }],
  [{ en: 'The fish weighs as much as three keys.', pl: 'Ryba waży tyle, co trzy klucze.' }, { en: 'The crown weighs as much as the fish and the key together.', pl: 'Korona waży tyle, co ryba i klucz razem.' }, { en: 'The bell is half a crown.', pl: 'Dzwon to pół korony.' }, { en: 'The shell is one heavier than the key.', pl: 'Muszla jest o jeden cięższa od klucza.' }, { en: 'The shell and the key weigh nine together.', pl: 'Muszla i klucz ważą razem dziewięć.' }]],
};
const H = (en, pl) => ({ en, pl });
Object.assign(DATA.hints, {
 v_canal: H(['The one with the oar: name all four sides in order, starting ahead and going clockwise. The one with the map: look for a crossing with the same four in the same order, whichever way it is turned.', 'Several crossings may fit. Row one stroke and compare again. After two or three strokes only one is left.', 'Once you know where you are, also work out which way the bow is pointing. Then the one with the map can say “left” and mean it. Keep clear of the red lanterns.'], ['Osoba z wiosłem: wymień cztery strony po kolei, od przodu i zgodnie z ruchem wskazówek zegara. Osoba z mapą: szukaj skrzyżowania z tą samą czwórką w tej samej kolejności, niezależnie od obrotu.', 'Może pasować kilka skrzyżowań. Zróbcie jeden ruch i porównajcie znowu. Po dwóch, trzech ruchach zostanie jedno.', 'Kiedy już wiecie, gdzie jesteście, ustalcie też, w którą stronę patrzy dziób. Wtedy „w lewo” na mapie znaczy to samo co w gondoli. Omijajcie czerwone latarnie.']),
 v_glass: H(['You are looking at the same door from two sides. The top row is the top row for both of you, but left and right are the other way round.', 'Agree on a language: “second row, third from the left as the inside one sees it”.', 'The one with the pictures names every place where the picture stands. The one with the colours checks each of them, counting from the other side.'], ['Patrzycie na te same drzwi z dwóch stron. Górny rząd jest górny dla obojga, ale lewa i prawa są zamienione.', 'Ustalcie wspólny język: „drugi rząd, trzecia od lewej, licząc od środka”.', 'Osoba z obrazkami wymienia wszystkie miejsca, gdzie jest dany obrazek. Osoba z kolorami sprawdza każde, licząc od drugiej strony.']),
 v_books: H(['First, share the titles. Each of you knows only some of them. Then read all eight clues aloud.', 'Start with the “Sermons”. They are not at an end, there are two books between them and the “Gardens”, and one between them and the “Money”.', 'The “Gardens” are at one end and the “Poisons” at the other. The “Love Letters” must be left of the “Gardens”, so which end is it?'], ['Najpierw podzielcie się tytułami. Każde z was zna tylko część. Potem przeczytajcie na głos wszystkie osiem wskazówek.', 'Zacznijcie od „Kazań”. Nie stoją na końcu, od „Ogrodów” dzielą je dwie książki, a od „Pieniędzy” jedna.', '„Ogrody” są na jednym końcu, a „Trucizny” na drugim. „Listy” muszą być na lewo od „Ogrodów”, więc który to koniec?']),
 v_gallery: H(['Split the painting into six fields, two rows of three, and go through them one by one. Count things: balls, hats, feathers.', 'The people in the background are the same. Look at the animals, and at everything that is gold.', 'A cat, a dog and a monkey. A lion on a flag. A juggler, and a musician.'], ['Podzielcie obraz na sześć pól, dwa rzędy po trzy, i przejdźcie je po kolei. Liczcie: kule, czapki, pióra.', 'Ludzie w tle są tacy sami. Patrzcie na zwierzęta i na wszystko, co złote.', 'Kot, pies i małpka. Lew na fladze. Żongler i muzyk.']),
 v_scales: H(['Read each other your notes and write the weights down. In each set, one note gives you a real number.', 'If the shell and the key weigh nine together, and the shell is one heavier, then the key weighs four. The candle weighs three.', 'The heaviest and the lightest are not in it. You need twenty-four from one of you and sixteen from the other.'], ['Przeczytajcie sobie notatki i zapiszcie wagi. W każdym zestawie jedna notatka daje prawdziwą liczbę.', 'Skoro muszla i klucz ważą razem dziewięć, a muszla jest o jeden cięższa, to klucz waży cztery. Świeca waży trzy.', 'Potrzebujecie dwudziestu czterech od jednej osoby i szesnastu od drugiej.']),
 v_seals: H(['Each of you has half of every seal. Some things cannot be put into words.', 'She keeps asking who made that rule. She did. And she would like you to break it.', 'Put your two phones side by side, edge to edge, and read the letter across both.'], ['Każde z was ma połowę każdej pieczęci. Niektórych rzeczy nie da się opisać słowami.', 'Ciągle pyta, kto wymyślił tę zasadę. Ona sama. I chciałaby, żebyście ją złamali.', 'Połóżcie telefony obok siebie, krawędź przy krawędzi, i przeczytajcie list przez oba ekrany.']),
 v_hands: H(['Each of you holds one hand, on your own phone.', 'Both of you at once. And do not let go.', 'Three whole seconds, together.'], ['Każde z was trzyma jedną dłoń na swoim telefonie.', 'Oboje naraz. I nie puszczajcie.', 'Całe trzy sekundy, razem.']),
});
DATA.hints.v_scales.en[2] = 'You need twenty-four from one of you and sixteen from the other.';

/* ====================================================================== pictures ====================================================================== */
const INK = '#2a1a2e', PA = '#efe0d4', GO = '#f0c05a', RO = '#d9798c', TE = '#2a7f86', PLU = '#4a2a55';
const mask = k => { const eyes = '<ellipse cx="34" cy="52" rx="9" ry="6" class="cut"/><ellipse cx="66" cy="52" rx="9" ry="6" class="cut"/>', b = { cat: '<path d="M14 20l16 14q20-8 40 0l16-14 2 36q-8 28-38 32Q20 84 12 56z"/>', sun: '<path d="M50 4l7 14 13-9 2 15 16-2-5 15 14 6-12 10 9 13-15 1 1 16-14-5-7 14-9-12-9 12-7-14-14 5 1-16-15-1 9-13L3 43l14-6-5-15 16 2 2-15 13 9z"/>', bird: '<path d="M10 34q40-22 80 0l-6 28q-16 10-24 4L50 96 40 66q-8 6-24-4z"/>', moon: '<path d="M8 44q8-30 42-30 34 0 42 30-4 30-20 34-12 2-22-12-10 14-22 12Q12 74 8 44z"/><path d="M70 6a14 14 0 1 0 16 18A12 12 0 0 1 70 6z"/>', jester: '<path d="M12 40Q4 20 18 6q6 18 20 22Q44 10 50 4q6 6 12 24Q76 24 82 6q14 14 6 34l-4 26q-14 22-34 22T16 66z"/><circle cx="18" cy="6" r="5"/><circle cx="50" cy="4" r="5"/><circle cx="82" cy="6" r="5"/>', fox: '<path d="M12 8l22 22q16-6 32 0L88 8q6 30-6 48L50 94 18 56Q6 38 12 8z"/>' }[k]; return b + eyes; };
for (const k of D.masks) Scene.CREST['v' + k] = mask(k);
const crest = (k, c) => Scene.crest('v' + k, c);
// emblems of the glass door
const EM = { fish: '<path d="M14 50q24-28 52-4l18-16v40L66 54q-28 24-52-4z"/><circle cx="32" cy="46" r="4" class="h"/>', key: '<path d="M30 30a18 18 0 1 0 10 34l8-8 10 10 8-8-6-6 8-8 6 6 8-8-14-16-28 12A18 18 0 0 0 30 30z"/><circle cx="28" cy="48" r="7" class="h"/>', moon: '<path d="M60 14a38 38 0 1 0 22 56A32 32 0 1 1 60 14z"/>', crown: '<path d="M14 76V34l18 16 18-28 18 28 18-16v42z"/>', bird: '<path d="M12 40q20-14 34 4 10-24 40-26-4 26-22 34 4 16-12 28-2-12-10-18-18 0-30-22z"/>', rose: '<circle cx="50" cy="40" r="24"/><path d="M50 28q14 4 8 18-14 6-18-6 2-12 10-12z" class="h"/><path d="M46 62h8v30h-8zM54 78q16-14 22 0-12 10-22 0z"/>', ship: '<path d="M14 64h72q-8 22-26 22H40Q22 86 14 64zM46 58V14h6v44zM56 18l26 36H56zM42 26v28H22z"/>', eye: '<path d="M8 50q42-44 84 0-42 44-84 0z"/><circle cx="50" cy="50" r="14" class="h"/><circle cx="50" cy="50" r="6"/>' };
const COL = { red: '#c23b4a', blue: '#2f62b5', green: '#2f8f63', gold: '#e2ae3c', violet: '#7a4fb0' }, EK = Object.keys(EM), CK = Object.keys(COL);
// marks along the canals
const MK = (() => { const s = (d, w, c) => `<path d="${d}" fill="none" stroke="${c || INK}" stroke-width="${w || 4}" stroke-linecap="round" stroke-linejoin="round"/>`, f = (d, c) => `<path d="${d}" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`, lamp = (x, y) => f(`M${x - 8} ${y}h16l-3 18h-10z`, GO) + s(`M${x} ${y - 5}v5`, 4), pole = c => f('M24 8h12v46H24z', '#fff') + ['M24 18l12-8v9l-12 8z', 'M24 36l12-8v9l-12 8z', 'M24 54l12-8v8z'].map(d => `<path d="${d}" fill="${c}"/>`).join('') + s('M24 8h12v46H24z', 3) + `<circle cx="30" cy="7" r="5" fill="${GO}" stroke="${INK}" stroke-width="3"/>`, shirt = (x, c) => f(`M${x} 16l8-3h6l8 3 3 9-6 2v15H${x + 3}V27l-6-2z`, c), sock = (x, c) => f(`M${x} 15h8v16l7 7q-3 6-9 4l-6-8z`, c);
 return [s('M30 24v30M20 54h20') + lamp(30, 10), s('M30 26v28M20 54h20M12 26h36M12 26v-4M48 26v-4') + lamp(12, 6) + lamp(30, 4) + lamp(48, 6), pole(RO), pole(TE), s('M2 12h56') + shirt(6, '#fff') + shirt(32, RO), s('M2 12h56') + shirt(6, '#fff') + sock(32, TE) + sock(46, TE), f('M16 54V28q0-18 14-22 14 4 14 22v26z', GO) + s('M30 8v46M16 32h28', 3), f('M8 30a22 22 0 1 0 44 0a22 22 0 1 0-44 0z', GO) + s('M30 8v44M8 30h44', 3), f('M6 54V44h12V34h12V24h12V14h12v40z', PA), f('M12 48q4-6 5-20 1-14 13-14t13 14q1 14 5 20z', GO) + `<circle cx="30" cy="51" r="5" fill="${INK}"/>`].map(x => `<svg class="mk" viewBox="0 0 60 60">${x}</svg>`); })();
const W = 5, HH = 4, DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], ek = (a, b) => Math.min(a, b) + '-' + Math.max(a, b);
function lagoon() {
 for (;;) {
  const N = W * HH, step = (n, d) => { const x = n % W + DX[d], y = (n / W | 0) + DY[d]; return x < 0 || y < 0 || x >= W || y >= HH ? -1 : y * W + x; }; let e = []; for (let n = 0; n < N; n++) for (const d of [1, 2]) { const m = step(n, d); if (m >= 0) e.push(ek(n, m)); }
  const deg = n => e.filter(k => k.split('-').includes(String(n))).length; for (const k of shuffle(e).slice(0, 9)) { const [a, b] = k.split('-'); if (deg(+a) > 2 && deg(+b) > 2) e = e.filter(x => x !== k); }
  const E = {}; for (const k of e) E[k] = rnd(MK.length); const dist = (from, bad) => { const D = { [from]: 0 }, q = [from]; while (q.length) { const n = q.shift(); for (let d = 0; d < 4; d++) { const m = step(n, d); if (m >= 0 && E[ek(n, m)] != null && D[m] == null && !bad.includes(m)) { D[m] = D[n] + 1; q.push(m); } } } return D; };
  const goal = rnd(N), pat = shuffle([...Array(N).keys()].filter(n => n !== goal)).slice(0, 4), d = dist(goal, pat), st = Object.keys(d).map(Number).filter(n => d[n] >= 5); if (Object.keys(dist(goal, [])).length < N || st.length < 2) continue;
  // no two crossings may look the same after a full look around plus one stroke: enough that signatures are mostly unique
  const sig = n => { const l = [0, 1, 2, 3].map(q => { const m = step(n, q); return m >= 0 && E[ek(n, m)] != null ? E[ek(n, m)] : 'x'; }); return [0, 1, 2, 3].map(r => [...l.slice(r), ...l.slice(0, r)].join()).sort()[0]; }; const all = [...Array(N).keys()].map(sig); if (new Set(all).size < N - 2) continue;
  return { E, goal, pat, starts: st, turn: rnd(4) };
 }
}
const stepTo = (n, d) => { const x = n % W + DX[d], y = (n / W | 0) + DY[d]; return x < 0 || y < 0 || x >= W || y >= HH ? -1 : y * W + x; };
function mapSvg(c) {
 const tall = c.turn % 2, U = 72, w = tall ? HH : W, h = tall ? W : HH, xy = n => { let x = n % W, y = n / W | 0; if (c.turn === 1) [x, y] = [HH - 1 - y, x]; if (c.turn === 2) [x, y] = [W - 1 - x, HH - 1 - y]; if (c.turn === 3) [x, y] = [y, W - 1 - x]; return [x * U + 40, y * U + 40]; };
 return `<svg class="vmap" viewBox="0 0 ${(w - 1) * U + 80} ${(h - 1) * U + 80}"><rect width="100%" height="100%" fill="${PA}"/>${Object.keys(c.E).map(k => { const [a, b] = k.split('-').map(n => xy(+n)); return `<path d="M${a}L${b}" stroke="${TE}" stroke-width="15" stroke-linecap="round" opacity=".45"/>`; }).join('')}${Array.from({ length: W * HH }, (_, n) => { const [x, y] = xy(n); return n === c.goal ? `<path d="M${x} ${y - 19}l5.500 12.500 13.500 1.500-10 9 3 13.500L${x} ${y + 10.500}l-12 7 3-13.500-10-9 13.500-1.500z" fill="${GO}" stroke="${INK}" stroke-width="2.500"/>` : c.pat.includes(n) ? `<circle cx="${x}" cy="${y}" r="13" fill="#b3263a" stroke="${INK}" stroke-width="2.500"/><path d="M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12" stroke="#fff" stroke-width="3.500"/>` : `<circle cx="${x}" cy="${y}" r="8" fill="${TE}"/>`; }).join('')}${Object.entries(c.E).map(([k, m]) => { const [a, b] = k.split('-').map(n => xy(+n)); return MK[m].replace('<svg class="mk"', `<svg x="${(a[0] + b[0]) / 2 - 18}" y="${(a[1] + b[1]) / 2 - 18}" width="36" height="36"`).replace('>', `><circle cx="30" cy="30" r="31" fill="${PA}"/>`); }).join('')}</svg>`;
}
// woven seals: which of four threads goes where, a different weave in each half
const PERM = (() => { const o = [], f = (a, r) => (r.length ? r.forEach((x, i) => f([...a, x], r.filter((_, j) => j !== i))) : o.push(a)); f([], [0, 1, 2, 3]); return o; })();
const sealSvg = (l, r, side) => { const Y = [22, 41, 59, 78], X0 = [18, 6, 6, 18], C = [PA, GO, PA, GO], half = (p, s) => p.map((to, i) => `<path d="M${s ? 100 - X0[i] : X0[i]} ${Y[i]}C${s ? 74 : 26} ${Y[i]} ${s ? 70 : 30} ${Y[to]} 50 ${Y[to]}" fill="none" stroke="${C[i]}" stroke-width="6"/>`).join(''); const vb = side === 'l' ? '0 0 50 100' : side === 'r' ? '50 0 50 100' : '0 0 100 100'; return `<svg class="vseal ${side || ''}" viewBox="${vb}"><circle cx="50" cy="50" r="49" fill="#9c2f45"/><circle cx="50" cy="50" r="43" fill="none" stroke="#7a1f33" stroke-width="2"/>${side === 'r' ? '' : half(PERM[l], 0)}${side === 'l' ? '' : half(PERM[r], 1)}</svg>`; };
function lockset() { const ls = shuffle([...Array(24).keys()]).slice(0, 6), rs = shuffle([...Array(24).keys()]).slice(0, 6), code = [0, 1, 2, 3].map(i => [ls[i], rs[i]]), all = code.slice(), has = q => all.some(x => x[0] === q[0] && x[1] === q[1]); while (all.length < 12) { const i = rnd(4), q = Math.random() < .5 ? [ls[i], rs[rnd(6)]] : [ls[rnd(6)], rs[i]]; if (!has(q)) all.push(q); } return { code, keys: shuffle(all) }; }

/* ====================================================================== the TV ====================================================================== */
const prog = () => `<div class="tprog v">${ORDER.slice(0, 5).map(c => `<i class="${G().stamps.includes(c) ? 'on' : ''}"></i>`).join('')}</div>`;
const note = (h, p, c) => `<div class="tnote ${c || ''}"><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</div>`;
const alive = () => { const r = TV.run; return () => r === TV.run; };
const win = async (ch, line, after) => { K.done(ch); G().st = 'won'; sync(); const a = alive(); await wait(1200); if (!a()) return; if (line && !(await say(line))) return; if (after) return after(); go(ORDER[ORDER.indexOf(ch) + 1] || 'v_out'); };
const CH = {};
CH.v_board = {
 async enter() {
  const g = G(), al = alive(); TV.face.l = 'v_letter'; g.st = 'film'; Snd.music('v_theme'); Snd.amb('v_amb'); Snd.preload(['good', 'bad']); setBg('v_canal', false, true);
  await Promise.all([film('v_intro', true), say('v_in1', 'v_in2')]); if (!al()) return; g.busy = 1; K.el.sub.hidden = true; sync(); await veil(true); if (!al()) return; filmOff(); setBg('v_canal', true); K.el.veil.classList.remove('on');
  if (!(await say('v_bd1'))) return; g.st = 'cards'; g.c = { done: [0, 0] }; this.draw(); sync();
 },
 draw() { const c = G().c; hud(`<div class="cards">${[0, 1].map(i => `<div class="card ${c.done[i] ? 'done' : ''}">${c.done[i] ? crest(G().x.mask[i]) : ''}<b>${c.done[i] ? esc(nm(i)) : '…'}</b><span>${c.done[i] ? '' : t('v_dress')}</span></div>`).join('')}</div>`); },
 view(i) { return G().st === 'cards' ? { done: !!G().c.done[i] } : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'cards' || a.k !== 'vcard' || c.done[i]) return; const n = String(a.name || '').trim().slice(0, 14); if (!n || !D.masks.includes(a.m)) return; g.p[i].name = n; g.x.mask = g.x.mask || ['cat', 'moon']; g.x.mask[i] = a.m; c.done[i] = 1; Snd.fx('good'); this.draw(); sync(); if (!ok2(c.done)) return; if (nm(0).toLowerCase() === nm(1).toLowerCase()) g.p[1].name += ' 2';
  const al = alive(); g.st = 'x'; sync(); await wait(1500); if (!al()) return; if (await say('v_bd2', 'v_bd3')) go('v_canal');
 },
};
CH.v_canal = {
 async enter() { TV.face.l = 'v_letter'; Snd.music('v_fog'); Snd.amb('v_amb'); Snd.preload(['oar', 'bell']); setBg('v_canal', true); hud(prog()); G().st = 'intro'; if (!(await say('v_cn1'))) return; this.leg(0); },
 leg(r) { const g = G(), q = lagoon(); g.st = 'play'; g.c = { r, ...q, at: q.starts[rnd(q.starts.length)], h: rnd(4), log: [], u: 0 }; this.draw(); sync(); },
 oar: i => i === G().c.r, draw() { const c = G().c, A = { 0: 'v_c_f', 1: 'v_c_r', 2: 'v_c_b', 3: 'v_c_l' }; hud(prog() + note(t('v_c_leg')[c.r], t('v_c_tv')) + `<div class="tip">${t('v_c_log')}: ${c.log.length ? c.log.slice(-9).map(d => t(A[d]).toLowerCase()).join(', ') : t('v_c_none')}</div>`); },
 hint: () => (G().st === 'play' ? 'v_canal' : null),
 view(i) { const c = G().c; if (G().st !== 'play') return {}; if (!this.oar(i)) return { oar: 0, r: c.r, E: c.E, goal: c.goal, pat: c.pat, turn: c.turn }; return { oar: 1, r: c.r, u: c.u, v: [0, 1, 2, 3].map(q => { const m = stepTo(c.at, (c.h + q) % 4), e = m >= 0 ? c.E[ek(c.at, m)] : null; return e == null ? -1 : e; }) }; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'play' || g.busy || a.k !== 'row' || a.u !== c.u || !this.oar(i) || !(a.v >= 0 && a.v < 4)) return; const d = (c.h + a.v) % 4, m = stepTo(c.at, d); if (m < 0 || c.E[ek(c.at, m)] == null) return; c.u++; c.at = m; c.h = d; c.log.push(a.v); Snd.fx('oar'); this.draw();
  if (c.pat.includes(m)) { g.x.cn = (g.x.cn || 0) + 1; Snd.fx('bell'); g.st = 'x'; sync(); if (g.x.cn === 1 || g.x.cn === 4) { if (!(await say('v_cnbad'))) return; } else { const al = alive(); await wait(1200); if (!al()) return; } g.st = 'play'; c.at = c.starts[rnd(c.starts.length)]; c.h = rnd(4); c.log = []; this.draw(); return sync(); }
  if (m === c.goal) return this.land(); sync();
 },
 async land() { const g = G(), al = alive(); g.st = 'won'; Snd.fx('good'); sync(); await wait(1000); if (!al()) return; if (g.c.r === 0) { if (await say('v_cn2')) this.leg(1); return; } win('v_canal', 'v_cnwin'); }, solve() { this.land(); },
};
// riddles for the glass door; each has exactly one answer on this door. Cells are counted as the one inside sees them.
const RID = [
 { f: (g, i, e, c) => g.e[i] === e && g.c[i] === c, s: { en: (e, c) => `${cap(e)}, on ${c} glass.`, pl: (e, c) => `${cap(e)} na ${LOC[c]} szkle.` } },
 { f: (g, i, e, c) => g.e[i] === e && i > 3 && g.c[i - 4] === c, s: { en: (e, c) => `${cap(e)}, with ${c} glass directly above it.`, pl: (e, c) => `${cap(e)}, a tuż wyżej szkło ${c}.` } },
 { f: (g, i, e, c) => g.c[i] === c && i < 12 && g.e[i + 4] === e, s: { en: (e, c) => `${cap(c)} glass, with ${e} directly below it.`, pl: (e, c) => `Szkło ${c}, a tuż niżej ${e}.` } },
 { f: (g, i, e, c) => g.e[i] === e && i % 4 > 0 && g.c[i - 1] === c, s: { en: (e, c, n) => `${cap(e)}, with ${c} glass directly to its left, as ${n} sees it.`, pl: (e, c, n) => `${cap(e)}, a tuż po lewej szkło ${c}. Lewa strona to ta, którą widzi ${n}.` } },
 { f: (g, i, e, c) => g.c[i] === c && g.e.filter(x => x === e).length === 1 && (g.e.indexOf(e) >> 2) === i >> 2 && g.e.indexOf(e) !== i, s: { en: (e, c) => `${cap(c)} glass, in the same row as the only ${e.replace('the ', '')} on the door.`, pl: (e, c, n, k) => `Szkło ${c} w tym samym rzędzie co ${ONE[k]} ${e} na drzwiach.` } },
];
const cap = s => s[0].toUpperCase() + s.slice(1), LOC = { czerwone: 'czerwonym', niebieskie: 'niebieskim', zielone: 'zielonym', złote: 'złotym', fioletowe: 'fioletowym' }, ONE = { fish: 'jedyna', key: 'jedyny', moon: 'jedyny', crown: 'jedyna', bird: 'jedyny', rose: 'jedyna', ship: 'jedyny', eye: 'jedyne' };
function door() { for (;;) { const g = { e: Array.from({ length: 16 }, () => EK[rnd(8)]), c: Array.from({ length: 16 }, () => CK[rnd(5)]) }, used = [], q = []; for (let k = 0; k < 5; k++) { const c = []; for (const e of EK) for (const col of CK) { const hit = [...Array(16).keys()].filter(i => RID[k].f(g, i, e, col)); if (hit.length === 1 && !used.includes(hit[0]) && (k === 4 || g.e.filter(x => x === e).length > 1) && g.c.filter(x => x === col).length > 1) c.push([k, e, col, hit[0]]); } if (!c.length) break; const p = c[rnd(c.length)]; used.push(p[3]); q.push(p); } if (q.length === 5) return { ...g, q }; } }
CH.v_glass = {
 async enter() { Snd.music('v_think'); Snd.amb('v_amb'); Snd.preload(['pane', 'bell']); setBg('v_door'); hud(prog()); G().st = 'intro'; if (!(await say('v_gl1'))) return; const g = G(); g.st = 'play'; g.c = { ...door(), n: 0 }; this.f = [-1, -1]; this.h = 0; this.lock = 0; this.draw(); sync(); },
 rid() { const c = G().c, [k, e, col] = c.q[c.n], l = G().lang; return RID[k].s[l](t('v_em')[e], t('v_co')[col], esc(nm(0)), e); },
 draw(x) { const c = G().c; hud(prog() + `<div class="vrid"><small>${t('v_g_n', c.n + 1)}</small><p>${this.rid()}</p><em>${t('v_g_in', esc(nm(0)), esc(nm(1)))}</em></div><div class="vbolts">${[0, 1, 2, 3, 4].map(k => `<i class="${k < c.n ? 'on' : ''}"></i>`).join('')}</div>${x ? `<div class="tip">${x}</div>` : ''}`); },
 hint: () => (G().st === 'play' ? 'v_glass' : null),
 view(i) { const c = G().c; return G().st === 'play' ? { n: c.n, inside: i === 0, g: i === 0 ? c.c : c.e } : {}; },
 live(i, l) { if (l.pane == null || G().st !== 'play') return; const q = +l.pane; this.f[i] = q < 0 || q > 15 ? -1 : i === 1 ? (q >> 2) * 4 + 3 - q % 4 : q; this.h = 0; },
 act() {},
 tick(dt) {
  const g = G(); if (g.st !== 'play' || g.busy) return; const [a, b] = this.f, two = a >= 0 && b >= 0; if (this.lock > 0) { this.lock -= dt; if (!two) this.lock = Math.min(this.lock, .2); return; }
  if (!two) { if (this.msg) { this.msg = 0; this.draw(); } this.h = 0; return; } this.h += dt; if (this.h < .8) return; if (a !== b) { if (!this.msg) { this.msg = 1; this.draw(t('v_g_two')); } return; } this.lock = 2; this.h = 0;
  if (a === g.c.q[g.c.n][3]) { g.c.n++; Snd.fx('pane'); if (g.c.n === 5) { const n = g.c.n; g.c.n = 4; this.draw(); K.el.hud.querySelectorAll('.vbolts i')[4].className = 'on'; g.c.n = n; return win('v_glass', 'v_glwin'); } this.draw(); sync(); } else { g.x.gl = (g.x.gl || 0) + 1; Snd.fx('bell'); if (g.x.gl === 1 || g.x.gl === 5) quip('v_glbad'); }
 },
 solve() { const g = G(); g.c.n++; Snd.fx('pane'); if (g.c.n >= 5) return win('v_glass', 'v_glwin'); this.draw(); sync(); },
};
const BK = { red: '#a8323f', gold: '#d9a53a', white: '#efe6da', violet: '#6d4a96', black: '#2b2430', blue: '#2f5c9c', green: '#2f7a5a' }, BH = { red: 82, gold: 70, white: 92, violet: 76, black: 88, blue: 66, green: 80 };
const book = (c, cls, x) => `<i class="bk ${cls || ''}" style="--c:${BK[c]};--h:${BH[c]}%" ${x || ''}><u></u></i>`;
CH.v_books = {
 async enter() { Snd.music('v_think'); Snd.amb('v_amb'); Snd.preload(['book', 'vault']); setBg('v_library'); G().st = 'intro'; const g = G(); g.c = { o: D.start.slice(), n: 0 }; this.draw(); if (!(await say('v_bk1'))) return; g.st = 'play'; sync(); },
 draw(m) { hud(prog() + `<div class="vshelf">${G().c.o.map(c => book(c, G().c.last && G().c.last.includes(c) ? 'mv' : '')).join('')}</div>${m ? `<div class="tip">${m}</div>` : ''}`); },
 hint: () => (G().st === 'play' ? 'v_books' : null),
 view(i) { const g = G(); return g.st === 'play' ? { o: g.c.o, i } : g.st === 'letter' ? { i, ok: g.c.ok[i] } : {}; },
 async act(i, a) {
  const g = G(), c = g.c; if (g.busy) return;
  if (g.st === 'play' && a.k === 'swap' && c.o.includes(a.a) && c.o.includes(a.b) && a.a !== a.b) { const x = c.o.indexOf(a.a), y = c.o.indexOf(a.b); [c.o[x], c.o[y]] = [c.o[y], c.o[x]]; c.last = [a.a, a.b]; Snd.fx('book'); this.draw(); c.last = null; sync(); }
  if (g.st === 'play' && a.k === 'pull') { if (c.o.join() === D.order.join()) return this.good(); c.n++; Snd.fx('bad'); if (c.n === 1 || c.n % 4 === 0) quip('v_bkbad'); }
  if (g.st === 'letter' && a.k === 'read' && !c.ok[i]) { c.ok[i] = 1; sync(); if (ok2(c.ok)) { g.x.let = 1; hud(prog()); g.st = 'x'; if (await say('v_lt')) go('v_gallery'); } }
 },
 good() { Snd.fx('vault'); win('v_books', 'v_bkwin', () => { const g = G(); g.st = 'letter'; g.c = { ok: [0, 0] }; hud(prog() + note(t('v_e_letter'), t('v_l_tv'))); sync(); }); }, solve() { G().c.o = D.order.slice(); this.draw(); this.good(); },
};
CH.v_gallery = {
 async enter() { Snd.music('v_theme'); Snd.amb('v_amb'); setBg('v_gallery'); hud(prog()); G().st = 'intro'; if (!(await say('v_ga1'))) return; const g = G(); g.st = 'play'; g.c = { f: [], p: [null, null], at: [0, 0], m: '' }; this.draw(); sync(); },
 draw() { const c = G().c; hud(prog() + note(t('v_a_tv'), t('v_a_n', c.f.length)) + `<div class="vdots">${D.diff.map((_, k) => `<i class="${k < c.f.length ? 'on' : ''}"></i>`).join('')}</div>${c.m ? `<div class="tip">${c.m}</div>` : ''}`); },
 hint: () => (G().st === 'play' ? 'v_gallery' : null),
 view(i) { const c = G().c; return G().st === 'play' ? { i, f: c.f, pin: c.p[i] } : {}; },
 act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'play' || g.busy || a.k !== 'pin') return; const x = +a.x, y = +a.y; if (!(x >= 0 && x <= 100 && y >= 0 && y <= 100)) return; c.p[i] = [x, y]; const o = c.p[other(i)];
  if (!o) { c.m = t('v_a_one', esc(nm(i))); this.draw(); return sync(); } const inb = p => D.diff.findIndex(d => p[0] >= d.b[0] - 1 && p[0] <= d.b[2] + 1 && p[1] >= d.b[1] - 1.5 && p[1] <= d.b[3] + 1.5), k = inb(c.p[i]), k2 = inb(o);
  if (k >= 0 && k === k2 && !c.f.includes(k)) { c.f.push(k); c.p = [null, null]; c.m = t('v_a_hit', tx(D.diff[k])); Snd.fx('good'); this.draw(); if (c.f.length === 6) return this.good(); return sync(); }
  const near = Math.hypot(x - o[0], (y - o[1]) * .5625) < 6; c.m = t(near ? 'v_a_same' : 'v_a_far'); if (near) { c.p = [null, null]; Snd.fx('bad', .5); } this.draw(); sync();
 },
 async good() { const al = alive(); G().st = 'won'; sync(); await wait(1200); if (!al()) return; hud(prog() + '<div class="vboth"><img src="img/v_pa.webp" alt=""><img src="img/v_pb.webp" alt=""></div>'); win('v_gallery', 'v_gawin'); }, solve() { G().c.f = [0, 1, 2, 3, 4, 5]; this.draw(); this.good(); },
};
CH.v_scales = {
 async enter() { Snd.music('v_think'); Snd.amb(null); Snd.preload(['scale', 'vault']); setBg('v_vault'); G().st = 'intro'; const g = G(); g.c = { s: [[], []], tilt: -1, n: 0, m: '' }; this.draw(); if (!(await say('v_sc1'))) return; g.st = 'play'; sync(); },
 draw() { const c = G().c, it = [0, 1].flatMap(i => c.s[i].map(k => tx(D.wn[i][k]))); hud(prog() + `<div class="vsc" style="--a:${c.tilt * 9}deg"><div class="arm"><div class="dish l"><b>${G().lang === 'pl' ? 'Święty' : 'Saint'}</b><span>40</span></div><div class="dish r">${it.map(x => `<em>${x}</em>`).join('')}</div></div><div class="post"></div></div><div class="tip">${c.m || t('v_s_tv')}</div>`); },
 hint: () => (G().st === 'play' ? 'v_scales' : null),
 view(i) { return G().st === 'play' ? { i, s: G().c.s[i] } : {}; },
 act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'play' || g.busy) return; if (a.k === 'put' && a.v >= 0 && a.v < 5) { const s = c.s[i], k = +a.v; if (s.includes(k)) s.splice(s.indexOf(k), 1); else { if (s.length === 2) s.shift(); s.push(k); } c.m = ''; c.tilt = -1; Snd.fx('good', .3); this.draw(); sync(); }
  if (a.k === 'weigh') { if (c.s[0].length < 2 || c.s[1].length < 2) { c.m = t('v_s_need'); this.draw(); return; } const w = [0, 1].reduce((n, j) => n + c.s[j].reduce((m, k) => m + D.w[j][k], 0), 0); Snd.fx('scale'); c.tilt = w === D.want ? 0 : w < D.want ? -1 : 1; if (w === D.want) { c.m = ''; this.draw(); return this.good(); } c.n++; c.m = t(w < D.want ? 'v_s_hi' : 'v_s_lo'); this.draw(); sync(); if (c.n === 1 || c.n % 5 === 0) quip('v_scbad'); }
 },
 good() { win('v_scales', 'v_scwin'); }, solve() { const c = G().c; c.s = [[2, 3], [2, 3]]; c.tilt = 0; c.m = ''; this.draw(); this.good(); },
};
const port = (c, r) => `<div class="vport ${c}"><i class="l"></i>${r ? '<i class="r"></i>' : ''}</div>`;
CH.v_end = {
 async enter() {
  const g = G(), al = alive(); g.st = 'intro'; g.c = {}; g.x.her = 1; TV.face.l = 'v_her'; Snd.music(null); Snd.amb(null); Snd.preload(['join', 'vault']); setBg('v_frame'); hud(''); Snd.fx('vault'); await wait(2600); if (!al()) return; put(port('one', 0)); Snd.music('v_fog'); if (!(await say('v_en1'))) return; put(port('two', 1)); if (!(await say('v_en2', 'v_b1', 'v_en3'))) return; this.seals();
 },
 seals() { const g = G(); g.x.lock = lockset(); g.st = 'seals'; g.c = { got: [], bad: 0, u: 0 }; this.draw(); sync(); },
 draw() { const c = G().c; hud(`<div class="vlock">${[0, 1, 2, 3].map(k => (c.got[k] != null ? sealSvg(...G().x.lock.keys[c.got[k]]) : '<i></i>')).join('')}</div><div class="tip">${t('v_e_tv')}</div>`); },
 hint: () => ({ seals: 'v_seals', hands: 'v_hands' })[G().st] || null,
 view(i) { const g = G(); return g.st === 'seals' ? { i, half: g.x.lock.code.map(q => q[i]), keys: g.x.lock.keys, n: g.c.got.length, u: g.c.u } : g.st === 'hands' ? { i } : {}; },
 act(i, a) {
  const g = G(), c = g.c; if (g.st !== 'seals' || g.busy || a.k !== 'seal' || a.u !== c.u || !(a.v >= 0 && a.v < 12)) return; c.got.push(+a.v); c.u++; Snd.fx('good', .4); this.draw(); if (c.got.length < 4) return sync();
  const L = g.x.lock, ok = c.got.every((k, n) => L.keys[k].join() === L.code[n].join()); if (ok) return this.whole(); c.bad++; const al = alive(); g.st = 'x'; Snd.fx('bad'); sync(); (async () => { await wait(1200); if (!al()) return; c.got = []; if (c.bad === 1 || c.bad === 3) { if (!(await say('v_enbad'))) return; } g.st = 'seals'; this.draw(); sync(); })();
 },
 async whole() {
  const g = G(), al = alive(); g.st = 'x'; sync(); Snd.fx('vault'); await wait(1800); if (!al()) return; const L = D.letter[g.lang]; hud(`<div class="vletter">${L.map(([a, b], n) => `<p style="animation-delay:${n * 1.5 + .3}s">${a} <b>${b}</b></p>`).join('')}</div>`); await wait(L.length * 1500 + 5200); if (!al()) return; if (!(await say('v_enok', 'v_b2'))) return; await wait(1400); if (!al()) return; hud(''); if (!(await say('v_hold'))) return;
  g.st = 'hands'; g.c = { h: 0 }; this.on = [0, 0]; hud(`<div class="tip">${t('v_e_holdtv')}</div>`); sync();
 },
 live(i, l) { if (l.hand == null) return; this.on = this.on || [0, 0]; this.on[i] = l.hand ? 1 : 0; const p = K.el.scene.querySelectorAll('.vport i')[i]; if (p) p.classList.toggle('held', !!l.hand); },
 tick(dt) { const g = G(); if (g.st !== 'hands' || !this.on) return; g.c.h = this.on[0] && this.on[1] ? g.c.h + dt : Math.max(0, g.c.h - dt * 2); const p = K.el.scene.querySelector('.vport'); if (p) p.style.setProperty('--g', Math.max(0, 1 - g.c.h / 3)); if (g.c.h >= 3) this.join(); },
 async join() { const g = G(), al = alive(); g.st = 'x'; sync(); const p = K.el.scene.querySelector('.vport'); if (p) p.classList.add('joined'); hud(''); Snd.fx('join'); Snd.music('v_dawn', false); await wait(4200); if (!al()) return; if (!(await say('v_b3', 'v_l3', 'v_b4'))) return; await wait(700); if (al()) go('v_out'); },
 solve() { const g = G(); if (g.st === 'seals') return this.whole(); if (g.st === 'hands') return this.join(); },
};
CH.v_out = {
 async enter() {
  const g = G(), al = alive(); TV.face.l = 'v_her'; K.done('v_end'); K.saveOff(); Snd.amb(null); Snd.music('v_dawn', false); if (!g.when) g.when = Date.now(); setBg('v_dawn', false, true); g.busy = 1; sync(); await film('v_dawn', true); if (!al()) return; g.busy = 0; const m = Math.round(g.ms / 60000), s = m + g.n.hints * 2 + g.n.skips * 8; g.st = 'page'; g.c = { m, h: g.n.hints, r: s < 60 ? 0 : s < 95 ? 1 : 2, when: g.when }; filmOff(); sync();
  hud(`<div class="page"><h1>${t('v_out_h')}</h1><p class="names">${[0, 1].map(i => `<span>${crest((g.x.mask || ['cat', 'moon'])[i])}${esc(nm(i))}</span>`).join('')}</p><p>${t('v_out_s')}</p><dl><dt>${t('v_out_time')}</dt><dd>${m} min</dd><dt>${t('v_out_h2')}</dt><dd>${g.n.hints}</dd></dl><p class="rank">${g.lang === 'pl' ? '„' : '“'}${t('v_rank')[g.c.r]}”</p></div>`); await wait(5000); if (al()) quip('v_end');
 },
 view() { const g = G(); return g.st === 'page' ? { ...g.c, names: [nm(0), nm(1)] } : {}; }, act(i, a) { if (a.k === 'again') K.again(); },
};
TV.add({ id: 'venice', title: 'v_title', tag: 'v_tag', note: 'v_note', bg: 'v_cover', mark: 'Venezia ½', first: 'v_board', line: 'v_in1', order: ORDER, quips: ['v_h1', 'v_h2'], solo: 0, music: 'v_theme', amb: 'v_amb' }, CH);
Object.assign(TV.face, { l: 'v_letter', b: 'v_him' });
Object.assign(TV.vo, { v_board: 'v_in v_bd', v_canal: 'v_cn', v_glass: 'v_gl', v_books: 'v_bk v_lt', v_gallery: 'v_ga', v_scales: 'v_sc', v_end: 'v_en1 v_en2 v_b1 v_en3 v_enbad v_enok v_b2 v_hold', v_out: 'v_end' });
Object.assign(Scene.NIGHTS, { v_board: ['v_canal', 'v_letter'], v_canal: ['v_canal'], v_glass: ['v_door'], v_books: ['v_library'], v_gallery: ['v_gallery', 'v_pa', 'v_pb'], v_scales: ['v_vault'], v_end: ['v_frame', 'v_portrait', 'v_her', 'v_him'], v_out: ['v_dawn', 'last_v_dawn'] });
DATA.veniceTest = { lagoon, door, RID, lockset, stepTo, ek, W, HH, EK, CK };

/* ====================================================================== the phones ====================================================================== */
const Q = Phone.kit, { $, $$, big, btn, act, live, L, C, ot, buzz } = Q, p = Q.t, ptx = Q.tx;
let mk = [], names = [];
const seam = c => D.letter[Q.lang].map((r, n) => { const k = D.rows.indexOf(n); return `<p>${c.half && k >= 0 && c.i === 1 ? sealSvg(0, c.half[k], 'r') : ''}<span>${r[c.i]}</span>${c.half && k >= 0 && c.i === 0 ? sealSvg(c.half[k], 0, 'l') : ''}</p>`; }).join('');
const SCR = {
 vcard: { cls: 'scroll', k: c => c.done, h: c => (c.done ? big(p('v_wait')) : `<div class="cardf"><h1>${p('v_card')}</h1><label>${p('v_name')}<input name="vn" maxlength="14" autocomplete="off" value="${esc(names[Q.me()] || (Q.v.p[Q.me()] || {}).n || '')}"></label><fieldset><legend>${p('v_mask')}</legend><div class="crests vm">${D.masks.map(m => `<button data-a="v-mask" data-v="${m}" aria-pressed="${mk[Q.me()] === m}" aria-label="${m}">${crest(m)}</button>`).join('')}</div></fieldset>${btn('v-card', p('v_in'), 'main')}</div>`), u: c => { if (!c.done) $('[data-a=v-card]').disabled = !($('[name=vn]').value.trim() && mk[Q.me()]); } },
 vcanal: { cls: 'scroll', k: c => c.r + '' + c.oar + (c.oar ? c.u + c.v : ''), h: c => (c.oar ? `<p class="small">${p('v_c_oar')}</p><div class="voar">${[['f', 0], ['l', 3], ['r', 1], ['b', 2]].map(([n, q]) => `<button data-a="v-row" data-v="${q}" class="o${n}" ${c.v[q] < 0 ? 'disabled' : ''}>${c.v[q] < 0 ? `<em>${p('v_c_wall')}</em>` : MK[c.v[q]]}<b>${p('v_c_' + n)}</b></button>`).join('')}<div class="vboat"><svg viewBox="0 0 60 100"><path d="M30 4q18 30 14 60-2 24-14 32Q18 88 16 64 12 34 30 4z" fill="${INK}" stroke="${GO}" stroke-width="3"/><path d="M22 52h16v14H22z" fill="${RO}"/></svg></div></div><p class="small">${p('v_c_help')}</p>` : `<p class="small">${p('v_c_map')}</p>${mapSvg(c)}<p class="vleg"><i class="g"></i>${p('v_c_goal')}<i class="w"></i>${p('v_c_pat')}</p><p class="small">${p('v_c_help')}</p>`) },
 vglass: { k: c => c.inside + '', h: c => `<p class="small">${p(c.inside ? 'v_g_col' : 'v_g_pic')}</p><div class="vpanes ${c.inside ? 'in' : 'out'}" data-pad="v-pane">${Array.from({ length: 16 }, (_, i) => { const x = c.g[c.inside ? i : (i >> 2) * 4 + 3 - i % 4]; return c.inside ? `<i style="--c:${COL[x]}"></i>` : `<i><svg viewBox="0 0 100 100">${EM[x]}</svg></i>`; }).join('')}</div><p class="small">${p('v_g_how')}</p>`, on: () => live({ pane: -1 }), u: c => { if (L.n != null && c.n > L.n) buzz([60, 40, 60]); L.n = c.n; } },
 vbooks: { cls: 'scroll', k: c => (L.o || c.o).join() + L.b, h: c => { const o = c.o; return `<p class="small">${p('v_b_swap')}</p><div class="vsh"><small>${p('v_b_left')}</small><div>${o.map(q => `<button data-a="v-book" data-v="${q}" aria-pressed="${L.b === q}">${book(q)}</button>`).join('')}</div><small>${p('v_b_right')}</small></div><div class="clues"><h2>${p('v_b_h')}</h2>${D.clues[c.i].map(q => `<p>${ptx(q)}</p>`).join('')}<h2>${p('v_b_cat')}</h2>${D.cat[c.i].map(q => `<p class="ct"><i style="background:${BK[q]}"></i>${ptx(D.cname[q])}: ${ptx({ en: '“' + D.titles[q].en + '”', pl: '„' + D.titles[q].pl + '”' })}</p>`).join('')}</div>${btn('v-pull', p('v_b_go'), 'main')}`; } },
 vlet: { cls: 'edge', k: c => c.ok, h: c => (c.ok ? big(p('v_l_wait', ot())) : `<h1>${p('v_l_h')}</h1><div class="vhalf h${c.i}">${seam(c)}</div>${btn('v-read', p('v_l_ok'), 'main')}`) },
 vgal: { k: () => '', h: c => `<div class="vpaint" data-pad="v-pan"><div class="vp"><img src="img/${c.i ? 'v_pb' : 'v_pa'}.webp" alt="" draggable="false"><span></span></div></div><div class="vmini"><i></i></div><p class="small vgn"></p><p class="small">${p('v_a_how')}</p>`, on: () => { if (L.x == null) { L.x = 50; L.y = 50; } pan(); }, u: c => { $('.vgn').textContent = p('v_a_n', c.f.length); if (L.n != null && c.f.length > L.n) buzz([60, 40, 60]); L.n = c.f.length; $('.vp span').innerHTML = c.f.map(k => { const b = D.diff[k].b; return `<u style="left:${b[0]}%;top:${b[1]}%;width:${b[2] - b[0]}%;height:${b[3] - b[1]}%"></u>`; }).join('') + (c.pin ? `<s style="left:${c.pin[0]}%;top:${c.pin[1]}%"></s>` : ''); } },
 vscales: { cls: 'scroll', k: c => c.s + '', h: c => `<p class="small">${p('v_s_you')}</p><div class="vw">${D.wn[c.i].map((w, k) => `<button data-a="v-put" data-v="${k}" aria-pressed="${c.s.includes(k)}">${ptx(w)}</button>`).join('')}</div><div class="clues"><h2>${p('v_s_note', ot())}</h2>${D.wt[c.i].map(q => `<p>${ptx(q)}</p>`).join('')}</div>${btn('v-weigh', p('v_s_go'), 'main')}` },
 vseals: { cls: 'edge', k: c => (L.lk ? 'k' : '') + c.u, h: c => `<div class="vhalf h${c.i}">${seam(c)}</div><div class="vtabs">${btn('v-tab', p(L.lk ? 'v_e_letter' : 'v_e_seals'), 'main')}</div>${L.lk ? `<div class="vkeys"><p class="small">${p('v_e_lock')}</p><div>${c.keys.map((q, k) => `<button data-a="v-seal" data-v="${k}">${sealSvg(...q)}</button>`).join('')}</div><p class="vgot">${[0, 1, 2, 3].map(k => `<i class="${k < c.n ? 'on' : ''}"></i>`).join('')}</p>${btn('v-tab', p('v_e_letter'), 'quiet')}</div>` : ''}` },
 vhands: { cls: 'edge full', k: () => '', h: c => `<div class="vhand h${c.i}" data-pad="v-hand"><b>${p('v_e_hold', p(c.i ? 'v_e_his' : 'v_e_her'))}</b></div>`, on: () => live({ hand: 0 }) },
 vout: { cls: 'scroll', k: () => '', h: () => `<div class="mid"><canvas class="keep" width="1080" height="1440"></canvas>${btn('v-save', p('v_save'), 'main')}${btn('again', p('another'), 'quiet')}</div>`, on: c => picture(c) },
};
const Z = 2.7;
function pan() { const e = $('.vpaint'), v = $('.vp'); if (!e) return; const w = e.clientWidth, h = e.clientHeight, H = h * Z / 1.6, Wd = H / .5627; const mx = w / Wd * 50, my = h / H * 50; L.x = Math.max(mx, Math.min(100 - mx, L.x)); L.y = Math.max(my, Math.min(100 - my, L.y)); v.style.width = Wd + 'px'; v.style.height = H + 'px'; v.style.transform = `translate3d(${w / 2 - L.x / 100 * Wd}px,${h / 2 - L.y / 100 * H}px,0)`; L.W = Wd; L.H = H; const m = $('.vmini i'); m.style.cssText = `left:${L.x - mx}%;top:${L.y - my}%;width:${mx * 2}%;height:${my * 2}%`; }
addEventListener('resize', () => { if ($('.vpaint')) pan(); });
const cell = (e, el) => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 4 | 0, y = (e.clientY - r.top) / r.height * 4 | 0; return e.clientX < r.left || e.clientY < r.top || x > 3 || y > 3 ? -1 : y * 4 + x; };
const touch = (el, i) => { [...el.children].forEach((q, k) => q.classList.toggle('on', k === i)); if (L.pane !== i) { L.pane = i; live({ pane: i }); if (i >= 0) buzz(12); } };
let hb = 0;
const pads = {
 'v-pane': { down: (e, el) => touch(el, cell(e, el)), move: (e, el) => touch(el, cell(e, el)), up: (e, el) => touch(el, -1) },
 'v-hand': { down(e, el) { el.classList.add('on'); live({ hand: 1 }); buzz(30); clearInterval(hb); hb = setInterval(() => { buzz(20); live({ hand: 1 }); }, 700); }, up(e, el) { el.classList.remove('on'); clearInterval(hb); live({ hand: 0 }); } },
 'v-pan': { down(e, el, d) { d.x = e.clientX; d.y = e.clientY; d.x0 = L.x; d.y0 = L.y; d.far = 0; }, move(e, el, d) { const x = e.clientX - d.x, y = e.clientY - d.y; d.far = Math.max(d.far, Math.hypot(x, y)); L.x = d.x0 - x / L.W * 100; L.y = d.y0 - y / L.H * 100; pan(); }, up(e, el, d) { if (d.far > 9) return; const r = el.getBoundingClientRect(), x = L.x + (e.clientX - r.left - r.width / 2) / L.W * 100, y = L.y + (e.clientY - r.top - r.height / 2) / L.H * 100; buzz(15); act({ k: 'pin', x: +x.toFixed(1), y: +y.toFixed(1) }); } },
};
function click(a, x, b, c) {
 if (!a.startsWith('v-')) return false; const m = a.slice(2);
 if (m === 'mask') { mk[Q.me()] = x; $$('[data-a=v-mask]').forEach(q => q.setAttribute('aria-pressed', q === b)); SCR.vcard.u(c); } else if (m === 'card') act({ k: 'vcard', name: $('[name=vn]').value, m: mk[Q.me()] });
 else if (m === 'row') act({ k: 'row', v: +x, u: c.u }); else if (m === 'book') { if (L.b && L.b !== x) { act({ k: 'swap', a: L.b, b: x }); L.b = null; } else L.b = L.b === x ? null : x; Q.render(); } else if (m === 'pull') act({ k: 'pull' }); else if (m === 'read') act({ k: 'read' });
 else if (m === 'put') act({ k: 'put', v: +x }); else if (m === 'weigh') act({ k: 'weigh' }); else if (m === 'tab') { L.lk = !L.lk; Q.render(); } else if (m === 'seal') act({ k: 'seal', v: +x, u: c.u }); else if (m === 'save') Q.savePic($('.keep'), 'the-other-half.png'); return true;
}
Phone.add({ screens: SCR, map: { v_board: { cards: 'vcard' }, v_canal: { play: 'vcanal' }, v_glass: { play: 'vglass' }, v_books: { play: 'vbooks', letter: 'vlet' }, v_gallery: { play: 'vgal' }, v_scales: { play: 'vscales' }, v_end: { seals: 'vseals', hands: 'vhands' }, v_out: { page: 'vout' } }, click, pads });
document.addEventListener('input', e => { if (e.target.name === 'vn') { names[Q.me()] = e.target.value; SCR.vcard.u(C()); } });
async function picture(c) {
 const cv = $('.keep'), g = cv.getContext('2d'), WW = 1080, HT = 1440; g.fillStyle = PLU; g.fillRect(0, 0, WW, HT); const [im] = await Promise.all([Q.load('img/v_portrait.webp'), document.fonts ? Promise.all(['700 60px Bodo', 'italic 400 34px Bodo', '500 34px Aleg'].map(f => document.fonts.load(f, 'Aąę'))).catch(() => {}) : 0]);
 g.fillStyle = GO; g.fillRect(50, 50, 980, 578); if (im) g.drawImage(im, 0, 0, im.width, im.height, 68, 68, 944, 531); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(68, 68, 944, 531); g.textAlign = 'center';
 const fit = (s, f, y, z0, max) => { let z = z0; do { g.font = f.replace('#', z); z -= 1; } while (g.measureText(s).width > (max || 940) && z > 18); g.fillText(s, WW / 2, y); };
 g.fillStyle = PA; fit(`${c.names[0]} ½ ${c.names[1]}`, '700 #px Bodo', 735, 78); g.fillStyle = GO; fit(p('v_out_s'), '500 #px Aleg', 795, 36); g.fillStyle = PA; D.letter[Q.lang].forEach(([a, b], i) => fit(`${a} ${b}`, 'italic 400 #px Bodo', 880 + i * 58, 36));
 g.fillStyle = GO; fit(`${new Date(c.when).toLocaleDateString(Q.lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}   ${p('v_out_time')}: ${c.m} min   ${p('v_out_h2')}: ${c.h}`, '500 #px Aleg', 1330, 34); fit(`${Q.lang === 'pl' ? '„' : '“'}${p('v_rank')[c.r]}”`, 'italic 400 #px Bodo', 1388, 34);
}
})();
