-- Questionario di gradimento anonimo a fine tour
create table public.gradimento (
  id bigint generated always as identity primary key,
  sessione uuid not null,
  tour_slug text not null check (char_length(tour_slug) <= 80),
  lingua text check (lingua ~ '^[a-z]{2}$'),
  voto int not null check (voto between 1 and 5),
  consiglia boolean,
  tappa_preferita int check (tappa_preferita between 1 and 500),
  commento text check (char_length(commento) <= 1000),
  creato_il timestamptz not null default now(),
  unique (sessione, tour_slug)
);
create index gradimento_creato_idx on public.gradimento(creato_il);
alter table public.gradimento enable row level security;
create policy "chiunque lascia un giudizio" on public.gradimento for insert to anon, authenticated with check (true);
create policy "solo admin leggono i giudizi" on public.gradimento for select to authenticated using ((select private.is_admin()));
create policy "solo admin eliminano i giudizi" on public.gradimento for delete to authenticated using ((select private.is_admin()));
grant insert on public.gradimento to anon, authenticated;
grant select, delete on public.gradimento to authenticated;

create or replace function public.statistiche_gradimento(giorni int default 30) returns json
language plpgsql stable security invoker set search_path = ''
as $$
declare r json; da timestamptz := now() - make_interval(days => greatest(1, least(giorni, 366)));
begin
  if not private.is_admin() then raise exception 'solo admin'; end if;
  with g as (select * from public.gradimento where creato_il >= da)
  select json_build_object(
    'risposte', (select count(*) from g),
    'voto_medio', (select coalesce(round(avg(voto)::numeric,1),0) from g),
    'consiglia_pct', (select coalesce(round(100.0 * count(*) filter (where consiglia) / nullif(count(*) filter (where consiglia is not null),0)),0) from g),
    'per_voto', (select json_object_agg(v, (select count(*) from g where voto = v)) from generate_series(1,5) v),
    'preferite', (select coalesce(json_agg(p order by p.n desc),'[]') from (
        select tour_slug tour, tappa_preferita tappa, count(*) n from g where tappa_preferita is not null group by 1,2) p),
    'commenti', (select coalesce(json_agg(c),'[]') from (
        select id, voto, lingua, commento, creato_il from g where commento is not null and commento <> '' order by creato_il desc limit 30) c)
  ) into r;
  return r;
end $$;
revoke execute on function public.statistiche_gradimento(int) from public, anon;
grant execute on function public.statistiche_gradimento(int) to authenticated;
