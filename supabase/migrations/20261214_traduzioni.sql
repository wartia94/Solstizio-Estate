-- Più lingue: lingue aggiuntive per tour e traduzioni dei testi
alter table public.tours
  add column lingue_extra text[] not null default '{}' check (array_length(lingue_extra,1) is null or array_length(lingue_extra,1) <= 6),
  add column traduzioni jsonb not null default '{}' check (jsonb_typeof(traduzioni) = 'object');
alter table public.tappe
  add column traduzioni jsonb not null default '{}' check (jsonb_typeof(traduzioni) = 'object');
comment on column public.tours.traduzioni is 'Es. {"en":{"titolo":"...","intro":"..."}}';
comment on column public.tappe.traduzioni is 'Es. {"en":{"titolo":"...","sala":"...","descrizione":"...","curiosita":"...","credito_nota":"..."}}';
