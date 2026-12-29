# Room Four / Pokój numer cztery

An escape room for two in a haunted Japanese inn. One TV, two phones, about an hour. In English and Polish.

Play it: **https://tlakomy.github.io/room-four/**

Made with Runway: the rooms, characters, films, music, sound effects and voices were all generated with Runway. The Runway wordmark (`img/runway-wordmark.svg`) is a trademark of Runway, used as its brand guidelines describe; the SVG comes from the MIT-licensed `@lobehub/icons-static-svg` package.

## How to play

1. Open the site on the TV (or a laptop plugged into it) and choose **This is the TV**.
2. Scan the code with both phones, or open the same address and type the 4-letter room code.
3. Tap **We are both here** on either phone.

One phone becomes a lantern, which shows what is hidden. The other becomes a mirror, which shows what is true. The TV shows the room you share. Neither phone is enough alone, so talk.

- Hints are on each phone (three per puzzle). After the third, the puzzle can be skipped.
- Either phone can pause. `P` on the TV's keyboard works too.
- If a phone is reloaded it drops back into its seat. If the TV is reloaded, choose **Continue last night**: the game goes on from the start of the current room. It is kept for 24 hours in that TV's browser.
- Only one phone? Choose **We only have one phone** in the lobby and switch between the two sides.

## Connection

There is no server and no account. The TV's browser hosts the room.

- Phones connect straight to the TV (WebRTC, introduced by the public PeerJS service). Same Wi-Fi works best.
- A phone with no direct link after about 6 seconds also tries a public MQTT relay (`broker.emqx.io`, `broker.hivemq.com`). Those messages are encrypted between the phone and the TV (ECDH P-256, AES-GCM).

## Files

- `js/text.js`: every on-screen text, clue and hint, in both languages
- `js/script.js`: every spoken line; recordings are in `audio/vo/en` and `audio/vo/pl`
- `js/tv.js`: the game itself, room by room
- `js/phone.js`: the phone screens
- `js/scene.js`: what each place looks like through each lens
- `js/ink.js`: reads the drawn signs
- `js/net.js`: the link between TV and phones
- `js/sound.js`: music, effects and voice
- `img/`, `vid/`, `audio/`: art, film and sound generated with Runway
- `fonts/`: Bona Nova, Alegreya Sans, Yuji Syuku (SIL Open Font License)

It is a static site, so any static host works. After a change, raise `VERSION` in `js/main.js` and the `?v=` in `index.html` together.

Address switches for testing: `?fx=lite` (no moving backgrounds, for slow TVs), `?lang=pl`, `?net=local` (TV and phones as tabs of one browser).
