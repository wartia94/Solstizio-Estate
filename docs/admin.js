{
if(!window.supabase){const m=document.getElementById("loginMsg");if(m)m.textContent="Impossibile caricare i componenti dell'area riservata: controlla la connessione e ricarica la pagina.";document.querySelectorAll("#fLogin button,#fLogin input").forEach(b=>b.disabled=true);throw new Error("supabase-js non caricato")}
const C=window.TOUR_CONFIG, sb=window.supabase.createClient(C.url,C.anonKey);
const BUCKET="tour-immagini";
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const toast=t=>{const e=$("toast");e.textContent=t;e.classList.add("show");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("show"),2600)};
const fail=(e)=>{toast("Errore: "+(e?.message||e));console.error(e)};
const ask=t=>new Promise(r=>{$("dlgTxt").textContent=t;const d=$("dlg");d.showModal();$("dlgOk").onclick=()=>{d.close();r(true)};$("dlgNo").onclick=()=>{d.close();r(false)}});
// anteprima delle foto con un link firmato che scade dopo un'ora: funziona anche con l'archivio chiuso al pubblico
const firmata=async p=>{if(!p)return"";const {data,error}=await sb.storage.from(BUCKET).createSignedUrl(p,3600);return error?"":data.signedUrl};
const nul=v=>{v=String(v??"").trim();return v===""?null:v};
/* un'operazione alla volta: niente doppi clic, doppi invii o salvataggi incrociati */
let busy=false;
const once=fn=>async(...a)=>{a[0]?.preventDefault?.();if(busy){toast("Attendi: operazione in corso…");return}busy=true;document.body.setAttribute("aria-busy","true");
  try{return await fn(...a)}catch(e){fail(e?.message==="Failed to fetch"||e instanceof TypeError?"connessione assente o instabile, riprova":e)}
  finally{busy=false;document.body.removeAttribute("aria-busy")}};
/* le regole del database fanno fallire in silenzio (0 righe) le modifiche non permesse: lo rendiamo esplicito */
const must=({data,error})=>{if(error)throw error;if(Array.isArray(data)&&!data.length)throw new Error("nessuna riga modificata: la sessione potrebbe essere scaduta o l'account disattivato. Esci e rientra.");return data};
let tourDirty=false;
const leaveOk=()=>!(dirty&&stop||tourDirty)||confirm("Ci sono modifiche non salvate. Vuoi abbandonarle?");

let tours=[],tour=null,stops=[],stop=null,pendingFile=null,removeImg=false;

function view(v){for(const k of ["vLogin","vNo","vApp"])$(k).hidden=k!==v;$("out").hidden=v==="vLogin"}

let sesN=0,curUser=null;
async function session(s){
  /* Supabase riannuncia il login quando torni sulla scheda: se è lo stesso utente non ricaricare (perderesti le modifiche) */
  if(s&&curUser===s.user.id&&!$("vApp").hidden)return;
  curUser=s?.user?.id||null;
  const n=++sesN;
  if(!s){dirty=tourDirty=false;$("who").textContent="";view("vLogin");return}
  $("who").textContent=s.user.email;
  const {data,error}=await sb.from("admins").select("attivo").eq("user_id",s.user.id).maybeSingle();
  if(n!==sesN)return;
  if(error)return fail(error);
  if(!data?.attivo){view("vNo");return}
  view("vApp");await loadTours();
}

async function loadTours(keep){
  const {data,error}=await sb.from("tours").select("*").order("created_at");
  if(error)return fail(error);
  tours=data||[];
  $("tourSel").innerHTML=tours.map(t=>`<option value="${esc(t.id)}">${esc(t.titolo)}${t.pubblicato?"":" (bozza)"}</option>`).join("");
  const id=keep||tour?.id||tours[0]?.id;
  if(id){$("tourSel").value=id;await pickTour(id)}else{tour=null;fillTour();stops=[];renderStops()}
}

const NAMES={en:"Inglese",de:"Tedesco",fr:"Francese",es:"Spagnolo",sl:"Sloveno",hr:"Croato",pl:"Polacco",nl:"Olandese",pt:"Portoghese"};
const langsOf=v=>String(v||"").toLowerCase().split(/[\s,;]+/).filter((l,i,a)=>/^[a-z]{2}$/.test(l)&&l!=="it"&&a.indexOf(l)===i).slice(0,6);
const lname=l=>NAMES[l]||l.toUpperCase();
const trField=(id,label,val,area)=>`<label for="${id}">${esc(label)}</label>${area?`<textarea id="${id}" style="min-height:90px">${esc(val)}</textarea>`:`<input id="${id}" value="${esc(val)}">`}`;
const TF=[["titolo","Titolo"],["sala","Luogo"],["descrizione","Descrizione",1],["citazione","Citazione",1],["curiosita","Curiosità",1],["credito_nota","Nota sulla fonte"]];
function tourLangs(){return langsOf($("t_langs").value)}
function renderTourTr(){
  const keep={};document.querySelectorAll("#t_tr [id^=tt_]").forEach(e=>{keep[e.id]=e.value});
  const tr=tour?.traduzioni||{};
  $("t_tr").innerHTML=tourLangs().map(l=>`<details open><summary>${esc(lname(l))}</summary>
    ${trField(`tt_${l}_titolo`,"Titolo",keep[`tt_${l}_titolo`]??tr[l]?.titolo??"")}${trField(`tt_${l}_intro`,"Introduzione",keep[`tt_${l}_intro`]??tr[l]?.intro??"",1)}</details>`).join("");
}
function renderStopTr(){
  const ls=langsOf((tour?.lingue_extra||[]).join(","));$("s_trf").hidden=!ls.length;
  const tr=stop?.traduzioni||{};
  $("s_tr").innerHTML=ls.map(l=>`<details><summary>${esc(lname(l))}${!tr[l]?.titolo&&!tr[l]?.descrizione?' <span class="warn">&nbsp;· da tradurre</span>':""}</summary>
    ${TF.map(([k,lab,a])=>trField(`st_${l}_${k}`,lab,tr[l]?.[k]??"",a)).join("")}</details>`).join("");
}
function fillTour(){tourDirty=false;
  const t=tour||{};
  $("t_museo").value=t.museo||"";$("t_slug").value=t.slug||"";$("t_titolo").value=t.titolo||"";$("t_intro").value=t.intro||"";$("t_pub").checked=!!t.pubblicato;$("t_biblio").value=(Array.isArray(t.bibliografia)?t.bibliografia:[]).join("\n");
  const zs=Array.isArray(t.sezioni)?t.sezioni:[];
  for(let i=1;i<=4;i++){const z=zs[i-1]||{};$(`z${i}_t`).value=z.titolo||"";$(`z${i}_d`).value=z.descrizione||"";$(`z${i}_g`).value=["trincea","bunker","galleria","fiume","reticolato"].includes(z.disegno)?z.disegno:"trincea";
    $("s_sez").options[i].textContent=`${i} · ${z.titolo||"(senza titolo)"}`}$("t_langs").value=(t.lingue_extra||[]).join(", ");$("t_tr").innerHTML="";renderTourTr();
  $("t_link").textContent=t.slug?new URL("./",location.href).href+(t.slug===C.tour?"":"?tour="+encodeURIComponent(t.slug)):"—";
  $("delTour").hidden=!t.id;
}

async function pickTour(id){
  tour=tours.find(t=>t.id===id)||null;fillTour();stop=null;dirty=false;$("fStop").hidden=true;await loadStops();
}

async function loadStops(selId){
  if(!tour?.id){stops=[];renderStops();return}
  const {data,error}=await sb.from("tappe").select("*").eq("tour_id",tour.id).order("ordine");
  if(error)return fail(error);
  stops=data||[];renderStops();
  if(selId)pickStop(selId);
}

function renderStops(){
  $("stops").innerHTML=stops.map((s,i)=>`<li class="${stop?.id===s.id?"on":""}">
    <button type="button" class="pick" data-id="${esc(s.id)}"><span class="n">${i+1}</span>${esc(s.titolo)}${s.immagine_path&&!s.credito_licenza?' <span class="warn" title="Foto senza licenza">!</span>':""}</button>
    <button type="button" class="small" data-up="${i}" aria-label="Sposta su" ${i===0?"disabled":""}>↑</button>
    <button type="button" class="small" data-down="${i}" aria-label="Sposta giù" ${i===stops.length-1?"disabled":""}>↓</button></li>`).join("")||`<li class="hint">Nessuna tappa: aggiungi la prima.</li>`;
  $("addStop").disabled=!tour?.id;
}

const F={titolo:"s_titolo",sala:"s_sala",durata_min:"s_durata",descrizione:"s_descr",curiosita:"s_curio",disegno:"s_dis",sezione:"s_sez",citazione:"s_cit",citazione_autore:"s_citaut",
  credito_tipo:"c_tipo",credito_licenza:"c_lic",credito_autore:"c_autore",credito_opera:"c_opera",credito_editore:"c_editore",credito_anno:"c_anno",credito_pagina:"c_pagina",credito_nota:"c_nota"};

let dirty=false;
$("fStop").addEventListener("input",()=>{dirty=true});
$("fTour").addEventListener("input",()=>{tourDirty=true});
addEventListener("beforeunload",e=>{if(dirty&&stop||tourDirty){e.preventDefault();e.returnValue=""}});
function pickStop(id){
  if(dirty&&stop&&stop.id!==id&&!confirm("Ci sono modifiche non salvate a questa tappa. Vuoi abbandonarle?"))return;
  dirty=false;
  stop=stops.find(s=>s.id===id)||null;if(!stop)return;
  pendingFile=null;removeImg=false;$("s_file").value="";
  for(const [k,el] of Object.entries(F))$(el).value=k==="disegno"?({quadro:"trincea",vaso:"bunker",statua:"galleria"}[stop[k]]||stop[k]||"trincea"):(stop[k]??"");
  $("s_col").value=(stop.colori||[]).join(", ");
  $("s_head").textContent=`Tappa ${stops.indexOf(stop)+1}`;
  showImg("");const me=stop;$("s_rmimg").hidden=!me.immagine_path;
  firmata(me.immagine_path).then(u=>{if(stop===me&&!pendingFile&&!removeImg&&u){showImg(u);licCheck()}});renderStopTr();
  $("fStop").hidden=false;renderStops();licCheck();
}
function showImg(src){$("s_img").hidden=!src;if(src)$("s_img").src=src;$("s_rmimg").hidden=!src}
function licCheck(){const has=!$("s_img").hidden;$("licWarn").hidden=!(has&&!$("c_lic").value.trim())}

/* eventi */
$("fLogin").onsubmit=once(async e=>{e.preventDefault();
  if(captcha.on&&!captcha.get()){$("loginMsg").textContent="Completa prima la verifica di sicurezza.";return}
  $("loginMsg").textContent="Accesso in corso…";
  const {error}=await sb.auth.signInWithPassword({email:$("email").value.trim(),password:$("pass").value,options:{captchaToken:captcha.get()||undefined}}).catch(e=>({error:e}));captcha.reset();
  $("loginMsg").textContent=!error?"":/captcha/i.test(error.message)?"Verifica di sicurezza non valida o scaduta: ripetila.":error.status===429?"Troppi tentativi: attendi qualche minuto.":error.status===400||error.status===401?"Email o password non corrette.":"Accesso non riuscito: controlla la connessione e riprova.";
  if(!error)sb.rpc("segna_accesso").then(()=>{},()=>{});});
$("out").onclick=()=>{if(leaveOk()){dirty=tourDirty=false;sb.auth.signOut()}};
$("tourSel").onchange=e=>{if(busy||!leaveOk()){e.target.value=tour?.id||"";return}once(pickTour)(e.target.value)};
$("newTour").onclick=()=>{if(!leaveOk())return;dirty=false;tour=null;fillTour();stops=[];stop=null;$("fStop").hidden=true;renderStops();$("t_museo").focus()};
$("t_langs").onchange=renderTourTr;
$("t_slug").oninput=()=>{$("t_slug").value=$("t_slug").value.toLowerCase().replace(/[^a-z0-9-]/g,"-")};

$("fTour").onsubmit=once(async e=>{e.preventDefault();
  const ls=tourLangs(),trs={...(tour?.traduzioni||{})};
  for(const l of ls){const o={titolo:nul($(`tt_${l}_titolo`)?.value),intro:nul($(`tt_${l}_intro`)?.value)};trs[l]=Object.fromEntries(Object.entries(o).filter(([,v])=>v))}
  const row={museo:$("t_museo").value.trim(),slug:$("t_slug").value.trim(),titolo:$("t_titolo").value.trim(),intro:nul($("t_intro").value),pubblicato:$("t_pub").checked,lingue_extra:ls,traduzioni:trs,
    bibliografia:$("t_biblio").value.split(/\n/).map(s=>s.trim().slice(0,1000)).filter(Boolean).slice(0,300),
    sezioni:[1,2,3,4].map(i=>({titolo:$(`z${i}_t`).value.trim(),descrizione:$(`z${i}_d`).value.trim(),disegno:$(`z${i}_g`).value}))};
  const q=tour?.id?sb.from("tours").update(row).eq("id",tour.id).select().single():sb.from("tours").insert(row).select().single();
  const {data,error}=await q;if(error)return fail(error.code==="23505"?"indirizzo breve già usato da un altro tour":error.code==="23514"?"un campo non è valido o è troppo lungo":error);
  if(!data)return fail("nessuna riga salvata: esci e rientra");
  tourDirty=false;toast("Tour salvato");await loadTours(data.id);
});
$("delTour").onclick=once(async()=>{if(!tour?.id||!await ask(`Eliminare il tour "${tour.titolo}" con tutte le sue tappe e le loro foto?`))return;
  const pr=await sb.from("tappe").select("immagine_path").eq("tour_id",tour.id);if(pr.error)return fail(pr.error);
  const paths=(pr.data||[]).map(x=>x.immagine_path).filter(Boolean);
  must(await sb.from("tours").delete().eq("id",tour.id).select("id"));
  let warn="";if(paths.length){const {error}=await sb.storage.from(BUCKET).remove(paths);if(error)warn=" (alcune foto non sono state rimosse dall'archivio)"}
  tour=null;stop=null;dirty=tourDirty=false;$("fStop").hidden=true;toast("Tour eliminato"+warn);await loadTours()});

$("stops").onclick=e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.id)return pickStop(b.dataset.id);
  move(b)};
const move=once(async b=>{
  const i=+(b.dataset.up??b.dataset.down),j=b.dataset.up!=null?i-1:i+1;if(!stops[i]||!stops[j])return;
  const {error}=await sb.rpc("scambia_tappe",{a:stops[i].id,b:stops[j].id});if(error)return fail(error);
  await loadStops();if(stop)stop=stops.find(s=>s.id===stop.id)||stop;renderStops();if(stop&&!$("fStop").hidden)$("s_head").textContent=`Tappa ${stops.findIndex(s=>s.id===stop.id)+1}`;
});
$("addStop").onclick=once(async()=>{if(!tour?.id||!leaveOk())return;dirty=false;
  const ordine=(stops.at(-1)?.ordine||0)+1;
  const {data,error}=await sb.from("tappe").insert({tour_id:tour.id,ordine,titolo:"Nuova tappa",disegno:"trincea"}).select().single();
  if(error)return fail(error.code==="23505"?"ordine in conflitto, ricarico l'elenco: riprova":error);await loadStops(data.id);$("s_titolo").select();
});

const OK_TYPES=["image/jpeg","image/png","image/webp"];
// ogni foto viene ridisegnata e salvata di nuovo: così spariscono i dati nascosti del file
// (posizione GPS, nome dell'autore, modello del telefono, data di scatto)
async function shrink(f,max=1600){
  const bmp=await createImageBitmap(f);const k=Math.min(1,max/Math.max(bmp.width,bmp.height));
  const c=document.createElement("canvas");c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);
  c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);bmp.close?.();
  const enc=(ty,q)=>new Promise(r=>c.toBlob(r,ty,q));
  let b=await enc("image/webp",.9);
  if(!b||b.type!=="image/webp")b=await enc("image/jpeg",.92); // Safari non sa salvare in WebP
  if(!b||!b.size||!OK_TYPES.includes(b.type))throw new Error("conversione non riuscita");
  return new File([b],b.type==="image/webp"?"foto.webp":"foto.jpg",{type:b.type})}
$("s_file").onchange=async e=>{let f=e.target.files[0];if(!f)return;
  if(!OK_TYPES.includes(f.type)){toast("Formato non supportato: usa una foto JPG, PNG o WebP");e.target.value="";return}
  try{f=await shrink(f)}catch(err){toast("Non riesco a preparare questa foto: prova a salvarla di nuovo come JPG e ricaricala");e.target.value="";return}
  if(!OK_TYPES.includes(f.type)){toast("Formato non supportato: usa una foto JPG, PNG o WebP");e.target.value="";return}
  if(f.size>5*1024*1024){toast("La foto supera i 5 MB anche dopo la riduzione");e.target.value="";return}
  pendingFile=f;removeImg=false;dirty=true;showImg(URL.createObjectURL(f));licCheck()};
$("s_rmimg").onclick=()=>{pendingFile=null;removeImg=true;dirty=true;$("s_file").value="";showImg("");licCheck()};
$("c_lic").oninput=licCheck;

$("fStop").onsubmit=once(async e=>{e.preventDefault();if(!stop)return;const me=stop;
  const row={};for(const [k,el] of Object.entries(F))row[k]=nul($(el).value);
  row.sezione=row.sezione==null?null:+row.sezione;
  row.durata_min=row.durata_min==null?null:Math.max(0,parseInt(row.durata_min,10)||0);
  const cols=$("s_col").value.split(/[,\s]+/).filter(c=>/^#[0-9a-f]{3,8}$/i.test(c));row.colori=cols.length?cols:null;
  const trs={...(stop.traduzioni||{})};
  for(const l of langsOf((tour?.lingue_extra||[]).join(","))){const o={};for(const [k] of TF){const v=nul($(`st_${l}_${k}`)?.value);if(v)o[k]=v}trs[l]=o}
  row.traduzioni=trs;
  const old=me.immagine_path;let uploaded=null;
  if(pendingFile){
    const ext=({"image/png":"png","image/webp":"webp"})[pendingFile.type]||"jpg";
    const path=`${tour.slug}/${me.id}-${Date.now()}.${ext}`;
    const {error}=await sb.storage.from(BUCKET).upload(path,pendingFile,{contentType:pendingFile.type,upsert:false});
    if(error)return fail(/size|large/i.test(error.message)?"foto troppo grande":/mime|type/i.test(error.message)?"formato foto non accettato":error);
    row.immagine_path=uploaded=path;
  }else if(removeImg)row.immagine_path=null;
  try{must(await sb.from("tappe").update(row).eq("id",me.id).select("id"))}
  catch(err){if(uploaded)await sb.storage.from(BUCKET).remove([uploaded]).catch(()=>{});throw err}
  if(old&&row.immagine_path!==undefined&&old!==row.immagine_path)await sb.storage.from(BUCKET).remove([old]).catch(()=>{});
  pendingFile=null;removeImg=false;dirty=false;toast("Tappa salvata");await loadStops();if(stop?.id===me.id){stop=null;pickStop(me.id)}
});
$("delStop").onclick=once(async()=>{if(!stop||!await ask(`Eliminare la tappa "${stop.titolo}"?`))return;const me=stop;
  must(await sb.from("tappe").delete().eq("id",me.id).select("id"));
  if(me.immagine_path)await sb.storage.from(BUCKET).remove([me.immagine_path]).catch(()=>{});
  stop=null;dirty=false;$("fStop").hidden=true;toast("Tappa eliminata");await loadStops();
});

captcha.mount($("cf"));
sb.auth.onAuthStateChange((ev,s)=>{if(ev==="INITIAL_SESSION"||ev==="SIGNED_IN"||ev==="SIGNED_OUT")setTimeout(()=>session(s),0)});

/* uscita automatica: dopo 30 minuti senza usare la pagina l'accesso si chiude da solo
   (se ci sono modifiche non salvate si aspetta, per non farle perdere) */
const INATTIVO=30*60*1000;let ultimo=Date.now();
for(const ev of ["pointerdown","keydown","input","scroll"])addEventListener(ev,()=>{ultimo=Date.now()},{passive:true,capture:true});
setInterval(()=>{
  if(!curUser||Date.now()-ultimo<INATTIVO||(dirty&&stop)||tourDirty)return;
  sb.auth.signOut().then(()=>toast("Accesso chiuso dopo 30 minuti di inattività"),()=>{});
},60*1000);

/* copia di sicurezza: tutti i tour e le tappe (testi, crediti, percorsi delle foto) in un file JSON */
$("backup").onclick=once(async()=>{
  const [a,b]=await Promise.all([sb.from("tours").select("*").order("created_at"),sb.from("tappe").select("*").order("ordine")]);
  if(a.error||b.error)return fail(a.error||b.error);
  const dati={creato:new Date().toISOString(),nota:"Copia di sicurezza dei contenuti. Le foto restano nell'archivio Supabase: qui c'è solo il loro percorso.",
    tours:(a.data||[]).map(x=>({...x,tappe:(b.data||[]).filter(s=>s.tour_id===x.id)}))};
  const url=URL.createObjectURL(new Blob([JSON.stringify(dati,null,2)],{type:"application/json"}));
  const l=document.createElement("a");l.href=url;l.download=`copia-tour-${new Date().toISOString().slice(0,10)}.json`;document.body.append(l);l.click();l.remove();
  setTimeout(()=>URL.revokeObjectURL(url),5000);toast("Copia di sicurezza scaricata: conservala in un posto sicuro");
});
}
