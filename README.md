# Frame Window Calculator

A small local web tool for video editors. Use the 23.976, 29.97, or 59.94 FPS preset for the exact broadcast fraction; manually typing a decimal uses that value literally. Calculate the duration of a frame range at integer or fractional FPS. The start frame is included and the end frame is excluded.

```sh
python -m http.server 8000 --bind 127.0.0.1
node --test frame-window.test.mjs
```

Open http://127.0.0.1:8000/ from the project directory. No keys, uploads, backends, or analytics. Stop the server when finished. Fractional FPS reports elapsed seconds separately from non-drop-frame timecode: 1,800 frames at 30000/1001 FPS equals 60.06 seconds, but reads 00:01:00:00 NDF.

![Worked example: 1800 frames at 30000/1001 FPS are 60.06 seconds elapsed and 00:01:00:00 non-drop-frame.](worked-example.svg)

## العربية

حاسبة محلية لمدّة مقطع بالفريمات. إطار البداية محسوب وإطار النهاية غير محسوب. عند معدل إطارات كسري، الوقت الفعلي ممكن يختلف عن عدّاد NDF. أزرار معدلات الإطارات الكسرية بتستخدم الكسر الدقيق مباشرةً وبتحدّث النتيجة فوراً. ما في رفع ملفات أو اتصال بخدمة خارجية.

## Related ZoZoPeak projects | مشاريع ZoZoPeak المرتبطة

- [Motion Lab — optical-flow analysis](https://github.com/yazanzozopeak/zozopeak-motion-lab)
- [Code Loops — creative motion examples](https://github.com/yazanzozopeak/zozo-code-loops)
- [Public project directory | دليل جميع المشاريع العامة](https://github.com/yazanzozopeak/zozopeak-tools-showcase/blob/main/PROJECTS.md)


## Drop-frame, inclusive ranges, and copy

- **Drop-frame timecode** is reported for the exact broadcast rates `30000/1001` (29.97, drops 2 frame numbers each minute except every tenth) and `60000/1001` (59.94, drops 4). No frames are actually dropped; only the numbering skips, so the timecode tracks wall-clock time. Example: 1,800 frames at 30000/1001 = 60.06 s elapsed = `00:01:00:00` NDF but `00:01:00;02` drop-frame. Other rates (including a literal `29.97`) return no drop-frame value.
- **Inclusive end frame**: tick the checkbox when your end frame is the last frame *in* the clip rather than the first frame after it. Frames 48–120 at 24 FPS = 72 frames half-open, 73 frames inclusive.
- Results also show milliseconds, update live as you type, include one-click examples, and can be copied with the **Copy result** button.
- Verified examples: 72 frames @24 = 3 s = `00:00:03:00`; 1800 @30000/1001 = 60.06 s; 3600 @60000/1001 = 60.06 s = `00:01:00;04` drop-frame; 107,892 frames @30000/1001 = `01:00:00;00` drop-frame.
- Limits: FPS must be 1–240, frame numbers 0–999,999,999, end at or after start. Drop-frame follows the standard SMPTE numbering rule; it does not convert between rates.
