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

