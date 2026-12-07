# Video spec: boost-x-daily-20261207.mp4

## Output

- File: `video/boost-x-daily-20261207.mp4`
- Frame: 1080 x 1920, 9:16, 30 fps, H.264, yuv420p, AAC audio track only if the
  source clips carry one (this video is silent, so no audio track is required).
- Length: 20 seconds total (17.5 seconds of content, then the last frame held 2.5
  seconds under the end card).
- No AI regeneration anywhere. Every visual is either a pool post's own photo
  (downloaded from pbs.twimg.com), the pool post's own words, or vector text and
  shapes drawn by ffmpeg from scratch.

## Assets to download first

Work in a scratch directory, for example `video/work/`. Download these files:

| File | URL |
| --- | --- |
| `photo1.jpg` | https://pbs.twimg.com/media/HY9U8jcXoAAsG36.jpg?name=orig |
| `photo2.jpg` | https://pbs.twimg.com/media/HY8cmeRXgAAS8C_.jpg?name=orig |
| `photo3.jpg` | https://pbs.twimg.com/media/HY7vVjoWcAAvSHw.jpg?name=orig |
| `photo4.jpg` | https://pbs.twimg.com/media/HY7IxfaXkAAi5Cp.jpg?name=orig |
| `makefun-card-9x16-transparent.webm` | https://make.fun/press/referral-card/9x16/makefun-card-9x16-transparent.webm |
| `JetBrainsMono-Bold.ttf` | https://github.com/JetBrains/JetBrainsMono/raw/master/fonts/ttf/JetBrainsMono-Bold.ttf |

Each photo should be 1600 x 900. Check with `ffprobe` after downloading; if a photo
comes back at another size or fails to download, stop and report it rather than
substituting a different image. The card file must be 1080 x 1920, 60 fps, 2.5 s, VP9
with alpha, sha256 286b76c671fa3bf3b1580a7c71675d7b7e502f4fb374b56d30f1104044808cd1.

Body text font: DejaVu Sans Bold, normally at
`/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf`. If it is not on the machine,
download DejaVu Sans Bold and point FONT_BODY at it. The referral code font is
JetBrains Mono Bold, downloaded above.

## Timeline

| Time | Segment | Length |
| --- | --- | --- |
| 0.0 - 2.0 | Intro card | 2.0 s |
| 2.0 - 5.5 | Post card 1, Aura | 3.5 s |
| 5.5 - 9.0 | Post card 2, Comnyang | 3.5 s |
| 9.0 - 12.5 | Post card 3, Rakazo | 3.5 s |
| 12.5 - 16.0 | Post card 4, Orion AI | 3.5 s |
| 16.0 - 17.5 | Call to action card | 1.5 s |
| 17.5 - 20.0 | Last frame held, end card over it | 2.5 s |

## The post cards (one per pool post)

Each card is a 1080 x 1920 still image built with ffmpeg drawtext over a solid
background, then given a slow zoom in the video. Layout, all four cards the same:

- Background: solid #14101a, full frame.
- Header, y 90: the word `make.fun` in DejaVu Sans Bold, 64 px, white, at x 80.
- Header, y 170: `@makefunai` in DejaVu Sans Bold, 40 px, #b8b0c0, at x 80.
- "BOOSTED" pill: a solid magenta (#c41c83) box at x 780, y 90, 220 x 70 px, with
  the word BOOSTED in DejaVu Sans Bold, 40 px, white, centred on it.
- Photo: the pool post's own photo, scaled and centre cropped to 1080 x 607, at y 260.
- Post text: the pool post's own words, DejaVu Sans Bold, 46 px, white, starting at
  x 80, y 930, line spacing 62 px, wrapped exactly as listed below. Nothing is
  paraphrased: these are the posts' own words, shown as a quote.
- Footer, y 1820: `make.fun/bounty/boost-x-daily-20261207-2000` in DejaVu Sans Bold,
  30 px, #b8b0c0, at x 80.

Card 1, Aura (photo1.jpg):

```
MADE WITH AI: Meng To (@MengTo)
vibe coded Aura with Claude
(@claudeai). His AI tool builds
landing pages from a prompt, and
in December 2025 he posted that
it passed $50K MRR, bootstrapped.
```

Card 2, Comnyang (photo2.jpg):

```
MADE WITH AI: Simon Jo built
Comnyang (@Com_nyang) with
Claude Code (@claudeai) and Codex
(@OpenAIDevs). The $3.90 desktop
pixel cat reminds you to stretch;
the solo maker in Korea says
launch-month earnings were
$4,551.99.
```

Card 3, Rakazo (photo3.jpg):

```
MADE WITH AI: Elie Steinbock
(@elie2222) built Rakazo
(@rakazobot), an open-source app
for AI bots, in a day. Claude
(@claudeai) designed it and Cursor
(@build) built it overnight, and
he says it passed $5K MRR within
a month of charging.
```

Card 4, Orion AI (photo4.jpg):

```
MADE WITH AI: Colton Holland
(@coltonhollandai), an ex-insurance
agency owner who couldn't code,
vibe coded Orion AI, a CRM for
insurance agents, with Claude
Code (@claudeai). He says it hit a
$112K month in July, then he
sold it.
```

Build each card image with one ffmpeg command. The example below is card 1; repeat
for cards 2 to 4 with their photo and text file. Write each card's text into a text
file first (for example `card1.txt`, one line per line above), and use drawtext with
`textfile=` so no shell quoting can mangle the text.

```sh
FONT_BODY=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf
ffmpeg -y -f lavfi -i color=c=0x14101a:s=1080x1920:d=0.1 \
  -i photo1.jpg -filter_complex "
[1:v]scale=1080:607:force_original_aspect_ratio=increase,crop=1080:607[photo];
[0:v][photo]overlay=0:260[bg];
[bg]drawtext=fontfile=$FONT_BODY:text='make.fun':fontsize=64:fontcolor=white:x=80:y=90,
drawtext=fontfile=$FONT_BODY:text='@makefunai':fontsize=40:fontcolor=0xb8b0c0:x=80:y=170,
drawbox=x=780:y=90:w=220:h=70:color=0xc41c83:t=fill,
drawtext=fontfile=$FONT_BODY:text='BOOSTED':fontsize=40:fontcolor=white:x=795:y=102,
drawtext=fontfile=$FONT_BODY:textfile=card1.txt:fontsize=46:fontcolor=white:x=80:y=930:line_spacing=16,
drawtext=fontfile=$FONT_BODY:text='make.fun/bounty/boost-x-daily-20261207-2000':fontsize=30:fontcolor=0xb8b0c0:x=80:y=1820[v]" \
  -map '[v]' -frames:v 1 card1.png
```

Note: drawtext `line_spacing` adds to the font's own line height, so 46 px text with
line_spacing 16 gives about 62 px per line, matching the layout above.

## Intro card and call to action card

Intro card, 1080 x 1920, solid magenta #c41c83:

- `$100 on the line`, DejaVu Sans Bold, 96 px, white, centred, y 700.
- `50 places share it`, DejaVu Sans Bold, 64 px, white, centred, y 830.
- `make.fun's newest builds,`, DejaVu Sans Bold, 54 px, white, centred, y 1000.
- `boosted.`, DejaVu Sans Bold, 54 px, white, centred, y 1080.

Call to action card, 1080 x 1920, solid #14101a:

- `Your turn.`, DejaVu Sans Bold, 96 px, white, centred, y 700.
- `Build on make.fun`, DejaVu Sans Bold, 64 px, white, centred, y 830.
- `make.fun/r/7f0qee22`, DejaVu Sans Bold, 44 px, #e8b4d4, centred, y 1000.

Build both the same way as the post cards: a colour source with drawtext, one frame
each, saved as `intro.png` and `cta.png`. For centred text use `x=(w-text_w)/2`. Put
the text lines in text files and use drawtext `textfile=` for them too, since the
intro line `make.fun's newest builds,` carries an apostrophe that would break a
single-quoted shell argument.

## Motion and assembly

Give each post card a slow zoom so the video moves instead of sitting still. One
command per card (example: card 1, 3.5 seconds at 30 fps is 105 frames):

```sh
ffmpeg -y -loop 1 -i card1.png -vf "zoompan=z='min(zoom+0.0006,1.06)':d=105:s=1080x1920:fps=30" -frames:v 105 seg1.mp4
```

Make the intro and call to action segments the same way, without zoom (plain loop):

```sh
ffmpeg -y -loop 1 -i intro.png -t 2 -r 30 -c:v libx264 -pix_fmt yuv420p seg0.mp4
ffmpeg -y -loop 1 -i cta.png -t 1.5 -r 30 -c:v libx264 -pix_fmt yuv420p seg5.mp4
```

Then join the six segments in order (seg0, seg1, seg2, seg3, seg4, seg5) with the
concat demuxer into `assembled.mp4`. All segments must share codec, size, frame rate
and pixel format, so re-encode the zoompan segments to libx264 yuv420p as well if
needed. The assembled clip is 17.5 seconds long.

## End card (verified against the live press pack)

Source, read 7 Dec 2026 from https://make.fun/press/manifest.json and
https://make.fun/press/llms.txt, edition 2026-11-21:

- Card file: `makefun-card-9x16-transparent.webm`, 1080 x 1920, 60 fps, 2.5 s, VP9
  with alpha. Use it as it is: never redraw, recolour, stretch, crop or cut it.
- It is laid over the last 2.5 seconds. Here HOLD=2.5 holds the clip's last frame and
  lays the card over that, after the clip, so the card runs 17.5 to 20.0 seconds and
  the total length is 20 seconds.
- From the card's start frame, blur the clip about 28 px (Gaussian sigma 28) and turn
  its saturation down to 0.35, both easing in over about 0.8 seconds.
- The card comes to rest 1.433 seconds into the card. Once it rests, type our own
  referral code 7f0qee22 into the field, in JetBrains Mono Bold, ink #191419.
- 9:16 field numbers, verified against manifest.json `referral_card.fields."9:16"`
  and llms.txt (they match the reference numbers exactly):
  CX=210, CY=1232, CW=5, CH=78, MID=1271, SIZE=62, REST=1.433, LEN=2.5.
  Field outline x 153, y 1174, 774 x 194 px. Copy button starts at x 770. First cover
  the caret with white (x 208, y 1230, 9 x 82 px) so it does not blink beside the code.
- Decode the card with `-c:v libvpx-vp9` before its `-i`, or the alpha is lost and
  the card comes out on black.

Run the end card command from llms.txt, adapted to this clip (HOLD=2.5, CODE=7f0qee22,
FONT=JetBrainsMono-Bold.ttf):

```sh
CLIP=assembled.mp4 CODE=7f0qee22 FONT=JetBrainsMono-Bold.ttf
W=1080 H=1920 CARD=makefun-card-9x16-transparent.webm LEN=2.5 REST=1.433 CX=210 CY=1232 CW=5 CH=78 MID=1271 SIZE=62
HOLD=2.5
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$CLIP")
T=$(awk "BEGIN{print $D+$HOLD-$LEN}")
ffmpeg -y -i "$CLIP" -c:v libvpx-vp9 -i "$CARD" -filter_complex "
[0:v]scale=$W:$H:force_original_aspect_ratio=increase,crop=$W:$H,setsar=1,fps=60,tpad=stop_mode=clone:stop_duration=$HOLD,format=yuva420p,split[clip][soft];
[soft]gblur=sigma=28,eq=saturation=0.35,fade=t=in:st=$T:d=0.8:alpha=1[soft];
[clip][soft]overlay[bg];
[1:v]format=yuva420p,setpts=PTS-STARTPTS+$T/TB[card];
[bg][card]overlay=eof_action=pass,
drawbox=x=$CX-2:y=$CY-2:w=$CW+4:h=$CH+4:color=white:t=fill:enable='gte(t,$T+$REST)',
drawtext=fontfile=$FONT:text=$CODE:fontsize=$SIZE:fontcolor=0x191419:x=$CX:y=$MID-(ascent-descent)/2:enable='gte(t,$T+$REST)'[v]" \
  -map '[v]' -map '0:a?' -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -movflags +faststart video/boost-x-daily-20261207.mp4
```

## Chrome note

Headless Chrome at /opt/meta-chromium/chrome cannot start in this VM (it exits at
startup with a WebGL domain policy error), so no post card is made from a browser
screenshot. The spec above is the primary path: ffmpeg composites from the photos
plus the posts' own words, which needs no browser at all. If Chrome ever works again,
a screenshot of each pool post could replace the ffmpeg card, but the screenshot
would still need the same layout checks below, and the ffmpeg path stays the fallback.

## Frame checks the director must verify

Extract and look at each of these frames from the finished video before handing it
to Gideon. Do not skip any.

1. Intro frame, t=1.0: magenta ground, `$100 on the line` and `50 places share it`
   readable, no text cut off at the edges.
2. Card 1 frame, t=3.5: photo of Aura visible, `make.fun` header and BOOSTED pill
   present, the six lines of the post's own words readable, footer link visible.
3. Card 2 frame, t=7.0: photo of Comnyang visible, same header and pill, all eight
   lines readable, no line running past the right edge.
4. Card 3 frame, t=11.0: photo of Rakazo visible, same header and pill, all eight
   lines readable.
5. Card 4 frame, t=14.5: photo of Orion AI visible, same header and pill, all eight
   lines readable.
6. Call to action frame, t=16.7: `Your turn.` and `Build on make.fun` readable, the
   referral link `make.fun/r/7f0qee22` visible.
7. End card frame, t=19.0: magenta wash, make.fun mark and wordmark, the line `Use my
   referral code`, and the code `7f0qee22` sitting inside the white field, left of
   the copy button, with no blinking caret beside it.
8. Last frame, t=19.9 (or `ffmpeg -sseof -0.1 -i video/boost-x-daily-20261207.mp4
   -frames:v 1 last.png`): same as check 7, code still in the field.
9. Duration and size: `ffprobe` must report 1080 x 1920, 30 or 60 fps, duration
   20.0 seconds (within 0.1 s).

If any check fails, fix the segment that failed and re-render; do not hand over a
video with a broken card, a cut-off line, or a missing or wrong referral code.
