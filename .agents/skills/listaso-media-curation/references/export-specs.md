# Export specs

Static export: no runtime image optimizer (DEC-006). Every file is prepared at
build time and served locally with explicit width/height.

## Photos

- Ratios follow the existing frame; measure desktop and mobile frames first.
- Widths: 640, 960, 1280, 1920 (only if the frame is wider than ~1100 px).
- WebP q≈72–78 (AVIF optional when it saves ≥ 20%). Strip metadata.
- Budgets: card ≤ 80 KB, large/section ≤ 200 KB at the useful width.

```bash
node -e "const s=require('sharp');s(process.argv[1]).resize({width:1280,height:800,fit:'cover',position:'attention'}).webp({quality:75}).toFile(process.argv[2])" master.jpg out-1280.webp
```

Use `position` (`attention`, `north`, or an explicit `extract`) per slot so
faces/hands/device stay inside the crop on mobile.

## Video

- Cut 6–10 s with a clean loop; no speed ramping of people.
- MP4 H.264 High, yuv420p, no audio, `+faststart`; 1280×720 default,
  1920×1080 only for full-width slots. Target 1–3 MB, review anything > 5 MB.
- Poster: first frame of the cut, WebP, same crop.

```bash
ffmpeg -ss 2 -t 8 -i master.mov -an -vf "scale=1280:-2,fps=30" -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 26 -preset veryfast -movflags +faststart out.mp4
ffmpeg -ss 2 -i master.mov -frames:v 1 -vf "scale=1280:-2" poster.png && node -e "require('sharp')('poster.png').webp({quality:75}).toFile('poster.webp')"
```

## Playback contract

`muted`, `playsInline`, `preload="none"`, src assigned only when visible and
active, pause off-screen/hidden tab/inactive step, 44×44 pause control outside
`aria-hidden`, poster only under `prefers-reduced-motion`, cleanup on unmount.

Note: `sharp` is available through Next.js; `ffmpeg` is installed on Erick's
Mac. Adding either as a direct dependency needs approval.
