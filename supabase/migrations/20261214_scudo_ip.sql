-- Scudo per indirizzo IP sulle scritture anonime (visite e questionario).
-- Le chiamate a Supabase partono dal browser e non passano da Cloudflare: questo è il limite lato database.
-- L'IP non viene mai salvato: si conserva solo un'impronta (hash con segreto e data) che si rinnova ogni giorno
-- e che viene cancellata dopo 24 ore.
create table if not exists private.segreto (id int primary key default 1 check (id = 1), valore text not null);
insert into private.segreto (valore) values (encode(extensions.gen_random_bytes(32), 'hex')) on conflict do nothing;

create unlogged table if not exists private.contatori_ip (
  chiave text not null,
  azione text not null,
  inizio timestamptz not null default now(),
  n int not null default 1,
  primary key (chiave, azione)
);

create or replace function private.ip_richiesta() returns text
language plpgsql stable set search_path = ''
as $$
declare h json; ip text;
begin
  h := nullif(current_setting('request.headers', true), '')::json;
  if h is null then return null; end if;
  ip := coalesce(h->>'cf-connecting-ip', h->>'x-real-ip', btrim(split_part(h->>'x-forwarded-for', ',', 1)));
  return nullif(ip, '');
exception when others then return null;
end $$;

create or replace function private.scudo_ip(azione text, massimo int, finestra interval) returns boolean
language plpgsql security definer set search_path = ''
as $$
#variable_conflict use_variable
declare ip text := private.ip_richiesta(); k text; c int; a text := azione;
begin
  if ip is null then return true; end if;  -- senza IP valgono comunque i limiti globali
  k := encode(extensions.digest(ip || '|' || current_date::text || '|' || (select s.valore from private.segreto s), 'sha256'), 'hex');
  insert into private.contatori_ip as t (chiave, azione) values (k, a)
  on conflict on constraint contatori_ip_pkey do update set
    n = case when t.inizio < now() - finestra then 1 else t.n + 1 end,
    inizio = case when t.inizio < now() - finestra then now() else t.inizio end
  returning t.n into c;
  if random() < 0.01 then delete from private.contatori_ip x where x.inizio < now() - interval '1 day'; end if;
  return c <= massimo;
end $$;

-- Limiti per IP pensati per gruppi (scuole, reti mobili condivise): larghi per le persone, stretti per i robot
create or replace function private.limita_visite() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if not private.scudo_ip('visite', 1500, interval '1 hour')
     or (select count(*) from public.visite where sessione = new.sessione and creato_il > now() - interval '1 hour') >= 300
     or (select count(*) from public.visite where creato_il > now() - interval '1 minute') >= 1500 then
    return null;
  end if;
  return new;
end $$;

create or replace function private.limita_gradimento() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if not private.scudo_ip('gradimento', 40, interval '1 hour')
     or (select count(*) from public.gradimento where creato_il > now() - interval '1 minute') >= 30 then
    return null;
  end if;
  return new;
end $$;

revoke all on private.segreto, private.contatori_ip from public, anon, authenticated;
revoke execute on function private.ip_richiesta(), private.scudo_ip(text, int, interval) from public, anon, authenticated;
