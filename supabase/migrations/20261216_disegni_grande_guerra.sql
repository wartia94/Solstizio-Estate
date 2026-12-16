-- Disegni a tema Grande Guerra al posto di quelli da museo.
-- I vecchi valori vengono convertiti; il sito li riconduce comunque ai nuovi.
alter table public.tappe drop constraint if exists tappe_disegno_check;
update public.tappe set disegno = case disegno
  when 'quadro' then 'trincea' when 'vaso' then 'bunker' when 'statua' then 'galleria' else disegno end
  where disegno in ('quadro','vaso','statua');
alter table public.tappe alter column disegno set default 'trincea';
alter table public.tappe add constraint tappe_disegno_check
  check (disegno in ('trincea','bunker','galleria','fiume','reticolato'));
