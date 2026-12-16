-- Funzioni usate dal sito (Cloudflare) con la chiave segreta: restituiscono solo i contenuti pubblicati.
-- Nessun visitatore può chiamarle direttamente.
create or replace function public.tour_pubblico(p_slug text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('museo', t.museo, 'titolo', t.titolo, 'intro', t.intro, 'lingua', t.lingua,
    'lingue_extra', t.lingue_extra, 'traduzioni', t.traduzioni, 'sezioni', t.sezioni,
    'tappe', coalesce((select jsonb_agg(to_jsonb(s) - 'created_at' - 'updated_at' order by s.ordine)
                       from public.tappe s where s.tour_id = t.id), '[]'::jsonb))
  from public.tours t where t.slug = p_slug and t.pubblicato
$$;
create or replace function public.tours_pubblicati() returns jsonb
language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('slug', t.slug, 'titolo', t.titolo, 'museo', t.museo,
    'tappe', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'ordine', s.ordine, 'titolo', s.titolo, 'sala', s.sala, 'sezione', s.sezione) order by s.ordine)
                       from public.tappe s where s.tour_id = t.id), '[]'::jsonb)) order by t.created_at), '[]'::jsonb)
  from public.tours t where t.pubblicato
$$;
create or replace function public.immagine_pubblica(p_path text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.tappe s join public.tours t on t.id = s.tour_id
                 where s.immagine_path = p_path and t.pubblicato)
$$;
revoke execute on function public.tour_pubblico(text), public.tours_pubblicati(), public.immagine_pubblica(text) from public, anon, authenticated;
grant execute on function public.tour_pubblico(text), public.tours_pubblicati(), public.immagine_pubblica(text) to service_role;
