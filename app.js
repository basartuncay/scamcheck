import { analyze, SOURCES } from './engine.js?v=3';
import { T, isLang } from './i18n.js?v=3';

const EXAMPLES = {
  rent: 'Hallo, danke für Ihr Interesse. Die Wohnung (55 m², 380 € warm) habe ich geerbt, ich arbeite derzeit in London und kann sie Ihnen leider nicht zeigen. Wenn Sie die Kaution vorab überweisen, schicke ich Ihnen den Schlüssel per DHL. Bitte schicken Sie mir auch eine Kopie Ihres Personalausweises. Schreiben Sie mir am besten auf WhatsApp.',
  market: 'Hallo, ich nehme das Fahrrad! Ich habe über Sicher bezahlen schon bezahlt, bitte bestätigen Sie hier, um das Geld zu erhalten: https://kleinanzeigen-sicher-bezahlen.example/confirm. Alternativ PayPal Freunde und Familie. Bitte heute noch, ich habe es eilig.',
};

const $ = (id) => document.getElementById(id);
let lang = new URLSearchParams(location.search).get('lang');
if (!isLang(lang)) { try { lang = localStorage.getItem('lang'); } catch { /* storage blocked */ } }
if (!isLang(lang)) lang = { de: 'de', tr: 'tr' }[(navigator.language || 'de').slice(0, 2)] || 'en';
let last = null;

function applyLang() {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => { const s = t[el.dataset.i18n]; if (s != null) el.textContent = s; }); // a missing key keeps the German text in the HTML, never an empty element
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t[el.dataset.i18nPh]; });
  document.querySelector('meta[name=description]').content = t.metaDesc;
  document.querySelectorAll('[data-lang]').forEach((a) => (a.dataset.lang === lang ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  if (last) render(last);
}

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

// Rebuilds the pasted text as DOM (never innerHTML), wrapping matched ranges in <mark> with finding numbers.
function markedText(result, numberOf) {
  const { text, hits } = result;
  const cuts = new Set([0, text.length]);
  const ends = new Map();
  for (const h of hits) for (const m of h.matches) {
    cuts.add(m.start); cuts.add(m.end);
    if (!ends.has(m.end)) ends.set(m.end, new Set());
    ends.get(m.end).add(numberOf.get(h.rule.id));
  }
  const pts = [...cuts].sort((a, b) => a - b);
  const frag = document.createDocumentFragment();
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const inside = hits.some((h) => h.matches.some((m) => m.start <= a && m.end >= b));
    frag.append(inside ? el('mark', null, text.slice(a, b)) : document.createTextNode(text.slice(a, b)));
    if (ends.has(b)) {
      // each number jumps to its finding below
      const sup = el('sup', 'ref');
      [...ends.get(b)].sort((x, y) => x - y).forEach((n, i) => {
        if (i) sup.append(',');
        const link = el('a', null, String(n));
        link.href = '#f' + n;
        sup.append(link);
      });
      frag.append(sup);
    }
  }
  return frag;
}

function render(result) {
  const t = T[lang];
  const box = $('result');
  box.hidden = false;
  box.dataset.level = result.level;
  $('verdict').textContent = t[result.level];
  $('verdictNote').textContent = t[result.level + 'Note'];

  const ordered = [...result.hits].sort((a, b) => b.rule.weight - a.rule.weight);
  const numberOf = new Map(ordered.map((h, i) => [h.rule.id, i + 1]));
  const marked = $('marked');
  marked.replaceChildren(markedText(result, numberOf));
  marked.hidden = !result.hits.length;

  const list = $('findings');
  list.replaceChildren(...ordered.map((h) => {
    const li = el('li', h.rule.weight >= 3 ? 'strong' : null);
    li.id = 'f' + numberOf.get(h.rule.id);
    li.append(el('h3', null, h.rule[lang].label), el('p', null, h.note ? `${h.rule[lang].why} ${h.rule.notes[h.note][lang]}` : h.rule[lang].why));
    // Phones: the links fold behind one line, so the findings stay readable; wide screens show them inline.
    const fold = !matchMedia('(min-width: 42rem)').matches;
    const src = el(fold ? 'div' : 'p', 'src', fold ? null : t.sources + ': ');
    h.rule.sources.forEach((id, i) => {
      if (i) src.append(', ');
      if (!SOURCES[id].url) { src.append(SOURCES[id].title); return; } // a source without a public link is shown as text
      const a = el('a', null, SOURCES[id].title);
      a.href = SOURCES[id].url; a.rel = 'noopener noreferrer';
      src.append(a);
    });
    if (fold) {
      const d = el('details', 'srcfold');
      d.append(el('summary', null, `${t.sources} (${h.rule.sources.length})`), src);
      li.append(d);
    } else li.append(src);
    return li;
  }));
}

document.querySelectorAll('details.more').forEach((d) => { d.open = matchMedia('(min-width: 42rem)').matches; });

const showCut = (text) => { $('cut').hidden = text.length < 20000; };
$('input').addEventListener('input', (e) => showCut(e.target.value));

$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const text = $('input').value;
  const empty = !text.trim();
  showCut(text);
  $('err').hidden = !empty;
  $('input').toggleAttribute('aria-invalid', empty);
  if (empty) { $('input').focus(); return; }
  last = analyze(text);
  render(last);
  $('result').focus({ preventScroll: true });
  $('result').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
});

document.querySelectorAll('[data-example]').forEach((b) => b.addEventListener('click', () => {
  $('input').value = EXAMPLES[b.dataset.example];
  $('form').requestSubmit();
}));

// Links work as plain ?lang= navigation; with JS the switch is in place so the pasted text stays.
document.querySelectorAll('[data-lang]').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  lang = a.dataset.lang;
  try { localStorage.setItem('lang', lang); } catch { /* private mode: language just isn't remembered */ }
  history.replaceState(null, '', '?lang=' + lang);
  applyLang();
}));

applyLang();
