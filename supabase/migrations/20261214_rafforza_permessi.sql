-- ultimo accesso: niente security definer, ogni admin aggiorna solo la propria data
create or replace function public.segna_accesso() returns void
language sql security invoker set search_path = ''
as $$ update public.admins set ultimo_accesso = now() where user_id = (select auth.uid()) $$;
grant update (ultimo_accesso) on public.admins to authenticated;
create policy "admin aggiorna il proprio accesso" on public.admins
  for update to authenticated
  using (user_id = (select auth.uid()) and attivo)
  with check (user_id = (select auth.uid()) and attivo);

-- visite e giudizi: i visitatori non possono scegliere data o id
revoke insert on public.visite from anon, authenticated;
grant insert (sessione, tour_slug, vista, tappa, durata_sec, scroll_pct, dispositivo) on public.visite to anon, authenticated;
revoke insert on public.gradimento from anon, authenticated;
grant insert (sessione, tour_slug, lingua, voto, consiglia, tappa_preferita, commento) on public.gradimento to anon, authenticated;
