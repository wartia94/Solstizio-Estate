-- Tour guidati: schema iniziale
create table public.tours (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  museo text not null,
  titolo text not null,
  intro text,
  lingua text not null default 'it',
  pubblicato boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.tappe (
  id uuid primary key default gen_random_uuid(),
  tour_id uuid not null references public.tours(id) on delete cascade,
  ordine int not null,
  titolo text not null,
  sala text,
  durata_min int check (durata_min >= 0),
  descrizione text,
  curiosita text,
  immagine_path text,            -- percorso nel bucket "tour-immagini"
  disegno text check (disegno in ('quadro','vaso','statua')),
  colori text[],
  -- credito e diritti dell'immagine
  credito_tipo text,             -- es. "Foto da libro", "Foto del museo"
  credito_autore text,
  credito_opera text,
  credito_editore text,
  credito_anno text,
  credito_pagina text,
  credito_licenza text,          -- es. "Pubblico dominio", "CC BY 4.0", "Citazione (art. 70 L. 633/1941)", "Autorizzazione dell'editore"
  credito_nota text,
  unique (tour_id, ordine)
);
create index tappe_tour_idx on public.tappe(tour_id, ordine);

alter table public.tours enable row level security;
alter table public.tappe enable row level security;

-- Chiunque può leggere i tour pubblicati; la scrittura resta al pannello Supabase (service role)
create policy "tour pubblicati leggibili" on public.tours
  for select to anon, authenticated using (pubblicato);
create policy "tappe dei tour pubblicati leggibili" on public.tappe
  for select to anon, authenticated
  using (exists (select 1 from public.tours t where t.id = tour_id and t.pubblicato));

grant select on public.tours, public.tappe to anon, authenticated;

-- Bucket pubblico per le foto delle tappe
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('tour-immagini', 'tour-immagini', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
