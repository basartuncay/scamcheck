import { analyze, SOURCES } from './engine.js';

const T = {
  de: {
    title: 'Bevor du Geld schickst: Nachricht prüfen',
    lede: 'Füge eine Wohnungsanzeige oder eine Nachricht von WG-Gesucht, Kleinanzeigen oder ImmoScout ein. Die Prüfung läuft nur auf deinem Gerät, der Text wird nirgendwohin gesendet.',
    inputLabel: 'Anzeige oder Nachricht',
    placeholder: 'z. B. „Ich bin gerade beruflich im Ausland, die Schlüssel schicke ich nach Eingang der Kaution per DHL …“',
    check: 'Prüfen', tryExample: 'Beispiel laden:', exRent: 'Wohnung', exMarket: 'Kleinanzeigen',
    empty: 'Füge zuerst einen Text ein.',
    high: 'Viele typische Betrugszeichen', medium: 'Deutliche Warnzeichen', low: 'Einzelne Hinweise', none: 'Keine bekannten Muster gefunden',
    highNote: 'Schick kein Geld und keine Dokumente. Melde die Anzeige auf der Plattform.',
    mediumNote: 'Zahle nichts, bevor du die Wohnung oder Ware gesehen hast und die Person geprüft ist.',
    lowNote: 'Allein meist harmlos, aber prüfe die markierten Stellen.',
    noneNote: 'Das heißt nicht, dass das Angebot sicher ist. Geh trotzdem die Checkliste durch.',
    sources: 'Quelle', found: 'Gefunden',
    todoTitle: 'Was du jetzt tun kannst',
    todo1: 'Zahle nichts, bevor du die Wohnung vor Ort gesehen und den Mietvertrag unterschrieben hast.',
    todo2: 'Prüfe die Person: Anruf unter der angegebenen Nummer, Name und Adresse im Telefonbuch oder Impressum, Registrierdatum des Profils.',
    todo3: 'Suche zwei, drei Sätze der Anzeige in einer Suchmaschine. Prüfe die Fotos mit einer Rückwärts-Bildersuche (z. B. Google Lens, TinEye). Taucht das Inserat woanders mit anderen Kontaktdaten auf, ist es fast sicher Betrug.',
    todo4: 'Bleib im Chat der Plattform und melde verdächtige Anzeigen dort über „Melden“.',
    todo5: 'Schon bezahlt? Sofort die Bank anrufen und die Überweisung stoppen lassen. Kartendaten eingegeben? Karte sperren (Sperr-Notruf 116 116).',
    todo6: 'Anzeige bei der Polizei erstatten, online über die Onlinewache deines Bundeslands:',
    clTitle: 'Checkliste vor dem Bezahlen',
    cl1: 'Ich habe die Wohnung oder Ware selbst gesehen.',
    cl2: 'Es gibt einen unterschriebenen Vertrag (bei Wohnungen).',
    cl3: 'Die IBAN beginnt mit DE, und der Kontoinhaber passt zum Namen.',
    cl4: 'Ich zahle per Überweisung nach Vertrag, „Sicher bezahlen“ in der App oder PayPal „Waren und Dienstleistungen“. Nie per Western Union, Gutschein, Krypto oder „Freunde & Familie“.',
    cl5: 'Ich habe keinen Link aus der Nachricht geöffnet, um zu zahlen oder Geld zu „empfangen“.',
    cl6: 'Niemand drängt mich, heute noch zu zahlen.',
    disclaimer: 'Das ist eine Heuristik aus Regeln, keine Rechtsberatung und keine Garantie. Betrüger ändern ihre Texte. Ein Ergebnis ohne Hinweise heißt nicht, dass ein Angebot sicher ist. Die Regeln stützen sich auf Hinweise von Verbraucherzentrale, Polizei, BSI, LKA Baden-Württemberg, WG-Gesucht und Kleinanzeigen.',
    privacy: 'Kein Server, kein Tracking, keine Cookies. Die Seite darf technisch keine Verbindungen aufbauen (Content-Security-Policy).',
    switchTo: 'EN', switchLabel: 'Switch to English',
  },
  en: {
    title: 'Before you send money: check the message',
    lede: 'Paste a flat ad or a message from WG-Gesucht, Kleinanzeigen or ImmoScout. The check runs only on your device; the text is not sent anywhere.',
    inputLabel: 'Ad or message',
    placeholder: 'e.g. “I am working abroad at the moment, I will send the keys by DHL once the deposit arrives …”',
    check: 'Check', tryExample: 'Load an example:', exRent: 'Flat', exMarket: 'Kleinanzeigen',
    empty: 'Paste a text first.',
    high: 'Many typical scam signs', medium: 'Clear warning signs', low: 'A few hints', none: 'No known patterns found',
    highNote: 'Do not send money or documents. Report the ad on the platform.',
    mediumNote: 'Pay nothing until you have seen the flat or item and checked who the person is.',
    lowNote: 'Usually harmless on its own, but check the marked parts.',
    noneNote: 'This does not mean the offer is safe. Go through the checklist anyway.',
    sources: 'Source', found: 'Found',
    todoTitle: 'What you can do now',
    todo1: 'Pay nothing until you have seen the flat in person and signed the rental contract.',
    todo2: 'Check the person: call the number given, look up name and address, check the profile’s registration date.',
    todo3: 'Search two or three sentences of the ad in a search engine. Check the photos with a reverse image search (e.g. Google Lens, TinEye). If the ad appears elsewhere with different contact details, it is almost certainly a scam.',
    todo4: 'Stay in the platform’s chat and report suspicious ads there.',
    todo5: 'Already paid? Call your bank right away and ask them to stop the transfer. Entered card details? Block the card (German block hotline 116 116).',
    todo6: 'Report it to the police, online via your state’s Onlinewache:',
    clTitle: 'Checklist before you pay',
    cl1: 'I have seen the flat or item myself.',
    cl2: 'There is a signed contract (for flats).',
    cl3: 'The IBAN starts with DE and the account holder matches the name.',
    cl4: 'I pay by bank transfer after signing, “Sicher bezahlen” inside the app, or PayPal “Goods and Services”. Never Western Union, gift cards, crypto or “Friends & Family”.',
    cl5: 'I have not opened a link from the message to pay or to “receive” money.',
    cl6: 'Nobody is pushing me to pay today.',
    disclaimer: 'This is a rule-based heuristic, not legal advice and no guarantee. Scammers change their wording. A result without hints does not mean an offer is safe. The rules are based on guidance from the Verbraucherzentrale, German police, BSI, the Baden-Württemberg state crime office, WG-Gesucht and Kleinanzeigen.',
    privacy: 'No server, no tracking, no cookies. The page is technically blocked from making connections (Content Security Policy).',
    switchTo: 'DE', switchLabel: 'Auf Deutsch wechseln',
  },
};

const EXAMPLES = {
  rent: 'Hallo, danke für Ihr Interesse. Die Wohnung (55 m², 380 € warm) habe ich geerbt, ich arbeite derzeit in London und kann sie Ihnen leider nicht zeigen. Wenn Sie die Kaution vorab überweisen, schicke ich Ihnen den Schlüssel per DHL. Bitte schicken Sie mir auch eine Kopie Ihres Personalausweises. Schreiben Sie mir am besten auf WhatsApp.',
  market: 'Hallo, ich nehme das Fahrrad! Ich habe über Sicher bezahlen schon bezahlt, bitte bestätigen Sie hier, um das Geld zu erhalten: https://kleinanzeigen-sicher-bezahlen.example/confirm. Alternativ PayPal Freunde und Familie. Bitte heute noch, ich habe es eilig.',
};

const $ = (id) => document.getElementById(id);
let lang = null;
try { lang = localStorage.getItem('lang'); } catch { /* storage blocked */ }
if (!T[lang]) lang = (navigator.language || 'de').startsWith('de') ? 'de' : 'en';
let last = null;

function applyLang() {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t[el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t[el.dataset.i18nPh]; });
  $('lang').textContent = t.switchTo;
  $('lang').setAttribute('aria-label', t.switchLabel);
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
    if (ends.has(b)) frag.append(el('sup', 'ref', [...ends.get(b)].sort((x, y) => x - y).join(',')));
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
    li.append(el('h3', null, h.rule[lang].label), el('p', null, h.rule[lang].why));
    const src = el('p', 'src', t.sources + ': ');
    h.rule.sources.forEach((id, i) => {
      if (i) src.append(', ');
      const a = el('a', null, SOURCES[id].title);
      a.href = SOURCES[id].url; a.rel = 'noopener noreferrer';
      src.append(a);
    });
    li.append(src);
    return li;
  }));
}

$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const text = $('input').value;
  const empty = !text.trim();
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

$('lang').addEventListener('click', () => {
  lang = lang === 'de' ? 'en' : 'de';
  try { localStorage.setItem('lang', lang); } catch { /* private mode: language just isn't remembered */ }
  applyLang();
});

applyLang();
