// SYNTHETIC test messages written for this project. All names, numbers, IBANs and links are invented
// (IBANs are the standard documentation examples). No real people's data.
// scam: true = should be flagged (score >= medium threshold).

export const SAMPLES = [
  // ---------- scam, rental (DE) ----------
  { scam: true, text: 'Hallo, danke für Ihr Interesse an der Wohnung. Ich bin derzeit beruflich in London und kann Ihnen die Wohnung leider nicht zeigen. Wenn Sie die Kaution von 900 € vorab überweisen, schicke ich Ihnen den Schlüssel per DHL.' },
  { scam: true, text: 'Die Wohnung habe ich von meiner Mutter geerbt. Ich lebe jetzt im Ausland. Die Übergabe läuft über Airbnb, dort ist Ihre Zahlung sicher. Bitte schicken Sie mir eine Kopie Ihres Personalausweises.' },
  { scam: true, text: 'Schöne 2-Zimmer-Wohnung, 65 m², warm 390 €. Handtücher und Föhn vorhanden. Für Details kontaktieren Sie mich unter WhatsApp +44 7700 900123.' },
  { scam: true, text: 'Um auf die Besichtigungsliste zu kommen, ist eine Besichtigungsgebühr von 50 € zu überweisen. Es gibt viele Interessenten, bitte heute noch.' },
  { scam: true, text: 'Bitte überweisen Sie die erste Miete und Kaution auf mein Konto GB33 BUKB 2020 1555 5555 55. Sobald die Zahlung eingegangen ist, sendet die Agentur Ihnen den Schlüssel.' },
  { scam: true, text: 'Die Besichtigung ist nicht möglich, weil ich in Spanien arbeite. Zahlung bitte per Western Union, dann bekommen Sie die Schlüssel mit der Post.' },
  { scam: true, text: 'Liebe Interessentin, ich bin Engländer und wohne nicht mehr in Deutschland. Die Kaution wird über einen Treuhandservice abgewickelt. Senden Sie mir Ihre E-Mail-Adresse, dann schicke ich den Link.' },
  { scam: true, text: 'Zimmer 18 m² für 150 € warm in Karlsruhe-Mitte. Ich bin im Ausland, die Schlüssel kommen per Kurier nach Eingang der Kaution.' },
  // ---------- scam, rental (EN) ----------
  { scam: true, text: 'Hello, I am currently working in Dubai so I cannot show you the apartment. Please send the deposit in advance and I will ship the keys to you via DHL.' },
  { scam: true, text: 'The flat is still available. We do the payment through Airbnb so you are protected. Add me up on Telegram for details. Many other applicants, so please hurry.' },
  { scam: true, text: 'To reserve the room you need to pay a reservation fee of 200 euros. I will need a copy of your passport first.' },
  // ---------- scam, marketplace (DE/EN) ----------
  { scam: true, text: 'Hallo, ich nehme das Fahrrad. Ich habe über Sicher bezahlen schon bezahlt, bitte bestätigen Sie hier: https://kleinanzeigen-sicherbezahlen.info/confirm' },
  { scam: true, text: 'Ich kaufe Ihr Handy. Bitte scannen Sie den QR-Code, um die Zahlung zu erhalten, und geben Sie dort Ihre Kartendaten ein.' },
  { scam: true, text: 'Können Sie das über PayPal Freunde und Familie machen? Dann spare ich die Gebühr. Ich sende dann sofort.' },
  { scam: true, text: 'Hi, can you send it via PayPal friends and family? Or I can pay with an Amazon gift card.' },
  { scam: true, text: 'Ich bin im Ausland, eine Spedition holt die Ware ab. Bitte zahlen Sie die Transportkosten von 120 € vorab, ich erstatte alles mit dem Kaufpreis.' },
  { scam: true, text: 'Payment only in Bitcoin or USDT to my wallet address. Click the link to confirm you received the payment: http://paypal-secure-release.com/x' },
  { scam: true, text: 'Ich habe das Geld bereits reserviert. Klicken Sie auf den Link, um die Zahlung zu empfangen: www.ebay-kleinanzeigen-zahlung.de/ok' },

  // ---------- legit, rental ----------
  { scam: false, text: 'Hallo! Wir sind eine 3er-WG in der Oststadt und suchen ab sofort eine neue Mitbewohnerin. Das Zimmer hat 16 m² und kostet 480 € warm. Besichtigung am Samstag um 14 Uhr, komm gerne vorbei!' },
  { scam: false, text: 'Die Wohnung ist 58 m², Kaltmiete 690 €, Nebenkosten 180 €. Die Kaution beträgt drei Kaltmieten und ist nach Unterzeichnung des Mietvertrags fällig. Besichtigungstermine bitte über das Portal anfragen.' },
  { scam: false, text: 'Hi, thanks for your message! The room is 14 sqm, 520 € including utilities. You can visit on Tuesday at 6 pm, the address is in the ad. Please bring your proof of income to the viewing.' },
  { scam: false, text: 'Zur Besichtigung bitte Personalausweis und Einkommensnachweise mitbringen. Den Mietvertrag unterschreiben wir dann gemeinsam vor Ort.' },
  { scam: false, text: 'Ich vermiete meine Wohnung zur Zwischenmiete von März bis August, möbliert, 42 m², 750 € warm. Schlüsselübergabe persönlich am Einzugstag.' },
  { scam: false, text: 'Hallo Jana, danke für deine Nachricht. Magst du am Donnerstag zum WG-Casting kommen? Wir kochen zusammen und lernen uns kennen.' },
  { scam: false, text: 'Die Hausverwaltung schickt Ihnen nach der Besichtigung den Mietvertrag per Post. Die erste Miete überweisen Sie nach Vertragsbeginn auf das Konto DE89 3704 0044 0532 0130 00.' },
  { scam: false, text: 'We are a friendly international flatshare near campus. Room is 18 m², 495 € warm. Viewings this weekend, just reply here with a few lines about yourself.' },
  { scam: false, text: 'Vorab ein paar Infos zu uns: Wir studieren beide Maschinenbau, sind eher ruhig und kochen gerne. Das Zimmer ist 20 m² groß und kostet 530 € warm.' },
  // ---------- legit, marketplace ----------
  { scam: false, text: 'Hallo, ist der Schreibtisch noch da? Ich könnte ihn morgen um 18 Uhr abholen und bar bezahlen.' },
  { scam: false, text: 'Gerne per PayPal Waren und Dienstleistungen, die Gebühr übernehme ich. Versand mit DHL versichert.' },
  { scam: false, text: 'Ich zahle gern über Sicher bezahlen direkt in der Kleinanzeigen-App. Ist der Preis noch verhandelbar?' },
  { scam: false, text: 'Hi, is the bike still available? I can come by on Friday, have a look and pay in cash if it is fine.' },
  { scam: false, text: 'Abholung in Durlach, nur Barzahlung bei Abholung. Funktioniert einwandfrei, Rechnung liegt bei.' },
  { scam: false, text: 'Danke für den Kauf! Hier die Sendungsnummer von Hermes, das Paket sollte Mittwoch ankommen. Viele Grüße' },
  { scam: false, text: 'Klar, schreib mir einfach hier im Chat, wann du Zeit hast. Wir können uns auch am Bahnhof treffen.' },

  // ---------- hard cases, added AFTER tuning and deliberately not tuned for (honest error estimate) ----------
  { scam: true, text: 'Glückwunsch, Sie haben die Wohnung! Im Anhang finden Sie den Mietvertrag. Bitte unterschreiben und die erste Monatsmiete überweisen, dann ist alles fix.' },
  { scam: false, text: 'Ich bin ab Oktober für ein Auslandssemester im Ausland, deshalb Zwischenmiete. Besichtigung mit meiner Mitbewohnerin am Montag, Schlüssel bekommst du von ihr.' },
  { scam: true, text: 'Hey, cool that you like the room! Could you send me your email so I can share more photos and the contract? I am not in town right now.' },
];
