# Solstizio-Estate · Tour guidato del museo

Webapp mobile per visite guidate: elenco di tappe numerate, scheda per ogni tappa con immagine,
descrizione, curiosità e credito dell'immagine (fonte e licenza), navigazione avanti/indietro e progresso.

- `docs/` – sito statico pubblicato con Cloudflare Pages (output directory `docs`, nessuna build): `index.html` + `config.js`
- `supabase/migrations/` – tabelle `tours` e `tappe`, regole RLS, bucket `tour-immagini`
- `supabase/seed.sql` – tour di esempio (contenuti inventati)

## Aggiungere o modificare contenuti
1. Supabase → Table editor → `tours`: un tour per riga, `pubblicato = true` per renderlo visibile.
2. `tappe`: una riga per tappa, `ordine` decide la sequenza. La descrizione va a capo per paragrafi.
3. Foto: caricale in Storage → `tour-immagini` e scrivi il percorso in `immagine_path`.
4. Per ogni foto compila i campi `credito_*` (autore, opera, editore, anno, pagina, licenza, nota).

Link diretto a un tour: `/?tour=slug`. Link diretto a una tappa: `/?tour=slug#t3-titolo-tappa`.
