# Quellen / Sources

Alle Regeln in `engine.js` verweisen auf eine dieser IDs. Gelesen am **2026-11-20**.
Zitate unter 15 Wörtern. **Pass 1** (2026-11-20): Zitate über ein Abruf-Werkzeug extrahiert, S7 aus dem PDF-Text.
**Pass 2 (raw text, 2026-11-20):** jede Seite roh per `curl` geladen (HTML-Tags entfernt, `html.unescape`, Leerraum normalisiert; S7 PDF per macOS PDFKit-Textextraktion) und jedes Zitat wörtlich gesucht. Ergebnis: S1–S8 wörtlich gefunden; das S9-Zitat stammte aus einem Suchauszug und wurde durch die wörtliche Seitenfassung ersetzt (Seitentext beginnt dort mit dem Tippfehler „ie Betrüger“, daher ohne „Die“ zitiert). Keine Regel hat ihre einzige Quelle verloren. Typografische Anführungszeichen wurden beim Abgleich vereinheitlicht.

| ID | Herausgeber / Seite | URL | Stand (laut Seite) | Zitat (< 15 Wörter) | Pass 2 (raw text) |
|---|---|---|---|---|---|
| S1 | WG-Gesucht: Tipps für eine sichere Zimmersuche | https://www.wg-gesucht.de/artikel/tipps-fuer-eine-sichere-zimmersuche-so-haben-unserioese-anbieterinnen-keine-chance | kein Datum | „Wenn du die Kaution vorab überweist, will er die Wohnung für dich reservieren“ | wörtlich gefunden (HTML) |
| S2 | Verbraucherzentrale NRW: Fake-Wohnungen im Internet | https://www.verbraucherzentrale.nrw/wissen/vertraege-reklamation/abzocke/fakewohnungen-im-internet-so-erkennen-sie-falsche-immobilienanzeigen-27576 | 07.08.2026 | „Gehen Sie bei der Wohnungssuche unter keinen Umständen in Vorkasse“ | wörtlich gefunden (HTML) |
| S3 | Verbraucherzentrale: Betrug mit Kleinanzeigen – diese Maschen sollten Sie kennen | https://www.verbraucherzentrale.de/wissen/digitale-welt/onlinehandel/betrug-mit-kleinanzeigen-diese-maschen-sollten-sie-kennen-110389 | 23.09.2025 | „Diese Option bietet keinen Käuferschutz.“ (PayPal Freunde & Familie) | wörtlich gefunden (HTML) |
| S4 | Kleinanzeigen: Sicherheitshinweise | https://themen.kleinanzeigen.de/sicherheitshinweise/ | kein Datum (© 2005–2026) | „Zahle niemals per Western Union, PaySafe, MoneyGram oder Bargeld im Briefumschlag.“ | wörtlich gefunden (HTML) |
| S5 | Polizeiliche Kriminalprävention (polizei-beratung.de): Vorkassebetrug | https://www.polizei-beratung.de/themen-und-tipps/sicher-handeln/onlinebetrug-maschen/vorkassebetrug/ | kein Datum | „Seriöse Makler oder Vermieter tun dies niemals.“ (Besichtigungsgebühren) | wörtlich gefunden (HTML) |
| S6 | polizei-beratung.de: Scamming | https://www.polizei-beratung.de/themen-und-tipps/betrug/scamming/ | kein Datum | „die Schlüssel über den Paketdienst DHL oder eine Agentur geschickt werden“ | wörtlich gefunden (HTML) |
| S7 | LKA Baden-Württemberg, Infoblatt „Betrug bei der Wohnungssuche“ (verteilt vom KIT International Students Office) | https://www.intl.kit.edu/download/INFOBLATT_Betrug%20bei%20der%20Wohnungssuche.pdf | Juli 2024 | „Leisten Sie niemals Vorauszahlungen!“ | wörtlich gefunden (PDF-Text) |
| S8 | BSI für Bürger: Onlinebetrug erkennen | https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Wie-geht-Internet/Onlinebetrug-erkennen/online-betrug-erkennen_node.html | kein Datum | „Ungewöhnliche Zahlungsmethoden, wie bspw. Guthabenkauf, sollten Sie nie wählen.“ | wörtlich gefunden (HTML) |
| S9 | polizei-beratung.de: Gewinnspiel- und Lotterie-Betrug (Gutscheinkarten / Krypto als Zahlungsweg) | https://www.polizei-beratung.de/themen-und-tipps/sicher-handeln/onlinebetrug-maschen/gewinnspiel-lotterie-betrug/ | kein Datum | „Betrüger verlangen die Zahlung oft per Gutscheinkarten oder in Kryptowährungen.“ | wörtlich gefunden (HTML; Quelle ersetzt: vorher Suchauszug) |
| S10 | Onlinewachen der Länderpolizeien (Portal, Hrsg. Innenministerium Saarland) | https://www.onlinewache.polizei.de/ | — | Portal leitet zur Onlinewache des eigenen Bundeslands | kein Zitat, nur Link (nicht geprüft) |
| S11 | KIT, Fakultät für Bauingenieur-, Geo- und Umweltwissenschaften (BGU): International Student Helpdesk, Abschnitt „Accommodation“, Liste „Beware of scams: Red flags to watch out for“ | https://www.bgu.kit.edu/english/helpdesk.php#Anker6 (Kurzlink https://s.kit.edu/bgu-helpdesk) | kein Datum; gelesen 2026-11-30 | „Never send money via PayPal Friends & Family, Skrill, cryptocurrency, MoneyGram“ | wörtlich gefunden (gerenderter Seitentext im Browser, 2026-11-30); auch „generic addresses“ und „My daughter is sick“ stehen dort. Vom Betreiber erlaubt und Link von ihm genannt. |

## Muster → Quellen

| Muster | Quellen |
|---|---|
| Geld (Kaution, Miete, Reservierung) vor der Besichtigung | S1, S2, S5, S7 |
| Vermieter „im Ausland“, keine Besichtigung möglich | S1, S5, S6, S7 |
| Schlüssel per Post / DHL / Kurier / Agentur | S5, S6, S7 |
| Airbnb / Booking als „Treuhand“ für Langzeitmiete oder Schlüsselübergabe | S2 |
| Gebühr für Besichtigung oder Besichtigungsliste | S2, S5, S7 |
| Ausweiskopie, SCHUFA, Geburtsdatum früh verlangt | S1, S2, S7 |
| Western Union, MoneyGram, Paysafe, Bargeld im Umschlag; Skrill laut S11 | S1, S3, S4, S11 |
| Gutscheinkarten, Guthabenkauf, Krypto | S3, S8, S9 |
| PayPal „Freunde & Familie“ | S3, S4 |
| Gefälschter „Sicher bezahlen“-Link, QR-Code, Kartendaten / TAN eingeben | S3, S4, S8 |
| Link-Domain imitiert eine Plattform | S2, S4 |
| Wechsel zu WhatsApp / Telegram / privater E-Mail | S1, S8 |
| Zeitdruck | S2, S4, S5, S8 |
| Ausländische IBAN, wo man keine erwartet | S2, S7 |
| Preis deutlich unter Mietspiegel | S2, S5, S7 |
| Ferienwohnungs-Ausstattung (Handtücher, Föhn) im Inserat | S1 |
| Story: geerbt, ins Ausland gezogen (Nationalitäten bewusst nicht als Merkmal); krankes Familienmitglied laut S11 | S6, S11 |
| Agentur-artige Adresse bei einem Gratis-Mailanbieter, ohne weitere überprüfbare Kontaktdaten | S11 |
| Adresse in Karten-App prüfen, Live-Videobesichtigung, Mietvertrag vergleichen (Rat, nicht automatisch) | S11 |
| Transportkosten-/Spedition-Falle (Verkäufer soll vorstrecken) | S3 |
| Kopierte Fotos → Rückwärts-Bildersuche (Rat, nicht automatisch) | S1, S2 |

## Nicht genutzt / geprüft
- **BaFin:** keine BaFin-Warnung zu Kleinanzeigen-Zahlungen gefunden; BaFin warnt zu „Treuhandservice“-Jobangeboten (Geldwäsche-Jobs). Nicht Teil dieses Werkzeugs.
- **Studierendenwerk Karlsruhe:** keine eigene Warnseite gefunden. KIT International verteilt S7 (deutsch) und eine englische Fassung: https://www.intl.kit.edu/img/Betrug%20bei%20Wohnungssuche%20_%20englisch.pdf (nicht gelesen).
- **EVZ Mietbetrug** (https://www.evz.de/themen/einkaufen-digitales/betrugsmaschen/mietbetrug/): Abruf lief in Timeout, daher nicht als Regelquelle verwendet.
- **WG-Gesucht /info/sicherheit:** nur Übersicht, keine konkreten Muster.

## Kill-Check (2026-11-20): gibt es schon ein kostenloses „Einfügen und prüfen“-Werkzeug auf Deutsch?

| Kandidat | Was es ist | Gleichwertig? |
|---|---|---|
| Bitdefender Scamio (https://www.bitdefender.com/de-de/consumer/scamio) | Kostenloser KI-Chatbot, Text/Bild/Link einfügen. Allgemein, nicht auf Mietbetrug/Kleinanzeigen zugeschnitten; Text geht an Bitdefender-Server; keine Quellenangabe pro Hinweis. Deutsche Unterstützung nicht bestätigt. | **Teilweise.** Nächster Konkurrent. |
| Malwarebytes Scam Guard | In Premium-App; kostenlos nicht bestätigt. | Nein |
| github.com/embrilliant/scam-checker | „Rental scam checker“, englisch, 0 Sterne, keine Länderangabe. | Nein |
| flatcheck.smartergerman.com | Adress-/Foto-Abgleich mit Portalen; leitet am 2026-11-20 auf die Startseite um (offline). | Nein |
| Verbraucherzentrale Fakeshop-Finder (fakeshop-finder.de) | Prüft **Shop-URLs**, nicht Nachrichten/Inserate. | Nein (andere Aufgabe) |
| Verbraucherzentrale Phishing-Radar | Liste aktueller Phishing-Mails; kein Prüfwerkzeug für eigenen Text. | Nein |
| EVZ / Verbraucherzentrale Beratung | Menschliche Beratung per Formular. | Nein (langsam, aber gut als Verweis) |

**Ergebnis: nicht gekillt.** Lücke: deutsch-/englischsprachig, spezifisch für Mietbetrug + Kleinanzeigen-Zahlungsmaschen,
läuft komplett lokal (kein Text verlässt den Browser), jeder Hinweis mit amtlicher Quelle.
Risiko: Scamio und allgemeine Chatbots (ChatGPT etc.) decken den Bedarf „gut genug“ für viele Nutzer.
