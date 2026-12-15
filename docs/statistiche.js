{
if(!window.supabase){const m=document.getElementById("loginMsg");if(m)m.textContent="Impossibile caricare i componenti dell'area riservata: controlla la connessione e ricarica la pagina.";document.querySelectorAll("#fLogin button,#fLogin input").forEach(b=>b.disabled=true);throw new Error("supabase-js non caricato")}
const C=window.TOUR_CONFIG, sb=window.supabase.createClient(C.url,C.anonKey);
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dur=s=>{s=Math.round(+s||0);if(s<60)return s+" s";const m=Math.floor(s/60);if(m<60)return m+" min "+(s%60?s%60+" s":"");return Math.floor(m/60)+" h "+(m%60)+" min"};
const num=n=>new Intl.NumberFormat("it-IT").format(+n||0);
const dt=d=>d?new Date(d).toLocaleString("it-IT",{dateStyle:"short",timeStyle:"short"}):"mai";
let titles={};

function view(v){for(const k of ["vLogin","vNo","vApp"])$(k).hidden=k!==v;$("out").hidden=v==="vLogin"}
function bars(el,rows,cls=""){
  const max=Math.max(1,...rows.map(r=>r.v));
  $(el).innerHTML=rows.length?rows.map(r=>`<div class="bar"><span>${esc(r.k)}</span><i class="${cls}" style="width:${(r.v/max*100).toFixed(1)}%"></i><span>${esc(r.t)}</span></div>`).join(""):`<p class="empty">Nessun dato nel periodo.</p>`;
}

async function load(){
  const {data:s0,error}=await sb.rpc("statistiche",{giorni:+$("per").value}).then(r=>r,e=>({error:e}));
  const s=s0||{};s.per_giorno||=[];s.per_tappa||=[];s.dispositivi||={};
  if(error||!s0){$("kpi").innerHTML=`<div>Errore: ${esc(error?.message||"nessun dato")}</div>`;return}
  $("kpi").innerHTML=[[num(s.sessioni),"visite"],[num(s.pagine),"pagine viste"],[dur(s.durata_media_sec),"durata media di una visita"],
    [dur(s.tempo_totale_sec),"tempo totale sul sito"],[String(s.pagine_per_sessione).replace(".",","),"pagine per visita"],[s.completamento_pct+"%","visite che finiscono il tour"]]
    .map(([b,t])=>`<div><b>${esc(b)}</b><span>${esc(t)}</span></div>`).join("");
  bars("days",s.per_giorno.map(g=>({k:new Date(g.giorno+"T12:00").toLocaleDateString("it-IT",{weekday:"short",day:"numeric",month:"short"}),v:g.sessioni,t:`${g.sessioni} · ${dur(g.tempo_sec)}`})));
  const name=(t,n)=>titles[t]?.[n]||`Tappa ${n}`;
  const multi=new Set(s.per_tappa.map(p=>p.tour)).size>1;
  bars("stops",s.per_tappa.map(p=>({k:`${p.tappa}. ${name(p.tour,p.tappa)}`,v:p.tempo_medio_sec,t:dur(p.tempo_medio_sec)})),"g");
  $("tab").innerHTML=s.per_tappa.length?`<thead><tr>${multi?"<th>Tour</th>":""}<th>Tappa</th><th>Viste</th><th>Tempo medio</th><th>Scorrimento medio</th></tr></thead><tbody>`+
    s.per_tappa.map(p=>`<tr>${multi?`<td>${esc(p.tour)}</td>`:""}<td>${esc(p.tappa+". "+name(p.tour,p.tappa))}</td><td class="n">${num(p.viste)}</td><td class="n">${esc(dur(p.tempo_medio_sec))}</td><td class="n">${esc(p.scroll_medio)}%</td></tr>`).join("")+"</tbody>":`<tr><td class="empty">Nessuna tappa vista nel periodo.</td></tr>`;
  const {data:g,error:ge}=await sb.rpc("statistiche_gradimento",{giorni:+$("per").value}).then(r=>r,e=>({error:e}));
  if(!ge&&g){g.per_voto||={};g.preferite||=[];g.commenti||=[];
    $("gkpi").innerHTML=[[num(g.risposte),"risposte al questionario"],[g.risposte?String(g.voto_medio).replace(".",",")+" / 5":"—","voto medio"],[g.risposte?g.consiglia_pct+"%":"—","lo consiglierebbero"]]
      .map(([b,t])=>`<div><b>${esc(b)}</b><span>${esc(t)}</span></div>`).join("");
    bars("gvoti",[5,4,3,2,1].map(v=>({k:"★".repeat(v),v:+g.per_voto[v]||0,t:num(g.per_voto[v])})).filter(()=>g.risposte),"g");
    bars("gpref",g.preferite.slice(0,8).map(p=>({k:`${p.tappa}. ${name(p.tour,p.tappa)}`,v:p.n,t:num(p.n)})));
    $("gcom").innerHTML=g.commenti.length?g.commenti.map(c=>`<div class="com"><small>${esc("★".repeat(c.voto))} · ${esc(dt(c.creato_il))}${c.lingua?" · "+esc(c.lingua.toUpperCase()):""}</small><p>${esc(c.commento)}</p></div>`).join(""):`<p class="empty">Nessun commento nel periodo.</p>`;
  }
  const lab={mobile:"Telefono",tablet:"Tablet",desktop:"Computer"};
  bars("dev",Object.entries(s.dispositivi).map(([k,v])=>({k:lab[k]||"Altro",v,t:num(v)})));
}

async function loadMeta(){
  const [{data:tp},{data:ad}]=await Promise.all([
    sb.from("tappe").select("ordine,titolo,tours(slug)").order("ordine"),
    sb.from("admins").select("nome,email,attivo,ultimo_accesso").order("created_at")]);
  titles={};const byTour={};
  for(const t of tp||[]){const sl=t.tours?.slug;(byTour[sl]=byTour[sl]||[]).push(t)}
  for(const [sl,arr] of Object.entries(byTour))titles[sl]=Object.fromEntries(arr.map((t,i)=>[i+1,t.titolo]));
  $("adm").innerHTML=`<thead><tr><th>Nome</th><th>Email</th><th>Ultimo accesso</th><th>Stato</th></tr></thead><tbody>`+
    (ad||[]).map(a=>`<tr><td>${esc(a.nome||"—")}</td><td>${esc(a.email)}</td><td>${esc(dt(a.ultimo_accesso))}</td><td>${a.attivo?"Attivo":"Disattivato"}</td></tr>`).join("")+"</tbody>";
}

let sesN=0,curUser=null;
async function session(s){
  /* Supabase riannuncia il login quando torni sulla scheda: se è lo stesso utente non ricaricare (perderesti le modifiche) */
  if(s&&curUser===s.user.id&&!$("vApp").hidden)return;
  curUser=s?.user?.id||null;
  const n=++sesN;
  if(!s){$("who").textContent="";view("vLogin");return}
  $("who").textContent=s.user.email;
  const {data,error}=await sb.from("admins").select("attivo").eq("user_id",s.user.id).maybeSingle();
  if(n!==sesN)return;
  if(error){$("loginMsg").textContent="Errore di connessione: ricarica la pagina.";view("vLogin");return}
  if(!data?.attivo){view("vNo");return}
  view("vApp");await loadMeta();await load();
}

$("fLogin").onsubmit=async e=>{e.preventDefault();$("loginMsg").textContent="Accesso in corso…";
  if(captcha.on&&!captcha.get()){$("loginMsg").textContent="Completa prima la verifica di sicurezza.";return}
  const {error}=await sb.auth.signInWithPassword({email:$("email").value.trim(),password:$("pass").value,options:{captchaToken:captcha.get()||undefined}}).catch(e=>({error:e}));captcha.reset();
  if(error)$("loginMsg").textContent=/captcha/i.test(error.message)?"Verifica di sicurezza non valida o scaduta: ripetila.":error.status===429?"Troppi tentativi: attendi qualche minuto.":error.status===400||error.status===401?"Email o password non corrette.":"Accesso non riuscito: controlla la connessione e riprova.";else sb.rpc("segna_accesso").then(()=>{},()=>{});};
$("out").onclick=()=>sb.auth.signOut();
let loading=false;$("per").onchange=async()=>{if(loading)return;loading=true;try{await load()}finally{loading=false}};
captcha.mount($("cf"));
sb.auth.onAuthStateChange((ev,s)=>{if(ev==="INITIAL_SESSION"||ev==="SIGNED_IN"||ev==="SIGNED_OUT")setTimeout(()=>session(s),0)});
}
