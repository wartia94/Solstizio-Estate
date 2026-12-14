-- Limita gli invii di statistiche: max 300 righe per sessione all'ora, il resto viene scartato
create or replace function private.limita_visite() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if (select count(*) from public.visite where sessione = new.sessione and creato_il > now() - interval '1 hour') >= 300 then
    return null;
  end if;
  return new;
end $$;
revoke execute on function private.limita_visite() from public, anon, authenticated;
create trigger visite_limite before insert on public.visite
  for each row execute function private.limita_visite();
