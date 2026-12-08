# LACETTİ GLOBAL — website

Live: https://lacetti-global.github.io (GitHub Pages, published from `main`). Mirror: https://lacetti-global.vercel.app

Static four-page site for LACETTİ GLOBAL İç ve Dış Ticaret A.Ş. (Istanbul): auto spare parts, industrial machinery, vehicles and machine equipment. No build step: open `index.html` through any static server. TR / EN switch in the header; the choice carries across pages.

- `index.html` — part 1: the company (Art. I–II)
- `goods.html` — part 2: goods and markets (Art. III–IV)
- `process.html` — part 3: how we work, terms (Art. V–VI)
- `contact.html` — part 4: request form and contacts (Art. VII)
- `kvkk.html` — privacy notice (KVKK)
- `assets/css/style.css`, `assets/js/main.js`
- `assets/fonts/` — Newsreader (SIL Open Font License, see `OFL-Newsreader.txt`)
- `assets/img/photo/` — editorial photographs

## Contacts

Phone, WhatsApp and email are set in the `CONFIG` object at the top of `assets/js/main.js`. Empty values are hidden on the page; the request form sends through WhatsApp if a number is set, otherwise through email.

## Local preview

```
python -m http.server 8765
```

Then open http://127.0.0.1:8765. Opening the file directly from disk blocks the web fonts in Chrome.

## Updating

Pages load `style.css` and `main.js` with a version tag (`?v=20261208c`). After changing either file, change the tag in all five HTML pages so browsers fetch the new copy at once. A replaced photo gets a new file name for the same reason.

## Dokploy

`Dockerfile` builds an nginx image with the site (`nginx.conf`: pages revalidate on every visit, `assets/` cache for 7 days). In Dokploy: Application → Provider GitHub `lacetti-global/lacetti-global.github.io`, branch `main` → Build type `Dockerfile` → container port `80` → add the domain with HTTPS (Let's Encrypt).

## Search (SEO)

Main domain: https://lacettiglobal.com. Every page has a canonical link to it; `robots.txt` and `sitemap.xml` point there too. The Vercel mirror sends `X-Robots-Tag: noindex` (`vercel.json`). The cover carries schema.org data (WebSite + Organization). When pages are added, add them to `sitemap.xml`.
