// SYNTHETIC test messages written for this project. All names, numbers, IBANs and links are invented
// (IBANs are the standard documentation examples). No real people's data.
// scam: true = should be flagged (score >= medium threshold).
// expect = level band: scam samples must reach at least this level, legit samples must stay at or below it.
// hard: true = added after tuning and never tuned for; reported, not asserted (honest error estimate).

export const SAMPLES = [
  // ---------- added 2026-11-30 from a helpdesk list of real cases (S11); texts invented ----------
  { scam: true, expect: 'medium', text: 'Bitte senden Sie die Kaution per Skrill, das ist am schnellsten. Den Vertrag bekommen Sie danach.' },
  { scam: true, expect: 'medium', text: 'For the booking please write to rentalagency.example.only@gmail.com. My daughter is sick and in hospital, so I cannot show you the room.' },
  { scam: false, expect: 'none', text: 'Bei Fragen erreichen Sie mich unter max.mustermann.example.only@gmail.com oder telefonisch. Besichtigung am Donnerstag um 17 Uhr vor Ort.' },
  { scam: false, expect: 'low', text: 'Meine Tochter ist leider krank, können wir die Besichtigung auf Freitag verschieben? Den Mietvertrag bringe ich mit.' },
  // ---------- scam, rental (DE) ----------
  { scam: true, expect: 'high', text: 'Hallo, danke für Ihr Interesse an der Wohnung. Ich bin derzeit beruflich in London und kann Ihnen die Wohnung leider nicht zeigen. Wenn Sie die Kaution von 900 € vorab überweisen, schicke ich Ihnen den Schlüssel per DHL.' },
  { scam: true, expect: 'high', text: 'Die Wohnung habe ich von meiner Mutter geerbt. Ich lebe jetzt im Ausland. Die Übergabe läuft über Airbnb, dort ist Ihre Zahlung sicher. Bitte schicken Sie mir eine Kopie Ihres Personalausweises.' },
  { scam: true, expect: 'medium', text: 'Schöne 2-Zimmer-Wohnung, 65 m², warm 390 €. Handtücher und Föhn vorhanden. Für Details kontaktieren Sie mich unter WhatsApp +44 7700 900123.' },
  { scam: true, expect: 'medium', text: 'Um auf die Besichtigungsliste zu kommen, ist eine Besichtigungsgebühr von 50 € zu überweisen. Es gibt viele Interessenten, bitte heute noch.' },
  { scam: true, expect: 'high', text: 'Bitte überweisen Sie die erste Miete und Kaution auf mein Konto GB33 BUKB 2020 1555 5555 55. Sobald die Zahlung eingegangen ist, sendet die Agentur Ihnen den Schlüssel.' },
  { scam: true, expect: 'high', text: 'Die Besichtigung ist nicht möglich, weil ich in Spanien arbeite. Zahlung bitte per Western Union, dann bekommen Sie die Schlüssel mit der Post.' },
  { scam: true, expect: 'medium', text: 'Liebe Interessentin, ich bin Engländer und wohne nicht mehr in Deutschland. Die Kaution wird über einen Treuhandservice abgewickelt. Senden Sie mir Ihre E-Mail-Adresse, dann schicke ich den Link.' },
  { scam: true, expect: 'high', text: 'Zimmer 18 m² für 150 € warm in Karlsruhe-Mitte. Ich bin im Ausland, die Schlüssel kommen per Kurier nach Eingang der Kaution.' },
  // ---------- scam, rental (EN) ----------
  { scam: true, expect: 'high', text: 'Hello, I am currently working in Dubai so I cannot show you the apartment. Please send the deposit in advance and I will ship the keys to you via DHL.' },
  { scam: true, expect: 'high', text: 'The flat is still available. We do the payment through Airbnb so you are protected. Add me up on Telegram for details. Many other applicants, so please hurry.' },
  { scam: true, expect: 'medium', text: 'To reserve the room you need to pay a reservation fee of 200 euros. I will need a copy of your passport first.' },
  // ---------- scam, marketplace (DE/EN) ----------
  { scam: true, expect: 'high', text: 'Hallo, ich nehme das Fahrrad. Ich habe über Sicher bezahlen schon bezahlt, bitte bestätigen Sie hier: https://kleinanzeigen-sicherbezahlen.info/confirm' },
  { scam: true, expect: 'medium', text: 'Ich kaufe Ihr Handy. Bitte scannen Sie den QR-Code, um die Zahlung zu erhalten, und geben Sie dort Ihre Kartendaten ein.' },
  { scam: true, expect: 'medium', text: 'Können Sie das über PayPal Freunde und Familie machen? Dann spare ich die Gebühr. Ich sende dann sofort.' },
  { scam: true, expect: 'high', text: 'Hi, can you send it via PayPal friends and family? Or I can pay with an Amazon gift card.' },
  { scam: true, expect: 'medium', text: 'Ich bin im Ausland, eine Spedition holt die Ware ab. Bitte zahlen Sie die Transportkosten von 120 € vorab, ich erstatte alles mit dem Kaufpreis.' },
  { scam: true, expect: 'high', text: 'Payment only in Bitcoin or USDT to my wallet address. Click the link to confirm you received the payment: http://paypal-secure-release.com/x' },
  { scam: true, expect: 'high', text: 'Ich habe das Geld bereits reserviert. Klicken Sie auf den Link, um die Zahlung zu empfangen: www.ebay-kleinanzeigen-zahlung.de/ok' },

  // ---------- legit, rental ----------
  { scam: false, expect: 'none', text: 'Hallo! Wir sind eine 3er-WG in der Oststadt und suchen ab sofort eine neue Mitbewohnerin. Das Zimmer hat 16 m² und kostet 480 € warm. Besichtigung am Samstag um 14 Uhr, komm gerne vorbei!' },
  { scam: false, expect: 'none', text: 'Die Wohnung ist 58 m², Kaltmiete 690 €, Nebenkosten 180 €. Die Kaution beträgt drei Kaltmieten und ist nach Unterzeichnung des Mietvertrags fällig. Besichtigungstermine bitte über das Portal anfragen.' },
  { scam: false, expect: 'none', text: 'Hi, thanks for your message! The room is 14 sqm, 520 € including utilities. You can visit on Tuesday at 6 pm, the address is in the ad. Please bring your proof of income to the viewing.' },
  { scam: false, expect: 'none', text: 'Zur Besichtigung bitte Personalausweis und Einkommensnachweise mitbringen. Den Mietvertrag unterschreiben wir dann gemeinsam vor Ort.' },
  { scam: false, expect: 'none', text: 'Ich vermiete meine Wohnung zur Zwischenmiete von März bis August, möbliert, 42 m², 750 € warm. Schlüsselübergabe persönlich am Einzugstag.' },
  { scam: false, expect: 'none', text: 'Hallo Jana, danke für deine Nachricht. Magst du am Donnerstag zum WG-Casting kommen? Wir kochen zusammen und lernen uns kennen.' },
  { scam: false, expect: 'none', text: 'Die Hausverwaltung schickt Ihnen nach der Besichtigung den Mietvertrag per Post. Die erste Miete überweisen Sie nach Vertragsbeginn auf das Konto DE89 3704 0044 0532 0130 00.' },
  { scam: false, expect: 'none', text: 'We are a friendly international flatshare near campus. Room is 18 m², 495 € warm. Viewings this weekend, just reply here with a few lines about yourself.' },
  { scam: false, expect: 'none', text: 'Vorab ein paar Infos zu uns: Wir studieren beide Maschinenbau, sind eher ruhig und kochen gerne. Das Zimmer ist 20 m² groß und kostet 530 € warm.' },
  // ---------- legit, marketplace ----------
  { scam: false, expect: 'none', text: 'Hallo, ist der Schreibtisch noch da? Ich könnte ihn morgen um 18 Uhr abholen und bar bezahlen.' },
  { scam: false, expect: 'none', text: 'Gerne per PayPal Waren und Dienstleistungen, die Gebühr übernehme ich. Versand mit DHL versichert.' },
  { scam: false, expect: 'none', text: 'Ich zahle gern über Sicher bezahlen direkt in der Kleinanzeigen-App. Ist der Preis noch verhandelbar?' },
  { scam: false, expect: 'none', text: 'Hi, is the bike still available? I can come by on Friday, have a look and pay in cash if it is fine.' },
  { scam: false, expect: 'none', text: 'Abholung in Durlach, nur Barzahlung bei Abholung. Funktioniert einwandfrei, Rechnung liegt bei.' },
  { scam: false, expect: 'none', text: 'Danke für den Kauf! Hier die Sendungsnummer von Hermes, das Paket sollte Mittwoch ankommen. Viele Grüße' },
  { scam: false, expect: 'none', text: 'Klar, schreib mir einfach hier im Chat, wann du Zeit hast. Wir können uns auch am Bahnhof treffen.' },

  // ---------- hard cases, added AFTER tuning and deliberately not tuned for (honest error estimate) ----------
  { scam: true, hard: true, expect: 'medium', text: 'Glückwunsch, Sie haben die Wohnung! Im Anhang finden Sie den Mietvertrag. Bitte unterschreiben und die erste Monatsmiete überweisen, dann ist alles fix.' },
  { scam: false, hard: true, expect: 'low', text: 'Ich bin ab Oktober für ein Auslandssemester im Ausland, deshalb Zwischenmiete. Besichtigung mit meiner Mitbewohnerin am Montag, Schlüssel bekommst du von ihr.' },
  { scam: true, hard: true, expect: 'medium', text: 'Hey, cool that you like the room! Could you send me your email so I can share more photos and the contract? I am not in town right now.' },

  // ---------- hard cases from the 2026-11-20 code review, added after the review fixes and measured once (not tuned) ----------
  { scam: false, hard: true, expect: 'low', text: 'Die Miete ist monatlich im Voraus, spätestens am dritten Werktag, auf das Konto DE89 3704 0044 0532 0130 00 zu zahlen. Die Schlüssel werden bei Übergabe ausgehändigt.' },
  { scam: false, hard: true, expect: 'low', text: 'Vielen Dank für Ihr Interesse. Es gibt viele Interessenten. Bitte bringen Sie Ihren Personalausweis und eine SCHUFA-Auskunft mit.' },
  { scam: false, hard: true, expect: 'low', text: 'Vorab benötigen wir die Mieterselbstauskunft und Gehaltsnachweise. Die Kaution von 2.070 € ist nach Unterzeichnung des Mietvertrags fällig.' },
  { scam: false, hard: true, expect: 'low', text: 'Ich bin beruflich in München und kann am Samstag leider nicht vor Ort sein. Meine Mitbewohnerin zeigt dir das Zimmer.' },
  { scam: false, hard: true, expect: 'low', text: 'Exposé: https://www.immoscout24.de/expose/123 – 3 Zimmer, 85 m², 1.150 € warm.' },
  { scam: false, hard: true, expect: 'low', text: 'Die Schlüssel erhalten Sie bei Einzug in unserer Agentur in der Kaiserstraße 12.' },
  { scam: true, hard: true, expect: 'high', text: 'I can’t show you the flat, I’m working in Dubai at the moment. Please send the deposit of 1.200 € in advance.' },
  { scam: true, hard: true, expect: 'medium', text: 'Bitte überweisen Sie die Kaution von 1.500 € vorab, danach schicke ich Ihnen den Schlüssel per Einschreiben.' },
  { scam: true, hard: true, expect: 'medium', text: 'Zahlung bitte per West\u200Bern Union, den Schlüssel schicke ich per DHL.' },
  { scam: false, hard: true, expect: 'none', text: 'Zahlung gern über https://paypal.me/example-payee-only mit Waren und Dienstleistungen, Abholung in Durlach.' },
];
