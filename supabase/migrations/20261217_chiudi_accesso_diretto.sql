-- Testi e foto si leggono solo passando dal sito (Cloudflare, con la chiave segreta):
-- i visitatori non possono più interrogare il database o l'archivio foto direttamente.
drop policy if exists "tour pubblicati leggibili" on public.tours;
drop policy if exists "tappe dei tour pubblicati leggibili" on public.tappe;
revoke select on public.tours, public.tappe from anon;
update storage.buckets set public = false where id = 'tour-immagini';
