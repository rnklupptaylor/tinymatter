# Tiny Matter

The front page of **https://tinymatter.app**: one page that links to all Tiny Matter apps, plus the shared legal notice and privacy page.

| Address | Content |
| --- | --- |
| https://tinymatter.app | Front page (`public/index.html`) |
| https://www.tinymatter.app | Forwards to https://tinymatter.app |
| https://tinymatter.app/legal.html | Legal notice (Impressum) for all apps |
| https://tinymatter.app/privacy.html | Privacy statement for all apps |

## Adding or changing an app

1. Add a card to the right section of `public/index.html` (copy an existing `<a class="card">` block).
2. Put a 800 × 500 screenshot in `public/img/<app>.webp`.
3. Run `npm test`. It checks that every link and image exists and that nothing is loaded from other websites.

## Hosting

Cloudflare Workers with static assets (`wrangler.jsonc`). `src/worker.js` only forwards `www.` to the bare domain; everything else is served from `public/`. Workers Builds: build command `npm run build`, deploy command `npx wrangler deploy`, preview command `npx wrangler preview`. `main` is live, `dev` is the preview.

The page uses no scripts, no cookies and no external resources. The font (Atkinson Hyperlegible, SIL Open Font License, `public/fonts/OFL.txt`) is served from this site.

## Licence

MIT (see `LICENSE`). App screenshots show the apps listed, which are MIT-licensed as well.
