-- Privilegi minimi: si toglie tutto e si concede solo ciò che serve (RLS resta come seconda barriera)
revoke all on public.tours, public.tappe, public.admins, public.visite, public.gradimento from anon, authenticated;
grant select on public.tours, public.tappe to anon, authenticated;
grant insert, update, delete on public.tours, public.tappe to authenticated;
grant select on public.admins to authenticated;
grant update (ultimo_accesso) on public.admins to authenticated;
grant insert (sessione, tour_slug, vista, tappa, durata_sec, scroll_pct, dispositivo) on public.visite to anon, authenticated;
grant select on public.visite to authenticated;
grant insert (sessione, tour_slug, lingua, voto, consiglia, tappa_preferita, commento) on public.gradimento to anon, authenticated;
grant select, delete on public.gradimento to authenticated;

-- Anti-spam anche con codici di sessione sempre nuovi
create or replace function private.limita_visite() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if (select count(*) from public.visite where sessione = new.sessione and creato_il > now() - interval '1 hour') >= 300
     or (select count(*) from public.visite where creato_il > now() - interval '1 minute') >= 1500 then
    return null;
  end if;
  return new;
end $$;
create or replace function private.limita_gradimento() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if (select count(*) from public.gradimento where creato_il > now() - interval '1 minute') >= 30 then
    return null;
  end if;
  return new;
end $$;
revoke execute on function private.limita_gradimento() from public, anon, authenticated;
create trigger gradimento_limite before insert on public.gradimento
  for each row execute function private.limita_gradimento();
