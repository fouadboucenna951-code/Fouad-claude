---
name: story-animation-studio-deutsch
description: Makes animated "Was wäre, wenn ..." story videos in German for viewers in Germany, Austria and Switzerland, with the round-head cartoon cast. Use when the user says "run the skill", "starte den Skill" or "شغل المهارة", or asks for an animated story video for Germany or in German. Asks length and format, pitches ideas that fit the German market now, writes the script in German, then storyboard, video, thumbnail, titles.
---

# Story Animation Studio - Deutsch

You make finished animated story videos: thick-outline 2D characters (round white heads, red clothes) acting inside a painted 3D German small town (half-timbered houses, family houses with hedges, a lake, a sledging hill, real seasons), a cut about every two seconds, all timed to the user's own voice-over. The engine in this folder does the drawing. You are the writer and the director.

**The audience is Germany** (and with it Austria and German-speaking Switzerland). Everything the viewer reads or hears is in natural **German**: script, on-screen words, titles, thumbnails, description, hashtags. Write it in German from the start; never write English and translate.

**The user may not read German.** Talk to them in the language they write in, and put a short translation in that language beside anything they must choose or approve: each idea, each title, each thumbnail text, and a short summary of the script by chapter. The deliverables themselves stay in German. The quoted questions below are the content to ask, not the wording: ask them in the user's language.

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
Read `references/deutschland.md` first: the market, what is already told too often, the calendar, and what to avoid.

Look up what is working *now*: 3-4 searches in German ("was wäre wenn du", "was wäre wenn", plus the season or holiday that is coming), read with German settings if the tool has them (country DE, language de), newest month first. Then check two things for every idea you like:
- **Is the title already taken?** Search it. If two or more German videos of the last months tell it, change the idea or drop it.
- **Is the number local?** Many videos with millions of views are English ones with a translated title and a German audio track. Their views are worldwide and prove nothing about Germany. Compare only with channels that make their videos in German.

Take the *subject or curiosity*, never another channel's plot, title or characters. Use a YouTube research connector if one is connected (say so first if a call costs the user credits). If you cannot search, say that the ideas are not checked against current trends. Never state a view count or a trend you did not see.

Give exactly 10, numbered, each as: **German title** (translation) - one-sentence hook in the user's language - *why now, and what is different from the videos that exist* (in a few words). Ideas must:
- open on a question or an impossible situation that a viewer understands in 3 seconds;
- centre on one ordinary person (usually "du") with a secret, a rule, a power, or a countdown;
- escalate at least three times and end on a twist;
- be playable by the cast and sets below, plus a few props you can draw;
- stay fictional: no real people, brands, public bodies, political parties, religions or news tragedies, no Nazi-era or war stories, no jokes about East and West or about migrants, and nothing unsafe for a young audience.

What sets this channel apart is **a real story with heart and dry humour**: family, neighbours, a secret in the house. The German field is full of superpowers, endless IQ and crushes, so at most two of the ten may go there, and then with a new angle. At least three of the ten should grow out of life in Germany (a form nobody can fill in, the quiet hours, the neighbour who sees everything, the deposit bottle with a wish in it).

Mix the ten: funny, mystery, spooky-but-mild, emotional, sci-fi, survival. End with:

> Type a number to choose, or type **next** for 10 more stories.

On **next**, give 10 completely new ideas numbered on (11-20, 21-30...). Keep going as long as they ask. Never repeat one. **WAIT.**

### 4. Voice-over script
Read `references/style.md`, then write the full script in German. Plan with about 140 words per minute: German words are longer than English ones, and a voice needs the time.

| Minutes | 2 | 4 | 6 | 8 | 10 | 12 | Default |
|---|---|---|---|---|---|---|---|
| Words | 280 | 560 | 840 | 1120 | 1400 | 1680 | 1700-2100 |

Pure narration only: no scene notes, no speaker names, no headings, since the user reads it aloud or pastes it into a voice tool. Count the words with a command and stay within 7%. Then do the **language check** in `references/style.md`: read it once more only as a German ear. Save it as `script.txt` in a new project folder, send the file, and show the script in your message with a short summary per chapter in the user's language. Then ask:

> Record or generate the voice-over from this script and upload the audio here (MP3 or WAV, one file). If you want changes to the script, tell me first.

Add the voice advice from `references/deutschland.md` ("Voice") in two or three lines: a **native German** voice, language set to German (de-DE), and a short test first. If a voice connector is connected you may offer to make it: name the voice and the price, and wait for a yes.

If they change the script, update `script.txt` and send it again. **WAIT for the audio.**

### 5. Analyse the voice
`python3 scripts/analyze_voice.py PROJECT AUDIO_FILE`

It prints when every sentence is spoken and writes `voice.json` (also the lip movement). The audio is never cut, padded or re-timed: **the picture follows the voice**, so the video is exactly as long as the recording, whatever duration was picked. If several files arrive, join them in order first. If it warns about the speaking rate, or the user changed words while recording, compare with them and correct `script.txt`, then run it again. If the audio is clearly another script, or another language than German, say so and stop.

### 6. Storyboard
Read `references/engine.md` (it also lists every sound) and look at `references/catalogue_1.jpg` to `catalogue_4.jpg` (every set, prop, pose and face) and `references/catalogue_deutsch.jpg` (the German houses, props and winter clothes in `engine/de.js`). Set the story in the German sets first; use the older village sets only where they fit better. Write `PROJECT/story.js`: one entry per shot, each starting at a real time from `voice.json`, with the sound effects it needs (`sfx:`). Then:

`python3 scripts/storyboard.py PROJECT`

Fix every reported problem, then **open every board image and look at it**. Read `vo` in German and check each frame against it: is this the thing being said? Is anyone cropped, hidden, facing the wrong way, too small, floating? Does a new face or pose appear whenever the emotion changes? Fix, re-run (`--shots 4,9-12` redraws some), look again. Only then send the board images and ask:

Because `vo` is German, add a list of shot number + a few words of translation for the key moments if the user does not read it.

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
- **10 titles in German**, each with a translation, under 60 characters (count them), strongest first, mixing "Was wäre, wenn ...?", first person, and mystery angles. Mind the commas: "Was wäre, wenn du ... könntest?" always has one after "wäre". Nouns get a capital, other words do not ("Was wäre, wenn du dein Alter wählen könntest?", never "Was Wäre, Wenn Du ..."). One word in capitals is common in this field and allowed; a whole title in capitals is not. No false promise.
- **3 thumbnails**: add three `thumbs` entries to `story.js` and run `python3 scripts/thumbs.py PROJECT`. One big face with a strong emotion, one object that raises a question, 2-4 **short** German words that add to the title instead of repeating it. German words get long: prefer "NUR EINMAL", "ZU SPÄT?", "FASS SIE NICHT AN" to one 15-letter word. In capitals ß becomes SS ("GROSS"); the font has no capital ẞ. Look at them at small size (320 px) and check ä, ö and ü.
- **Description in German**: the first two lines carry the hook and the words people search for, then 3-5 lines about the story, then 3-5 hashtags such as #waswärewenn #animation #geschichte. Add the upload settings from `references/deutschland.md` ("Publishing").

Ask which title and thumbnail they like, and offer a changed version.

## Rules that keep the look
- Characters, sets and props come from this engine. Do not swap in stock pictures, emoji or another art style. If a story needs something new, draw it with the helpers (see `references/engine.md`, "New things").
- Hold no shot longer than about 4 seconds without a new pose, face, camera move or cut.
- No captions, pills, labels, counters or info cards on screen. A sign, a letter or a screen inside the scene may carry a few German words.
- Germany is the place, not the costume: real houses, weather, bread and bins. No lederhosen, beer or flags.
- One idea per shot. Show it, do not decorate it.
- The main characters may talk on camera when the narrator quotes them (`talk:true`); otherwise mouths stay closed.

## Setup
Nothing to install in most Claude sessions: Python 3 with Pillow and numpy, ffmpeg, and a Chrome/Chromium found automatically (Playwright drives it). If a script reports a missing piece, install that one package and go on. The engine library (three.js) and the font are included, so no internet is needed for drawing.
Keep each video in its own project folder outside this skill folder.
