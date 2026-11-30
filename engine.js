// ScamCheck rule engine: pure functions, no I/O. Every rule cites source ids from docs/sources.md.

export const SOURCES = {
  S1: { title: 'WG-Gesucht: Tipps für eine sichere Zimmersuche', url: 'https://www.wg-gesucht.de/artikel/tipps-fuer-eine-sichere-zimmersuche-so-haben-unserioese-anbieterinnen-keine-chance' },
  S2: { title: 'Verbraucherzentrale NRW: Fake-Wohnungen im Internet', url: 'https://www.verbraucherzentrale.nrw/wissen/vertraege-reklamation/abzocke/fakewohnungen-im-internet-so-erkennen-sie-falsche-immobilienanzeigen-27576' },
  S3: { title: 'Verbraucherzentrale: Betrug mit Kleinanzeigen', url: 'https://www.verbraucherzentrale.de/wissen/digitale-welt/onlinehandel/betrug-mit-kleinanzeigen-diese-maschen-sollten-sie-kennen-110389' },
  S4: { title: 'Kleinanzeigen: Sicherheitshinweise', url: 'https://themen.kleinanzeigen.de/sicherheitshinweise/' },
  S5: { title: 'Polizei-Beratung: Vorkassebetrug', url: 'https://www.polizei-beratung.de/themen-und-tipps/sicher-handeln/onlinebetrug-maschen/vorkassebetrug/' },
  S6: { title: 'Polizei-Beratung: Scamming', url: 'https://www.polizei-beratung.de/themen-und-tipps/betrug/scamming/' },
  S7: { title: 'LKA Baden-Württemberg: Betrug bei der Wohnungssuche (via KIT International)', url: 'https://www.intl.kit.edu/download/INFOBLATT_Betrug%20bei%20der%20Wohnungssuche.pdf' },
  S8: { title: 'BSI: Onlinebetrug erkennen', url: 'https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Wie-geht-Internet/Onlinebetrug-erkennen/online-betrug-erkennen_node.html' },
  // No public link known: the list was shared by its author on 2026-11-30 with permission to use it.
  S11: { title: 'Helpdesk für internationale Studierende in Karlsruhe: Liste „Red flags“ aus echten Fällen (kein öffentlicher Link)' },
  S9: { title: 'Polizei-Beratung: Gewinnspiel-Betrug (Gutscheinkarten, Krypto)', url: 'https://www.polizei-beratung.de/themen-und-tipps/sicher-handeln/onlinebetrug-maschen/gewinnspiel-lotterie-betrug/' },
};

const OFFICIAL_HOSTS = ['kleinanzeigen.de', 'ebay-kleinanzeigen.de', 'ebay.de', 'ebay.com', 'paypal.com', 'paypal.de', 'paypal.me', 'wg-gesucht.de', 'immobilienscout24.de', 'immoscout24.de', 'booking.com', 'immowelt.de'];
const AIRBNB_HOST = /(^|\.)airbnb\.([a-z]{2}|com|com?\.[a-z]{2})$/;
const BRANDS = ['kleinanzeigen', 'ebay', 'paypal', 'wg-gesucht', 'wggesucht', 'immobilienscout', 'immoscout', 'airbnb', 'immowelt'];
const BRAND = /(kleinanzeigen|ebay|paypal|wg-?gesucht|immobilienscout|immoscout|airbnb|immowelt)/i;

const re = (s) => new RegExp(s, 'giu');
// One character inside a sentence: anything but . ! ? newline, except a dot between digits ("1.500 €").
const G = '(?:[^.!?\\n]|(?<=\\d)\\.(?=\\d))';
const MONEY = '(kaution|mieten?|anzahlung|reservierung\\p{L}*|geld|betrag|deposit|rent|payment|money|first month)(?!\\p{L})';
const PAY = '(überweis\\p{L}*|zahl\\p{L}*|bezahl\\p{L}*|senden|schicken|send|transfer\\p{L}*|pay|wire)';
const ABROAD_DE = '(london|spanien|frankreich|england|schottland|irland|den usa|amerika|dubai|italien)';
const ABROAD_EN = '(london|spain|france|england|scotland|ireland|the us|usa|dubai|italy|nigeria)';
const near = (a, b, n = 60) => [re(`${a}${G}{0,${n}}${b}`), re(`${b}${G}{0,${n}}${a}`)];

function sentenceRanges(text) {
  const out = [];
  for (const m of text.matchAll(/(?:[^.!?\n]|(?<=\d)\.(?=\d))+[.!?]*/gu)) if (m[0].trim()) out.push({ start: m.index, end: m.index + m[0].length });
  return out;
}

function regexHits(rule, text, sentences) {
  const out = [];
  for (const p of rule.patterns) for (const m of text.matchAll(p)) {
    const s = rule.unless && sentences.find((x) => x.start <= m.index && m.index < x.end);
    if (s && rule.unless.test(text.slice(s.start, s.end))) continue;
    out.push({ start: m.index, end: m.index + m[0].length });
  }
  return out;
}

// Same-length fixes keep it simple: NFC can shorten text, so analyze returns the processed text and highlights refer to it.
function normalise(s) {
  return s.normalize('NFC')
    .replace(/[­​-‍⁠﻿]/g, '') // soft hyphen, zero-width chars hide words from the rules
    .replace(/[’‘]/g, "'")
    .replace(/[  ]/g, ' ')
    .replace(/İ/g, 'I'); // JS /i does not fold Turkish dotted İ; 'I' matches /i/ and keeps the capital look
}

// shortcut: wildcard/subsequence resemblance, not a Unicode confusables table; upgrade if lookalike IDNs slip through.
function idnLookalike(host) {
  const skel = host.normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^\x00-\x7f]/g, '?');
  const close = (b) => {
    for (let i = 0; i + b.length <= skel.length; i++) {
      let q = 0, j = 0;
      for (; j < b.length; j++) { const c = skel[i + j]; if (c === '?') q++; else if (c !== b[j]) break; }
      if (j === b.length && q <= 2 && q < b.length / 2) return true;
    }
    return false;
  };
  const subseq = (a, b) => { let i = 0; for (const c of b) if (c === a[i]) i++; return i === a.length; };
  if (/[^\x00-\x7f]/.test(host) && BRANDS.some(close)) return true;
  return host.split('.').some((l) => {
    if (!l.startsWith('xn--')) return false;
    const basic = l.slice(4, Math.max(4, l.lastIndexOf('-'))); // punycode keeps the ASCII letters before the last '-'
    return BRANDS.some((b) => basic.length >= 3 && basic.length >= b.length - 2 && subseq(basic, b));
  });
}

// Each rule: id, weight (1 = weak hint, 3 = strong scam marker), sources, de/en/tr text, and patterns or a find(text) function.
export const RULES = [
  {
    id: 'pay_before_viewing', weight: 3, sources: ['S1', 'S2', 'S5', 'S7'],
    de: { label: 'Geld vor der Besichtigung', why: 'Kaution, Miete oder „Reservierung“ sollen bezahlt werden, bevor du die Wohnung gesehen und einen Vertrag unterschrieben hast. Das ist das häufigste Muster bei Mietbetrug.' },
    en: { label: 'Money before the viewing', why: 'You are asked to pay a deposit, rent or “reservation” before you have seen the flat and signed a contract. This is the most common rental-scam pattern.' },
    tr: { label: 'Görmeden önce para', why: 'Daireyi görmeden ve sözleşme imzalamadan Kaution (depozito), kira ya da „rezervasyon“ ücreti ödemen isteniyor. Kira dolandırıcılığında en sık görülen kalıp budur.' },
    // "monatlich im Voraus" is the normal rent clause (§ 556b BGB); payment after signing is the safe order.
    unless: /(monatlich im voraus|nach (der )?(vertrags)?unterzeichnung|after signing)/iu,
    patterns: [
      re(`${MONEY}${G}{0,60}(vorab|im voraus|vor der besichtigung|in advance|upfront|before (the |a |any )?viewing|beforehand)`),
      re(`(vorab|im voraus|vor der besichtigung|in advance|upfront|before (the |a |any )?viewing)${G}{0,60}(${MONEY}|${PAY})`),
      re('vorkasse'),
      re(`(sobald|once|after)${G}{0,30}(kaution|deposit|zahlung|payment)${G}{0,60}(schlüssel|key|besichtigung|viewing)`),
    ],
  },
  {
    id: 'landlord_abroad', weight: 3, sources: ['S1', 'S5', 'S6', 'S7'],
    de: { label: 'Vermieter „im Ausland“, keine Besichtigung', why: 'Der Anbieter sagt, er sei im Ausland und könne die Wohnung nicht zeigen. Polizei und LKA nennen genau diese Geschichte als typische Masche.' },
    en: { label: 'Landlord “abroad”, no viewing', why: 'The person says they are abroad and cannot show the flat. Police and the state crime office describe exactly this story as a typical scam.' },
    tr: { label: 'Ev sahibi „yurt dışında“, ev gösterilmiyor', why: 'Kişi yurt dışında olduğunu ve daireyi gösteremeyeceğini söylüyor. Polis ve eyalet kriminal dairesi (LKA) tam olarak bu hikâyeyi tipik bir yöntem olarak anlatıyor.' },
    // A named day or a flatmate showing the room means a viewing happens, unless the same sentence says "abroad".
    unless: /^(?![\s\S]*(ausland|abroad|out of the country))[\s\S]*(\bam (montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag)|\bon (monday|tuesday|wednesday|thursday|friday|saturday|sunday)|(monday|tuesday|wednesday|thursday|friday|saturday|sunday) at|mitbewohner(in)? zeigt|flatmate (will )?show)/iu,
    patterns: [
      re(`(im ausland|ins ausland|(beruflich|derzeit) (in|nach) ${ABROAD_DE})`),
      re(`(abroad|out of the country|outside (of )?germany|currently (in|living in|working in) ${ABROAD_EN})`),
      re(`(besichtigung (ist )?(leider )?(nicht|nur schwer) möglich|ich (arbeite|lebe|wohne) (derzeit |zurzeit |jetzt |momentan )?in ${ABROAD_DE})`),
      re('(keine besichtigung (ist )?möglich|kann (ihnen |dir )?die wohnung (leider )?nicht (persönlich )?zeigen|nicht vor ort sein)'),
      re("(can(no|['’])t|cannot|unable to|not able to) (show|meet|be there|do a viewing)"),
      re('(no viewing (is )?possible|viewing is not possible)'),
    ],
  },
  {
    id: 'key_by_post', weight: 3, sources: ['S5', 'S6', 'S7'],
    de: { label: 'Schlüssel per Post, DHL oder Agentur', why: 'Den Schlüssel per Paket gegen vorherige Zahlung zu schicken ist ein bekanntes Betrugsmuster. Oft gibt es die Wohnung nicht oder der Schlüssel passt nicht.' },
    en: { label: 'Keys by post, DHL or an agency', why: 'Mailing the keys after you pay is a known scam pattern. Often the flat does not exist or the key does not fit.' },
    tr: { label: 'Anahtar posta, DHL veya acenta ile', why: 'Ödemeden sonra anahtarı kargoyla göndermek bilinen bir dolandırıcılık kalıbıdır. Çoğu zaman ya böyle bir daire yoktur ya da anahtar uymaz.' },
    // Collecting keys in person at the agency's office is normal, unless the same sentence mentions shipping.
    unless: /^(?![\s\S]*(dhl|\bpost\b|kurier|\bups\b|hermes|einschreiben|paket|courier|mail))[\s\S]*(bei (dem )?einzug|persönlich|vor ort|in unser(em|er) (büro|agentur|geschäftsstelle)|in person|at our office)/iu,
    patterns: [
      re(`(schlüssel)${G}{0,50}(per post\\b|mit der post\\b|dhl|(per|mit|via|über) ups\\b|hermes|kurier|paket|zugeschickt|zusenden|schicken|agentur|versand|einschreiben)`),
      re(`(dhl|kurier|paketdienst|(per|mit der|via) post\\b|einschreiben|agentur)${G}{0,40}(schlüssel)`),
      re(`(\\bkeys?\\b)${G}{0,50}(by (post|mail|courier)|via (dhl|ups|courier|post)|dhl|courier|send (them )?to you|\\bship|mailed|agency)`),
      re(`(send|ship|mail)${G}{0,20}(you )?the keys?\\b`),
    ],
  },
  {
    id: 'platform_escrow', weight: 3, sources: ['S2'],
    de: { label: 'Airbnb/Booking als „Treuhand“ für die Miete', why: 'Buchungsplattformen verwalten keine Langzeitmieten, Besichtigungen oder Schlüsselübergaben. Solche Links führen oft auf gefälschte Seiten.' },
    en: { label: 'Airbnb/Booking used as “escrow” for rent', why: 'Booking platforms do not handle long-term rentals, viewings or key handovers. Such links often lead to fake pages.' },
    tr: { label: 'Kira için Airbnb/Booking „emanet“ gibi gösteriliyor', why: 'Rezervasyon platformları uzun dönem kiralama, ev gösterme ya da anahtar teslimi yapmaz. Bu tür bağlantılar çoğu zaman sahte sayfalara çıkar.' },
    unless: /\bkein(e|en)? (treuhand|escrow)/iu,
    // Bare "Booking.com" or "Treuhandkonto" is harmless (hotel stay, notary escrow); only rent/payment talk next to it counts.
    patterns: [
      ...near('(airbnb|booking(\\.com)?)', '(zahlung|bezahl|kaution|schlüssel|treuhand|payment|deposit|keys?|escrow|protect|sicher)', 50),
      ...near('(treuhand\\p{L}*|escrow)', `(${MONEY}|${PAY})`),
    ],
  },
  {
    id: 'viewing_fee', weight: 3, sources: ['S2', 'S5', 'S7'],
    de: { label: 'Gebühr für Besichtigung oder Liste', why: 'Seriöse Vermieter und Makler verlangen kein Geld für einen Besichtigungstermin oder einen Platz auf einer Liste.' },
    en: { label: 'Fee for a viewing or a waiting list', why: 'Legitimate landlords and agents do not charge for a viewing slot or a place on a list.' },
    tr: { label: 'Ev gösterme veya liste için ücret', why: 'Güvenilir ev sahipleri ve emlakçılar (Makler) ev gösterme randevusu ya da listede yer için para istemez.' },
    patterns: [
      re(`(besichtigungs(gebühr|termin|liste)${G}{0,40}(gebühr|euro|€|kosten|zahlen|bezahlen|überweis))|(gebühr${G}{0,40}besichtigung)`),
      re('(viewing|reservation|booking|application|registration) (fee|charge)'),
      re(`(fee|pay)${G}{0,30}(for|to get) (a |the )?(viewing|appointment|list)`),
      re('reservierungsgebühr'),
    ],
  },
  {
    id: 'id_copy_early', weight: 2, sources: ['S1', 'S2', 'S7'],
    unless: /(mitbring|mitzubringen|bringen[^.!?\n]*\bmit\b|bring (it |them |along )?(to|with)|zur besichtigung|to the viewing)/iu,
    de: { label: 'Ausweiskopie oder SCHUFA vorab', why: 'Eine Ausweiskopie oder SCHUFA-Auskunft per E-Mail vor dem ersten Treffen kann für Identitätsdiebstahl genutzt werden. Dokumente zur Besichtigung mitbringen, nicht vorab senden.' },
    en: { label: 'ID copy or credit report up front', why: 'A copy of your ID or SCHUFA report by email before you have met can be used for identity theft. Bring documents to the viewing instead.' },
    tr: { label: 'Önceden kimlik fotokopisi veya SCHUFA', why: 'Henüz tanışmadan e-postayla kimlik fotokopisi ya da SCHUFA (kredi sicili) belgesi göndermek kimlik hırsızlığında kullanılabilir. Belgeleri önceden göndermek yerine ev gösterimine götür.' },
    patterns: [
      re(`(kopie|scan|foto|bild)${G}{0,30}(personalausweis|ausweis\\p{L}*|reisepass|pass\\b)`),
      re('(personalausweis\\p{L}*|ausweiskopie|reisepasskopie)'),
      // SCHUFA and date of birth are normal in an application; only sending them by mail early counts.
      ...near('(schufa\\p{L}*|geburtsdatum|date of birth)', '(per (e-)?mail|schick\\p{L}*|send\\p{L}*)'),
      re('(copy|scan|photo|picture) of (your )?(id|passport|identity card|id card)'),
      re('(passport|id card) (copy|scan)'),
    ],
  },
  {
    id: 'money_transfer', weight: 3, sources: ['S1', 'S3', 'S4', 'S11'],
    de: { label: 'Western Union, MoneyGram, Skrill, Paysafe, Bargeld per Post', why: 'Bargeldtransfer-Dienste, E-Geld-Konten wie Skrill und Bargeld im Umschlag sind kaum zurückholbar. Kleinanzeigen und WG-Gesucht raten ausdrücklich davon ab.' },
    en: { label: 'Western Union, MoneyGram, Skrill, Paysafe, cash by post', why: 'Cash transfer services, e-money accounts such as Skrill and cash in an envelope can hardly be recovered. Kleinanzeigen and WG-Gesucht explicitly warn against them.' },
    tr: { label: 'Western Union, MoneyGram, Skrill, Paysafe, postayla nakit', why: 'Nakit transfer servisleri, Skrill gibi e-para hesapları ve zarf içinde nakit neredeyse hiç geri alınamaz. Kleinanzeigen ve WG-Gesucht bunlara karşı açıkça uyarıyor.' },
    patterns: [re('(western[\\s-]?union|money[\\s-]?gram|ria money|skrill|paysafe\\p{L}*|bargeld (im|in einem) (brief)?umschlag|cash (in an|by) (envelope|post|mail))')],
  },
  {
    id: 'giftcard_crypto', weight: 3, sources: ['S3', 'S8', 'S9'],
    de: { label: 'Gutscheinkarten oder Krypto als Zahlung', why: 'Zahlung per Gutscheinkarte (Amazon, Apple, Google Play, Steam) oder Kryptowährung ist ein starkes Betrugszeichen: Das Geld ist sofort weg.' },
    en: { label: 'Gift cards or crypto as payment', why: 'Paying with gift cards (Amazon, Apple, Google Play, Steam) or cryptocurrency is a strong scam sign: the money is gone instantly.' },
    tr: { label: 'Ödeme olarak hediye kartı veya kripto', why: 'Hediye kartıyla (Amazon, Apple, Google Play, Steam) ya da kripto parayla ödeme güçlü bir dolandırıcılık işaretidir: Para anında gider.' },
    // A shop voucher or a chat about Bitcoin is harmless; the nouns count only next to paying/sending money.
    patterns: [
      re('(guthaben(karte|kauf|code)\\p{L}*|wallet[- ]adresse|wallet address)'),
      re('((amazon|apple|itunes|google play|steam)[- ]?(karte|card|code|guthaben))'),
      ...near('(gutschein\\p{L}*|geschenkkarte\\p{L}*|gift ?cards?|voucher|bitcoin|btc\\b|krypto\\p{L}*|crypto\\p{L}*|usdt|tether|ethereum)', `(${PAY}|${MONEY})`),
    ],
  },
  {
    id: 'paypal_friends', weight: 3, sources: ['S3', 'S4'],
    de: { label: 'PayPal „Freunde & Familie“', why: 'Bei „Freunde & Familie“ gibt es keinen Käuferschutz. Kleinanzeigen rät: bei PayPal immer „Waren und Dienstleistungen“.' },
    en: { label: 'PayPal “Friends & Family”', why: '“Friends & Family” has no buyer protection. Kleinanzeigen advises always using “Goods and Services”.' },
    tr: { label: 'PayPal „Freunde & Familie“ (arkadaş ve aile)', why: '„Freunde & Familie“ seçeneğinde alıcı koruması yoktur. Kleinanzeigen, PayPal’da her zaman „Waren und Dienstleistungen“ (mal ve hizmet) seçeneğini kullanmanı öneriyor.' },
    patterns: [
      re('(\\bf\\s?&\\s?f\\b|paypal privat|privat(e)? (paypal|zahlung))'),
      // "wie Freunde und Familie in der WG" is not a payment; needs PayPal or paying nearby.
      ...near('(freunde?\\s*(und|&|\\+)\\s*familie|friends?\\s*(and|&|\\+|n)\\s*family)', `(paypal|${PAY})`, 40),
    ],
  },
  {
    id: 'fake_payment_link', weight: 3, sources: ['S3', 'S4', 'S8'],
    de: { label: 'Zahlungs-Link, QR-Code oder Kartendaten', why: 'Gefälschte „Sicher bezahlen“-Seiten, QR-Codes oder Bitten um Kartendaten/TAN, um angeblich Geld zu „empfangen“. Zum Empfangen brauchst du nie Kartendaten. Bezahlvorgänge nur in der App/auf der Website selbst.' },
    en: { label: 'Payment link, QR code or card details', why: 'Fake “Sicher bezahlen” pages, QR codes or requests for card details/TAN to “receive” money. You never need card details to receive money. Only pay inside the official app/site.' },
    tr: { label: 'Ödeme bağlantısı, QR kodu veya kart bilgisi', why: 'Sahte „Sicher bezahlen“ sayfaları, QR kodları ya da parayı „almak“ için kart bilgisi/TAN isteyen mesajlar. Para almak için asla kart bilgisi gerekmez. Ödemeyi yalnızca uygulamanın ya da sitenin kendisinde yap.' },
    patterns: [
      re('(sicher bezahlen|sicher-bezahlen|safe pay\\p{L}*|secure payment)[^\\n]{0,80}(https?://|www\\.|link|klick|click|bestätig|confirm)'),
      re(`(link|klick\\p{L}*|click)${G}{0,60}(zahlung|geld|betrag|payment|money)${G}{0,40}(erhalten|empfangen|bestätigen|freigeben|receive|confirm|release)`),
      re(`(zahlung|geld|betrag|payment|money)${G}{0,40}(erhalten|empfangen|bestätigen|freigeben|receive|confirm|release)${G}{0,40}(link|klick|click)`),
      // A QR code for a parcel station or ticket is harmless; only one tied to money counts.
      ...near('(qr[- ]?code)', `(${PAY}|${MONEY}|erhalten|empfangen|receive)`),
      re('(kartendaten|kreditkarten(nummer|daten)|kartennummer|cvc|cvv|prüfnummer|\\btan\\b|card (number|details)|credit card details)'),
    ],
  },
  {
    id: 'lookalike_domain', weight: 3, sources: ['S2', 'S4'],
    de: { label: 'Link imitiert eine Plattform', why: 'Die Adresse enthält den Namen einer Plattform, gehört aber nicht zu ihr. Solche Seiten fragen Login- oder Bankdaten ab.' },
    en: { label: 'Link imitates a platform', why: 'The address contains a platform name but does not belong to it. Such pages phish for login or bank details.' },
    tr: { label: 'Bağlantı bir platformu taklit ediyor', why: 'Adreste bir platformun adı geçiyor ama adres o platforma ait değil. Bu tür sayfalar giriş veya banka bilgilerini çalmaya çalışır.' },
    find(text) {
      const out = [];
      for (const m of text.matchAll(/(?<![\p{L}\p{N}.-])(?:https?:\/\/)?(?:www\.)?((?:[\p{L}\p{N}-]+\.)+\p{L}{2,})(?:\/\S*)?/giu)) {
        const host = m[1].toLowerCase();
        if (!BRAND.test(host) && !idnLookalike(host)) continue;
        if (OFFICIAL_HOSTS.some((h) => host === h || host.endsWith('.' + h)) || AIRBNB_HOST.test(host)) continue;
        out.push({ start: m.index, end: m.index + m[0].length });
      }
      return out;
    },
  },
  {
    id: 'off_platform', weight: 2, sources: ['S1', 'S8'],
    de: { label: 'Wechsel zu WhatsApp, Telegram oder E-Mail', why: 'Betrüger ziehen das Gespräch aus der Plattform heraus, wo Sicherheitsfilter und Meldefunktion nicht mehr greifen.' },
    en: { label: 'Moving to WhatsApp, Telegram or email', why: 'Scammers pull the chat off the platform, where its safety filters and report button no longer apply.' },
    tr: { label: 'WhatsApp, Telegram veya e-postaya geçiş', why: 'Dolandırıcılar sohbeti platformdan çıkarır; orada güvenlik filtreleri ve bildirme düğmesi artık işe yaramaz.' },
    patterns: [
      re('(whats\\s?app|telegram|signal-?nummer|signal number|viber|wickr)'),
      re(`(kontaktieren sie mich|schreib(en sie)? mir|melde dich|contact me|email me|write (to )?me|add me)${G}{0,40}(\\s(unter|per|an|auf|at|on|via)\\s|@)`),
      re(`(e-?mail|mail)${G}{0,25}(adresse|address)${G}{0,30}(schicken|senden|geben|provide|send|give)`),
    ],
  },
  {
    id: 'agency_freemail', weight: 1, sources: ['S11'],
    de: { label: '„Agentur“ mit Gratis-E-Mail-Adresse', why: 'Die Adresse klingt nach Agentur oder Vermietungsfirma, liegt aber bei einem kostenlosen Anbieter. Ohne weitere überprüfbare Kontaktdaten (Website, Impressum, Telefon) ist das ein Warnzeichen.' },
    en: { label: '“Agency” with a free email address', why: 'The address sounds like an agency or rental company but sits at a free mail provider. Without other verifiable contact details (website, legal notice, phone) that is a warning sign.' },
    tr: { label: 'Ücretsiz e-posta adresli „ajans“', why: 'Adres bir ajans ya da kiralama şirketi gibi görünüyor ama ücretsiz bir e-posta sağlayıcısında. Doğrulanabilir başka iletişim bilgisi (web sitesi, Impressum, telefon) yoksa bu bir uyarı işaretidir.' },
    // A private landlord with a Gmail address is normal; only an agency-like name at a free provider counts.
    patterns: [re('[\\p{L}\\d._%+-]*(rental|rent|agency|agentur|immobilien|immo|makler|housing|apartments?|wohnung\\p{L}*|property|properties|estate|realty|hausverwaltung|vermietung|booking)[\\p{L}\\d._%+-]*@(gmail|googlemail|outlook|hotmail|live|yahoo|gmx|web|aol|icloud|proton|protonmail|mail)\\.[a-z.]{2,6}')],
  },
  {
    id: 'pressure', weight: 1, sources: ['S2', 'S4', 'S5', 'S8'],
    de: { label: 'Zeitdruck', why: 'Druck („heute noch“, „viele Interessenten“, „wer zuerst zahlt“) soll verhindern, dass du in Ruhe prüfst.' },
    en: { label: 'Time pressure', why: 'Pressure (“today only”, “many people interested”, “first to pay gets it”) is meant to stop you from checking calmly.' },
    tr: { label: 'Zaman baskısı', why: '„Bugün ödeme yap“, „çok ilgilenen var“, „önce ödeyen alır“ gibi baskılar, sakin sakin kontrol etmeni engellemek içindir.' },
    patterns: [
      re('(heute noch|bis heute abend|innerhalb von (24|48) stunden|so schnell wie möglich|schnellstmöglich|sofort (überweisen|zahlen|bezahlen|reservieren)|umgehend|dringend|viele (andere )?interessenten|wer zuerst (zahlt|überweist))'),
      re('(as soon as possible|asap|urgent\\p{L}*|immediately|within (24|48) hours|today only|first come|many (other )?(people|applicants|interested)|someone else will)'),
    ],
  },
  {
    id: 'foreign_iban', weight: 2, sources: ['S2', 'S7'],
    de: { label: 'Ausländisches Konto', why: 'Die IBAN beginnt nicht mit DE. Bei einer Wohnung in Deutschland ist ein Auslandskonto ein Warnzeichen (Ländercode prüfen).' },
    en: { label: 'Foreign bank account', why: 'The IBAN does not start with DE. For a flat in Germany, a foreign account is a warning sign (check the country code).' },
    tr: { label: 'Yabancı banka hesabı', why: 'IBAN DE ile başlamıyor. Almanya’daki bir daire için yurt dışı hesap bir uyarı işaretidir (ülke kodunu kontrol et).' },
    find(text) {
      const out = [];
      for (const m of text.matchAll(/\b([A-Z]{2})\d{2}(?:[ ]?[A-Z0-9]{4}){2,7}(?:[ ]?[A-Z0-9]{1,3})?\b/gu)) {
        if (m[1] !== 'DE') out.push({ start: m.index, end: m.index + m[0].length });
      }
      for (const m of text.matchAll(re('(ausländisch\\p{L}* (konto|bank)|konto (in|im) (ausland|england|spanien|frankreich|litauen|polen)|foreign (bank )?account|account (in|abroad) )'))) {
        out.push({ start: m.index, end: m.index + m[0].length });
      }
      return out;
    },
  },
  {
    id: 'too_cheap', weight: 1, sources: ['S2', 'S5', 'S7'],
    de: { label: 'Preis wirkt sehr niedrig', why: 'Unter ca. 8 €/m² warm ist in deutschen Uni-Städten selten. Mit dem örtlichen Mietspiegel und ähnlichen Inseraten vergleichen.' },
    en: { label: 'Price looks very low', why: 'Below about €8/m² including utilities is rare in German university cities. Compare with the local rent index (Mietspiegel) and similar ads.' },
    tr: { label: 'Fiyat çok düşük görünüyor', why: 'Alman üniversite şehirlerinde sıcak (Nebenkosten dahil) metrekare başına yaklaşık 8 €’nun altı nadirdir. Yerel kira endeksiyle (Mietspiegel) ve benzer ilanlarla karşılaştır.' },
    notes: {
      kalt: {
        de: 'Hier steht nur die Kaltmiete; verglichen wurde mit ca. 6 €/m² kalt, Nebenkosten kommen noch dazu.',
        en: 'Only the cold rent (Kaltmiete) is given; it was compared with about €6/m² cold, utilities come on top.',
        tr: 'Burada yalnız Kaltmiete (soğuk kira) var; yaklaşık 6 €/m² soğuk kira ile karşılaştırıldı, Nebenkosten (yan giderler) ayrıca eklenir.',
      },
    },
    find(text) {
      // shortcut: one flat threshold for all cities (8 €/m² warm, 6 €/m² kalt = warm minus typical utilities); upgrade to a per-city Mietspiegel table if users ask for it.
      const price = [];
      for (const m of text.matchAll(/(?<![\d.,])(\d{1,3}(?:\.\d{3})*|\d{2,4})(?:,\d{2})?\s?(?:€|eur\b|euro)/giu)) {
        const v = +m[1].replace(/\./g, '');
        const before = text.slice(Math.max(price.at(-1)?.end ?? 0, m.index - 20), m.index);
        // Deposit, utilities and parking are not the rent; prices above 10 000 are purchase prices.
        if (v < 100 || v > 10000 || /(kaution|nebenkosten|\bnk\b|stellplatz|garage)/iu.test(before)) continue;
        price.push({ v, m, end: m.index + m[0].length });
      }
      const sqm = [...text.matchAll(/(\d{2,3})(?:[.,]\d+)?\s?(?:m²|m2|qm|sqm|quadratmeter)/giu)].map((m) => ({ v: +m[1], m })).find((s) => s.v >= 15);
      if (!price.length || !sqm) return [];
      const nearest = (kw) => {
        let best = null, bd = 21;
        for (const k of text.matchAll(kw)) for (const p of price) {
          const d = p.m.index >= k.index ? p.m.index - (k.index + k[0].length) : k.index - p.end;
          if (d >= 0 && d < bd) { best = p; bd = d; }
        }
        return best;
      };
      let rent = nearest(/(warm\p{L}*|gesamtmiete|inkl\p{L}*|including utilities)/giu), kalt = false;
      if (!rent) { rent = nearest(/kalt\p{L}*/giu); kalt = !!rent; }
      rent ??= price[0];
      if (rent.v / sqm.v >= (kalt ? 6 : 8)) return [];
      const out = [rent.m, sqm.m].map((m) => ({ start: m.index, end: m.index + m[0].length }));
      if (kalt) out.note = 'kalt';
      return out;
    },
  },
  {
    id: 'holiday_story', weight: 1, sources: ['S1', 'S6', 'S11'],
    de: { label: 'Typische Geschichte oder Ferien-Ausstattung', why: 'Geerbte Wohnung, Umzug ins Ausland, ein krankes Familienmitglied, oder Ausstattung wie Handtücher und Föhn (typisch für kopierte Ferienwohnungen) kommen in Betrugsinseraten oft vor.' },
    en: { label: 'Typical story or holiday-flat features', why: 'An inherited flat, a move abroad, a sick relative, or items like towels and a hairdryer (typical of copied holiday rentals) often appear in scam ads.' },
    tr: { label: 'Tipik hikâye veya tatil evi donanımı', why: 'Miras kalan daire, yurt dışına taşınma, hasta bir aile üyesi ya da havlu, saç kurutma makinesi gibi eşyalar (kopyalanmış tatil evi ilanlarının işareti) dolandırıcı ilanlarda sık görülür.' },
    patterns: [
      re('(geerbt|inherited|meine (verstorbene|tochter)|mein(en)? sohn|my (late|daughter|son)|missionar|missionary|ölplattform|oil rig)'),
      re('(handtücher|bettwäsche inklusive|föhn|haartrockner|towels|hair ?dryer)'),
      re(`(tochter|sohn|mutter|vater|ehefrau|ehemann|daughter|son|mother|father|wife|husband)${G}{0,30}(krank|im krankenhaus|operiert|operation|\\b(sick|ill)\\b|in (the )?hospital|surgery)`),
    ],
  },
  {
    id: 'shipping_trap', weight: 2, sources: ['S3'],
    de: { label: 'Transport- oder Speditionskosten vorstrecken', why: 'Als Verkäufer sollst du eine „Spedition“ oder einen Kurier vorab bezahlen, das Geld werde erstattet. Es wird nie erstattet.' },
    en: { label: 'Advance shipping or courier costs', why: 'As a seller you are asked to pay a “shipping company” or courier first and get reimbursed. You never are.' },
    tr: { label: 'Nakliye veya kurye masrafını öne ödeme', why: 'Satıcı olarak bir „nakliye şirketine“ ya da kuryeye önce senin ödeme yapman ve paranın sonra iade edilmesi isteniyor. İade asla gelmez.' },
    patterns: [
      re('(spedition|transportkosten|versandkosten (vorstrecken|auslegen|übernehmen)|kurier (bezahlen|vorab))'),
      re('(shipping (company|agent|cost)|courier (fee|company)|pay (for )?the (shipping|courier))'),
    ],
  },
];

// Overlapping matches of one rule become one range, so the text shows one mark and one reference number.
function merge(ms) {
  const out = [];
  for (const m of [...ms].sort((x, y) => x.start - y.start)) {
    const last = out[out.length - 1];
    if (last && m.start <= last.end) last.end = Math.max(last.end, m.end);
    else out.push({ ...m });
  }
  return out;
}

export const THRESHOLDS = { medium: 3, high: 6 };

export function analyze(text) {
  const nfc = String(text ?? '').normalize('NFC');
  // Rules are German/English only; a Turkish text with no hits gets "not supported" instead of a reassuring "none".
  const turkish = (nfc.match(/[ğĞşŞıİ]/g) || []).length >= 2;
  const src = normalise(nfc).slice(0, 20000);
  const sents = sentenceRanges(src);
  const hits = [];
  for (const rule of RULES) {
    const matches = rule.find ? rule.find(src) : regexHits(rule, src, sents);
    if (matches.length) hits.push({ rule, matches: merge(matches), ...(matches.note && { note: matches.note }) });
  }
  const score = hits.reduce((s, h) => s + h.rule.weight, 0);
  const level = score >= THRESHOLDS.high ? 'high' : score >= THRESHOLDS.medium ? 'medium' : score > 0 ? 'low' : turkish ? 'unsupported' : 'none';
  const sentences = sents.map((s) => ({
    ...s,
    ruleIds: hits.filter((h) => h.matches.some((m) => m.start < s.end && m.end > s.start)).map((h) => h.rule.id),
  }));
  return { text: src, score, level, hits, sentences };
}
