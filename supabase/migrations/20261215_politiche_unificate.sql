-- Una sola regola per ruolo e azione (consiglio delle prestazioni di Supabase): stesso comportamento, meno controlli
drop policy if exists "admin gestisce i tour" on public.tours;
drop policy if exists "tour pubblicati leggibili" on public.tours;
create policy "tour pubblicati leggibili" on public.tours for select to anon using (pubblicato);
create policy "tour leggibili (pubblicati, o tutti per gli admin)" on public.tours for select to authenticated
  using (pubblicato or (select private.is_admin()));
create policy "admin crea tour" on public.tours for insert to authenticated with check ((select private.is_admin()));
create policy "admin modifica tour" on public.tours for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin elimina tour" on public.tours for delete to authenticated using ((select private.is_admin()));

drop policy if exists "admin gestisce le tappe" on public.tappe;
drop policy if exists "tappe dei tour pubblicati leggibili" on public.tappe;
create policy "tappe dei tour pubblicati leggibili" on public.tappe for select to anon
  using (exists (select 1 from public.tours t where t.id = tappe.tour_id and t.pubblicato));
create policy "tappe leggibili (pubblicate, o tutte per gli admin)" on public.tappe for select to authenticated
  using ((select private.is_admin()) or exists (select 1 from public.tours t where t.id = tappe.tour_id and t.pubblicato));
create policy "admin crea tappe" on public.tappe for insert to authenticated with check ((select private.is_admin()));
create policy "admin modifica tappe" on public.tappe for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin elimina tappe" on public.tappe for delete to authenticated using ((select private.is_admin()));

drop policy if exists "admin vedono gli admin" on public.admins;
drop policy if exists "ogni utente vede solo se stesso" on public.admins;
create policy "ognuno vede se stesso, gli admin vedono tutti" on public.admins for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));
