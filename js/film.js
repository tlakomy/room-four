// Lip Service. One silent film on the TV, two private soundtracks in two pairs of ears. TV chapters first, phone screens below.
// Do not read before playing: this file holds every answer.
(() => {
'use strict';
const K = TV.kit, { esc } = Scene, { $, rnd, shuffle, other, both, wait, hud, put, say, quip, sync, setBg, film, filmOff, veil, go, nm, tx } = K, t = K.T, FAST = K.FAST;
const G = () => K.G, range = n => Array.from({ length: n }, (_, i) => i), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), LG = () => (G().lang === 'pl' ? 'pl' : 'en');
const ORDER = ['f_dance', 'f_glass', 'f_quar', 'f_phone', 'f_terr', 'f_board', 'f_true'], SAY = DATA.film.say, NAMES = { i: 'Iris', x: 'Iris', d: 'Anton', v: 'Viktor', y: 'Viktor', h: 'Viktor', k: 'Krall' };
const quo = s => (G().lang === 'pl' ? '„' : '“') + esc(s) + '”', ear = n => `audio/ear/${LG()}/${n}.mp3`, words = (id, l) => SAY[id][l === 'pl' ? 2 : 1], secs = id => SAY[id][LG() === 'pl' ? 4 : 3];

/* ====================================================================== words ====================================================================== */
Object.assign(TEXT.en, {
 f_title: 'Lip Service', f_tag: 'One silent film, two soundtracks. Each of you hears a different story.', f_note: 'A little over an hour, and tricky. You need both phones, and an earphone each. Without one, hold the phone to your ear.',
 f_tk: 'Ticket', f_tkh: 'Your ticket', f_name: 'Your name', f_tear: 'Tear it off', f_torn: 'Look at the TV.', f_one: 'Admit one',
 f_who: 'Who do you listen to?', f_whos: 'You keep this witness all evening.', f_taken: '{0} listens here', f_you: 'You', f_wit: ['Iris Vale', 'Dr Anton Reis'], f_job: ['singer', 'physician, and his oldest friend'], f_free: 'nobody yet',
 f_lh: 'Earphones in?', f_lp: 'Tap, look at her lips and listen. Nobody else can hear this.', f_lb: 'Listen', f_lb2: 'Once more', f_lq: 'What did you hear?', f_lo: ['I will never leave you.', 'I will never forgive you.', 'I will never believe you.', 'I will never forget you.'], f_lno: 'Not that one. Listen again.', f_lnone: 'Silence? Turn the volume up, and switch off silent mode.', f_lok: 'Good. Ask {0} what they heard.', f_ltv: 'What is she saying?',
 f_only: 'Only you can hear this', f_eyes: 'Eyes on the TV', f_reel: 'Reel {0}', f_skipr: 'Skip the reel', f_unl: 'Tap for sound', f_unl2: 'The phone needs one tap before it may play.',
 f_wh: 'Somebody is whispering to you', f_whr: 'Read it instead', f_whok: 'Next reel', f_whw: 'Waiting for {0}.', f_whtv: 'Changing the reel', f_whtv2: 'Your phones are talking to you. One each.',
 f_scr: 'Script', f_scrh: 'What {0} told you', f_scrn: 'Only you have heard this.',
 f_dh: 'Which two does the picture prove false?', f_dp: 'The reel keeps running on the TV. Tap ▶ to hear a line again.', f_dgo: 'These two are lies', f_dok: 'You have both. Help {0}.', f_dtv: 'Two lines from each witness are lies', f_dn: '{0} of 2', f_dno: 'Not these two.',
 f_ready: 'Ready', f_rdw: 'Waiting for {0}.', f_gr: 'Follow the powder', f_grp: 'When the lamp goes out, two glasses change places. You will hear one number, {0} the other.', f_gtv: 'Glass {0} of 2', f_gp: 'Where is the powder?', f_gpp: 'You both have to point at the same place.', f_gsee: 'The powder is in this one', f_gdiff: 'Two people, one glass, please', f_glis: 'Watch the tray, listen to your ear', f_gdark: 'Listen',
 f_qh: 'Put {0} in order', f_qhow: 'Your lines are numbers {0}. The ones in between are on the other phone.', f_qgo: 'Play the quarrel', f_qtv: 'Krall, Viktor, Krall, Viktor…', f_qup: 'Up', f_qdn: 'Down', f_qok: 'In place',
 f_ph: 'You hear digits {0}', f_php: 'One click is a one, ten clicks are a nought. Write down yours, then look the number up together.', f_phd: 'Dial it again', f_phon: 'Listen and count…', f_phb: 'Telephone directory', f_phc: 'Ring', f_phtv: 'Count the clicks', f_phtv2: 'Which number was that?', f_phr: 'Call {0} of 2', f_phring: 'Ringing {0}', f_phno: 'Wrong number',
 f_dir: ['Harbour, boat hire', 'Carpentry Brzoza', 'Nowak’s Fish', 'Hotel laundry', 'Fire brigade', 'Florist Mimosa'],
 f_th: 'Your sounds', f_thp: 'In your ear, the sounds {0} has to play. Shout them out.', f_thr: 'You play what {0} shouts. {0} plays what you shout.', f_pad: { steps: 'Footsteps', snore: 'Snoring', firework: 'Firework', kiss: 'Kiss', lantern: 'Lantern', splash: 'Splash', gasp: 'Gasp' }, f_ttv: 'Play the sounds', f_tneed: 'You need {0}', f_tget: '{0} of 13',
 f_dq: 'What is missing on the disc?', f_dqp: 'One of these should be there and is not. Agree on one.', f_disc: ['The bells', 'The fireworks', 'The sea', 'The splash'], f_dag: 'Play the disc again', f_dtw: 'The radio, New Year’s Eve 1929',
 f_same: 'You have to say the same.', f_agree: 'Both of you tap the same one.',
 f_b1: 'What do they both swear to?', f_b1p: 'Pick one of your lines. {0} picks the line that says the same.', f_b1tv: 'Four things both witnesses swear to', f_bx: 'These two do not say the same thing', f_picked: 'Picked. {0} is still looking.',
 f_b2: 'Which one did you simply believe?', f_fact: { snow: 'It was snowing', lamp: 'The doctor had a lantern', drank: 'Viktor drank the powder', dead: 'Viktor died' }, f_chk: { snow: 'you saw it', lamp: 'you saw it', drank: 'you caught them', dead: '…' },
 f_b3: 'How was it done?', f_b3p: 'Tap a gap, then something you have. The rest is with {0}.', f_need: ['So that Krall sees nothing', 'So that the boat knows where', 'So that he lands softly', 'So that he can leave the cliff', 'So that nobody finds him'], f_ev: { powder: 'Sleeping powder', key: 'Gate key', lantern: 'Lantern', boat: 'Boat', straw: 'Straw', contract: 'Torn contract', carnation: 'Carnation', hanky: 'Handkerchief' }, f_bgo: 'That is how', f_bno: '{0} of 5 are right', f_gap: 'missing',
 f_v1: 'Viktor’s real voice. Where have you heard it before?', f_v1o: ['The harbour, on the telephone', 'Otto Krall', 'The projectionist', 'The carpenter', 'Nowhere'], f_v1a: 'Hear it again', f_v1tv: 'You know this voice', f_off: 'Take your earphones out. This one is for both of you.',
 f_mh: 'Your voices, please', f_mp: 'For this you need the microphone. The recording goes only to the TV and is gone when you close that page.', f_my: 'Use my microphone', f_mn: 'I would rather not', f_mno: 'No microphone. An actor will stand in for you.', f_mtv: 'One more soundtrack, with your voices', f_mw: 'Next is {0}.',
 f_rh: 'You are {0}', f_rgo: 'Record', f_rin: 'Get ready…', f_ron: 'Speak now', f_rhear: 'Listen', f_rag: 'Again', f_rok: 'Keep it', f_rq: ['He looks at the sea. What does he say?', 'She sees him off. What does she answer?', 'His last words. What are they?', 'He has just jumped. What does she shout?'], f_rs: '{0} seconds. Anything you like.', f_rtv: '{0}, you are {1}', f_rquiet: 'That was very quiet. Closer to the phone?', f_rfail: 'That did not work. Once more?', f_voice: 'voice: {0}',
 f_z1: 'dubbed by {0} and {1}', f_z2: 'New Year’s Eve at the Echo', f_z3: 'Case closed', f_z4: 'Running time', f_z5: 'Hints', f_save: 'Save the poster', f_zn: 'Happy New Year',
});
Object.assign(TEXT.pl, {
 f_title: 'Słowo przeciw słowu', f_tag: 'Jeden niemy film, dwie ścieżki dźwiękowe. Każde z was słyszy inną historię.', f_note: 'Trochę ponad godzinę i podchwytliwie. Potrzebne są oba telefony i po słuchawce dla każdego. Bez słuchawki: telefon do ucha.',
 f_tk: 'Bilet', f_tkh: 'Twój bilet', f_name: 'Twoje imię', f_tear: 'Oderwij', f_torn: 'Patrz na telewizor.', f_one: 'Wstęp dla jednej osoby',
 f_who: 'Kogo słuchasz?', f_whos: 'Ten świadek zostaje z tobą cały wieczór.', f_taken: 'Tu słucha {0}', f_you: 'Ty', f_wit: ['Iris Vale', 'dr Anton Reis'], f_job: ['piosenkarka', 'lekarz i najstarszy przyjaciel'], f_free: 'jeszcze nikt',
 f_lh: 'Słuchawka w uchu?', f_lp: 'Dotknij, patrz na jej usta i słuchaj. Nikt inny tego nie słyszy.', f_lb: 'Posłuchaj', f_lb2: 'Jeszcze raz', f_lq: 'Co słychać?', f_lo: ['Nigdy cię nie opuszczę.', 'Nigdy ci nie wybaczę.', 'Nigdy ci nie uwierzę.', 'Nigdy cię nie zapomnę.'], f_lno: 'To nie to. Posłuchaj jeszcze raz.', f_lnone: 'Cisza? Zrób głośniej i wyłącz tryb cichy.', f_lok: 'Dobrze. Zapytaj, co usłyszy {0}.', f_ltv: 'Co ona mówi?',
 f_only: 'Słyszysz to tylko ty', f_eyes: 'Patrz na telewizor', f_reel: 'Rolka {0}', f_skipr: 'Pomiń rolkę', f_unl: 'Dotknij, żeby włączyć dźwięk', f_unl2: 'Telefon zagra dopiero po jednym dotknięciu.',
 f_wh: 'Ktoś ci coś szepcze', f_whr: 'Wolę przeczytać', f_whok: 'Następna rolka', f_whw: 'Czekamy. Kończy {0}.', f_whtv: 'Zmiana rolki', f_whtv2: 'Telefony mają wam coś do powiedzenia. Każdy co innego.',
 f_scr: 'Tekst', f_scrh: 'Zeznania: {0}', f_scrn: 'Te słowa słyszysz tylko ty.',
 f_dh: 'Które dwa zdania obala obraz?', f_dp: 'Rolka leci w kółko na telewizorze. Dotknij ▶, żeby usłyszeć zdanie jeszcze raz.', f_dgo: 'Te dwa to kłamstwa', f_dok: 'Masz oba. Szuka jeszcze {0}.', f_dtv: 'Każdy świadek skłamał dwa razy', f_dn: '{0} z 2', f_dno: 'To nie te dwa.',
 f_ready: 'Można zaczynać', f_rdw: 'Czekamy. Jeszcze nie: {0}.', f_gr: 'Pilnujcie proszku', f_grp: 'Kiedy gaśnie lampa, dwa kieliszki zamieniają się miejscami. Jeden numer usłyszysz ty, drugi {0}.', f_gtv: 'Kieliszek {0} z 2', f_gp: 'Gdzie jest proszek?', f_gpp: 'Musicie wskazać to samo miejsce.', f_gsee: 'Proszek jest w tym', f_gdiff: 'Dwie osoby, jeden kieliszek', f_glis: 'Oczy na tacę, ucho do telefonu', f_gdark: 'Słuchajcie',
 f_qh: 'Ułóż kwestie: {0}', f_qhow: 'Twoje kwestie mają numery {0}. Te pomiędzy są na drugim telefonie.', f_qgo: 'Odegraj kłótnię', f_qtv: 'Krall, Viktor, Krall, Viktor…', f_qup: 'W górę', f_qdn: 'W dół', f_qok: 'Na miejscu',
 f_ph: 'Słyszysz cyfry {0}', f_php: 'Jedno kliknięcie to jedynka, dziesięć to zero. Zapisz swoje, a potem razem znajdźcie numer.', f_phd: 'Wykręć jeszcze raz', f_phon: 'Słuchaj i licz…', f_phb: 'Książka telefoniczna', f_phc: 'Dzwoń', f_phtv: 'Liczcie kliknięcia', f_phtv2: 'Jaki to był numer?', f_phr: 'Telefon {0} z 2', f_phring: 'Dzwonimy: {0}', f_phno: 'Pomyłka',
 f_dir: ['Port, wynajem łodzi', 'Stolarnia Brzoza', 'Ryby Nowak', 'Pralnia hotelowa', 'Straż pożarna', 'Kwiaciarnia Mimoza'],
 f_th: 'Twoje dźwięki', f_thp: 'W uchu słyszysz dźwięki drugiej osoby. Wołaj je głośno: gra {0}.', f_thr: 'Grasz to, co usłyszysz w pokoju. W uchu masz podpowiedzi dla drugiej osoby.', f_pad: { steps: 'Kroki', snore: 'Chrapanie', firework: 'Fajerwerk', kiss: 'Pocałunek', lantern: 'Latarnia', splash: 'Plusk', gasp: 'Okrzyk' }, f_ttv: 'Zagrajcie dźwięki', f_tneed: 'Potrzeba {0}', f_tget: '{0} z 13',
 f_dq: 'Czego brakuje na płycie?', f_dqp: 'Jedna z tych rzeczy powinna tam być, a jej nie ma. Uzgodnijcie jedną.', f_disc: ['Dzwonów', 'Fajerwerków', 'Morza', 'Plusku'], f_dag: 'Puść płytę jeszcze raz', f_dtw: 'Radio, sylwester 1929',
 f_same: 'Musicie powiedzieć to samo.', f_agree: 'Oboje dotknijcie tego samego.',
 f_b1: 'Na co przysięgają oboje?', f_b1p: 'Wybierz jedno swoje zdanie. {0} wybiera zdanie, które mówi to samo.', f_b1tv: 'Cztery rzeczy, na które przysięgają oboje świadkowie', f_bx: 'Te dwa zdania nie mówią tego samego', f_picked: 'Wybrane. Szuka jeszcze {0}.',
 f_b2: 'W co po prostu uwierzyliście?', f_fact: { snow: 'Padał śnieg', lamp: 'Doktor miał latarnię', drank: 'Viktor wypił proszek', dead: 'Viktor umarł' }, f_chk: { snow: 'było widać', lamp: 'było widać', drank: 'złapani na kłamstwie', dead: '…' },
 f_b3: 'Jak to zrobili?', f_b3p: 'Dotknij luki, a potem czegoś, co masz. Resztę ma {0}.', f_need: ['Żeby Krall nic nie widział', 'Żeby łódź wiedziała, dokąd', 'Żeby miękko wylądować', 'Żeby zejść z urwiska', 'Żeby nikt go nie znalazł'], f_ev: { powder: 'Proszek nasenny', key: 'Klucz do furtki', lantern: 'Latarnia', boat: 'Łódź', straw: 'Słoma', contract: 'Podarta umowa', carnation: 'Goździk', hanky: 'Chusteczka' }, f_bgo: 'Właśnie tak', f_bno: 'Zgadza się {0} z 5', f_gap: 'brakuje',
 f_v1: 'Prawdziwy głos Viktora. Skąd go znacie?', f_v1o: ['Port, z telefonu', 'Otto Krall', 'Kinooperator', 'Stolarz', 'Znikąd'], f_v1a: 'Posłuchajcie jeszcze raz', f_v1tv: 'Znacie ten głos', f_off: 'Wyjmij słuchawkę. Tego słuchacie razem.',
 f_mh: 'Poprosimy o głosy', f_mp: 'Do tego potrzebny jest mikrofon. Nagranie trafia tylko do telewizora i znika, kiedy zamkniecie tam stronę.', f_my: 'Włącz mój mikrofon', f_mn: 'Wolę nie', f_mno: 'Bez mikrofonu. Zastąpi cię aktor.', f_mtv: 'Jeszcze jedna ścieżka, z waszymi głosami', f_mw: 'Teraz {0}.',
 f_rh: 'Twoja rola: {0}', f_rgo: 'Nagraj', f_rin: 'Uwaga…', f_ron: 'Mów!', f_rhear: 'Posłuchaj', f_rag: 'Jeszcze raz', f_rok: 'Zostaje', f_rq: ['Viktor patrzy na morze. Co mówi?', 'Iris się żegna. Co odpowiada?', 'Ostatnie słowa Viktora. Jak brzmią?', 'Viktor właśnie skoczył. Co krzyczy Iris?'], f_rs: 'Sekundy: {0}. Mów, co chcesz.', f_rtv: '{0} gra rolę: {1}', f_rquiet: 'To było bardzo cicho. Może bliżej telefonu?', f_rfail: 'Nie wyszło. Jeszcze raz?', f_voice: 'głos: {0}',
 f_z1: 'głosu użyczyli {0} i {1}', f_z2: 'Sylwester w kinie Echo', f_z3: 'Sprawa zamknięta', f_z4: 'Czas trwania', f_z5: 'Podpowiedzi', f_save: 'Zapisz plakat', f_zn: 'Szczęśliwego Nowego Roku',
});
Object.assign(DATA.hints, {
 f_dance: { en: ['Not everything can be checked. Nobody can see a whisper. But clothes, hands and faces can be seen.', 'Iris makes a claim about what Viktor is wearing, and one about what she gives him. The doctor makes a claim about the other guests, and one about Krall’s face.', 'Iris lies about the black suit and about the ring. The doctor lies about the empty dance floor and about Krall laughing.'], pl: ['Nie wszystko da się sprawdzić. Szeptu nie widać. Ale ubrania, dłonie i twarze już tak.', 'Iris mówi coś o ubraniu Viktora i o tym, co mu wkłada do ręki. Doktor mówi coś o reszcie gości i o minie Kralla.', 'Iris kłamie o czerni i o obrączce. Doktor kłamie, że nikt inny nie tańczył i że Krall się śmiał.'] },
 f_glass: { en: ['Follow one glass, not five. All the others are only there to confuse you.', 'When the lamp goes out, say your number aloud at once. If neither number is the place of the powder, nothing has changed for you.', 'Share the work: one of you keeps a finger on the TV or in the air where the powder is and never lets go, the other says both numbers aloud.'], pl: ['Pilnujcie jednego kieliszka, nie pięciu. Reszta tylko przeszkadza.', 'Kiedy gaśnie lampa, od razu powiedzcie na głos swoje numery. Jeśli żaden nie jest miejscem proszku, to dla was nic się nie zmieniło.', 'Podzielcie się: jedno z was cały czas pokazuje palcem, gdzie jest proszek, a drugie powtarza na głos oba numery.'] },
 f_quar: { en: ['Krall begins. He invites Viktor to sit down.', 'Look for echoes. Somebody says “hungry”, and the answer is about being hungry. Then: ten years, moving your mouth, nobody will know, a stranger, empty, chairs, the last page.', 'Krall: sit down, what you have always done, a tenor, a stranger with a beautiful voice, the chairs. Viktor: not hungry, who will do the talking, I will know, let it be empty, torn up.'], pl: ['Zaczyna Krall. Zaprasza Viktora, żeby usiadł.', 'Szukajcie echa. Ktoś mówi „głodny”, a odpowiedź jest o głodzie. Potem: dziesięć lat, ruszanie ustami, nikt się nie dowie, obcy człowiek, pusta sala, krzesła, ostatnia strona.', 'Krall: siadaj, to co zawsze, tenor, obcy człowiek z pięknym głosem, krzesła. Viktor: nie jestem głodny, kto będzie mówił, ja będę wiedział, niech będzie pusta, podarłem.'] },
 f_phone: { en: ['Count with your fingers, not in your head. The numbers your witness says out loud mean nothing.', 'You can dial as often as you like. Write your digits down, then read them out in turns: first, second, third…', 'Even half of the number helps: cross out every line in the directory that does not fit your own digits.'], pl: ['Liczcie na palcach, nie w głowie. Liczby, które wypowiada świadek, nic nie znaczą.', 'Możecie wykręcać tyle razy, ile chcecie. Zapiszcie swoje cyfry, a potem czytajcie na zmianę: pierwsza, druga, trzecia…', 'Nawet połowa numeru pomaga: skreślcie w książce wszystko, co nie pasuje do waszych własnych cyfr.'] },
 f_terr: { en: ['The word comes a moment before the sound is needed. Shout it at once, and play what you are shouted at.', 'Do not look at your phone between sounds. Keep your thumbs over the buttons and your eyes on the film: you can see most of the sounds coming.', 'After every try you need fewer sounds. Footsteps come three times, the lantern three times, snoring twice, fireworks twice.'], pl: ['Słowo pada chwilę przed dźwiękiem. Zawołajcie je od razu i zagrajcie to, co woła druga osoba.', 'Nie patrzcie na telefon. Kciuki nad przyciskami, oczy na film: większość dźwięków widać z wyprzedzeniem.', 'Po każdej próbie potrzeba mniej dźwięków. Kroki są trzy razy, latarnia trzy razy, chrapanie dwa razy, fajerwerki dwa razy.'] },
 f_disc: { en: ['Play the disc again and tick off what you can hear.', 'Bells, fireworks, the sea. What should a very large man falling into very cold water sound like?', 'The splash is missing.'], pl: ['Puśćcie płytę jeszcze raz i odhaczajcie, co słychać.', 'Dzwony, fajerwerki, morze. A jaki dźwięk robi wysoki mężczyzna, który wpada do zimnej wody?', 'Brakuje plusku.'] },
 f_pair: { en: ['Read your lines to each other. It is about the same fact, not the same words.', 'Weather, a light, a glass, and how it ended.', 'Snow with snow, lantern with lantern, “drank it” with “drank it”, and “the sea took him” with “Viktor Sol died”.'], pl: ['Przeczytajcie sobie nawzajem swoje zdania. Chodzi o ten sam fakt, nie o te same słowa.', 'Pogoda, światło, kieliszek i to, jak się skończyło.', 'Śnieg ze śniegiem, latarnia z latarnią, „wypił” z „wypił”, a „zabrało go morze” z „Viktor Sol umarł”.'] },
 f_lie: { en: ['Three of them you have seen with your own eyes, or proved false.', 'What did the disc tell you?', 'Nobody saw him die. You only heard it said, twice.'], pl: ['Trzy z nich widzieliście na własne oczy albo już obaliliście.', 'Co powiedziała wam płyta?', 'Nikt nie widział, jak umarł. Tylko wam to powiedziano, dwa razy.'] },
 f_how: { en: ['Go through the reels. Somebody fell asleep. Somebody rang the harbour. Somebody rang a carpenter.', 'The lantern went up three times. That is no way to look at somebody’s face. It is a way to say “here”.', 'Krall: powder. The signal: lantern. Landing: straw. Leaving the cliff: the gate key. And away: the boat.'], pl: ['Przejdźcie rolki po kolei. Ktoś zasnął. Ktoś dzwonił do portu. Ktoś dzwonił do stolarza.', 'Latarnia poszła w górę trzy razy. Tak się nie oświetla twarzy. Tak się mówi: „tutaj”.', 'Krall: proszek. Sygnał: latarnia. Lądowanie: słoma. Zejście z urwiska: klucz do furtki. A dalej: łódź.'] },
 f_voice: { en: ['Close your eyes and listen only to the voice, not to the words.', 'It is hoarse. Who has been talking to you all evening, in a hoarse voice?', 'It is the projectionist.'], pl: ['Zamknijcie oczy i słuchajcie samego głosu, nie słów.', 'Jest zachrypnięty. Kto mówi do was przez cały wieczór zachrypniętym głosem?', 'To kinooperator.'] },
});
// what each soundtrack says, and when (seconds into the reel)
const TR = {
 a1: { a1_1: .4, a1_2: 4.6, a1_3: 10.4, a1_4: 16.6, a1_5: 20, a1_6: 24 }, b1: { b1_1: .4, b1_2: 4.6, b1_3: 10.4, b1_4: 16.5, b1_5: 20.1, b1_6: 25 },
 a2: { a2_1: .3, a2_2: 3.2, a2_3: 6.6, a2_4: 14.6, a2_5: 18.4, a2_6: 22 }, b2: { b2_1: .3, b2_2: 3, b2_3: 6.7, b2_4: 14.5, b2_5: 18.3, b2_6: 21.9 },
 a4: { a4_1: .4, a4_2: 6, a4_3: 10.4, a4_4: 15.3, a4_5: 18 }, b4: { b4_1: .4, b4_2: 6, b4_3: 10.4, b4_4: 15.4, b4_5: 18.2 },
 a5: { a5_1: .3, a5_2: 3.2, a5_3: 7, a5_4: 10.9, a5_5: 13.1, a5_6: 16.6, a5_7: 26.2, a5_8: 30.4, a5_9: 40.4, a5_10: 44.8 }, b5: { b5_1: .2, b5_2: 3.5, b5_3: 6.75, b5_4: 11.25, b5_5: 13.4, b5_6: 16.4, b5_7: 26.4, b5_8: 32, b5_9: 39.8, b5_10: 44.7 },
};
const TRUE1A = { t1_1: 4.7, t1_2: 10.4 }, TRUE1B = { t1_3: 13.5, t1_4: 19.9, t1_5: 24 }, TRUE2 = { t2_1: .2, t2_2: 3.75, t2_3: 6.6, t2_4: 9.9, t3_1: 13.5, t3_2: 16.6, t3_3: 23, t3_4: 24.9, t4_1: 27.4, t4_2: 33.6, t5_1: 41, t5_2: 44.2, t5_3: 49.25, t5_4: 54.2, t5_5: 61.6, t5_6: 65.7, t5_7: 69, t6_1: 73.9, t5_8: 90.1, t5_9: 92.55, t6_2: 97.6 };
const LEN = { f_r1: 30.47, f_r2: 25.06, f_r3: 11.94, f_r3b: 8.74, f_r4: 21.71, f_r5: 49.11, f_fo: 31.68, f_t2: 106.6, f_du: 23.38, f_lip: 9.9 };

/* ====================================================================== the projector ====================================================================== */
// One reel at a time. The film's clock (t0: when its first frame was on, in the TV's time) goes to the phones, which keep their own soundtrack on it.
let R = null, RK = 0, warm = null;
const ahead = n => { if (warm && warm.n === n) return; const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.src = `vid/${n}.mp4`; warm = { n, v }; };
function reel(name, o = {}) {
 stopReel(); setBg('f_near', false, !!o.quick); put('<div class="fscr"><i class="fgr"></i><div class="fcap" hidden></div><div class="fled" hidden><b></b></div></div>');
 let v; if (warm && warm.n === name) { v = warm.v; warm = null; } else { v = document.createElement('video'); v.src = `vid/${name}.mp4`; } v.muted = true; v.setAttribute('playsinline', ''); v.playsInline = true; $('.fscr', K.el.scene).prepend(v); v.loop = !!o.loop && !o.to;
 const run = TV.run, r = R = { name, o, v, k: ++RK, t0: null, from: o.from || 0, to: o.to || 0, lead: FAST || o.lead === false ? 0 : 3000, on: 0, off: 0, last: -1, still: 0, cap: null, x: 0 }; if (r.from) { try { v.currentTime = r.from; } catch {} }
 const caps = Object.entries(o.caps || {}), cap = $('.fcap', K.el.scene), led = $('.fled', K.el.scene);
 return new Promise(ok => {
  let was = performance.now();
  r.done = res => { if (r.over) return; r.over = 1; clearInterval(r.iv); r.t0 = null; if (r.snd) r.snd.stop(); r.snd = null; v.pause(); cap.hidden = true; led.hidden = true; if (res) (G().x.seen = G().x.seen || {})[name] = 1; ok(res); };
  if (o.audio) Snd.preload([o.audio]); if (r.lead) { led.hidden = false; r.t0 = Date.now() + r.lead - r.from * 1000; Snd.fx('f_reelstart', .5); if (o.start) { r.told = 1; o.start(r.t0); } sync(); }
  r.iv = setInterval(() => {
   const now = performance.now(), dt = now - was; was = now; if (run !== TV.run || R !== r) return r.done(false);
   if (G().pz) { if (!v.paused) v.pause(); r.held = 1; return; } if (r.held) { r.held = 0; r.t0 = null; if (r.lead > 0) { r.t0 = Date.now() + r.lead - r.from * 1000; sync(); } }
   if (r.lead > 0) { r.lead -= dt; const n = String(Math.max(1, Math.ceil(r.lead / 1000))); if (led.firstChild.textContent !== n) { led.firstChild.textContent = n; led.classList.remove('go'); void led.offsetWidth; led.classList.add('go'); } if (r.lead > 0) return; led.hidden = true; }
   if (FAST) { if (!r.on) { r.on = 1; if (o.start) o.start(Date.now()); if (!o.loop) setTimeout(() => r.done(true), 350); } if (o.loop) return; }
   if (!r.on) { r.on = now; led.hidden = true; }
   if (v.paused && !v.ended && !r.virt) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
   // a TV that cannot show the film still gets through the evening: the clock runs on, over a dark screen
   if (!r.virt && (v.error || (v.readyState < 2 && now - r.on > 20000))) { r.virt = 1; r.vt = r.from; } if (r.virt) { r.vt += dt / 1000; if (o.loop && r.vt > LEN[name]) r.vt = r.from; }
   const pos = r.virt ? r.vt : v.currentTime, end = r.to || LEN[name] || v.duration || 0;
   if (pos === r.last && !r.virt) r.still += dt; else r.still = 0; const moved = pos !== r.last; r.last = pos;
   if (r.still > 450 && !v.ended) { if (r.t0 != null) { r.t0 = null; if (r.snd) { r.snd.stop(); r.snd = null; } sync(); } }
   else if (moved || r.virt) { const n = Date.now() - pos * 1000, d = r.t0 == null ? 1e9 : Math.abs(n - r.t0); r.off = d > 90 ? r.off + 1 : 0; if (d === 1e9 || r.off > 3 || d > 1500) { r.off = 0; r.t0 = n; if (o.start && !r.told) { r.told = 1; o.start(n); } sync(); } }
   if (o.audio && r.t0 != null && moved) { const at = () => v.currentTime + (r.virt ? r.vt - v.currentTime : 0) - r.from; if (r.snd) { if (Math.abs(r.snd.pos() - at()) > .15 && r.snd.pos() < r.snd.dur - .3) { r.snd.stop(); r.snd = null; } } if (!r.snd && !r.x) { r.x = 1; Snd.clip(o.audio, { from: at, keep: false, gain: o.gain, stale: () => r.over || R !== r || G().pz }).then(h => { r.x = 0; if (r.over && h) h.stop(); else r.snd = h; }); } }
   if (caps.length) { let id = null; for (const [i, a] of caps) if (pos >= a && pos < a + Math.max(secs(i) + .5, 1.6)) id = i; if (id !== r.cap) { r.cap = id; cap.hidden = !id; if (id) cap.innerHTML = `<b>${NAMES[SAY[id][0]]}</b> ${esc(words(id, G().lang))}`; } }
   if (o.tick) o.tick(pos, dt);
   if (o.loop && r.to && pos >= r.to) { try { v.currentTime = r.from; } catch {} return; }
   if (!o.loop && (v.ended || pos >= end - .06)) r.done(true);
  }, 50);
 });
}
function stopReel() { const r = R; R = null; if (r) { r.done(false); } }
const loopReel = (name, o) => { reel(name, { loop: true, lead: false, quick: true, ...o }); };

/* ====================================================================== shared by the chapters ====================================================================== */
const who = i => (G().x.a == null ? '' : i === G().x.a ? 'a' : 'b'), idx = w => (w === 'a' ? G().x.a : other(G().x.a));
const alive = () => { const r = TV.run; return () => r === TV.run; };
const prog = () => `<div class="tprog v">${ORDER.map(c => `<i class="${G().stamps.includes(c) ? 'on' : ''}"></i>`).join('')}</div>`;
const tip = s => `<div class="tip ftip">${s}</div>`;
const side = (w, s, cls) => `<div class="fside ${w} ${cls || ''}"><img src="img/f_${w === 'a' ? 'i' : 'd'}.webp" alt=""><b>${t('f_wit')[w === 'a' ? 0 : 1]}</b><span>${esc(nm(idx(w)))}</span><em>${s || ''}</em></div>`;
const sides = (a, b, ca, cb) => side('a', a, ca) + side('b', b, cb);
const oops = (k, lines) => { const x = G().x; x[k] = (x[k] || 0) + 1; Snd.fx('f_bad'); if (lines) K.react(x[k], lines); };
// short sounds for one ear only, each with the moment it has to be heard
let CU = [[], []], cn = 0; const cue = (i, u, at, g) => { CU[i].push({ id: Date.now().toString(36) + cn++, u, at: Math.round(at), g }); };
const base = i => { const g = G(), w = who(i), r = R; CU[i] = CU[i].filter(q => q.at > Date.now() - 2500); return { w, f: r && w && r.o[w] && r.t0 != null && !g.pz ? { u: ear(r.o[w]), t0: Math.round(r.t0), k: r.k } : null, pre: PRE(g.ch, w), q: CU[i], sk: !!(r && g.x.seen && g.x.seen[r.name]), rl: r ? r.name : '' }; };
const PRE = (ch, w) => { const n = w === 'a' ? 'i' : 'd', q = w === 'a' ? 'k' : 'v'; if (!w) return []; const L = { f_door: ['l_' + w, w + 1], f_dance: [w + 1, 'w_' + w + 1, w + 2], f_glass: [w + 2, 'w_' + w + 2, ...range(5).map(k => `n_${n}${k + 1}`)], f_quar: [...range(5).map(k => `q_${q}${k + 1}`), 'w_' + w + 3, w + 4], f_phone: [w + 4, 'd_' + w + 1, 'd_' + w + 2, 'w_' + w + 4, w + 5], f_terr: [w + 5, ...(w === 'a' ? ['kiss', 'lamp', 'splash', 'gasp'] : ['steps', 'snore', 'fire']).map(k => 'c_' + k)] }[ch] || []; return [...L.map(ear), ...(ch === 'f_phone' ? ['audio/s/f_pulse.mp3'] : [])]; };
const reelN = { f_dance: 1, f_glass: 2, f_quar: 3, f_phone: 4, f_terr: 5 };
// shows a reel with its two private soundtracks; the projector hums, nothing else is heard in the room
async function show(name, n) { const g = G(); Snd.music(null); Snd.amb('f_projector'); hud(''); g.st = 'reel'; g.busy = 0; const p = reel(name, { a: 'a' + n, b: 'b' + n }); sync(); const ok = await p; if (!ok && TV.run) return ok; Snd.amb(null); g.x.sc = [...new Set([...(g.x.sc || []), n])]; g.st = ''; g.busy = 1; sync(); return ok; }
// between two reels the witnesses whisper to their own listener
async function whisper(n) {
 const g = G(), al = alive(); await veil(true); if (!al()) return false; stopReel(); put(''); setBg('f_hall', false, true); g.st = 'whis'; g.busy = 0; g.c = { n, ok: [0, 0] }; hud(prog() + `<div class="tnote"><h2>${t('f_whtv')}</h2><p>${t('f_whtv2')}</p></div>`); K.el.veil.classList.remove('on'); Snd.music('f_theme'); Snd.fx('f_reelstop', .5); sync();
 return new Promise(ok => { wGo = () => { if (al()) { wGo = null; ok(true); } }; });
}
let wGo = null;
const fin = async (ch, line, n) => { const g = G(), al = alive(); K.done(ch); g.st = 'won'; sync(); await wait(700); if (!al()) return; if (line && !(await say(...[].concat(line)))) return; if (n && !(await whisper(n))) return; if (al()) go(ORDER[ORDER.indexOf(ch) + 1] || 'f_out'); };
// every chapter: skipping a reel seen before, and the whispers
const chapter = o => ({ ...o, view(i) { const g = G(); return { ...base(i), ...(g.st === 'whis' ? { n: g.c.n, ok: g.c.ok[i] } : g.st === 'reel' ? { n: reelN[g.ch] || 0 } : o.see ? o.see.call(this, i) : {}) }; }, act(i, a) { const g = G(), c = g.c; if (a.k === 'f-skip') { if (R && !R.over && g.st === 'reel' && g.x.seen && g.x.seen[R.name]) R.done(true); return; } if (g.st === 'whis') { if (a.k === 'f-wok' && !c.ok[i]) { c.ok[i] = 1; sync(); if (both(c.ok) && wGo) wGo(); } return; } if (o.on) return o.on.call(this, i, a); } });
// both have to choose the same thing
const agree = (i, v, right, bad) => { const g = G(), c = g.c; c.v[i] = v; c.no = 0; if (!both(c.v.map(x => x != null))) { sync(); return 0; } if (c.v[0] !== c.v[1]) { sync(); return 0; } if (c.v[0] === right) return 1; c.v = [null, null]; c.no = 1; sync(); bad(); return -1; };

const CH = {};
/* ---------- tickets, headphones, the first test ---------- */
CH.f_door = chapter({
 async enter() {
  const g = G(), al = alive(); stopReel(); g.st = 'film'; Snd.music('f_theme'); Snd.amb('f_projector'); Snd.preload(['f_good', 'f_bad', 'f_stamp']); setBg('f_hall', false, true); ahead('f_lip');
  await Promise.all([film('f_open', false), say('f_in1', 'f_in2')]); if (!al()) return; g.busy = 1; K.el.sub.hidden = true; sync(); await veil(true); if (!al()) return; filmOff(); setBg('f_hall', false, true); K.el.veil.classList.remove('on'); if (!(await say('f_dr1', 'f_dr2'))) return; Snd.amb(null); g.st = 'form'; g.c = { done: [0, 0] }; g.x.a = null; this.draw(); sync();
 },
 draw() {
  const g = G(), c = g.c;
  if (g.st === 'form') hud(`<div class="ftks">${[0, 1].map(i => `<div class="${c.done[i] ? 'on' : ''}"><small>${t('f_one')}</small><b>${c.done[i] ? esc(nm(i)) : '…'}</b><span>Echo · 31.12.1930</span></div>`).join('')}</div>`);
  if (g.st === 'pick') hud(`<div class="fhp">${['a', 'b'].map((w, k) => { const i = c.h[k]; return `<figure class="${w} ${i != null ? 'on' : ''}"><img src="img/f_${k ? 'd' : 'i'}.webp" alt=""><figcaption><b>${t('f_wit')[k]}</b><i>${t('f_job')[k]}</i><span>${i != null ? esc(nm(i)) : t('f_free')}</span></figcaption></figure>`; }).join('')}</div>`);
  if (g.st === 'lip') hud(tip(t('f_ltv')) + sides(c.ok[idx('a')] ? '✓' : '', c.ok[idx('b')] ? '✓' : '', c.ok[idx('a')] ? 'ok' : '', c.ok[idx('b')] ? 'ok' : ''));
 },
 see(i) { const g = G(), c = g.c; return g.st === 'form' ? { done: !!c.done[i] } : g.st === 'pick' ? { h: c.h } : g.st === 'lip' ? { o: c.o, ok: !!c.ok[i], no: c.no[i] } : {}; },
 async on(i, a) {
  const g = G(), c = g.c, al = alive();
  if (g.st === 'form' && a.k === 'f-form' && !c.done[i]) { const n = String(a.name || '').trim().slice(0, 14); if (!n) return; Object.assign(g.p[i], { name: n }); c.done[i] = 1; Snd.fx('f_stamp'); this.draw(); sync(); if (both(c.done)) { if (nm(0).toLowerCase() === nm(1).toLowerCase()) g.p[1].name += ' 2'; await wait(1300); if (!al()) return; g.st = 'pick'; g.c = { h: [null, null] }; this.draw(); sync(); } }
  else if (g.st === 'pick' && a.k === 'f-hp') { const k = +a.v ? 1 : 0; if (c.h[k] != null && c.h[k] !== i) return; if (c.h[1 - k] === i) c.h[1 - k] = null; c.h[k] = i; Snd.fx('f_good', .6); this.draw(); sync(); if (c.h[0] != null && c.h[1] != null) { g.x.a = c.h[0]; g.st = ''; g.busy = 1; sync(); await wait(1600); if (!al()) return; loopReel('f_lip'); Snd.music(null); hud(''); if (!(await say('f_lp1'))) return; g.st = 'lip'; g.c = { o: shuffle([0, 1, 2, 3]), ok: [0, 0], no: [0, 0] }; this.draw(); sync(); } }
  else if (g.st === 'lip' && a.k === 'f-lip' && !c.ok[i]) { if (+a.v === (who(i) === 'a' ? 0 : 1)) { c.ok[i] = 1; Snd.fx('f_good'); this.draw(); sync(); if (both(c.ok)) { g.st = 'won'; await wait(2600); if (!al()) return; hud(`<div class="fsaid"><p class="a">${quo(t('f_lo')[0])}</p><p class="b">${quo(t('f_lo')[1])}</p></div>`); sync(); if (await say('f_lp2')) go('f_dance'); } } else { c.no[i]++; Snd.fx('f_bad'); sync(); } }
 },
});

/* ---------- reel one: what the picture can prove ---------- */
const LIES = { a: ['a1_1', 'a1_4'], b: ['b1_1', 'b1_6'] };
CH.f_dance = chapter({
 async enter() { const g = G(), al = alive(); g.busy = 1; Snd.music(null); setBg('f_near', false, true); hud(prog()); ahead('f_r1'); if (!(await say('f_da1'))) return; if (!(await show('f_r1', 1)) || !al()) return; loopReel('f_r1'); if (!(await say('f_da2'))) return; Snd.music('f_think'); g.st = 'play'; g.c = { ok: [0, 0], no: [0, 0] }; this.draw(); sync(); },
 draw() { const c = G().c, s = w => t('f_dn', c.ok[idx(w)] ? 2 : 0); hud(prog() + sides(s('a'), s('b'), c.ok[idx('a')] ? 'ok' : '', c.ok[idx('b')] ? 'ok' : '') + tip(t('f_dtv'))); },
 hint: () => (G().st === 'play' ? 'f_dance' : null),
 see(i) { const g = G(); return g.st === 'play' ? { ok: g.c.ok[i], no: g.c.no[i] } : {}; },
 on(i, a) { const g = G(), c = g.c; if (g.st !== 'play' || g.busy || a.k !== 'f-lies' || c.ok[i] || !Array.isArray(a.v)) return; const l = LIES[who(i)]; if (a.v.length === 2 && l.every(x => a.v.includes(x))) { c.ok[i] = 1; Snd.fx('f_good'); this.draw(); sync(); if (both(c.ok)) this.solve(); } else { c.no[i]++; oops('dance', ['f_dab1', 'f_dab2']); sync(); } },
 solve() { const g = G(); g.c.ok = [1, 1]; this.draw(); g.st = 'x'; sync(); ahead('f_r2'); fin('f_dance', 'f_daw', 1); },
});

/* ---------- reel two: five glasses on a tray ---------- */
const SPOT = k => { const a = (-90 + k * 72) * Math.PI / 180; return [50 + 29 * Math.cos(a), 50 + 29 * Math.sin(a)]; };
CH.f_glass = chapter({
 async enter() { const g = G(), al = alive(); g.busy = 1; Snd.music(null); setBg('f_near', false, true); hud(prog()); ahead('f_r2'); if (!(await say('f_gl1'))) return; if (!(await show('f_r2', 2)) || !al()) return; await veil(true); if (!al()) return; stopReel(); setBg('f_table', false, true); g.c = { r: 0, bad: 0, at: [0, 1, 2, 3, 4], p: rnd(5) }; this.tray(); K.el.veil.classList.remove('on'); Snd.preload(['f_tray', 'f_good', 'f_bad']); if (!(await say('f_gl2'))) return; this.ask(); },
 tray(msg) { const c = G().c; put(`<div class="ftray"><div class="ftc"></div>${range(5).map(k => { const [x, y] = SPOT(k); return `<span class="fno" style="left:${50 + (x - 50) * 1.42}%;top:${50 + (y - 50) * 1.42}%">${k + 1}</span>`; }).join('')}${range(5).map(k => `<img class="fgl" data-g="${k}" src="img/f_glass.webp" alt="">`).join('')}</div><div class="fdark"><p>${t('f_gdark')}</p></div>`); this.place(); hud(prog() + tip(msg || t('f_gr'))); },
 place(quick) { const c = G().c; K.el.scene.querySelectorAll('.fgl').forEach(e => { const [x, y] = SPOT(c.at[+e.dataset.g]); e.style.transition = quick ? 'none' : ''; e.style.left = x + '%'; e.style.top = y + '%'; }); },
 mark(on) { const e = K.el.scene.querySelector(`.fgl[data-g="${G().c.p}"]`); if (e) e.classList.toggle('pw', on); },
 ask() { const g = G(), c = g.c; g.busy = 0; g.st = 'ready'; c.ok = [0, 0]; hud(prog() + tip(t('f_gtv', c.r + 1))); sync(); },
 hint: () => (['ready', 'pick'].includes(G().st) ? 'f_glass' : null),
 see(i) { const g = G(), c = g.c; return g.st === 'ready' ? { ok: c.ok[i] } : g.st === 'pick' ? { v: c.v[i], df: c.v[0] != null && c.v[1] != null && c.v[0] !== c.v[1] } : {}; },
 async run() {
  const g = G(), c = g.c, al = alive(), fast = c.r, T = fast ? 780 : 1050; g.st = 'run'; Snd.music(null); sync(); c.p = rnd(5); this.tray(t('f_gsee')); K.el.scene.querySelector('.ftray').style.setProperty('--ft', (fast ? .55 : .8) + 's'); this.mark(true); await wait(3200); if (!al()) return; this.mark(false); hud(prog() + tip(t('f_glis'))); await wait(700); if (!al()) return;
  // the order of moves: the lamp goes out two or three times, and the first time it always matters
  const n = Math.max(3, (fast ? 7 : 5) - c.bad), dark = fast ? 3 : 2, seq = ['s', ...shuffle([...Array(dark - 1).fill('d'), ...range(n - 2).map(k => (k % 3 === 1 ? 't' : 's'))])]; seq.splice(1 + rnd(2), 0, 'd'); let first = 1;
  for (const m of seq) {
   const swap = (a, b) => { const ga = c.at.indexOf(a), gb = c.at.indexOf(b); c.at[ga] = b; c.at[gb] = a; };
   if (m === 't') { const d = rnd(2) ? 1 : 4; c.at = c.at.map(s => (s + d) % 5); Snd.fx('f_tray', .8); this.place(); await wait(T + 200); }
   else if (m === 's') { const a = rnd(5), b = (a + 1 + rnd(4)) % 5; swap(a, b); Snd.fx('f_tray', .5); this.place(); await wait(T); }
   else { let a = rnd(5), b = (a + 1 + rnd(4)) % 5; if (first || rnd(3) === 0) { const p = c.at[c.p], q = (p + 1 + rnd(4)) % 5; [a, b] = rnd(2) ? [p, q] : [q, p]; } first = 0; const e = $('.fdark', K.el.scene); e.classList.add('on'); cue(idx('a'), ear('n_i' + (a + 1)), Date.now() + 750); cue(idx('b'), ear('n_d' + (b + 1)), Date.now() + 750); sync(); await wait(900); if (!al()) return; swap(a, b); this.place(true); await wait(1500); if (!al()) return; e.classList.remove('on'); await wait(fast ? 1700 : 2700); }
   if (!al()) return;
  }
  g.st = 'pick'; c.v = [null, null]; hud(prog() + tip(t('f_gp'))); sync();
 },
 async on(i, a) {
  const g = G(), c = g.c, al = alive(); if (g.busy) return;
  if (g.st === 'ready' && a.k === 'f-ready' && !c.ok[i]) { c.ok[i] = 1; sync(); if (both(c.ok)) this.run(); }
  else if (g.st === 'pick' && a.k === 'f-at') { const v = +a.v; if (!(v >= 0 && v < 5)) return; c.v[i] = v; sync(); if (c.v[0] == null || c.v[1] == null) return; if (c.v[0] !== c.v[1]) { hud(prog() + tip(t('f_gdiff'))); return; } g.st = 'x'; sync(); this.mark(true); if (v === c.at[c.p]) { Snd.fx('f_good'); await wait(1500); if (!al()) return; if (c.r) return this.solve(); c.r = 1; c.bad = 0; if (await say('f_glm')) this.ask(); } else { c.bad++; Snd.fx('f_bad'); await wait(1200); if (!al()) return; if (await say(c.bad % 2 ? 'f_glb1' : 'f_glb2')) this.ask(); } }
 },
 solve() { ahead('f_r3'); G().st = 'x'; sync(); fin('f_glass', 'f_glw', 2); },
});

/* ---------- reel three: a quarrel heard through two keyholes ---------- */
CH.f_quar = chapter({
 async enter() { const g = G(), al = alive(); g.busy = 1; Snd.music(null); hud(prog()); loopReel('f_r3'); if (!(await say('f_qu1', 'f_qu2')) || !al()) return; const mix = () => { let o; do o = shuffle([1, 2, 3, 4, 5]); while (o.some((x, k) => x === k + 1)); return o; }; g.st = 'play'; g.c = { a: mix(), b: mix(), la: shuffle([0, 1, 2, 3, 4]), lb: shuffle([0, 1, 2, 3, 4]), n: 0, on: 0, at: -1 }; Snd.preload(range(5).flatMap(k => [`../ear/${LG()}/q_k${k + 1}`, `../ear/${LG()}/q_v${k + 1}`])); ahead('f_r3b'); this.draw(); sync(); },
 draw() { const c = G().c; hud(prog() + sides('Krall', 'Viktor') + `<div class="fq">${range(10).map(k => { const w = k % 2 ? 'b' : 'a', id = c[w][k >> 1]; return `<i class="${w} ${k < c.n ? 'ok' : ''} ${k === c.at ? 'now' : ''}"><small>${k + 1}</small>${'ABCDE'[c['l' + w].indexOf(id - 1)]}</i>`; }).join('')}</div>`); },
 cap(id) { const e = $('.fcap', K.el.scene); if (!e) return; e.hidden = !id; if (id) e.innerHTML = `<b>${NAMES[SAY[id][0]]}</b> ${esc(words(id, G().lang))}`; },
 hint: () => (G().st === 'play' && !G().c.on ? 'f_quar' : null),
 see(i) { const g = G(), c = g.c, w = who(i); return g.st === 'play' ? { o: c[w], l: c['l' + w], n: w === 'a' ? Math.ceil(c.n / 2) : c.n >> 1, on: c.on } : {}; },
 async play() {
  const g = G(), c = g.c, al = alive(); c.on = 1; sync(); let k = 0;
  for (; k < 10; k++) { const w = k % 2 ? 'b' : 'a', id = c[w][k >> 1], n = `q_${w === 'a' ? 'k' : 'v'}${id}`, right = id === (k >> 1) + 1; if (k < c.n - 1 && c.n < 10) continue; c.at = k; if (right) c.n = Math.max(c.n, k + 1); this.draw(); this.cap(n); sync(); if (FAST) await wait(50); else { const h = await Snd.clip(`../ear/${LG()}/${n}`, { stale: () => !al() }); if (h) await h.end; else await wait(secs(n) * 1000); } if (!al()) return; if (!right) break; await wait(150); if (!al()) return; }
  c.at = -1; c.on = 0; this.cap(null); this.draw(); if (k < 10) { oops('quar', ['f_qub1', 'f_qub2']); sync(); } else this.solve(true);
 },
 on(i, a) { const g = G(), c = g.c, w = who(i); if (g.st !== 'play' || g.busy || c.on) return; if (a.k === 'f-mv') { const s = +a.s, d = +a.d > 0 ? 1 : -1, lock = w === 'a' ? Math.ceil(c.n / 2) : c.n >> 1; if (!(s >= lock && s < 5) || s + d < lock || s + d > 4) return; [c[w][s], c[w][s + d]] = [c[w][s + d], c[w][s]]; this.draw(); sync(); } else if (a.k === 'f-qgo') this.play(); },
 async solve(heard) { const g = G(), c = g.c, al = alive(); if (!heard) { c.a = [1, 2, 3, 4, 5]; c.b = [1, 2, 3, 4, 5]; c.n = 0; return this.play(); } c.n = 10; g.st = 'x'; g.busy = 1; sync(); this.draw(); Snd.fx('f_good'); await wait(900); if (!al()) return; hud(prog()); const p = reel('f_r3b', { lead: false, quick: true }); Snd.amb('f_projector'); await Promise.all([p, say('f_quw')]); if (!al()) return; Snd.amb(null); ahead('f_r4'); fin('f_quar', null, 3); },
});

/* ---------- reel four: two telephone calls ---------- */
const ANS = ['f_r_port', 'f_r_carp', 'f_r_fish', 'f_r_laun', 'f_r_fire', 'f_r_flow'];
CH.f_phone = chapter({
 async enter() { const g = G(), al = alive(); g.busy = 1; Snd.music(null); setBg('f_near', false, true); hud(prog()); ahead('f_r4'); if (!(await say('f_ph1'))) return; if (!(await show('f_r4', 4)) || !al()) return; await veil(true); if (!al()) return; stopReel(); setBg('f_table', false, true); g.c = { r: 0 }; this.make(); this.board(); K.el.veil.classList.remove('on'); if (!(await say('f_ph2'))) return; g.st = 'play'; g.busy = 0; this.draw(); sync(); },
 // six numbers: two agree with the right one in the odd places, two in the even places, one in neither
 make() { const c = G().c, n = c.r ? 6 : 4, dig = not => { let d; do d = rnd(10); while (d === not); return d; }, right = []; while (right.length < n) { const d = dig(right[right.length - 1]); right.push(d); } const half = odd => right.map((d, k) => (k % 2 === (odd ? 0 : 1) ? d : dig(d))), seen = new Set([right.join('')]), add = f => { let s; do s = f().join(''); while (seen.has(s)); seen.add(s); return s; }, rest = shuffle([add(() => half(1)), add(() => half(1)), add(() => half(0)), add(() => half(0)), add(() => right.map(d => dig(d)))]); const T = c.r ? 1 : 0; c.no = range(6).map(k => (k === T ? right.join('') : rest.pop())); c.num = right; c.on = 0; c.at = -1; c.ord = shuffle(range(6)); c.heard = 0; },
 board() { put('<div class="fph"><img class="fdial" src="img/f_dial.webp" alt=""></div>'); },
 draw(msg) { const c = G().c; hud(prog() + `<div class="fnum">${c.num.map((_, k) => `<i class="${k % 2 ? 'b' : 'a'} ${k === c.at ? 'now' : ''}">${k === c.at ? '●' : k + 1}</i>`).join('')}</div>` + sides(range(c.num.length).filter(k => k % 2 === 0).map(k => k + 1).join(' · '), range(c.num.length).filter(k => k % 2).map(k => k + 1).join(' · ')) + tip(msg || (c.on || !c.heard ? t('f_phtv') : t('f_phtv2')))); },
 hint: () => (G().st === 'play' && !G().c.on ? 'f_phone' : null),
 see(i) { const g = G(), c = g.c; return g.st === 'play' ? { r: c.r, on: c.on, hd: c.heard, mine: range(c.num.length).filter(k => (k % 2 ? 'b' : 'a') === who(i)), dir: c.ord.map(k => [k, c.no[k]]), u: c.no.join() } : {}; },
 async dial() {
  const g = G(), c = g.c, al = alive(), per = c.r ? 140 : 170, slot = per * 10 + 900, t0 = Date.now() + 900; c.on = 1; c.heard = 1; g.c.at = -1;
  c.num.forEach((d, k) => { const i = idx(k % 2 ? 'b' : 'a'); for (let n = 0; n < (d || 10); n++) cue(i, 'audio/s/f_pulse.mp3', t0 + k * slot + 350 + n * per, 1); });
  for (const w of ['a', 'b']) cue(idx(w), ear(`d_${w}${c.r + 1}`), t0 + (w === 'b' ? slot : 0) + 500, .38); sync(); await wait(900); if (!al()) return;
  for (let k = 0; k < c.num.length; k++) { c.at = k; this.draw(); const e = $('.fdial', K.el.scene); if (e) { e.style.setProperty('--sl', slot + 'ms'); e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); } await wait(slot); if (!al()) return; }
  c.at = -1; c.on = 0; this.draw(); sync();
 },
 async on(i, a) {
  const g = G(), c = g.c, al = alive(); if (g.st !== 'play' || g.busy || c.on) return; if (a.k === 'f-dial') return this.dial();
  if (a.k === 'f-ring' && c.heard) { const k = +a.v; if (!(k >= 0 && k < 6)) return; g.st = 'x'; sync(); this.draw(t('f_phring', esc(t('f_dir')[k]))); Snd.fx('f_ringing', .7); await wait(3000); if (!al()) return; if (k === (c.r ? 1 : 0)) return this.right(); const n = G().x.ph = (G().x.ph || 0) + 1; if (!(await say(ANS[k]))) return; Snd.fx('f_bad'); this.make(); g.st = 'play'; this.draw(t('f_phno')); sync(); }
 },
 async right() { const g = G(), c = g.c; if (!(await say(c.r ? 'f_r_carp' : 'f_r_port'))) return; Snd.fx('f_good'); if (c.r) { ahead('f_r5'); return fin('f_phone', 'f_phw', 4); } c.r = 1; this.make(); this.draw(); if (!(await say('f_ph3'))) return; g.st = 'play'; this.draw(); sync(); },
 solve() { G().st = 'x'; sync(); this.right(); },
});

/* ---------- reel five: the terrace, and everything that can be heard there ---------- */
const EV = [['steps', .5], ['kiss', 6], ['steps', 7.5], ['lantern', 10.6], ['lantern', 12.6], ['lantern', 14.6], ['snore', 18.5], ['firework', 21.2], ['snore', 23.2], ['splash', 25.4], ['firework', 26.9], ['steps', 29.2], ['gasp', 29.9]], PAD = { a: ['steps', 'snore', 'firework'], b: ['kiss', 'lantern', 'splash', 'gasp'] }, CUE = { steps: 'steps', kiss: 'kiss', lantern: 'lamp', snore: 'snore', firework: 'fire', splash: 'splash', gasp: 'gasp' };
CH.f_terr = chapter({
 async enter() { const g = G(), al = alive(); g.busy = 1; Snd.music(null); setBg('f_near', false, true); hud(prog()); ahead('f_r5'); if (!(await say('f_te1'))) return; if (!(await show('f_r5', 5)) || !al()) return; ahead('f_fo'); Snd.preload(Object.keys(CUE).map(k => 'f_' + k)); if (!(await say('f_te2'))) return; g.c = { bad: 0, need: 9 }; this.ask(); },
 ask() { const g = G(), c = g.c; g.busy = 0; g.st = 'ready'; c.ok = [0, 0]; hud(prog() + sides() + tip(t('f_tneed', c.need))); sync(); },
 hint: () => ({ ready: 'f_terr', disc: 'f_disc' }[G().st] || null),
 see(i) { const g = G(), c = g.c, w = who(i); return g.st === 'ready' || g.st === 'foley' ? { ok: c.ok && c.ok[i], pads: PAD[w] } : g.st === 'disc' ? { v: c.v[i], df: c.v[0] != null && c.v[1] != null && c.v[0] !== c.v[1], no: c.no, on: c.on } : {}; },
 dots() { const c = G().c, n = c.hit.filter(Boolean).length; hud(prog() + sides() + `<div class="ffo">${EV.map(([s], k) => `<i class="${PAD.a.includes(s) ? 'a' : 'b'} ${c.hit[k] ? 'ok' : ''} ${c.miss[k] ? 'no' : ''}"></i>`).join('')}<b>${t('f_tget', n)}</b></div>`); },
 async foley() {
  const g = G(), c = g.c, al = alive(); g.st = 'foley'; c.hit = EV.map(() => 0); c.miss = EV.map(() => 0); this.dots(); Snd.amb('f_sea');
  const p = reel('f_fo', { start: t0 => EV.forEach(([s, at]) => cue(idx(PAD.a.includes(s) ? 'b' : 'a'), ear('c_' + CUE[s]), t0 + (at - 1.7) * 1000)), tick: pos => { let ch = 0; EV.forEach(([, at], k) => { if (!c.hit[k] && !c.miss[k] && pos > at + 1) { c.miss[k] = 1; ch = 1; } }); if (ch) this.dots(); } }); sync(); if (!(await p) || !al()) return; Snd.amb(null);
  const n = c.hit.filter(Boolean).length; g.st = 'x'; sync(); if (n >= c.need || FAST) { Snd.fx('f_good'); return this.done(); } c.bad++; c.need = Math.max(5, 9 - c.bad); Snd.fx('f_bad'); if (await say(c.bad % 2 ? 'f_teb1' : 'f_teb2')) { ahead('f_fo'); this.ask(); }
 },
 async done() { const g = G(), al = alive(); g.busy = 1; sync(); if (!(await say('f_tew'))) return; await veil(true); if (!al()) return; stopReel(); setBg('f_table', false, true); put('<div class="fdisc"><img src="img/f_disc.webp" alt=""></div>'); hud(prog()); K.el.veil.classList.remove('on'); Snd.preload(['f_record']); if (!(await say('f_te3'))) return; g.busy = 0; g.c = { v: [null, null], no: 0, on: 0 }; g.st = 'disc'; this.spin(); },
 async spin() { const g = G(), c = g.c, al = alive(), my = c.sp = (c.sp || 0) + 1; c.on = 1; hud(prog() + tip(t('f_dtw'))); const e = $('.fdisc', K.el.scene); if (e) e.classList.add('go'); sync(); if (FAST) await wait(50); else { const h = this.h = await Snd.clip('f_record', { stale: () => !al(), gain: 1 }); if (h) await h.end; else await wait(3000); } if (!al() || my !== c.sp || g.st !== 'disc') return; c.on = 0; if (e) e.classList.remove('go'); hud(prog() + tip(t('f_dq'))); sync(); },
 on(i, a) {
  const g = G(), c = g.c; if (g.busy) return;
  if (g.st === 'ready' && a.k === 'f-ready' && !c.ok[i]) { c.ok[i] = 1; sync(); if (both(c.ok)) this.foley(); }
  else if (g.st === 'foley' && a.k === 'f-pad' && PAD[who(i)].includes(a.s) && R) { Snd.fx('f_' + a.s, a.s === 'splash' ? 1 : .9); if (R.t0 == null) return; const at = (clamp(+a.at || Date.now(), Date.now() - 700, Date.now()) - R.t0) / 1000; let b = -1, bd = 9; EV.forEach(([s, e], k) => { const d = at - e; if (s === a.s && !c.hit[k] && d > -.9 && d < 1 && Math.abs(d) < bd) { b = k; bd = Math.abs(d); } }); if (b >= 0) { c.hit[b] = 1; c.miss[b] = 0; this.dots(); } }
  else if (g.st === 'disc') { if (a.k === 'f-spin') { if (!c.on) this.spin(); } else if (a.k === 'f-v') { const r = agree(i, +a.v, 3, () => { Snd.fx('f_bad'); }); if (r === 1) this.splash(); } }
 },
 splash() { const g = G(); if (this.h) this.h.stop(); g.st = 'x'; Snd.fx('f_good'); sync(); fin('f_terr', 'f_te4'); },
 solve() { const g = G(); if (g.st === 'disc') this.splash(); else { g.st = 'x'; sync(); this.done(); } },
});

/* ---------- the table: what do we actually know? ---------- */
const PAIR = { a: { a5_1: 'snow', a5_6: 'lamp', a2_5: 'drank', a5_9: 'dead', a5_8: 'slip', a4_1: 'mum' }, b: { b5_1: 'snow', b5_6: 'lamp', b2_5: 'drank', b5_9: 'dead', b5_8: 'push', b5_10: 'face' } };
const NEED = ['powder', 'lantern', 'straw', 'key', 'boat'], HAVE = { a: ['key', 'boat', 'contract', 'carnation'], b: ['powder', 'straw', 'lantern', 'hanky'] };
CH.f_board = chapter({
 async enter() { const g = G(); g.busy = 1; stopReel(); put(''); Snd.amb(null); Snd.music('f_think'); setBg('f_table', false, true); hud(prog()); g.c = { got: [], v: [null, null] }; if (!(await say('f_bo1'))) return; g.busy = 0; g.st = 'pair'; g.o = null; g.c.oa = shuffle(Object.keys(PAIR.a)); g.c.ob = shuffle(Object.keys(PAIR.b)); this.draw(); sync(); },
 draw(msg) {
  const g = G(), c = g.c, ph = k => `<img src="img/f_e_${k}.webp" alt="">`;
  if (g.st === 'pair' || g.st === 'one') hud(prog() + `<div class="fbd"><h2>${t(g.st === 'one' ? 'f_b2' : 'f_b1')}</h2><div>${['snow', 'lamp', 'drank', 'dead'].map((k, n) => { const f = g.st === 'one' || c.got.includes(k) ? (g.st === 'one' ? k : c.got[n]) : c.got[n]; return f ? `<p class="on"><b>${t('f_fact')[f]}</b><span><i class="a"></i><i class="b"></i></span></p>` : '<p><b>?</b></p>'; }).join('')}</div></div>` + (msg ? tip(msg) : ''));
  if (g.st === 'how') hud(prog() + `<div class="fhow"><h2>${t('f_b3')}</h2><div>${NEED.map((k, n) => `<figure class="${c.s[n] ? 'on' : ''}">${c.s[n] ? ph(c.s[n]) : `<i>${n + 1}</i>`}<figcaption>${t('f_need')[n]}</figcaption><b>${c.s[n] ? t('f_ev')[c.s[n]] : ''}</b></figure>`).join('')}</div></div>` + (msg ? tip(msg) : ''));
 },
 hint: () => ({ pair: 'f_pair', one: 'f_lie', how: 'f_how' }[G().st] || null),
 see(i) { const g = G(), c = g.c, w = who(i); return g.st === 'pair' ? { o: c['o' + w], got: c.got, v: c.v[i], kk: PAIRK(w, c.got) } : g.st === 'one' ? { v: c.v[i], df: c.v[0] != null && c.v[1] != null && c.v[0] !== c.v[1], no: c.no } : g.st === 'how' ? { s: c.s, have: HAVE[w] } : {}; },
 on(i, a) {
  const g = G(), c = g.c, w = who(i); if (g.busy) return;
  if (g.st === 'pair' && a.k === 'f-pr' && PAIR[w][a.v]) { if (c.got.includes(PAIR[w][a.v])) return; c.v[i] = c.v[i] === a.v ? null : a.v; if (c.v[0] && c.v[1]) { const [x, y] = [PAIR[who(0)][c.v[0]], PAIR[who(1)][c.v[1]]]; c.v = [null, null]; if (x === y) { c.got.push(x); Snd.fx('f_stamp'); this.draw(); if (c.got.length === 4) { sync(); return this.four(); } } else { oops('pair'); this.draw(t('f_bx')); } } sync(); }
  else if (g.st === 'one' && a.k === 'f-v') { const r = agree(i, a.v, 'dead', () => { oops('lie', ['f_dab1']); }); if (r === 1) this.lie(); }
  else if (g.st === 'how') { if (a.k === 'f-put') { const n = +a.s; if (!(n >= 0 && n < 5) || !HAVE[w].includes(a.v)) return; c.s = c.s.map(x => (x === a.v ? null : x)); c.s[n] = a.v; Snd.fx('f_stamp', .5); this.draw(); sync(); } else if (a.k === 'f-off') { const n = +a.s; if (c.s[n]) { c.s[n] = null; this.draw(); sync(); } } else if (a.k === 'f-how' && c.s.every(Boolean)) { const ok = c.s.filter((x, n) => x === NEED[n]).length; if (ok === 5) return this.how(); oops('how', ['f_bob']); this.draw(t('f_bno', ok)); sync(); } }
 },
 async four() { const g = G(), al = alive(); g.c.got = ['snow', 'lamp', 'drank', 'dead']; g.st = 'x'; sync(); await wait(1200); if (!al()) return; if (!(await say('f_bo2'))) return; g.st = 'one'; g.c = { got: g.c.got, v: [null, null], no: 0 }; this.draw(); sync(); },
 async lie() { const g = G(), al = alive(); g.st = 'x'; sync(); Snd.music(null); Snd.fx('f_good'); await wait(900); if (!al()) return; if (!(await say('f_bo3'))) return; await wait(600); if (!al() || !(await say('f_bo4'))) return; Snd.music('f_think'); g.st = 'how'; g.c = { s: [null, null, null, null, null] }; this.draw(); sync(); },
 how() { const g = G(); g.c.s = NEED.slice(); this.draw(); g.st = 'x'; sync(); Snd.fx('f_good'); ahead('f_r1'); fin('f_board', 'f_bow'); },
 solve() { const s = G().st; if (s === 'pair') { G().c.got = ['snow', 'lamp', 'drank', 'dead']; this.draw(); this.four(); } else if (s === 'one') this.lie(); else this.how(); },
});
const PAIRK = (w, got) => Object.keys(PAIR[w]).filter(k => got.includes(PAIR[w][k]));

/* ---------- the third soundtrack, and one more ---------- */
const SLOT = [['V', .3, 3.3], ['I', 3.4, 7.6], ['V', 7.7, 11.3], ['I', 19.2, 22.7]], ACTOR = ['x_v1', 'x_i1', 'x_v2', 'x_i2'];
let REC = [null, null, null, null]; // the recorded voices: in this page's memory only, never saved
const part = n => idx(SLOT[n][0] === 'I' ? 'a' : 'b'), role = n => (SLOT[n][0] === 'I' ? 'Iris' : 'Viktor');
CH.f_true = chapter({
 async enter() {
  const g = G(), al = alive(); g.busy = 1; REC = [null, null, null, null]; stopReel(); put(''); Snd.amb(null); Snd.music(null); setBg('f_hall', false, true); hud(prog()); ahead('f_r1'); if (g.x.told) return this.after(); if (!(await say('f_tr1'))) return;
  g.st = 'reel'; g.busy = 0; hud(''); let p = reel('f_r1', { to: 13, audio: `film_f_t1a_${LG()}`, caps: TRUE1A }); sync(); if (!(await p) || !al()) return; ahead('f_t2');
  g.st = 'who'; g.c = { v: [null, null], no: 0, o: shuffle(range(5)) }; hud(tip(t('f_v1tv'))); sync();
 },
 hint: () => (G().st === 'who' ? 'f_voice' : null),
 see(i) { const g = G(), c = g.c; if (g.st === 'who') return { v: c.v[i], df: c.v[0] != null && c.v[1] != null && c.v[0] !== c.v[1], no: c.no, o: c.o }; if (g.st === 'mic') return { ok: c.ok[i], r: who(i) === 'a' ? 'Iris' : 'Viktor' }; if (g.st === 'rec') return { n: c.n, mine: part(c.n) === i, r: role(c.n), who: nm(part(c.n)), at: c.at, ms: Math.round((SLOT[c.n][2] - SLOT[c.n][1]) * 1000), has: c.has, q: CU[i] }; return {}; },
 async again() { const c = G().c, al = alive(); if (c.pl) return; c.pl = 1; const h = await Snd.clip(`../ear/${LG()}/t1_2`, { stale: () => !al() }); if (h) await h.end; c.pl = 0; },
 async on(i, a) {
  const g = G(), c = g.c;
  if (g.st === 'who') { if (a.k === 'f-again') this.again(); else if (a.k === 'f-v') { const r = agree(i, +a.v, 2, async () => { const al = alive(); Snd.fx('f_bad'); await wait(500); if (al() && (await say('f_trb'))) this.again(); }); if (r === 1) this.solve(); } }
  else if (g.st === 'mic' && a.k === 'f-mic' && !c.ok[i]) { c.ok[i] = a.v ? 1 : 2; Snd.fx('f_good', .5); sync(); if (both(c.ok)) { g.x.mic = c.ok; this.next(-1); } }
  else if (g.st === 'rec' && part(c.n) === i) { if (a.k === 'f-roll') { c.at = Date.now() + 3000; c.has = 0; sync(); this.roll(); } else if (a.k === 'f-rec' && a.sl === c.n && typeof a.d === 'string' && a.d.length < 200000) { REC[c.n] = { d: a.d }; c.has = 1; c.at = 0; sync(); } else if (a.k === 'f-keep' && REC[c.n]) this.next(c.n); else if (a.k === 'f-nomic') { REC[c.n] = null; this.next(c.n); } }
 },
 async solve() {
  const g = G(), al = alive(); g.st = 'x'; g.busy = 1; sync(); Snd.fx('f_good'); await wait(900); if (!al() || !(await say('f_tr2'))) return; g.x.sc = [...new Set([...(g.x.sc || []), 1, 2, 4, 5])];
  g.st = 'reel'; g.busy = 0; let p = reel('f_r1', { from: 13, audio: `film_f_t1b_${LG()}`, caps: TRUE1B, lead: false, quick: true }); sync(); if (!(await p) || !al()) return; p = reel('f_t2', { audio: `film_f_t2_${LG()}`, caps: TRUE2, lead: false, quick: true }); sync(); if (!(await p) || !al()) return; ahead('f_du'); g.x.told = 1;
  g.st = 'x'; g.busy = 1; sync(); await wait(900); if (!al()) return; await veil(true); if (!al()) return; stopReel(); put(''); Snd.music('f_theme'); K.el.veil.classList.remove('on'); await Promise.all([film('f_host', false), say('f_co1', 'f_co2', 'f_co3')]); if (!al()) return; this.after();
 },
 async after() { const g = G(), al = alive(); g.busy = 1; ahead('f_du'); await veil(true); if (!al()) return; filmOff(); put(''); setBg('f_near', false, true); K.el.veil.classList.remove('on'); Snd.music('f_theme'); g.busy = 0; g.st = 'mic'; g.c = { ok: [0, 0] }; hud(prog() + sides() + tip(t('f_mtv'))); sync(); },
 next(n) { const g = G(); do n++; while (n < 4 && g.x.mic[part(n)] === 2); if (n > 3) return this.screening(); g.st = 'rec'; g.c = { n, at: 0, has: 0 }; Snd.music(null); loopReel('f_du', { from: SLOT[n][1], to: SLOT[n][2] }); hud(prog() + sides('', '', part(n) === idx('a') ? 'ok' : '', part(n) === idx('b') ? 'ok' : '') + tip(t('f_rtv', esc(nm(part(n))), role(n)))); sync(); },
 // the picture starts again at the very moment the phone starts to record
 async roll() { const g = G(), c = g.c, al = alive(), n = c.n, on = () => al() && g.st === 'rec' && g.c === c; const led = $('.fled', K.el.scene); if (led) led.hidden = false; for (const k of [3, 2, 1]) { if (led) { led.firstChild.textContent = k; led.classList.remove('go'); void led.offsetWidth; led.classList.add('go'); } await wait(1000); if (!on()) return; } if (led) led.hidden = true; const scr = $('.fscr', K.el.scene); if (scr) scr.classList.add('rec'); if (R) { try { R.v.currentTime = SLOT[n][1]; } catch {} } await wait((SLOT[n][2] - SLOT[n][1]) * 1000); if (scr) scr.classList.remove('rec'); },
 async screening() {
  const g = G(), al = alive(); g.st = 'x'; g.busy = 1; sync(); await veil(true); if (!al()) return; stopReel(); put(''); hud(''); Snd.music(null); setBg('f_hall', false, true); K.el.veil.classList.remove('on'); Snd.fx('f_knock'); await wait(1600); if (!al() || !(await say('f_co4', 'f_n1'))) return; Snd.amb('f_projector'); Snd.music('f_theme');
  const did = {}; g.st = 'dub'; g.busy = 0; const cap = n => { const e = $('.fcap', K.el.scene); if (e) { e.hidden = n == null; if (n != null) e.innerHTML = `<b>${role(n)}</b> <i>${g.x.mic[part(n)] === 2 || !REC[n] ? '' : t('f_voice', esc(nm(part(n))))}</i>`; } };
  const p = reel('f_du', { tick: pos => { let now = null; SLOT.forEach(([, a, b], n) => { if (pos >= a && pos < b) now = n; if (!did[n] && pos >= a) { did[n] = 1; Snd.clip(REC[n] || `../ear/${LG()}/${ACTOR[n]}`, { gain: 1.1 }); } }); if (did.c !== now) { did.c = now; cap(now); } if (!did.fw && pos > 13.2) { did.fw = 1; Snd.fx('f_firework', .5); } } }); sync(); if (!(await p) || !al()) return;
  Snd.amb(null); Snd.music(null); g.st = 'x'; g.busy = 1; sync(); await wait(1200); if (!al() || !(await say('f_n2', 'f_n3', 'f_n4'))) return; await wait(700); if (!al() || !(await say('f_n5'))) return; Snd.fx('f_firework', .6); Snd.music('f_newyear', false); await wait(1200); if (!al() || !(await say('f_co5'))) return; K.done('f_true'); REC = [null, null, null, null]; go('f_out');
 },
});
CH.f_out = {
 async enter() {
  const g = G(), al = alive(); stopReel(); K.saveOff(); Snd.amb(null); Snd.music('f_newyear', false); if (!g.when) g.when = Date.now(); setBg('f_table', false, true); g.st = 'page'; g.c = { m: Math.round(g.ms / 60000), h: g.n.hints, when: g.when }; sync();
  hud(`<div class="fpost"><img src="img/f_poster.webp" alt=""><div><h1>${t('f_title')}</h1><b>${esc(nm(0))} & ${esc(nm(1))}</b><p>${t('f_z2')}</p></div></div><div class="fend"><h2>${t('f_zn')}</h2><p>${t('f_z1', esc(nm(0)), esc(nm(1)))}</p><dl><dt>${t('f_z3')}</dt><dd>${new Date(g.when).toLocaleDateString(g.lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</dd><dt>${t('f_z4')}</dt><dd>${g.c.m} min</dd><dt>${t('f_z5')}</dt><dd>${g.c.h}</dd></dl></div>`);
  for (const w of [1500, 1700, 900, 2300]) { await wait(w); if (!al()) return; Snd.fx('f_firework', .35); }
 },
 view(i) { const g = G(); return g.st === 'page' ? { ...g.c, names: [nm(0), nm(1)] } : {}; }, act(i, a) { if (a.k === 'again') K.again(); },
};
TV.add({ id: 'film', title: 'f_title', tag: 'f_tag', note: 'f_note', bg: 'f_cover', mark: '1930', first: 'f_door', line: 'f_in1', order: ORDER, quips: ['f_h1', 'f_h2'], solo: 0, music: 'f_theme', amb: null, share: () => ({ a: G().x.a, sc: G().x.sc || [], ok: !!G().x.told }) }, CH);
Object.assign(TV.face, { H: 'fh', V: 'fv', N: 'fn', T: 'f_dial' });
Object.assign(TV.vo, { f_door: 'f_in f_dr f_lp', f_dance: 'f_da', f_glass: 'f_gl', f_quar: 'f_qu', f_phone: 'f_ph f_r_', f_terr: 'f_te', f_board: 'f_bo', f_true: 'f_tr f_co' });
Object.assign(Scene.NIGHTS, { f_door: ['f_hall', 'f_near', 'fh', 'f_i', 'f_d', 'last_f_open'], f_dance: ['f_near', 'f_hall'], f_glass: ['f_table', 'f_tray', 'f_glass'], f_quar: ['f_near'], f_phone: ['f_table', 'f_dial'], f_terr: ['f_disc', 'f_table'], f_board: ['f_table', ...['powder', 'key', 'lantern', 'boat', 'straw', 'contract', 'carnation', 'hanky'].map(k => 'f_e_' + k)], f_true: ['f_hall', 'last_f_host', 'fv', 'fn'], f_out: ['f_poster', 'f_table'] });
K.idle('film', ['f_id1', 'f_id2'], []);
DATA.filmTest = { LIES, NEED, HAVE, PAIR, EV, PAD, SLOT, get R() { return R; }, get REC() { return REC; } };

/* ====================================================================== the phones ====================================================================== */
const Q = Phone.kit, { $$, big, btn, act, L, C, ot, buzz } = Q, $p = Q.$, p = Q.t, me = Q.me;
const pear = n => `audio/ear/${Q.lang === 'pl' ? 'pl' : 'en'}/${n}.mp3`, wit = c => p('f_wit')[c.w === 'b' ? 1 : 0], line = id => esc(words(id, Q.lang)), face = c => `<img class="fface" src="img/f_${c.w === 'b' ? 'd' : 'i'}.webp" alt="">`;
const wave = () => `<div class="fwave">${range(9).map(k => `<i style="animation-delay:${-k * .17}s"></i>`).join('')}</div>`, same = c => (c.df ? `<p class="ferr">${p('f_same')}</p>` : ''), list = (n, key) => range(n).map(key);
const nameF = [], marks = {}; let rec = {}; // rec: this phone's take of the current slot
const pearls = (o, v, lab) => o.map(k => btn('f-v', lab(k), '', ` data-v="${k}" aria-pressed="${v === k}"`)).join('');
const SCR = {
 fform: { k: c => c.done, h: c => (c.done ? big(p('f_torn')) : `<div class="mid"><div class="ftkp"><small>${p('f_one')}</small><h1>${p('f_tkh')}</h1><label>${p('f_name')}<input name="fn" maxlength="14" autocomplete="off" value="${esc(nameF[me()] || (Q.v.p[me()] || {}).n || '')}"></label></div>${btn('f-tear', p('f_tear'), 'main')}</div>`), u: c => { if (!c.done) $p('[data-a=f-tear]').disabled = !$p('[name=fn]').value.trim(); } },
 fpick: { cls: 'scroll', k: c => JSON.stringify(c.h), h: c => `<h1>${p('f_who')}</h1><p class="small">${p('f_whos')}</p><div class="fwho">${[0, 1].map(k => { const i = c.h[k]; return `<button class="${k ? 'b' : 'a'}" data-a="f-hp" data-v="${k}" aria-pressed="${i === me()}" ${i != null && i !== me() ? 'disabled' : ''}><img src="img/f_${k ? 'd' : 'i'}.webp" alt=""><b>${p('f_wit')[k]}</b><span>${i === me() ? p('f_you') : i != null ? p('f_taken', esc(Q.v.p[i].n)) : p('f_job')[k]}</span></button>`; }).join('')}</div>` },
 flip: { cls: 'scroll', k: c => [c.ok, c.no, L.hd].join(), h: c => (c.ok ? big('✓', p('f_lok', ot())) : `<div class="mid"><h1>${p(L.hd ? 'f_lq' : 'f_lh')}</h1>${L.hd ? '' : `<p>${p('f_lp')}</p>`}${btn('f-lis', p(L.hd ? 'f_lb2' : 'f_lb'), L.hd ? 'quiet' : 'main')}${L.hd ? c.o.map(k => btn('f-lo', esc(p('f_lo')[k]), '', ` data-v="${k}"`)).join('') : ''}${c.no && L.hd ? `<p class="ferr">${p('f_lno')}</p>` : ''}<small>${p('f_lnone')}</small></div>`) },
 freel: { k: c => [c.w, c.sk, c.f || Q.v.ch !== 'f_true' ? 1 : 0, Ear.on].join(), h: c => (Q.v.ch === 'f_true' || Q.v.st === 'dub' ? big(p('f_eyes'), Q.v.ch === 'f_true' && Q.v.st === 'reel' ? p('f_off') : '', c.sk ? btn('f-skip', p('f_skipr'), 'quiet') : '') : `<div class="mid fear ${c.w}">${face(c)}<h1>${wit(c)}</h1>${wave()}<p>${p('f_eyes')}</p><small>${p('f_only')}</small>${Ear.on ? '' : btn('f-on', p('f_unl'), 'main')}${c.sk ? btn('f-skip', p('f_skipr'), 'quiet') : ''}</div>`) },
 fwhis: { k: c => [c.ok, L.rd, Ear.on].join(), h: c => `<div class="mid fear ${c.w}">${face(c)}<h1>${p('f_wh')}</h1>${L.rd ? `<p class="fread">${line('w_' + c.w + c.n)}</p>` : wave()}${Ear.on ? '' : btn('f-on', p('f_unl'), 'main')}${L.rd ? '' : btn('f-read', p('f_whr'), 'quiet')}${btn('f-wok', c.ok ? p('f_whw', ot()) : p('f_whok'), 'main', c.ok ? ' disabled' : '')}</div>`, on: c => { if (!L.said && Ear.on) { L.said = 1; Ear.play(pear('w_' + c.w + c.n)); } } },
 fdance: { cls: 'scroll', k: c => [c.ok, c.no, (marks[me()] || []).join(), L.pl].join('|'), h: c => (c.ok ? big('✓', p('f_dok', ot())) : `<h1>${p('f_dh')}</h1><p class="small">${p('f_dp')}</p><ul class="fln">${Object.keys(TR[c.w + 1]).map(id => `<li class="${(marks[me()] || []).includes(id) ? 'on' : ''}"><button data-a="f-hear" data-v="${id}" aria-label="▶">▶</button><button data-a="f-mark" data-v="${id}" aria-pressed="${(marks[me()] || []).includes(id)}"><small>${NAMES[SAY[id][0]]}</small>${line(id)}</button></li>`).join('')}</ul>${c.no ? `<p class="ferr">${p('f_dno')}</p>` : ''}${btn('f-lies', p('f_dgo'), 'main', (marks[me()] || []).length === 2 ? '' : ' disabled')}`) },
 fready: { k: c => [c.ok, (c.pads || []).join()].join(), h: c => (c.pads ? `<div class="mid"><h1>${p('f_th')}</h1><div class="fpads n${c.pads.length} off">${c.pads.map(s => `<div><b>${p('f_pad')[s]}</b></div>`).join('')}</div><p>${p('f_thp', ot())}</p>` : `<div class="mid fear ${c.w}">${face(c)}<h1>${p('f_gr')}</h1><p>${p('f_grp', ot())}</p>`) + btn('f-ready', c.ok ? p('f_rdw', ot()) : p('f_ready'), 'main', c.ok ? ' disabled' : '') + '</div>' },
 frun: { k: () => Ear.on, h: c => `<div class="mid fear ${c.w}">${face(c)}<h1>${p('f_glis')}</h1>${wave()}${Ear.on ? '' : btn('f-on', p('f_unl'), 'main')}</div>` },
 fat: { k: c => [c.v, c.df].join(), h: c => `<div class="mid"><h1>${p('f_gp')}</h1><p>${p('f_gpp')}</p><div class="fring">${range(5).map(k => { const [x, y] = SPOT(k); return `<button data-a="f-at" data-v="${k}" aria-pressed="${c.v === k}" style="left:${x}%;top:${y}%">${k + 1}</button>`; }).join('')}</div>${same(c)}</div>` },
 fquar: { cls: 'scroll', k: c => JSON.stringify([c.o, c.n, c.on, L.pl]), h: c => `<h1>${p('f_qh', c.w === 'a' ? 'Krall' : 'Viktor')}</h1><p class="small">${p('f_qhow', c.w === 'a' ? '1, 3, 5, 7, 9' : '2, 4, 6, 8, 10')}</p><ol class="fqs">${c.o.map((id, s) => { const lk = s < c.n; return `<li class="${lk ? 'ok' : ''} ${L.pl === id ? 'pl' : ''}"><b>${s * 2 + (c.w === 'a' ? 1 : 2)}</b><button data-a="f-q" data-v="${id}">▶ ${'ABCDE'[c.l.indexOf(id - 1)]}</button>${lk ? `<span>${p('f_qok')} ✓</span>` : `<button data-a="f-mv" data-s="${s}" data-v="-1" aria-label="${p('f_qup')}" ${s <= c.n ? 'disabled' : ''}>▲</button><button data-a="f-mv" data-s="${s}" data-v="1" aria-label="${p('f_qdn')}" ${s > 3 ? 'disabled' : ''}>▼</button>`}</li>`; }).join('')}</ol>${btn('f-qgo', p('f_qgo'), 'main', c.on ? ' disabled' : '')}` },
 fphone: { cls: 'scroll', k: c => JSON.stringify([c.u, c.on, c.hd, c.r, L.no]), h: c => { if (L.u !== c.u) { L.u = c.u; L.no = {}; L.ask = null; } return `<h1>${p('f_ph', c.mine.map(k => k + 1).join(', '))}</h1><p class="small">${p('f_php')}</p>${btn('f-dial', p(c.on ? 'f_phon' : c.hd ? 'f_phd' : 'f_lb'), 'main', c.on ? ' disabled' : '')}<div class="fnote">${range(c.dir[0][1].length).map(k => (c.mine.includes(k) ? `<button data-a="f-dg" data-v="${k}">${L.no[k] == null ? '?' : L.no[k]}</button>` : `<i>·</i>`)).join('')}</div><h2>${p('f_phb')}</h2><ul class="fdir">${c.dir.map(([k, n]) => `<li><span>${p('f_dir')[k]}<b>${n.replace(/(..)(?=.)/g, '$1 ')}</b></span><button data-a="f-ring" data-v="${k}" ${c.on || !c.hd ? 'disabled' : ''}>${p('f_phc')}</button></li>`).join('')}</ul>`; } },
 ffoley: { k: () => '', h: c => `<div class="fpads n${c.pads.length}">${c.pads.map(s => `<div data-pad="f-pad" data-s="${s}"><b>${p('f_pad')[s]}</b></div>`).join('')}</div>` },
 fdisc: { cls: 'scroll', k: c => [c.v, c.df, c.no, c.on].join(), h: c => `<div class="mid"><h1>${p('f_dq')}</h1><p>${p('f_dqp')}</p>${pearls([0, 1, 2, 3], c.v, k => p('f_disc')[k])}${same(c)}${btn('f-spin', p('f_dag'), 'quiet', c.on ? ' disabled' : '')}</div>` },
 fpair: { cls: 'scroll', k: c => [c.v, c.got.join()].join(), h: c => `<h1>${p('f_b1')}</h1><p class="small">${c.v ? p('f_picked', ot()) : p('f_b1p', ot())}</p><ul class="fln one">${c.o.map(id => `<li class="${c.kk.includes(id) ? 'done' : c.v === id ? 'on' : ''}"><button data-a="f-pr" data-v="${id}" aria-pressed="${c.v === id}" ${c.kk.includes(id) ? 'disabled' : ''}>${line(id)}${c.kk.includes(id) ? ' ✓' : ''}</button></li>`).join('')}</ul>` },
 fone: { cls: 'scroll', k: c => [c.v, c.df, c.no].join(), h: c => `<div class="mid"><h1>${p('f_b2')}</h1><p>${p('f_agree')}</p>${pearls(['snow', 'lamp', 'drank', 'dead'], c.v, k => p('f_fact')[k])}${same(c)}</div>` },
 fhow: { cls: 'scroll', k: c => JSON.stringify([c.s, L.g]), h: c => { if (L.g == null) L.g = Math.max(0, c.s.indexOf(null)); return `<h1>${p('f_b3')}</h1><p class="small">${p('f_b3p', ot())}</p><ol class="fgaps">${c.s.map((x, n) => `<li><button data-a="f-gap" data-v="${n}" aria-pressed="${L.g === n}"><span>${p('f_need')[n]}</span><b>${x ? p('f_ev')[x] : '…'}</b></button></li>`).join('')}</ol><div class="fevs">${c.have.map(k => `<button data-a="f-put" data-v="${k}" aria-pressed="${c.s.includes(k)}"><img src="img/f_e_${k}.webp" alt=""><b>${p('f_ev')[k]}</b></button>`).join('')}</div>${btn('f-how', p('f_bgo'), 'main', c.s.every(Boolean) ? '' : ' disabled')}`; } },
 fvoice: { cls: 'scroll', k: c => [c.v, c.df, c.no].join(), h: c => `<div class="mid"><h1>${p('f_v1')}</h1><p>${p('f_agree')}</p>${pearls(c.o, c.v, k => p('f_v1o')[k])}${same(c)}${btn('f-again', p('f_v1a'), 'quiet')}</div>` },
 fmic: { k: c => [c.ok, L.ask].join(), h: c => (c.ok ? big(c.ok === 2 ? p('f_mno') : '✓', p('f_rdw', ot())) : `<div class="mid fear ${c.r === 'Iris' ? 'a' : 'b'}">${`<img class="fface" src="img/f_${c.r === 'Iris' ? 'i' : 'v'}.webp" alt="">`}<h1>${p('f_mh')}</h1><p>${p('f_mp')}</p>${btn('f-mic', p('f_my'), 'main', L.ask ? ' disabled' : '')}${btn('f-nom', p('f_mn'), 'quiet')}</div>`) },
 frec: { k: c => [c.n, c.mine, c.has, L.st, L.er].join(), h: c => { if (!c.mine) return big(p('f_mw', esc(c.who)), p('f_eyes')); if (L.n !== c.n) { L.n = c.n; L.st = ''; L.er = ''; } const s = L.st; return `<div class="mid frecs ${s}"><small>${p('f_rh', c.r)}</small><h1>${p('f_rq')[c.n]}</h1>${s === 'in' || s === 'on' ? `<div class="fmeter"><i></i></div><h2>${p(s === 'in' ? 'f_rin' : 'f_ron')}</h2>` : c.has ? `${L.er ? `<p class="ferr">${p(L.er)}</p>` : ''}${btn('f-hrec', p('f_rhear'), 'main')}${btn('f-roll', p('f_rag'), '')}${btn('f-keep', p('f_rok'), 'main')}` : `<p>${p('f_rs', (c.ms / 1000).toFixed(0))}</p>${L.er ? `<p class="ferr">${p(L.er)}</p>` : ''}${btn('f-roll', p('f_rgo'), 'main', s === 'w' ? ' disabled' : '')}${L.er === 'f_rfail' ? btn('f-nomic', p('f_mn'), 'quiet') : ''}`}</div>`; }, u: c => { if (c.mine && c.at && L.at !== c.at && L.st !== 'on') take(c); } },
 fout: { cls: 'scroll', k: () => '', h: () => `<div class="mid"><canvas class="keep" width="1080" height="1440"></canvas>${btn('f-save', p('f_save'), 'main')}${btn('again', p('another'), 'quiet')}</div>`, on: c => poster(c) },
};
// records exactly while the picture for this line runs on the TV
async function take(c) {
 L.at = c.at; L.st = 'in'; L.er = ''; rec = {}; const n = c.n, l = L; Q.render(); await new Promise(ok => setTimeout(ok, Math.max(0, c.at - Phone.tvNow()))); if (C().n !== n || Q.v.st !== 'rec') return; L.st = 'on'; Q.render(); buzz(60); let r = null; try { r = await Ear.record(c.ms, v => { const m = $p('.fmeter i'); if (m) m.style.transform = `scaleX(${Math.min(1, v * 1.6).toFixed(2)})`; }); } catch {} if (C().n !== n || Q.v.st !== 'rec') return; L.st = ''; buzz(30);
 if (!r) { L.er = 'f_rfail'; return Q.render(); } rec = { n, d: r.d }; if (!r.loud) L.er = 'f_rquiet'; act({ k: 'f-rec', sl: n, d: r.d }); L.st = 'w'; Q.render();
}
const pads = { 'f-pad': { down(e, el) { Ear.start(); el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); buzz(15); act({ k: 'f-pad', s: el.dataset.s, at: Math.round(Phone.tvNow()) }); } } };
async function hearLine(id) { const c = C(), tr = c.w + id[1], from = TR[tr][id]; L.pl = id; await Ear.play(pear(tr), 1, from, words && SAY[id][Q.lang === 'pl' ? 4 : 3] + .25); }
function click(a, x, b, c) {
 if (Q.v && Q.v.s === 'film') Ear.start(); if (!a.startsWith('f-')) return false; const m = a.slice(2), re = () => Q.render();
 if (m === 'tear') act({ k: 'f-form', name: $p('[name=fn]').value }); else if (m === 'hp' || m === 'lo' || m === 'v' || m === 'at' || m === 'ring' || m === 'pr') { if (m === 'hp' || m === 'at' || m === 'ring') x = +x; if (m === 'ring' && L.ask !== x) { L.ask = x; $$('.fdir .sure').forEach(q => { q.classList.remove('sure'); }); b.classList.add('sure'); b.textContent = p('f_phc') + '?'; return true; } L.ask = null; act({ k: m === 'lo' ? 'f-lip' : a, v: m === 'lo' ? +x : /^\d+$/.test(x) ? +x : x }); }
 else if (m === 'lis') { L.hd = 1; Ear.play(pear('l_' + c.w)); setTimeout(re, 1700); } else if (m === 'on') setTimeout(() => { re(); tick(); }, 250); else if (m === 'read') { L.rd = 1; re(); }
 else if (m === 'hear') hearLine(x); else if (m === 'mark') { const s = marks[me()] || [], k = s.indexOf(x); marks[me()] = k >= 0 ? s.filter(q => q !== x) : [...s.slice(-1), x]; re(); } else if (m === 'lies') act({ k: 'f-lies', v: marks[me()] });
 else if (m === 'q') { L.pl = +x; re(); Ear.play(pear(`q_${c.w === 'a' ? 'k' : 'v'}${x}`)).then(() => { if (L.pl === +x) { L.pl = 0; re(); } }); } else if (m === 'mv') act({ k: 'f-mv', s: +b.dataset.s, d: +x });
 else if (m === 'dg') { L.no = { ...L.no, [x]: L.no[x] == null ? 1 : (L.no[x] + 1) % 10 }; re(); } else if (m === 'gap') { L.g = +x; re(); } else if (m === 'put') { const s = c.s.indexOf(x); if (s === L.g) act({ k: 'f-off', s }); else { act({ k: 'f-put', s: L.g, v: x }); const n = c.s.map((y, k) => (k === L.g ? x : y === x ? null : y)).indexOf(null); if (n >= 0) L.g = n; } }
 else if (m === 'mic') { L.ask = 1; re(); Ear.micOn().then(ok => { L.ask = 0; act({ k: 'f-mic', v: ok ? 1 : 0 }); }); } else if (m === 'nom') act({ k: 'f-mic', v: 0 }); else if (m === 'hrec') { if (rec.d) Ear.hear(rec.d); } else if (m === 'keep') { act({ k: 'f-keep' }); } else if (m === 'save') Q.savePic($p('.keep'), 'lip-service.png'); else if (m === 'script') sheet(c);
 else act({ k: a }); return true;
}
// everything your own witness has said so far
function sheet(c) { const o = document.createElement('div'), sc = (Q.v.x && Q.v.x.sc) || []; o.className = 'sheet fsheet'; o.innerHTML = `<div><h2>${p('f_scrh', wit(c))}</h2><small>${p('f_scrn')}</small>${sc.slice().sort().map(n => `<h3>${p('f_reel', n)}</h3>${Object.keys(TR[c.w + n]).map(id => `<p><b>${NAMES[SAY[id][0]]}</b> ${line(id)}</p>`).join('')}`).join('')}<button class="btn quiet">${p('close')}</button></div>`; o.onclick = e => { if (e.target === o || e.target.closest('.btn')) o.remove(); }; document.body.appendChild(o); }
Phone.add({ screens: SCR, map: { f_door: { form: 'fform', pick: 'fpick', lip: 'flip' }, f_dance: { reel: 'freel', whis: 'fwhis', play: 'fdance' }, f_glass: { reel: 'freel', whis: 'fwhis', ready: 'fready', run: 'frun', pick: 'fat' }, f_quar: { whis: 'fwhis', play: 'fquar' }, f_phone: { reel: 'freel', whis: 'fwhis', play: 'fphone' }, f_terr: { reel: 'freel', ready: 'fready', foley: 'ffoley', disc: 'fdisc' }, f_board: { pair: 'fpair', one: 'fone', how: 'fhow' }, f_true: { reel: 'freel', who: 'fvoice', mic: 'fmic', rec: 'frec', dub: 'freel' }, f_out: { page: 'fout' } }, click, pads,
 extra: v => (v.s === 'film' && v.x && v.x.sc && v.x.sc.length && !v.x.ok && !v.busy && !v.pz && !['reel', 'foley', 'run', 'x'].includes(v.st) ? `<button data-a="f-script">${p('f_scr')}</button>` : '') });
document.addEventListener('input', e => { if (e.target.name === 'fn') { nameF[me()] = e.target.value; SCR.fform.u(C()); } });
document.addEventListener('pointerdown', () => { if (Q.v && Q.v.s === 'film') Ear.start(); });
// the private ear: follows the film, and plays short sounds at the moment the TV asked for
const heard = new Set(); let last = null, held = 0, on = 0;
function tick() {
 const v = last; if (!v || v.s !== 'film') { if (on) { on = 0; Ear.follow(null); Ear.stop(); Ear.micOff(); } return; } on = 1; const c = (v.c && v.c[me()]) || {};
 if (v.pz) { if (!held) { held = 1; Ear.hold(true); } return; } if (held) { held = 0; Ear.hold(false); } if (!Ear.on) return;
 for (const u of c.pre || []) Ear.load(u).catch(() => {}); Ear.follow(c.f || null, Phone.tvNow);
 for (const q of c.q || []) { if (heard.has(q.id)) continue; heard.add(q.id); const d = (q.at - Phone.tvNow()) / 1000; if (d > -1) Ear.tick(q.u, Ear.time + Math.max(0, d), q.g); }
 if (v.st !== tick.st) { if (tick.st === 'whis' || tick.st === 'play' || tick.st === 'lip') Ear.stop(); tick.st = v.st; } if (v.ch === 'f_out') Ear.micOff(); if (v.st === 'dub') Ear.micOff();
 const e = v.st === 'reel' && $p('[data-a=f-on]'); if (e) Q.render();
}
Phone.watch = v => { last = v; tick(); }; setInterval(() => { if (on) { tick(); const s = document.querySelector('.fsheet'); if (s && (last.busy || last.pz)) s.remove(); } }, 500);
async function poster(c) {
 const cv = $p('.keep'), g = cv.getContext('2d'), [im] = await Promise.all([Q.load('img/f_poster.webp'), document.fonts ? Promise.all(['400 60px Poiret', '700 40px Aleg'].map(f => document.fonts.load(f, 'Aąę'))).catch(() => {}) : 0]); g.fillStyle = '#efe1c0'; g.fillRect(0, 0, 1080, 1440); if (im) g.drawImage(im, 0, 0, 1080, 1440);
 g.textAlign = 'center'; const fit = (s, y, z, max, f, col) => { g.fillStyle = col; do { g.font = f.replace('#', z); z -= 1; } while (g.measureText(s).width > max && z > 16); g.fillText(s, 540, y); }, A = '400 #px Poiret, sans-serif', B = '500 #px Aleg, sans-serif', X = 830;
 fit(p('f_title').toUpperCase(), 1142, 66, X, A, '#7d1f22'); fit(`${c.names[0]} & ${c.names[1]}`, 1222, 72, X, A, '#1f2a37'); fit(p('f_z1', c.names[0], c.names[1]), 1268, 30, X, B, '#1f2a37'); fit(`${p('f_z2')} · ${new Date(c.when).toLocaleDateString(Q.lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`, 1312, 28, X, B, '#7d1f22'); fit(`${p('f_z4')}: ${c.m} min · ${p('f_z5')}: ${c.h}`, 1350, 26, X, B, '#1f2a37');
}
})();
