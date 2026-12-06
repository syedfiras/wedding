# Salih & Ruqaiya

A scroll-driven wedding invitation for 29 December 2026. Scroll down to lift the seal and open the full-screen envelope. Scroll back up to close it. The first scroll prepares the invitation behind the folded paper. The flap opens behind the card. The envelope holds still while the card slides out, then moves away once the card clears its rim. One sticky stage spans eleven scenes on an 800-viewport-height track. Touch, keyboard and scene navigation move the same playhead. Reduced-motion mode skips the flap animation and uses fades.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To check the production build, run `npm run build` followed by `npm run preview`.

## Personalize

Edit [src/config.js](src/config.js) for the wedding details, invitation copy, scene titles and social preview. Rebuild after making changes.

- **Artwork.** The original satin, floral embossing and paper grain are pre-rendered as local WebP textures in `src/textures/`. The plaque outlines, gold ornaments and candlelight use SVG and CSS. Fonts are self-hosted.
- **Scene media.** Put your file in `public/media/` and replace the scene's `media: null` with `media: { type: 'image', src: 'media/blessing.jpg' }` or `media: { type: 'video', src: 'media/blessing.mp4' }`. Media loads as the playhead approaches the scene. Video is muted and seeks in both directions. Short clips with frequent keyframes scrub more smoothly. Reduced-motion mode holds the first frame.
- **Social preview.** Replace `public/media/preview.png` with a 1200 × 630 image, or use the included preview. Set `metadata.preview` to the absolute HTTPS URL of the image on your deployed site. Vite writes the Open Graph tags into the built HTML so link previews can read them.

## Deploy on Netlify

1. Run `npm ci` and `npm run build`.
2. Open [Netlify Drop](https://app.netlify.com/drop) and upload the generated `dist` folder using a Netlify Free account.
3. Copy the site URL into the preview-image setting, rebuild, and drop the updated `dist` folder onto the same project's Deploys page.

For repository-based deployment, use `npm run build` as the build command and `dist` as the publish directory. [Netlify deployment guide](https://docs.netlify.com/deploy/create-deploys/)
