# Salih & Ruqaiya

A scroll-driven wedding invitation for 29 December 2026. One sticky stage spans nine scenes on an 800-viewport-height track. Native touch scrolling, keyboard scrolling and the scene navigation all move the same GSAP playhead. Reduced-motion mode uses fades.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To check the production build, run `npm run build` followed by `npm run preview`.

## Personalize

Edit [src/config.js](src/config.js) for the wedding details, invitation copy, scene titles, music, and social preview. Replace `[TIME]`, `[ADDRESS]`, and `[HOST FAMILY]` when confirmed. Rebuild after making changes.

- **Countdown and calendar.** The countdown targets the start of 29 December in Asia/Kolkata. To target the ceremony, set `countdownTarget` to its ISO timestamp with the `+05:30` offset. The downloadable calendar invitation reserves 29 December as an all-day event and includes the configured time in its description.
- **Artwork.** The satin is drawn on canvas. Roses, foliage, plaques and ornaments use local SVG paths. The paper, wax seal, ribbon, pearls and candlelight use CSS. Fonts are self-hosted.
- **Scene media.** Put your file in `public/media/` and replace the scene's `media: null` with `media: { type: 'image', src: 'media/blessing.jpg' }` or `media: { type: 'video', src: 'media/blessing.mp4' }`. Media loads as the playhead approaches the scene. Video is muted and seeks in both directions. Short clips with frequent keyframes scrub more smoothly. Reduced-motion mode holds the first frame.
- **Music.** The placeholder audio path points to a bundled, original 24-second instrumental loop. Guests can start or pause it using the music button. Replace the file or update `music` to use your recording.
- **Social preview.** Replace `public/media/preview.png` with a 1200 × 630 image, or use the included preview. Set `metadata.preview` to the absolute HTTPS URL of the image on your deployed site. Vite writes the Open Graph tags into the built HTML so link previews can read them.

## Deploy on Netlify

1. Run `npm ci` and `npm run build`.
2. Open [Netlify Drop](https://app.netlify.com/drop) and upload the generated `dist` folder using a Netlify Free account.
3. Copy the site URL into the preview-image setting, rebuild, and drop the updated `dist` folder onto the same project's Deploys page.

For repository-based deployment, use `npm run build` as the build command and `dist` as the publish directory. [Netlify deployment guide](https://docs.netlify.com/deploy/create-deploys/)
