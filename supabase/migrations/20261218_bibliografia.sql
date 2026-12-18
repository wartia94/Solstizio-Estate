-- Bibliografia del tour: una voce per elemento, scritta dagli admin; il sito aggiunge in automatico le fonti delle tappe.
alter table public.tours
  add column bibliografia text[] not null default '{}',
  add constraint tours_bibliografia_max check (cardinality(bibliografia) <= 300 and pg_column_size(bibliografia) <= 100000);
create or replace function public.tour_pubblico(p_slug text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('museo', t.museo, 'titolo', t.titolo, 'intro', t.intro, 'lingua', t.lingua,
    'lingue_extra', t.lingue_extra, 'traduzioni', t.traduzioni, 'sezioni', t.sezioni, 'bibliografia', t.bibliografia,
    'tappe', coalesce((select jsonb_agg(to_jsonb(s) - 'created_at' - 'updated_at' order by s.ordine)
                       from public.tappe s where s.tour_id = t.id), '[]'::jsonb))
  from public.tours t where t.slug = p_slug and t.pubblicato
$$;
revoke execute on function public.tour_pubblico(text) from public, anon, authenticated;
grant execute on function public.tour_pubblico(text) to service_role;
