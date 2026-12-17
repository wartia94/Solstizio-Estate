# Battaglia del Solstizio · Tour guidato

Sito pubblicato: https://tourbattagliadelsolstizio.com/ · QR: https://tourbattagliadelsolstizio.com/qr
(l'indirizzo precedente https://solstizio-estate.turni-reparto.workers.dev/ resta attivo per i QR già stampati)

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
1. Cloudflare → Turnstile → Add widget: nome a piacere, hostname del sito (`tourbattagliadelsolstizio.com` e `solstizio-estate.turni-reparto.workers.dev`), modalità *Managed*.
2. Copia la **Site Key** in `docs/config.js` → `turnstileSiteKey`.
3. Supabase → Authentication → Attack Protection → *Enable Captcha protection* → provider Turnstile, incolla la **Secret Key**.
Fai i passi 2 e 3 insieme: se il captcha è attivo su Supabase ma manca la chiave nel sito, il login non funziona.

## Lingue
Nella gestione, "Lingue aggiuntive" del tour (es. `en, de`) apre i campi di traduzione per tour e tappe.
Il sito sceglie la lingua del telefono se disponibile, altrimenti l'italiano; il visitatore la cambia dal menu in alto.
Pulsanti e messaggi del sito sono già tradotti in italiano, inglese, tedesco e francese (`docs/app.js`, oggetto `L`).
Link diretto a una lingua: `?tour=slug&lang=en`.

## App installabile
Il sito si può installare sul telefono (Android: pulsante "Installa l'app"; iPhone: Condividi → Aggiungi alla schermata Home).
L'icona in `docs/icons/` è provvisoria: sostituisci i PNG (192, 512, 180 e 32 px) quando arriva il logo, e aggiorna i colori in `manifest.webmanifest`.

## Questionario di gradimento
A fine tour il visitatore può dare un voto da 1 a 5, dire se consiglierebbe la visita, scegliere la tappa preferita e lasciare un commento.
Le risposte sono anonime (tabella `gradimento`, una per visita) e il riepilogo è nella pagina statistiche.

## Offline
`docs/sw.js` salva il sito, i testi del tour e le foto alla prima visita: il tour resta consultabile senza connessione.
Dopo una modifica importante al codice, aumenta la versione `V` in `sw.js`.

## Sicurezza
`docs/_headers` imposta la Content Security Policy: il sito esegue solo codice proprio e delle librerie su cdn.jsdelivr.net
(controllate con impronta SRI) e di Cloudflare Turnstile. Se aggiungi un servizio esterno, va aggiunto lì.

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

## Scudo e difesa di rete

- **Cloudflare (sempre attivo, gratis):** protezione DDoS automatica su tutto il sito. Le pagine pubbliche e i file sono serviti direttamente da Cloudflare, senza consumare quote.
- **Worker di difesa (`src/worker.js`):** gira solo per le pagine riservate (admin, statistiche, QR) e per gli indirizzi che non esistono. Accetta solo GET/HEAD, risponde subito 404 agli scanner (`.env`, `.git`, `wp-login.php`, `.php`…), limita le richieste per IP (60/min sulle pagine riservate, 120/min sugli indirizzi inesistenti, 10/min per gli scanner) e marca le pagine riservate come non indicizzabili e non memorizzabili.
- **Supabase:** visite e questionario hanno limiti per IP (1500 visite/ora, 40 risposte/ora per IP, larghi per i gruppi su rete condivisa) oltre ai limiti globali. L'IP non viene salvato: solo un'impronta cifrata con segreto e data, cancellata dopo 24 ore.
- **Con un dominio proprio** (consigliato): attivare in Cloudflare Bot Fight Mode, le regole gestite del WAF, una regola di rate limiting e, in caso di attacco, la modalità "Under Attack". Su un indirizzo `workers.dev` queste impostazioni non sono disponibili.

## Accesso ai contenuti (dal 17/12/2026)
- Testi del tour: `/api/tour?tour=<slug>` ed elenco `/api/tours`, serviti dal Worker con la chiave segreta `SUPABASE_SECRET_KEY` (Secret in Cloudflare, Impostazioni > Variabili e segreti).
- Foto: `/img/<percorso>`, solo se la tappa è pubblicata; archivio `tour-immagini` privato, niente foto dentro altri siti.
- Controllo: `/api/stato` risponde `chiave-segreta` quando tutto è a posto.
- Il ruolo `anon` non legge più `tours` e `tappe`; può solo inviare visite e questionari.
