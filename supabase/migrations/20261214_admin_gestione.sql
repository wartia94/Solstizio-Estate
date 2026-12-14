-- Account admin per la gestione dei contenuti
create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
create policy "ogni utente vede solo se stesso" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));
grant select on public.admins to authenticated;

create schema if not exists private;
grant usage on schema private to authenticated;
create or replace function private.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;
revoke execute on function private.is_admin() from public, anon;
grant execute on function private.is_admin() to authenticated;

create policy "admin gestisce i tour" on public.tours
  for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin gestisce le tappe" on public.tappe
  for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
grant insert, update, delete on public.tours, public.tappe to authenticated;

alter table public.tappe drop constraint tappe_tour_id_ordine_key;
alter table public.tappe add constraint tappe_tour_id_ordine_key unique (tour_id, ordine) deferrable initially deferred;

create or replace function public.scambia_tappe(a uuid, b uuid) returns void
language plpgsql security invoker set search_path = ''
as $$
declare oa int; ob int;
begin
  if not private.is_admin() then raise exception 'solo admin'; end if;
  select ordine into oa from public.tappe where id = a;
  select ordine into ob from public.tappe where id = b;
  update public.tappe set ordine = ob where id = a;
  update public.tappe set ordine = oa where id = b;
end $$;
revoke execute on function public.scambia_tappe(uuid, uuid) from public, anon;
grant execute on function public.scambia_tappe(uuid, uuid) to authenticated;

create policy "admin carica foto" on storage.objects
  for insert to authenticated with check (bucket_id = 'tour-immagini' and (select private.is_admin()));
create policy "admin modifica foto" on storage.objects
  for update to authenticated using (bucket_id = 'tour-immagini' and (select private.is_admin()));
create policy "admin elimina foto" on storage.objects
  for delete to authenticated using (bucket_id = 'tour-immagini' and (select private.is_admin()));
create policy "admin elenca foto" on storage.objects
  for select to authenticated using (bucket_id = 'tour-immagini' and (select private.is_admin()));
