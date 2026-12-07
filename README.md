# LACETTİ GLOBAL — website

Static one-page site for LACETTİ GLOBAL İç ve Dış Ticaret A.Ş. (Istanbul). No build step: open `index.html` through any static server.

- `index.html` — the page (TR / EN, switch in the header)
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
