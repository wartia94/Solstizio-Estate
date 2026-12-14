# Battaglia del Solstizio · Tour guidato

Webapp mobile per visite guidate: elenco di tappe numerate, scheda per ogni tappa con immagine,
descrizione, curiosità e credito dell'immagine (fonte e licenza), navigazione avanti/indietro e progresso.

- `docs/` – sito statico pubblicato con Cloudflare Pages (output directory `docs`, nessuna build): `index.html` + `config.js`
- `supabase/migrations/` – tabelle `tours` e `tappe`, regole RLS, bucket `tour-immagini`
- `supabase/seed.sql` – tour di esempio (contenuti inventati)

## Gestione dei contenuti (admin)
Apri `/admin.html` sul sito ed entra con un account admin. Da lì crei tour, aggiungi e riordini le tappe,
carichi le foto e compili fonte e licenza di ogni immagine. I visitatori restano sempre in sola lettura.

### Aggiungere un admin
1. Supabase → Authentication → Users → **Add user** → *Create new user*: email e password, spunta *Auto Confirm User*.
2. Supabase → SQL Editor, esegui (cambiando l'email):
   ```sql
   insert into public.admins (user_id, email)
   select id, email from auth.users where email = 'nome@esempio.it';
   ```
Per togliere un admin: `delete from public.admins where email = 'nome@esempio.it';`

Campi utili della tabella `admins`: `nome`, `attivo` (metti `false` per sospendere un admin senza cancellarlo),
`ultimo_accesso` (aggiornato a ogni login), `note`.

## QR code
`/qr.html`: un QR per l'inizio del tour e uno per ogni tappa, pronti da stampare (2 o 3 per riga, oppure 1 per pagina).
Il link di ogni tappa usa il suo codice interno, quindi resta valido anche se cambi ordine o titolo.

## Protezione del login (Cloudflare Turnstile)
1. Cloudflare → Turnstile → Add widget: nome a piacere, hostname del sito (es. `solstizio-estate.<account>.workers.dev`), modalità *Managed*.
2. Copia la **Site Key** in `docs/config.js` → `turnstileSiteKey`.
3. Supabase → Authentication → Attack Protection → *Enable Captcha protection* → provider Turnstile, incolla la **Secret Key**.
Fai i passi 2 e 3 insieme: se il captcha è attivo su Supabase ma manca la chiave nel sito, il login non funziona.

## Statistiche
`/statistiche.html` (solo admin): visite, pagine viste, durata media, tempo totale, completamento del tour,
tempo medio e scorrimento per tappa, dispositivi. I dati sono anonimi: nessun cookie, un id casuale per scheda del browser.

Consigliato: Authentication → Sign In / Providers → disattiva *Allow new users to sign up*, così gli account li crei solo tu.

## Modificare i contenuti dal pannello Supabase (alternativa)
1. Supabase → Table editor → `tours`: un tour per riga, `pubblicato = true` per renderlo visibile.
2. `tappe`: una riga per tappa, `ordine` decide la sequenza. La descrizione va a capo per paragrafi.
3. Foto: caricale in Storage → `tour-immagini` e scrivi il percorso in `immagine_path`.
4. Per ogni foto compila i campi `credito_*` (autore, opera, editore, anno, pagina, licenza, nota).

Link diretto a un tour: `/?tour=slug`. Link diretto a una tappa: `/?tour=slug#t3-titolo-tappa`.
