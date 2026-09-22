# Dekan

Personal Next.js static site with local offerings, selected work, and an expandable experiment directory.

Run `npm ci` and `npm run dev` for local development.
Run `npm run build` and `npm start` to serve the static export.
Railway supplies `PORT`; locally the default is 3000.

Railway project: https://railway.com/project/9bca8b30-2355-4964-815d-40df7ac1d0d3

To deploy updates from this directory, run `railway up --service dekan --environment production --project 9bca8b30-2355-4964-815d-40df7ac1d0d3`.

For DNS tests, add your domain under the dekan service's Settings → Networking → Custom Domain, then copy the DNS records Railway provides to your DNS provider.

## Personal site framework

Edit `app/content.js` to add or update directory entries. Sections have an id,
number, title, label, description, links, and an optional empty-state message.
Each work entry has a title, description, optional role, and an actions array
with labeled URLs. Experiments are a separate curated list in the same file.
`app/experiments.js` provides keyboard-accessible, single-selection expansion;
live artifacts open in a new tab and are not loaded on the profile page. Introductory copy lives in
`app/page.js`; design tokens and responsive layouts live in `app/globals.css`.

The Louchi palette and self-hosted Afacad Flux / Ubuntu fonts are sourced from
https://brand-storybook-production.up.railway.app/packages/raidguild-brand-system-dev.tgz.
The page uses semantic HTML and CSS with a small React experiment selector. No tracking is installed.

## Elastic experiment gallery

The experiments component adapts `portal-artifacts/studies/module-gallery-study`:
variable-height mosaic cards, pointer hover peeks, FLIP layout animation, and
full-width details with Escape/Back focus restoration. Reduced-motion settings
are respected. Phone users tap to expand. Actual browser screenshots of each
live artifact are stored in `public/experiments/`; the profile does not run the
3D scenes in the background. Refresh these screenshots when the artifacts change.

## Hero background video

`app/hero-video.js` loads the supplied mountain clip only after the window load
and a deferred idle callback, and only when the introduction is visible. The
initial HTML has no video source. The H.264 clip in `public/video/` has no audio,
is approximately 620 KB, and plays at 0.65×. Playback pauses offscreen or when the
tab is hidden; a visible control lets visitors pause it. Reduced-motion and
Save-Data users get the plain parchment background without a video download.

Local video revision (not yet published): the portrait-format replacement clip
uses a matching JPEG still beneath the video, available before playback starts.
Each loop fades to that still over the last 1.4 media seconds and fades back in
over the first 1.4 seconds. At 0.65× playback this is about 2.2 seconds each way.
The hero overlay is lighter for better visibility of the scene.

## Contact form (local changes, not yet deployed)

The site now requires the Next.js server (`npm run build` then `npm start`),
so `/api/contact` can send messages through SendGrid. It is no longer a static export.
Set `SENDGRID_API_KEY` and `SENDGRID_FROM_EMAIL` in the server environment;
the sender must be verified in SendGrid. The recipient is fixed to
`dekan@raidguild.org`; replies go to the visitor. No database is used.
`.env.local` contains local-only credentials and must not be uploaded or committed.
When deploying, configure the two variables on the dekan Railway service.
The basic rate limiter is per process; use a shared limiter if scaling beyond one instance.
Run `node --test tests/contact.test.mjs` for mocked email and validation checks.
