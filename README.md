# Khaled Amr — portfolio site

Live site: **https://khaled-amr.vercel.app**

A single-page, hand-coded portfolio. No build step, no dependencies, no framework.

```
index.html
assets/styles.css
assets/main.js
assets/tabibak.png
assets/Khaled_CV.pdf
```

## What's in it

- Light / dark theme toggle (saved in localStorage)
- English / Arabic toggle with full RTL layout
- CV download button (`assets/Khaled_CV.pdf`)
- Project cards: Tabibak, Vole Machine Simulator, MSP tasks
- Responsive from 320px up; check at 390px and 1280px after edits

## Deploy

Already deployed on Vercel (project `khaled-amr`, team `khaled-amr1`).

To redeploy after edits:

1. `vercel --prod`, or
2. Push to GitHub and import the repo at https://vercel.com/new (framework preset: **Other**, no build command, no output directory), or
3. Drag the folder onto https://vercel.com/new

## Editing

- Text, links, both languages: `index.html` (look for `data-i18n` keys) and the `AR` dictionary in `assets/main.js`
- Colours, spacing, fonts: the `:root` variables at the top of `assets/styles.css`
  (`--paper`, `--ink`, `--accent` change the whole look)
- Theme logic: top of `assets/main.js`

## Custom domain

Vercel → Project → Settings → Domains. A `.vercel.app` subdomain is free; a custom
domain needs buying one (e.g. `khaledamr.dev`).
