# ArcWorks Welding Academy — Landing Page

A static landing page for a welding instruction business. No build step,
no dependencies — just open it in a browser or drop it on any static host.

## Run it locally

```bash
# from the repo root, either open directly:
open index.html          # macOS  (xdg-open on Linux, start on Windows)

# or serve it:
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Structure

```
index.html       # all page content (edit your copy here)
css/styles.css   # theme & layout (colors in the :root block at the top)
js/main.js       # mobile nav + contact form handling
```

## Customizing

- **Business name, prices, contact info, bio** — all live in `index.html`.
  Search for "ArcWorks", the prices ($495 etc.), and the address/phone/email
  in the Contact section.
- **Colors** — edit the CSS variables in the `:root` block at the top of
  `css/styles.css`. The accent color is `--accent: #ff6b1a`.
- **Contact form** — currently shows a confirmation message client-side only.
  To receive submissions, point it at a form service (e.g. Formspree or
  Netlify Forms) or your own endpoint; see the note in `js/main.js`.

## Images

Photos are hot-linked from [Unsplash](https://unsplash.com) under the free
[Unsplash License](https://unsplash.com/license) (free for commercial use,
no attribution required — though credit is appreciated). The hero photo is
by Christopher Burns.

All photos are applied as CSS `background-image`s with dark fallback colors,
so the page never shows a broken-image icon — if a photo can't load you just
see a styled steel-gray panel.

**Recommended:** for production, download the images you like (or better,
photos of your own shop and students), save them to an `images/` folder,
and update the URLs in `css/styles.css` (search for `unsplash.com`).
Self-hosted photos load faster and never change out from under you.

## Deploying

Any static host works: GitHub Pages, Netlify, Vercel, Cloudflare Pages.
For GitHub Pages: repo Settings → Pages → deploy from the `main` branch root.
