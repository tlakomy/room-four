# Nine Nights for Two / Dziewięć nocy dla dwojga

Escape rooms for two people, one TV and two phones. In English and Polish.

Play them: **https://tlakomy.github.io/room-four/**

- **Room Four / Pokój numer cztery**: a haunted Japanese inn. About an hour.
- **One Minute of Dark / Minuta ciemności**: a night train in 1926. About an hour, harder.
- **The Other Half / Druga połówka**: Venice, the last night of carnival. About an hour, harder.
- **Shh! It's a Surprise / Ciii! To niespodzianka**: bunny land, with the bunnies from [Carrot Clash](https://github.com/tlakomy/hop-quiz). About 45 minutes, gentle.
- **The Stolen Hour / Skradziona godzina**: a floating castle of magic. A little over an hour, tricky.
- **Break a Leg / Połamania nóg**: a Broadway theatre, tonight. A heist in the middle of a live show. A little over an hour, tricky.
- **Extra Hot / Ekstra ostre**: a taco drive-in, 1986. The secret sauce is in the vault. A little over an hour, tricky.
- **Lip Service / Słowo przeciw słowu**: a small cinema, New Year's Eve 1930. One silent film on the TV, and each of you hears a different soundtrack in your own ear. A little over an hour, tricky. Bring an earphone each.
- **Any Day Now / Lada dzień**: a nursery at midnight, made of felt and wood, and somebody is on the way. About an hour and a half, tricky. You type in the name yourselves; it stays on your own devices.

Made with Runway: the rooms, characters, films, music, sound effects and voices were all generated with Runway. The Runway wordmark (`img/runway-wordmark.svg`) is a trademark of Runway, used as its brand guidelines describe; the SVG comes from the MIT-licensed `@lobehub/icons-static-svg` package.

## How to play

1. Open the site on the TV (or a laptop plugged into it), choose **This is the TV**, then choose a night.
2. Scan the code with both phones, or open the same address and type the 4-letter room code.
3. Tap **We are both here** on either phone.

Each phone knows something the other one does not. Neither is enough alone, so talk.

- Hints are on each phone (three per puzzle). After the third, the puzzle can be skipped.
- Either phone can pause. `P` on the TV's keyboard works too.
- If a phone is reloaded it drops back into its seat. If the TV is reloaded, choose **Go on where we stopped**: the game goes on from the start of the current room. It is kept for 60 days in that TV's browser.
- Room Four can be played with one phone (**We only have one phone** in the lobby). The other eight need both.

## Connection

There is no server and no account. The TV's browser hosts the room.

- Phones connect straight to the TV (WebRTC, introduced by the public PeerJS service). Same Wi-Fi works best.
- A phone with no direct link after about 6 seconds also tries a public MQTT relay (`broker.emqx.io`, `broker.hivemq.com`). Those messages are encrypted between the phone and the TV (ECDH P-256, AES-GCM).

## Files

**The files contain every answer. Do not read them before playing.**

- `js/tv.js`: the TV engine (time, speech, films, saving, the picker) and Room Four, room by room
- `js/phone.js`: the phone engine and the Room Four screens
- `js/train.js`, `js/venice.js`, `js/bunny.js`, `js/castle.js`, `js/stage.js`, `js/taco.js`, `js/film.js`, `js/nursery.js`: the other nights, each with its texts, puzzles, hints, TV rooms and phone screens. They plug in with `TV.add` and `Phone.add`
- `js/text.js`: Room Four's texts, clues and hints, and the shared ones, in both languages
- `js/script.js`, `js/script2.js`, `js/script3.js`, `js/script4.js`, `js/script5.js`, `js/script6.js`: every spoken line; recordings are in `audio/vo/en` and `audio/vo/pl`
- `nights.css`: the picker and the look of the other eight nights
- `js/scene.js`: what each place in Room Four looks like through each lens
- `js/ink.js`: reads the drawn signs
- `js/net.js`: the link between TV and phones
- `js/sound.js`: music, effects and voice on the TV
- `js/ear.js`: Lip Service only: the private sound on each phone, kept in step with the film on the TV, and the voice recorder for its last scene. Recordings go to the TV's page only, stay in its memory and are never stored
- `img/`, `vid/`, `audio/`: art, film and sound generated with Runway
- `fonts/`: Bona Nova, Alegreya Sans, Yuji Syuku, Limelight, Josefin Sans, Bodoni Moda, Grandstander, Almendra, Alfa Slab One, Righteous, Press Start 2P, Poiret One, Corben, Caveat, Mansalva (SIL Open Font License)

It is a static site, so any static host works. After a change, raise `VERSION` in `js/main.js` and the `?v=` in `index.html` together.

Address switches for testing: `?s=r4`, `?s=train`, `?s=venice`, `?s=bunny`, `?s=castle`, `?s=stage`, `?s=taco`, `?s=film` or `?s=nursery` (skip the picker), `?fx=lite` (no moving backgrounds, for slow TVs), `?lang=pl`, `?net=local` (TV and phones as tabs of one browser).
