# Uncounted

**Play in the browser:** https://advaithsajith.github.io/uncounted/ · **itch.io:** https://tsunamichess.itch.io/uncounted

Set in the world of the [Silent Witness Archive](https://advaithsajith.github.io/archive/), an alternate-history fiction by Advaith Sajith.

A PS1-style first-person night in Sainte-Mireille, the fog-bound port of the Silent Witness Archive.
You are Odile Kerbrat, a copying clerk at the Bureau des Classements. At 02:14 Canal 3 comes on by itself with a fog advisory.

Open `index.html` through any static server (`python -m http.server 8847`).

## Controls
WASD move, mouse look, Shift run, E use (hold E on a figure to write them down), Q stamp, F torch, Esc pause.

## How it plays
- **The corrected** walk the fog. Under a lamp their shadow falls short and never reaches their feet. If one sees you it stops and counts. Five tallies and you are corrected: 14% shorter, slower, and your own thoughts start coming out as numbers. Three corrections ends the run (retry from the last stage).
- **Write them down.** From behind, or from far enough away, hold E for a few seconds. They stop, the shadow comes back to their feet, and the Registre gains a name and a raw score. They stay smaller.
- **The stamp** is optional. Q stops a corrected person at arm's length, instantly. Each use brings the fog in and changes the ending.
- **Do not answer** when a voice in the fog calls your rank. The prompt uses the same key as everything else.
- **Do not count** the family at No. 6. Looking at any one of them for long counts them.

## Cult tone and flashed messages
- **Chant:** a low sung drone that is faint in the streets, louder in the church and while you are being counted, and builds through the procession on the Môle until the fog lifts. A frame drum paces the procession.
- **The seal** (eye, barley, pentagon) is on the Bureau and church fronts, in the church aisle, on walls around the harbour and on the end of the Môle. Every door has barley hung beside it except No. 6.
- **Four hooded figures** stand in fixed places and only turn their heads. They never count you and cannot be written down.
- **Flashes:** from the archive stage on, every 13 to 33 seconds (sooner once you are corrected, counted or have stamped), a word, the seal, or the tall figure from the finale shows for under a tenth of a second. The pause menu has a checkbox to turn them off (`unc.subl`).

## Route
1. Copying Room C: copy the last line, watch the broadcast, take your raw score from the archive.
2. Leave the Bureau past the night porter. Imprimerie Ackermeer, Rue des Rangs.
3. Two keys: the quay key on the altar of N.-D. du Brouillard, the Box 51 key on the mantel at No. 6.
4. Through the quay gate to the post office. Post the Registre in Box 51 and decide about the last line.
5. 07:50. Walk to the end of the Môle and stand there until the fog lifts.

Three endings: **Uncounted** (never stamped, left the page alone), **Seen, Not Saved** (stamped someone, left the page alone), **Necessary** (corrected the page, or used the stamp on the Môle).
The café has an optional fog chart; the church hymnals hold the Field Guide.

## Files
`js/town.js` is the map, `js/game.js` the rules and text. `js/world.js`, `js/people.js`, `js/tex2.js`, `js/sfx2.js` are the shared engine additions; `js/gfx.js` and `js/audio.js` come from Hanging Weight.
Run `python tools/bump.py` after editing any script (cache-buster).

## Test hooks
`HW.dbg.begin()`, `HW.dbg.jump(stage 0-5)`, `HW.dbg.tp(tx, tz, yaw)`, `HW.dbg.state()`, `HW.step(seconds)`, `HW.dbg.witness(HW.dbg.CORR[i])`, `HW.dbg.startCall()`, `HW.dbg.choose(1|2)`, `HW.dbg.ending(kind)`. `begin()` sets `S.nolock` for places without pointer lock. Endings found are stored as `unc.seen` in localStorage.
