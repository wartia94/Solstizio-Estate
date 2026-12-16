-- Quattro sezioni in testa alla pagina del tour, in cui raggruppare le tappe,
-- e una citazione (testimonianza, diario, lettera) per ogni tappa.
alter table public.tours
  add column sezioni jsonb not null default '[
    {"titolo":"Le trincee","descrizione":"La prima linea scavata nella terra del Montello.","disegno":"trincea"},
    {"titolo":"Bunker e postazioni","descrizione":"Cemento, feritoie e nidi di mitragliatrice.","disegno":"bunker"},
    {"titolo":"Le gallerie","descrizione":"Ricoveri e camminamenti sotto la collina.","disegno":"galleria"},
    {"titolo":"Il Piave","descrizione":"Il fiume dove si decise la battaglia.","disegno":"fiume"}]'::jsonb,
  add constraint tours_sezioni_forma check (jsonb_typeof(sezioni) = 'array' and jsonb_array_length(sezioni) <= 4),
  add constraint tours_sezioni_size check (pg_column_size(sezioni) <= 20000);
alter table public.tappe
  add column sezione smallint,
  add column citazione text,
  add column citazione_autore text,
  add constraint tappe_sezione_valida check (sezione is null or sezione between 1 and 4),
  add constraint tappe_citazione_len check (citazione is null or char_length(citazione) <= 3000),
  add constraint tappe_citazione_autore_len check (citazione_autore is null or char_length(citazione_autore) <= 300);
