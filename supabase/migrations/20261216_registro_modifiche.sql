-- Registro di chi modifica cosa: ogni inserimento, modifica o cancellazione di tour, tappe e admin
-- viene annotato con autore, ora e campi cambiati. Nessuno può scriverci o cancellarlo dall'esterno;
-- solo gli admin possono leggerlo.
create table public.registro (
  id bigint generated always as identity primary key,
  quando timestamptz not null default now(),
  chi uuid,
  email text,
  tabella text not null,
  azione text not null,
  riga text,
  titolo text,
  campi text[]
);
create index registro_quando_idx on public.registro (quando desc);
alter table public.registro enable row level security;
revoke all on public.registro from anon, authenticated;
grant select on public.registro to authenticated;
create policy "solo admin leggono il registro" on public.registro
  for select to authenticated using ((select private.is_admin()));

create or replace function private.annota_modifica() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  n jsonb := case when tg_op = 'DELETE' then null else to_jsonb(new) end;
  o jsonb := case when tg_op = 'INSERT' then null else to_jsonb(old) end;
  r jsonb := coalesce(n, o);
  diff text[];
begin
  if tg_op = 'UPDATE' then
    select array_agg(k order by k) into diff from jsonb_object_keys(n) k
      where n -> k is distinct from o -> k and k not in ('ultimo_accesso', 'updated_at');
    if diff is null then return null; end if;  -- solo l'ora dell'ultimo accesso: non serve annotarlo
  end if;
  insert into public.registro (chi, email, tabella, azione, riga, titolo, campi)
  values (auth.uid(), auth.jwt() ->> 'email', tg_table_name, lower(tg_op),
          coalesce(r ->> 'id', r ->> 'user_id'), left(coalesce(r ->> 'titolo', r ->> 'email'), 200), diff);
  -- tiene il registro snello: via le voci più vecchie di due anni
  delete from public.registro where quando < now() - interval '2 years';
  return null;
end $$;
revoke execute on function private.annota_modifica() from public, anon, authenticated;

create trigger registro_tours after insert or update or delete on public.tours
  for each row execute function private.annota_modifica();
create trigger registro_tappe after insert or update or delete on public.tappe
  for each row execute function private.annota_modifica();
create trigger registro_admins after insert or update or delete on public.admins
  for each row execute function private.annota_modifica();
