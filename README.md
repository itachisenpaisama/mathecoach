# Mathe Nachhilfe Rödermark, v4

Neubau von Grund auf, Stand 2026-12-09. Dunkles modernes Anthrazit statt Schwarz Weiss. Nichts aus v2 übernommen, außer dem SHA-256 Hash der Admin PIN in admin.html.

## Design

Dunkles warmes Anthrazit. Leinwand #171512, Tinte #F5F1EA, weiche Tinte #CFC8BC, Grau #9A938A, ein warmer Akzent Orange #F97316 nur für Buttons und kleine Markierungen. Headlines in Clash Display (lokal eingebunden, fonts/ Ordner, kein Google Fonts Request), Text in System Schriften. Kleine Labels in Großbuchstaben über Abschnitten. Viel Luft, eine Idee pro Abschnitt, max. Breite 1100px. Keine Kästen, keine Trennlinien zwischen Abschnitten, keine Tabellen, keine Karten. Trennung nur durch Abstand. Bewegung nur sanftes Einblenden beim Scrollen und kurzer Hover, prefers-reduced-motion wird respektiert.

Hero: eine große Headline ohne Ortsangabe, eine Stützzeile, ein Haupt CTA, daneben ein WhatsApp Button. Kein Rechenbeispiel, keine Vertrauenszeile, kein So sieht eine Stunde aus, nirgendwo auf der Seite.

## Inhalt

Normal und seriös. ADHS kommt genau einmal vor, in der Über mich Bio, zwei Sätze. Sonst kein ADHS Wort auf der Seite, auch nicht in FAQ und nicht im Schema. Ablauf als drei Schritte nebeneinander, Preise als eine Zeile (30 Euro pro 90 Minuten, Klasse 7 bis 10, Oberstufe und Abitur auf Anfrage), FAQ als Details, Erfolgsguide als kostenloser Download, Kontaktformular, Impressum, Datenschutz, SEO (LocalBusiness und FAQPage Schema, sitemap, robots).

Keine kostenlose Probestunde. Das Angebot ist ein 15 Minuten Kennenlernen per Telefon oder Video, danach entscheidet man in Ruhe. Alle Buttons heissen Kennenlernen anfragen.

Keine Angaben zu Intelligenztests, kein EN Schalter, kein Link auf das alte Travelcalc Tool, kein Mathe Trainer Link, keine Platzhalter, keine Zeugnis PDF Links (nur Textbelege), keine Gedankenstriche und keine Bindestriche in sichtbaren Texten.

## Dateien

- index.html (Startseite, 6 Sektionen: Hero, Ablauf, Preise, Über mich, FAQ, Kontakt)
- style.css (eine CSS Datei, lokale Fonts)
- script.js (Menü, Einblenden, Formular)
- impressum.html
- datenschutz.html
- admin.html (Verwaltung, nirgends verlinkt, PIN nur als SHA-256 Hash, kein Cloud Sync, noindex)
- sitemap.xml
- robots.txt
- fonts/clash-display-500.woff2, clash-display-600.woff2, clash-display-700.woff2 (Fontshare, lokal)
- CHECKLIST.md (Prüfung, nicht für die Live Seite)

## Deployment

Inhalt des Ordners in das Zielrepo kopieren (Repo itachisenpaisama/mathecoach, Branch main mit GitHub Pages). Wichtig: Die Datei Dokumente/Nachhilfe_Erfolgsguide.pdf muss im Zielrepo unter Dokumente/Nachhilfe_Erfolgsguide.pdf liegen, sonst ist der Download tot. Die Datei liegt absichtlich nicht in diesem Ordner. Vor Livegang die echte Pages URL prüfen (Canonical, Sitemap und Schema nutzen https://itachisenpaisama.github.io/mathecoach/).

## Kontaktformular

Läuft über Mailto Fallback: Beim Abschicken öffnet sich das Mailprogramm mit einer fertigen Mail an farid231111@googlemail.com. Es wird nichts im Hintergrund versendet und nie ein Versand behauptet. Für echten Versand: Auf formspree.io ein Formular anlegen, Endpoint in script.js eintragen (FORMSPREE_URL, Stelle ist kommentiert), fetch Block einkommentieren, mailto Teil auskommentieren, Testanfrage senden.

## Admin PIN

Die neue PIN bekommt Farid separat. Sie steht in keiner Datei im Klartext, nur als SHA-256 Hash in admin.html. Zum Ändern: neue PIN wählen, SHA-256 bilden, Hash in admin.html ersetzen.

## Offen

- Es gibt keine geprüften Bewertungen mit Namen von Eltern oder Schülern im Material. Auf der Seite steht deshalb kein erfundenes Zitat. Wenn Farid 2 bis 3 echte Zitate mit Namen schickt, kommen sie als eigene Sektion dazu.
- Mensa.pdf aus dem öffentlichen Repo löschen (Ablehnungsschreiben, widerlegt die alte Behauptung).
- Zeugnisse nur nach Schwärzung verwenden (Geburtsdatum, fremde Bankdaten).
- Google Unternehmensprofil und ein Foto von Farid nach dem Livegang ergänzen.
