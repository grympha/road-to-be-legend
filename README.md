# Road to be Legend

A band simulator set in Malaysia, in English and Malay. You are 21, with a guitar and four years before Abah wants you in a proper job. Find a drummer, a bassist and a guitarist, turn your bad days into songs, and climb from the night market stage to a festival abroad.

- **Each week:** seven days. Work on weekdays or take the day off, pick what to do each evening and at the weekend (practise, write, record, promote, busk, lepak, family, rest), and play gigs on Saturday or Sunday, with a choice before and after each one.
- **On stage:** tap a pad when a guitar pick lands on it, and hold the long ones. A streak multiplies your points. Play a whole run of golden picks to fill Padu, then tap the stage. On a computer, use D, F, J, K or the arrow keys, and Enter for Padu. Esc pauses.
- **Nine styles:** rock ballad, punk, indie, reggae, joget, irama rock, rock kapak, ska and metal, each with its own beat, instruments and crowd moves.
- **Crowds with taste:** every venue has styles it loves and styles it is hard to win over with. You see them before you pick your songs.
- **Your own chorus:** type one or two lines in Malay or English for any song you have written. You sing it, and the crowd sings it back. The words stay on the device: they are not part of the career save or the cloud save, and only a save code you copy yourself carries them.
- **The rival:** Reza and Kipas Meja share a monthly top 10 with you, set a dare each month and sometimes share the bill.
- **Endings:** nine, depending on how far you get and who is still beside you. After the good ones you can play on past 25: four world tours, a yearly awards night, and a farewell concert when you decide.
- **Gig of the day:** one song and one crowd per date, the same for everyone. The last seven days stay open. Scores stay on the device.
- **Collection book:** rare songs, outfits, secrets and posters, kept between careers.
- **Camera, light and shadow:** Auto, Full or Simple in Settings. Simple is for older phones.
- **Posters:** any gig can become a picture to save or send.

No build step. Google sign-in, optional cloud saves and private feedback use the existing Beyond Games Firebase project; gameplay and guest progress work offline. Open `index.html` through any web server, or publish this folder with GitHub Pages. Guest progress is saved in the browser, and Settings retains the original save code. Account / Cloud saves offers separate account progress, explicit copy, download/restore, conflict-aware sync and deletion of the cloud record. Guest saves are never replaced by account progress. The Firebase game ID is road-to-be-legend (add it to the existing allowlist for saves and feedback).

## Files

- `js/data.js` people, venues and their tastes, styles, songs, things to buy, on-stage surprises
- `js/story.js` events, story and endings (every text is `[English, Malay]`)
- `js/more.js` words and numbers for the rival, world tours, awards, tough crowds and the collection
- `js/engine.js` the rules
- `js/world.js` rules for the chart, the rival and life after 25
- `js/book.js` the collection book, the gig of the day and the player's own choruses
- `js/music.js` composes and plays the music
- `js/art.js` drawing tools, faces, the band room and gig posters
- `js/people.js` bodies, clothes, hands and props
- `js/light.js` glows, shadows and coloured light
- `js/places.js` the 24 places and what moves in them
- `js/scenes.js` the story moments: who stands where and what they do
- `js/live.js` draws the live show: stage, lights, screens and crowd
- `js/card.js` draws the poster to share
- `js/gig.js` the playable songs
- `js/extra.js` the screens for all of the above
- `js/ui.js` the screens
- `js/update.js` looks for a new version, the update button and the popup
- `sw.js` offline play. Whenever a file changes, raise `V` here and `VER` in `js/update.js` to the same number, and say what is new in `NEWS` (English, then Malay): players see it in the popup

All people, bands, venues, brands and songs are made up. Fonts: Dela Gothic One, Gochi Hand and Instrument Sans, under the SIL Open Font License (see `fonts/`).

New players choose Bahasa Melayu or English before the first screen.

Tests: npm test checks typed choruses, venue tastes and the daily gig, and career/collection/daily/settings round trips, guest/account isolation, feedback payload and cloud framing. The service worker caches local assets only; Google sign-in requires internet.


### Optional usage analytics
The public game/portal entry pages offer adult opt-in Google Analytics, disabled by default. Declining does not affect gameplay or cloud saves. Privacy & analytics preferences are shared on the same website; they can be changed at any time. Game events contain a fixed game identifier and event name only, plus sanitized page/referral metadata. No player identity, scores, answers, company/band names or saved game content are intentionally sent. No ads or Google Signals. Guest analytics counts are browser-based estimates, not exact people; offline and opted-out visits are not recorded. Cloud, feedback and recovery pages do not load the tag.
