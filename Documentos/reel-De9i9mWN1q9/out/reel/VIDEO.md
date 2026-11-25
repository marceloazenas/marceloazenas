---
videomd: 1
name: reel
description: 'A 57-second car review that sells two Mitsubishi 7-seaters (Destinator and Outlander) by framing them as the return of a nostalgic, rally-bred brand. Made with (inferred): live action 90%, film / TV footage 8%, still image + pan/zoom 2%, static hold 0%'
source:
  file: reel.mp4
  sha256: ee03909b3b505de0c068cf778ca7d135d01518f0effecc4de2ad7de736252c9d
  duration: 57.32
  size: 1440x1080
  fps: 25.0
  aspect: '4:3'
shots: 68
tracks:
  transcript: video/transcript.vtt
lang: en
made_mix:
  live_action: 0.9009
  film_footage: 0.0789
  still_motion: 0.0188
  static_hold: 0.0014
confidence: 0.666
readers:
- tools
- agent
open_questions: 20
generator:
  name: rea-video
  version: 0.1.0
---

# reel.mp4

**Verdict** (inferred): Mixed production: live action 90% + film / TV footage 8% + still image + pan/zoom 2% + static hold 0%; overlays: animated sticker / GIF, styled text, text labels, static graphics, subtitles, title (composited in code / an editor); real material used: live footage (51.6s), clip from a film / series (4.5s), photo (1.2s); audio: voice + music 132.5BPM (to confirm, leaning stock library music) + 10 sound effects; packaging: styled text ×1, text labels ×121, stickers / GIFs ×1, 9 sound effects land on text / sticker pops
**What it says**: A 57-second car review that sells two Mitsubishi 7-seaters (Destinator and Outlander) by framing them as the return of a nostalgic, rally-bred brand.
**Narrative**: #01-07 grab attention → #08-12 set the scene → #13-14 turn → #15-17 add information → #18 set the mood → #19-22 add information → #23 set the mood → #24-25 add information → #26 set the mood → #27-30 add information → #31-34 show evidence → #35-39 add information → #40 show evidence → #41-42 turn → #43 set the mood → #44-47 add information → #48 set the mood → #49-53 add information → #54 set the mood → #55-56 add information → #57-61 show evidence → #62-67 deliver the conclusion → #68 set the mood
**Made with** (inferred, by duration): live action 90%, film / TV footage 8%, still image + pan/zoom 2%, static hold 0%
**Remake**: live action 59 shots → 9 scenes, 23 camera setups; still-image move / static frame 4 shots → rebuilt locally; film / TV footage 5 shots → cut from the source
**Real material to collect**: 68 shots (100% of the duration), list in `video/remake.md`

## Next steps

- Remake: Capsule Cinema does the generation, assembly and checks. `rea-video remake <this dir>` hands over to it, does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again

## Open questions

- Shot #2 (1.6–2.6s): live action at only 57% confidence, runner-up 3D render
- Shot #4 (2.7–2.8s): Tools say still image + pan/zoom, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibra…
- Shot #5 (2.8–2.9s): Tools say still image + pan/zoom, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibra…
- Shot #6 (2.9–3.0s): live action at only 30% confidence, runner-up still image + pan/zoom
- Shot #8 (3.4–4.4s): film / TV footage rests on a single image reader (the tools cannot measure this class): film / TV footage is easily confused with AI dramas …
- Shot #9 (4.4–5.2s): film / TV footage rests on a single image reader (the tools cannot measure this class): film / TV footage is easily confused with AI dramas …
- Shot #10 (5.2–6.0s): film / TV footage rests on a single image reader (the tools cannot measure this class): film / TV footage is easily confused with AI dramas…
- Shot #11 (6.0–7.0s): film / TV footage rests on a single image reader (the tools cannot measure this class): film / TV footage is easily confused with AI dramas…
- 12 more, see the `flag` lines in `video/timeline.md`

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 5282 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/moments.md | 126 | Special moments · reveals, twists, climaxes, goofs: times, key frames, clips
video/content.md | 1371 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 376 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 771 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 2069 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/look.md | 1052 | Camera, lighting and editing · for filmed shots: framing, camera, lighting, kit
video/packaging.md | 4180 | Packaging · subtitles, styled text, stickers, picture-in-picture: timing and style
video/remake.md | 2030 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/transcript.vtt | 375 | Transcript: who says what, when · quoting speech, subtitles and voice-over
video/shots/*.md | 525 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 279318 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
stems/ | - | voice, music and effects stems · listening, remaking the sound
sfx/ | - | a clip of each sound effect · finding matching effects
packaging/ | - | subtitle files, packaging timeline, sticker frames · remaking subtitles and packaging
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
