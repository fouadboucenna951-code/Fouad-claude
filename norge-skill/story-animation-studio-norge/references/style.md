# Style guide: how these videos are written and cut
Measured on the 20-minute reference: 618 cuts in 1,198 seconds, so **one cut every 1.9 seconds on average**; most shots last 1 to 3 seconds, a few hold 5 to 8 while something keeps moving.

## Script (Bokmål)
- Second person, present tense: "Du våkner. Huset er tomt." Short spoken sentences, 3 to 13 words, one image per sentence. If you cannot picture a sentence, rewrite it.
- **0-10 s, hook**: the impossible question ("Hva om du ...?"), then at once the first concrete, odd image. No greeting, no "i denne videoen".
- **To 15%**: normal life with one strange rule nobody explains.
- **15-75%, escalation**: three to six chapters. Each raises the size of the problem (home -> village -> everyone) and plants one clue. End every chapter on a small question.
- **75-90%, turn**: the clue pays off; the thing we believed was wrong.
- **Last 10%**: a quiet emotional beat, then one last line that reopens the question.
- Running gags work: a repeated chore, a face the same person always makes. Bring one back changed at the end.
- Give numbers a picture ("tre kilometer" -> the road, a map, tired legs).
- A laugh or a surprise every 20 to 30 seconds. Danger is comic, never bloody.

## Norwegian humour
- Dry and small. The bigger the disaster, the calmer the sentence: the roof is on fire, and the neighbour says "Så koselig".
- People avoid fuss, do not sit beside strangers, say "jo da" when they mean no, and bring coffee to a catastrophe. Let the world laugh at itself, never at a group, a dialect or a region.
- Feeling comes sideways: a hand on a shoulder, a pair of dry mittens, "Du får ha på deg lue". Avoid big speeches and "jeg er så stolt av deg".
- Puns must be born in Norwegian. An English pun is replaced by a new joke, never translated.

## Written for a Norwegian ear
- Everyday Bokmål with a light spoken touch: "boka", "hytta", "jenta", "sola", "døra", "kasta" or "kastet", but one choice through the whole script. "Mamma", "pappa", "bestefar", "bestemor", never "mor" as an address.
- Verb second: "På mandag tar du på deg jakka", never "På mandag du tar".
- Small words carry the tone: jo, da, vel, liksom, nok, altså. One in every few sentences, not in each.
- Use "man" or "vi" where Norwegians do, and the s-passive only on signs.
- **Compound words are one word**: kjøkkenbord, snøball, postkasse. Splitting them is the first thing a Norwegian notices.
- **No translated English.** Typical slips: "ta en kaffe" is fine but "ta en dusj" is "dusje"; "på slutten av dagen" is "når alt kommer til alt"; "det gir mening" is "det er logisk"; "Hva hvis" works, but titles read best with "Hva om"; "i tillegg til" is not a filler; "du er velkommen" is not "you're welcome" (that is "bare hyggelig").
- Numbers as they are said: "tjuefem", "halv åtte" (07:30), "klokka kvart på ni". No abbreviations, no brackets, no English words a TTS voice will stumble on.
- Quotation marks « », with the comma outside: «I morgen», sier han.

## Language check (always, before you send the script)
Read the script once from top to bottom looking only for: split compounds, wrong verb order, og/å, da/når (da = once in the past), sin/hans, en/et of every noun, English idioms, and any sentence no Norwegian would say aloud. Fix them, then say honestly in one line that a native speaker should still read or hear it once before publishing.

## Turning a sentence into shots
One sentence is usually 1 to 3 shots. Cut on the word that changes the picture, a hair (0.05-0.1 s) before it is spoken.
Patterns that keep working:
- **Say -> show -> react**: wide action, insert of the object, close face.
- **Overtake gag**: long tracking side shot, then front two-shot, then close reaction, then an insert of the proof (dial, clock, note), then over-the-shoulder.
- **Escalation triple**: same framing three times, bigger each time (the only allowed repeat).
- **Reveal**: back view of the hero, camera pushes past to what they see.
- **Time passing**: same set, season or time changed (`summer -> autumn -> winter`, `day -> sunset -> night`).

## Camera
- About 25% wide, 35% full or medium, 25% close, 15% inserts. Never two shots in a row with the same person, size and angle: change size by two steps or the yaw by 25 degrees or more.
- Mostly still or a slow push. Fast moves only on a joke or a shock. Shake for impacts, at most half a second.
- Keep screen direction: someone walking right keeps walking right until we see them turn.
- 16:9: put the face on a third, leave space where they look. 9:16: one or two people per shot, faces in the upper half, stack things in depth instead of side by side.

## Acting
- The resting face is half-lidded and unimpressed (`flat`, `smirk`). That is the joke of the series: calm face, absurd event. Save the big round eyes (`shock`, `puppy`, `scared`) for real peaks.
- Change the pose or the face within a shot whenever the thought changes; put the change 0.1 s before the word.
- Walks: relaxed, small bounce, arms swing. Listeners react too, never freeze.

## The cast
`hero` red hoodie, bald round head, "du" - `boy` younger you, blond, striped T-shirt - `grandma` grey bun, glasses, wine cardigan, knows more than she says - `postman` red cap and jacket, moustache, yellow scooter - `man` neighbour or dad, plaid shirt - `woman` mum or teacher, bob hair, coral cardigan. New people are variations of these (see engine.md). Ready for Norway in `engine/norge.js`: `duV` `guttV` `bestefarV` (winter hats), `bestemor`, `bestefar`, `mamma`, `pappa`, `postbud`, `baker`, `laerer`, `nabo`, `fisker`. Give new characters short names a voice reads well: Ida, Jonas, Nora, Emil, Sara, Ola, Amina, Per.

## Sound
The voice leads. Effects are dry, short and a little late-comic: the joke lands on the picture, the sound confirms it. Silence before a reveal is stronger than any noise.
