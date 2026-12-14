-- Profili admin
alter table public.admins
  add column nome text,
  add column attivo boolean not null default true,
  add column ultimo_accesso timestamptz,
  add column note text;

create or replace function private.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = (select auth.uid()) and attivo) $$;

create or replace function public.segna_accesso() returns void
language sql security definer set search_path = ''
as $$ update public.admins set ultimo_accesso = now() where user_id = (select auth.uid()) and attivo $$;
revoke execute on function public.segna_accesso() from public, anon;
grant execute on function public.segna_accesso() to authenticated;

create policy "admin vedono gli admin" on public.admins
  for select to authenticated using ((select private.is_admin()));

-- Visite anonime: nessun dato personale, nessun cookie
create table public.visite (
  id bigint generated always as identity primary key,
  sessione uuid not null,
  tour_slug text not null check (char_length(tour_slug) <= 80),
  vista text not null check (vista in ('elenco','tappa','fine')),
  tappa int check (tappa between 1 and 500),
  durata_sec int not null check (durata_sec between 0 and 7200),
  scroll_pct int not null default 0 check (scroll_pct between 0 and 100),
  dispositivo text check (dispositivo in ('mobile','tablet','desktop')),
  creato_il timestamptz not null default now()
);
create index visite_creato_idx on public.visite(creato_il);
create index visite_sessione_idx on public.visite(sessione);
alter table public.visite enable row level security;
create policy "chiunque registra una visita" on public.visite
  for insert to anon, authenticated with check (true);
create policy "solo admin leggono le visite" on public.visite
  for select to authenticated using ((select private.is_admin()));
grant insert on public.visite to anon, authenticated;
grant select on public.visite to authenticated;

-- Statistiche aggregate (solo admin)
create or replace function public.statistiche(giorni int default 30) returns json
language plpgsql stable security invoker set search_path = ''
as $$
declare r json; da timestamptz := now() - make_interval(days => greatest(1, least(giorni, 366)));
begin
  if not private.is_admin() then raise exception 'solo admin'; end if;
  with v as (select * from public.visite where creato_il >= da),
  s as (select sessione, min(creato_il) inizio, sum(durata_sec) dur, count(*) pagine,
               bool_or(vista = 'fine') finito, max(tour_slug) tour from v group by sessione)
  select json_build_object(
    'sessioni', (select count(*) from s),
    'pagine', (select count(*) from v),
    'tempo_totale_sec', (select coalesce(sum(dur),0) from s),
    'durata_media_sec', (select coalesce(round(avg(dur)),0) from s),
    'pagine_per_sessione', (select coalesce(round(avg(pagine)::numeric,1),0) from s),
    'completamento_pct', (select coalesce(round(100.0 * count(*) filter (where finito) / nullif(count(*),0)),0) from s),
    'per_giorno', (select coalesce(json_agg(g order by g.giorno),'[]') from (
        select (inizio at time zone 'Europe/Rome')::date giorno, count(*) sessioni, sum(dur) tempo_sec from s group by 1) g),
    'per_tappa', (select coalesce(json_agg(t order by t.tour, t.tappa),'[]') from (
        select tour_slug tour, tappa, count(*) viste, round(avg(durata_sec)) tempo_medio_sec, round(avg(scroll_pct)) scroll_medio
        from v where vista = 'tappa' group by tour_slug, tappa) t),
    'dispositivi', (select coalesce(json_object_agg(coalesce(d,'altro'), n),'{}') from (
        select dispositivo d, count(distinct sessione) n from v group by dispositivo) x)
  ) into r;
  return r;
end $$;
revoke execute on function public.statistiche(int) from public, anon;
grant execute on function public.statistiche(int) to authenticated;
