# Op Niveau · overkoepelende site (op-niveau.nl)

Statische site voor het merk Op Niveau: alle zes apps, uitleg, prijzen met rekenhulp, aanmelden en inloggen.

- **Live (3-12-2026):** vindbaar in Google via `robots.txt` en `sitemap.xml`. Beheer, account en 404 blijven `noindex`.
- Inloggen en Aanmelden gaan voorlopig naar het bestaande ouderportaal op `taalenrekenenopniveau.nl/account.html`
  (de server accepteert alleen dat adres). Verhuizen naar op-niveau.nl kan later: dan `TOEGESTANE_ORIGINS` uitbreiden.
- Prijzen in `js/tarieven.js` zijn een kopie om te tonen; de server rekent zelf (RekenenopNiveau `platform/supabase/functions/_shared/regels.js`). Topo: prijs volgt.
- Huisstijl v1 in `huisstijl/` (kopie uit het huisstijlpakket).
- Publiceren: deze map als root van een GitHub Pages-repo met `CNAME` `op-niveau.nl`.
- Veelgestelde vragen staan twee keer in `index.html`: als `<details>` en als FAQPage-gegevens voor Google (JSON-LD in de kop). Pas een antwoord op beide plekken aan.
