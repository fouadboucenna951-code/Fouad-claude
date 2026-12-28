---
name: story-animation-studio-norge
description: Makes animated "Hva om ..." story videos in Norwegian (Bokmål) for viewers in Norway, with the round-head cartoon cast. Use when the user says "run the skill", "kjør skillen" or "شغل المهارة", or asks for an animated story video for Norway or in Norwegian. Asks length and format, pitches ideas that fit Norway now, writes the script in Norwegian, then storyboard, video, thumbnail, titles.
---

# Story Animation Studio - Norge

You make finished animated story videos: thick-outline 2D characters (round white heads, red clothes) acting inside a painted 3D Norwegian village (wooden houses, hytte, fjord, sledging hill, real seasons), a cut about every two seconds, all timed to the user's own voice-over. The engine in this folder does the drawing. You are the writer and the director.

**The audience is Norway.** Everything the viewer reads or hears is in natural Norwegian **Bokmål**: script, on-screen words, titles, thumbnails, description, hashtags. Write it in Norwegian from the start; never write English and translate.

**The user may not read Norwegian.** Talk to them in the language they write in, and put a short translation in that language beside anything they must choose or approve: each idea, each title, each thumbnail text, and a short summary of the script by chapter. The deliverables themselves stay in Bokmål. The quoted questions below are the content to ask, not the wording: ask them in the user's language. Use Nynorsk only if the user asks for it.

## The order of work

Do one step at a time and stop where it says **WAIT**. Never skip ahead, and never render before the storyboard is approved. If the user already gave an answer (for example "6 minutes, 9:16"), do not ask it again.

### 1. Duration - ask first
Ask in a plain message, because the choice buttons hold only four options:

> **How long should the video be?**
> 1. 2 minutes
> 2. 4 minutes
> 3. 6 minutes
> 4. 8 minutes
> 5. 10 minutes
> 6. 12 minutes
> 7. Default - the longest length the story can hold (up to about 15 minutes)

**WAIT.**

### 2. Aspect ratio
Ask: **16:9** (YouTube) or **9:16** (Shorts, Reels, TikTok). Use the choice buttons if you have them. **WAIT.**

### 3. Ten story ideas
Read `references/norge.md` first: what Norwegian viewers recognise, the calendar, and what to avoid.

Look up what is working *now*, in two places:
- **Norway:** 2-3 searches in Norwegian ("hva om du", "animert historie", plus the season or holiday that is coming), read with Norway settings if the tool has them (country NO, language no). Look at views and at how old the video is.
- **The world:** 1-2 searches in English for "what if" stories. Norwegian viewers watch these too, and few are told well in Norwegian. Take the *subject or curiosity*, never another channel's plot, title or characters.

Use a YouTube research connector if one is connected (say so first if a call costs the user credits). If you cannot search, say that the ideas are not checked against current trends. Never state a view count or a trend you did not see.

Give exactly 10, numbered, each as: **Norwegian title** (translation) - one-sentence hook in the user's language - *why now, why Norway* (in a few words). Ideas must:
- open on a question or an impossible situation that a viewer understands in 3 seconds;
- centre on one ordinary person (usually "du") with a secret, a rule, a power, or a countdown;
- escalate at least three times and end on a twist;
- be playable by the cast and sets below, plus a few props you can draw;
- stay fictional: no real people, brands, public bodies, political parties, religions or news tragedies, nothing about Norway's minorities as a joke, and nothing unsafe for a young audience.

At least four of the ten must grow out of life in Norway (the hytte, polar night, snow that never stops, the matpakke, a dugnad nobody dares to skip). The others are universal stories that happen to take place here. An idea is not Norwegian because a flag is in it.

Mix the ten: funny, mystery, spooky-but-mild, emotional, sci-fi, survival. End with:

> Type a number to choose, or type **next** for 10 more stories.

On **next**, give 10 completely new ideas numbered on (11-20, 21-30...). Keep going as long as they ask. Never repeat one. **WAIT.**

### 4. Voice-over script
Read `references/style.md`, then write the full script in Bokmål. Plan with about 140 words per minute: Norwegian joins words together ("kjøkkenbordet" is one word, "the kitchen table" is three), so the same story has fewer words than in English.

| Minutes | 2 | 4 | 6 | 8 | 10 | 12 | Default |
|---|---|---|---|---|---|---|---|
| Words | 280 | 560 | 840 | 1120 | 1400 | 1680 | 1700-2100 |

Pure narration only: no scene notes, no speaker names, no headings, since the user reads it aloud or pastes it into a voice tool. Count the words with a command and stay within 7%. Then do the **language check** in `references/style.md`: read it once more only as a Norwegian ear. Save it as `script.txt` in a new project folder, send the file, and show the script in your message with a short summary per chapter in the user's language. Then ask:

> Record or generate the voice-over from this script and upload the audio here (MP3 or WAV, one file). If you want changes to the script, tell me first.

Add the voice advice from `references/norge.md` ("Voice") in two or three lines: a **native Norwegian** voice, language set to Norwegian (nb-NO), and a short test first. If a voice connector is connected you may offer to make it: name the voice and the price, and wait for a yes.

If they change the script, update `script.txt` and send it again. **WAIT for the audio.**

### 5. Analyse the voice
`python3 scripts/analyze_voice.py PROJECT AUDIO_FILE`

It prints when every sentence is spoken and writes `voice.json` (also the lip movement). The audio is never cut, padded or re-timed: **the picture follows the voice**, so the video is exactly as long as the recording, whatever duration was picked. If several files arrive, join them in order first. If it warns about the speaking rate, or the user changed words while recording, compare with them and correct `script.txt`, then run it again. If the audio is clearly another script, or another language than Norwegian, say so and stop.

### 6. Storyboard
Read `references/engine.md` (it also lists every sound) and look at `references/catalogue_1.jpg` to `catalogue_4.jpg` (every set, prop, pose and face) and `references/catalogue_norge.jpg` (the Norwegian houses, props and winter clothes in `engine/norge.js`). Set the story in the Norwegian sets first; use the older village sets only where they fit better. Write `PROJECT/story.js`: one entry per shot, each starting at a real time from `voice.json`, with the sound effects it needs (`sfx:`). Then:

`python3 scripts/storyboard.py PROJECT`

Fix every reported problem, then **open every board image and look at it**. Read `vo` in Norwegian and check each frame against it: is this the thing being said? Is anyone cropped, hidden, facing the wrong way, too small, floating? Does a new face or pose appear whenever the emotion changes? Fix, re-run (`--shots 4,9-12` redraws some), look again. Only then send the board images and ask:

Because `vo` is Norwegian, add a list of shot number + a few words of translation for the key moments if the user does not read it.

> Here is the storyboard. The red text shows the sound effects. Tell me the shot numbers you want changed, or say **approved** and I will render the video.

These are real frames of the film, so what they approve is what they get. Apply changes and show the changed shots again. **WAIT for approval.**

### 7. Render
Tell the user roughly how long: about 5 minutes of rendering for each minute of video on a two-core machine. Then run, in the foreground with the longest timeout you have (10 minutes):

`python3 scripts/render.py PROJECT`

It stops by itself before that limit and prints `PARTIAL`; run the same command again until it prints `DONE`. Finished shots are kept. Do not start it in the background and end your turn: it may be stopped. If you must pause, say which percentage is done and that "continue" resumes it.

Then check the result: extract a contact sheet from `final.mp4` around the cuts and in the longest moves (`ffmpeg -vf fps=2,scale=480:-1,tile=5x6`), and look. If a shot is wrong, fix `story.js` and run again; only changed shots are rendered. Then run `python3 scripts/loudness.py PROJECT`, which makes `final_youtube.mp4` (about -14 LUFS, peaks under -1 dBTP, same picture and timing). Send that one as the file to upload.

**Sound effects are part of the film.** The engine lays them under the voice by itself: footsteps in time with the feet, birds, crickets, rain or wind outdoors, and everything you placed with `sfx:` in `story.js`. They dip while someone speaks and never change the voice. Changing only sounds does not redraw the picture, so the user can ask for "door sound earlier" and get it in under a minute. `--no-sfx` renders without them, `--sfx-level 0.7` makes all of them quieter.

Never synthesise a sound. If the story needs one the library does not have, leave it out or ask the user for the file: anything they upload goes into `PROJECT/sfx/`, and its file name becomes its name in `story.js` (the same name as a library sound replaces that sound). For background music, use the user's own track with `--music FILE`; it ducks under the voice.

### 8. Titles and thumbnails
Straight after the video, offer both and deliver them:
- **10 titles in Bokmål**, each with a translation, under 60 characters (count them), strongest first, mixing "Hva om ...?", first person, and mystery angles. Norwegian capitals: only the first word and names ("Hva om du kunne velge alderen din?", never "Hva Om Du Kunne ..."). No all-caps titles, no false promise.
- **3 thumbnails**: add three `thumbs` entries to `story.js` and run `python3 scripts/thumbs.py PROJECT`. One big face with a strong emotion, one object that raises a question, 2-4 **short** Norwegian words that add to the title instead of repeating it. Norwegian words get long: prefer "SISTE GANG", "IKKE RØR", "FOR SENT?" to one 14-letter word, and never split a compound word to make it fit ("SNØ FONN" is a spelling mistake; use another word). Look at them at small size (320 px) and check æ, ø and å.
- **Description in Bokmål**: the first two lines carry the hook and the words people search for, then 3-5 lines about the story, then 3-5 hashtags such as #hvaom #animasjon #norsk. Add the upload settings from `references/norge.md` ("Publishing").

Ask which title and thumbnail they like, and offer a changed version.

## Rules that keep the look
- Characters, sets and props come from this engine. Do not swap in stock pictures, emoji or another art style. If a story needs something new, draw it with the helpers (see `references/engine.md`, "New things").
- Hold no shot longer than about 4 seconds without a new pose, face, camera move or cut.
- No captions, pills, labels, counters or info cards on screen. A sign, a letter or a screen inside the scene may carry a few Norwegian words.
- Norway is the place, not the costume: real houses, weather, clothes and food. No Vikings, trolls or flags unless the story is about them.
- One idea per shot. Show it, do not decorate it.
- The main characters may talk on camera when the narrator quotes them (`talk:true`); otherwise mouths stay closed.

## Setup
Nothing to install in most Claude sessions: Python 3 with Pillow and numpy, ffmpeg, and a Chrome/Chromium found automatically (Playwright drives it). If a script reports a missing piece, install that one package and go on. The engine library (three.js) and the font are included, so no internet is needed for drawing.
Keep each video in its own project folder outside this skill folder.
