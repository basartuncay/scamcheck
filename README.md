# ScamCheck

[![ci](https://github.com/basartuncay/scamcheck/actions/workflows/ci.yml/badge.svg)](https://github.com/basartuncay/scamcheck/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Paste a flat ad or a message from WG-Gesucht, Kleinanzeigen or ImmoScout and see which known scam patterns it contains: money before the viewing, landlord “abroad”, keys by DHL, PayPal “Friends & Family”, fake “Sicher bezahlen” links, and more. German first, then English and Turkish (the UI is translated; detection works on German and English texts). Built for students and people new to Germany.

**Live:** https://flatscamcheck.de

- **No backend, no tracking, no cookies.** The page loads nothing from and sends nothing to other servers; the Content-Security-Policy blocks fetch/XHR/beacons.
- **Every hint has a source.** Each rule cites official guidance (Verbraucherzentrale, polizei-beratung.de, BSI, LKA Baden-Württemberg, WG-Gesucht, Kleinanzeigen). See [docs/sources.md](docs/sources.md).
- **Honest about limits.** These are keyword and pattern rules. Scammers change their wording; a clean result does not mean an offer is safe. Not legal advice, and not affiliated with any platform named here.

## Run

Static files, no build step. `npm test` needs Node 20 or newer (no dependencies):

```sh
python3 -m http.server 8000 --bind 127.0.0.1   # then open http://127.0.0.1:8000
npm test                                       # or: node tests/run.mjs
```

(ES modules need to be served over http; opening `index.html` as a file will not load the script.)

## Files

| File | What it is |
|---|---|
| `engine.js` | Pure rule engine: `analyze(text)` returns score, level, hits and flagged sentences. 18 rules, each with weight, DE/EN/TR text and source ids. |
| `i18n.js` | UI strings in de/en/tr (tests check the keys match). Language switch is plain `?lang=de|en|tr` links. |
| `app.js` | UI: language switch, highlighting the pasted text, findings list. Builds DOM with `textContent` only. |
| `index.html`, `style.css` | Page, “what to do” section, checklist before paying, disclaimer. Light and dark mode. |
| `tests/run.mjs` | Checks every rule has a valid source, no network APIs in shipped code, CSP present, and precision/recall on labelled samples. |
| `tests/samples.mjs` | 51 synthetic, invented messages (no real people's data). |
| `docs/sources.md` | Sources with URL, date read and short quote; kill check of existing tools. |

## Test result (synthetic samples)

`precision 0.96 | recall 0.92` on 51 messages (25 scam, 26 legit); each sample also has an expected level band (`expect`), and the 34 tuned samples must all stay in band. The samples were written by the same person who wrote the rules, so this overstates real-world accuracy. 13 “hard cases” (3 from the first version, 10 from a code review) were added after tuning and are reported, not tuned: on them precision 0.75, recall 0.60 (two missed scams, one false alarm). Turkish text with no hits gets “language not supported” instead of “nothing found”.

## Not done on purpose

- No photo upload or automatic reverse image search: the page advises doing it yourself (Google Lens, TinEye).
- No scraping of platforms, no LLM, no per-city rent index (one flat €8/m² threshold).

## Feedback

Misses, false alarms and wrong sources: open an issue at https://github.com/basartuncay/scamcheck/issues (no account on this page, nothing is tracked). Please do not paste real messages or personal data; describe the wording instead.

## Hosting

Set `Content-Security-Policy: frame-ancestors 'none'` as an HTTP header on the host (it is ignored in a `<meta>` tag). GitHub Pages cannot set headers; Netlify and Cloudflare Pages can: the ready `_headers` file in the repo root does it (plus `X-Content-Type-Options` and `Referrer-Policy`).

## License

MIT, see [LICENSE](LICENSE).
