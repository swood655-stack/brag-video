# brag-video

A 1:51 portfolio video (1920×1080, 30fps, H.264), built in code with Remotion.

- Final video: `final/sam-woods-portfolio.mp4`
- Scenes and on-screen text: `src/Portfolio.tsx`
- Shared building blocks (browser frame, camera moves, captions): `src/components.tsx`
- Colours, font and easing: `src/theme.ts`
- Screenshots (captured at 3840×2160): `public/screenshots/`

## Re-render

```bash
npm install
npm run render
```

To swap in a new screenshot, drop it in `public/screenshots/` and change the
`src` (and, if needed, the camera `keys`) of that scene in `src/Portfolio.tsx`.
Each key is a frame number, a focal point (0–1 across the image) and a zoom level.

## Backups

- `final/backup/sam-woods-portfolio_2026-12-04.mp4`: the 79-second version from before the valuation tools were added.
- `final/backup/sam-woods-portfolio_2026-12-14_with-reelmatch.mp4`: the 2:06 version with ReelMatch as Project 04.
