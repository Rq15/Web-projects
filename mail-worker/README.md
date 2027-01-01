# vitakt-mail

Verschickt die Anfragen aus dem Kontaktformular der VITAKT-Seite als E-Mail.

- Läuft als eigener Cloudflare Worker (`vitakt-mail`), wird aus diesem Ordner gebaut.
- Versand über Cloudflare Email Sending, Absender-Domain `vitakt.riadsweb.de`.
- Absender und Empfänger stehen in `wrangler.jsonc`. Der Empfänger muss in Cloudflare
  als Zieladresse bestätigt sein.
- Nicht öffentlich erreichbar. Die Seite ruft ihn intern über das Service Binding `MAIL`
  auf (Pages-Projekt `vitakt`, Settings > Bindings), siehe `functions/api/anfrage.js`.
