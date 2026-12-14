-- Limiti di buon senso sui contenuti: un errore di battitura o un incolla sbagliato non può
-- rompere la pagina pubblica (titoli vuoti, testi enormi, durate assurde, lingue non valide).
alter table public.tours
  add constraint tours_slug_len check (char_length(slug) between 1 and 80),
  add constraint tours_titolo_len check (char_length(btrim(titolo)) between 1 and 200),
  add constraint tours_museo_len check (char_length(museo) <= 200),
  add constraint tours_intro_len check (intro is null or char_length(intro) <= 5000),
  add constraint tours_lingue_valide check (array_to_string(lingue_extra, ',') ~ '^([a-z]{2}(,[a-z]{2})*)?$'),
  add constraint tours_traduzioni_size check (pg_column_size(traduzioni) <= 200000);
alter table public.tappe
  add constraint tappe_titolo_len check (char_length(btrim(titolo)) between 1 and 200),
  add constraint tappe_sala_len check (sala is null or char_length(sala) <= 200),
  add constraint tappe_descrizione_len check (descrizione is null or char_length(descrizione) <= 20000),
  add constraint tappe_curiosita_len check (curiosita is null or char_length(curiosita) <= 5000),
  add constraint tappe_durata_max check (durata_min is null or durata_min <= 600),
  add constraint tappe_colori_max check (colori is null or cardinality(colori) <= 6),
  add constraint tappe_traduzioni_size check (pg_column_size(traduzioni) <= 200000);
