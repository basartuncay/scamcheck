# ScamCheck

Paste a flat ad or a message from WG-Gesucht, Kleinanzeigen or ImmoScout and see which known scam patterns it contains: money before the viewing, landlord “abroad”, keys by DHL, PayPal “Friends & Family”, fake “Sicher bezahlen” links, and more. German first, then English and Turkish (the UI is translated; detection works on German and English texts). Built for students and people new to Germany.

- **No backend, no tracking, no cookies.** The page loads nothing from and sends nothing to other servers; the Content-Security-Policy blocks fetch/XHR/beacons.
- **Every hint has a source.** Each rule cites official guidance (Verbraucherzentrale, polizei-beratung.de, BSI, LKA Baden-Württemberg, WG-Gesucht, Kleinanzeigen). See [docs/sources.md](docs/sources.md).
- **Honest about limits.** These are keyword and pattern rules. Scammers change their wording; a clean result does not mean an offer is safe.

## Run

Static files, no build step:

```sh
python3 -m http.server 8000 --bind 127.0.0.1   # then open http://127.0.0.1:8000
npm test                                       # or: node tests/run.mjs
```

(ES modules need to be served over http; opening `index.html` as a file will not load the script.)

## Files

| File | What it is |
|---|---|
| `engine.js` | Pure rule engine: `analyze(text)` returns score, level, hits and flagged sentences. 17 rules, each with weight, DE/EN/TR text and source ids. |
| `i18n.js` | UI strings in de/en/tr (tests check the keys match). Language switch is plain `?lang=de|en|tr` links. |
| `app.js` | UI: language switch, highlighting the pasted text, findings list. Builds DOM with `textContent` only. |
| `index.html`, `style.css` | Page, “what to do” section, checklist before paying, disclaimer. Light and dark mode. |
| `tests/run.mjs` | Checks every rule has a valid source, no network APIs in shipped code, CSP present, and precision/recall on labelled samples. |
| `tests/samples.mjs` | 37 synthetic, invented messages (no real people's data). |
| `docs/sources.md` | Sources with URL, date read and short quote; kill check of existing tools. |

## Test result (synthetic samples)

`precision 0.95 | recall 0.90` on 37 messages (20 scam, 17 legit). The samples were written by the same person who wrote the rules, so this overstates real-world accuracy. Three “hard cases” were added after tuning and left untuned; two are missed and one is a false alarm on purpose, to keep the number honest.

## Not done on purpose

- No photo upload or automatic reverse image search: the page advises doing it yourself (Google Lens, TinEye).
- No scraping of platforms, no LLM, no per-city rent index (one flat €8/m² threshold).

## Hosting

Set `Content-Security-Policy: frame-ancestors 'none'` as an HTTP header on the host (it is ignored in a `<meta>` tag). GitHub Pages cannot set headers; Netlify and Cloudflare Pages can: the ready `_headers` file in the repo root does it (plus `X-Content-Type-Options` and `Referrer-Policy`).
