{
const L={
 it:{install:"Installa l'app",iosHint:"Per installarla: tocca Condividi e poi \"Aggiungi alla schermata Home\".",fbTitle:"Ti è piaciuta la visita?",fbVote:"Il tuo voto",fbRec:"La consiglieresti a un amico?",yes:"Sì",no:"No",fbFav:"La tappa che ti è piaciuta di più",fbNone:"Nessuna in particolare",fbCmt:"Un commento (facoltativo)",fbPrivacy:"Le risposte sono anonime. Non scrivere nomi, email o altri dati personali.",fbSend:"Invia",fbNeed:"Scegli un voto da 1 a 5 stelle.",fbThanks:"Grazie, la tua risposta è stata registrata.",fbErr:"Invio non riuscito: riprova più tardi.",fbSending:"Invio in corso…",fbQueued:"Sei senza connessione: la risposta è salvata e verrà inviata appena torna la rete.",veil:"Contenuto protetto: tocca qui o torna sulla pagina per continuare.",net:"Nessuna connessione, e il tour non è ancora salvato su questo dispositivo. Riprova quando hai campo.",v1:"1 stella",v2:"2 stelle",v3:"3 stelle",v4:"4 stelle",v5:"5 stelle",name:"Italiano",loading:"Caricamento del tour…",reset:"Azzera progresso",list:"← Elenco",backList:"Torna all'elenco",seen:"Ho visto questa tappa",prev:"← Precedente",next:"Successiva →",finish:"Termina il tour →",done:"Tour completato",thanks:"Grazie della visita",
   stops:"tappe",about:"circa",minutes:"minuti",viewed:"viste",start:"Inizia il tour",again:"Rivedi dalla prima tappa",resume:n=>"Riprendi dalla tappa "+n,pos:(i,n)=>`Tappa ${i} di ${n}`,know:"Lo sapevi?",image:"Immagine",
   summary:(a,b)=>`Hai visto ${a} tappe su ${b}.`,error:"Impossibile caricare il tour",retry:"Riprova",offline:"Tour salvato su questo dispositivo: funziona anche senza connessione."},
 en:{install:"Install the app",iosHint:"To install it: tap Share, then \"Add to Home Screen\".",fbTitle:"Did you enjoy the visit?",fbVote:"Your rating",fbRec:"Would you recommend it to a friend?",yes:"Yes",no:"No",fbFav:"The stop you liked most",fbNone:"None in particular",fbCmt:"A comment (optional)",fbPrivacy:"Answers are anonymous. Please do not write names, emails or other personal data.",fbSend:"Send",fbNeed:"Choose a rating from 1 to 5 stars.",fbThanks:"Thank you, your answer has been recorded.",fbErr:"Sending failed: please try again later.",fbSending:"Sending…",fbQueued:"You are offline: your answer is saved and will be sent as soon as you are back online.",veil:"Protected content: tap here or return to the page to continue.",net:"No connection, and the tour is not saved on this device yet. Try again when you have signal.",v1:"1 star",v2:"2 stars",v3:"3 stars",v4:"4 stars",v5:"5 stars",name:"English",loading:"Loading the tour…",reset:"Reset progress",list:"← List",backList:"Back to the list",seen:"I have seen this stop",prev:"← Previous",next:"Next →",finish:"Finish the tour →",done:"Tour completed",thanks:"Thank you for visiting",
   stops:"stops",about:"about",minutes:"minutes",viewed:"seen",start:"Start the tour",again:"See again from the first stop",resume:n=>"Resume from stop "+n,pos:(i,n)=>`Stop ${i} of ${n}`,know:"Did you know?",image:"Image",
   summary:(a,b)=>`You saw ${a} of ${b} stops.`,error:"Could not load the tour",retry:"Try again",offline:"Tour saved on this device: it also works without a connection."},
 de:{install:"App installieren",iosHint:"Zum Installieren: Teilen antippen, dann \"Zum Home-Bildschirm\".",fbTitle:"Hat Ihnen der Besuch gefallen?",fbVote:"Ihre Bewertung",fbRec:"Würden Sie ihn weiterempfehlen?",yes:"Ja",no:"Nein",fbFav:"Die Station, die Ihnen am besten gefallen hat",fbNone:"Keine bestimmte",fbCmt:"Ein Kommentar (optional)",fbPrivacy:"Die Antworten sind anonym. Bitte keine Namen, E-Mails oder andere persönliche Daten angeben.",fbSend:"Senden",fbNeed:"Wählen Sie eine Bewertung von 1 bis 5 Sternen.",fbThanks:"Danke, Ihre Antwort wurde gespeichert.",fbErr:"Senden fehlgeschlagen: bitte später erneut versuchen.",fbSending:"Wird gesendet…",fbQueued:"Sie sind offline: Ihre Antwort ist gespeichert und wird gesendet, sobald wieder eine Verbindung besteht.",veil:"Geschützter Inhalt: hier tippen oder zur Seite zurückkehren, um fortzufahren.",net:"Keine Verbindung, und der Rundgang ist noch nicht auf diesem Gerät gespeichert. Bitte erneut versuchen, wenn Empfang besteht.",v1:"1 Stern",v2:"2 Sterne",v3:"3 Sterne",v4:"4 Sterne",v5:"5 Sterne",name:"Deutsch",loading:"Rundgang wird geladen…",reset:"Fortschritt zurücksetzen",list:"← Liste",backList:"Zurück zur Liste",seen:"Diese Station habe ich gesehen",prev:"← Zurück",next:"Weiter →",finish:"Rundgang beenden →",done:"Rundgang abgeschlossen",thanks:"Danke für Ihren Besuch",
   stops:"Stationen",about:"etwa",minutes:"Minuten",viewed:"gesehen",start:"Rundgang starten",again:"Von der ersten Station ansehen",resume:n=>"Weiter bei Station "+n,pos:(i,n)=>`Station ${i} von ${n}`,know:"Wussten Sie schon?",image:"Bild",
   summary:(a,b)=>`Sie haben ${a} von ${b} Stationen gesehen.`,error:"Der Rundgang konnte nicht geladen werden",retry:"Erneut versuchen",offline:"Rundgang auf diesem Gerät gespeichert: funktioniert auch ohne Verbindung."},
 fr:{install:"Installer l'application",iosHint:"Pour l'installer : touchez Partager, puis \"Sur l'écran d'accueil\".",fbTitle:"La visite vous a plu ?",fbVote:"Votre note",fbRec:"La recommanderiez-vous à un ami ?",yes:"Oui",no:"Non",fbFav:"L'étape que vous avez préférée",fbNone:"Aucune en particulier",fbCmt:"Un commentaire (facultatif)",fbPrivacy:"Les réponses sont anonymes. N'écrivez pas de noms, d'e-mails ni d'autres données personnelles.",fbSend:"Envoyer",fbNeed:"Choisissez une note de 1 à 5 étoiles.",fbThanks:"Merci, votre réponse a été enregistrée.",fbErr:"Échec de l'envoi : réessayez plus tard.",fbSending:"Envoi en cours…",fbQueued:"Vous êtes hors ligne : votre réponse est enregistrée et sera envoyée dès le retour de la connexion.",veil:"Contenu protégé : touchez ici ou revenez sur la page pour continuer.",net:"Pas de connexion, et la visite n'est pas encore enregistrée sur cet appareil. Réessayez quand vous aurez du réseau.",v1:"1 étoile",v2:"2 étoiles",v3:"3 étoiles",v4:"4 étoiles",v5:"5 étoiles",name:"Français",loading:"Chargement de la visite…",reset:"Réinitialiser",list:"← Liste",backList:"Retour à la liste",seen:"J'ai vu cette étape",prev:"← Précédente",next:"Suivante →",finish:"Terminer la visite →",done:"Visite terminée",thanks:"Merci de votre visite",
   stops:"étapes",about:"environ",minutes:"minutes",viewed:"vues",start:"Commencer la visite",again:"Revoir depuis la première étape",resume:n=>"Reprendre à l'étape "+n,pos:(i,n)=>`Étape ${i} sur ${n}`,know:"Le saviez-vous ?",image:"Image",
   summary:(a,b)=>`Vous avez vu ${a} étapes sur ${b}.`,error:"Impossible de charger la visite",retry:"Réessayer",offline:"Visite enregistrée sur cet appareil : elle fonctionne aussi sans connexion."}};
const NAMES={it:"Italiano",en:"English",de:"Deutsch",fr:"Français",es:"Español",sl:"Slovenščina",hr:"Hrvatski",pl:"Polski",nl:"Nederlands",pt:"Português"};
let RAW=null,lang=(()=>{try{const w=[JSON.parse(localStorage.getItem("tour-lingua")||"null"),...(navigator.languages||[navigator.language||""])].map(l=>String(l||"").slice(0,2).toLowerCase());return w.find(l=>L[l])||"it"}catch(e){return "it"}})();
const t=k=>(L[lang]||L.en)[k]??L.it[k];
function applyStatic(){document.documentElement.lang=lang;
  document.querySelectorAll("[data-i]").forEach(e=>{e.textContent=t(e.dataset.i)});
  document.querySelectorAll("[data-il]").forEach(e=>{e.setAttribute("aria-label",t(e.dataset.il))})}
applyStatic();
const SAMPLE={museo:"",titolo:"Tour",intro:"",tappe:[{titolo:"Caricamento…"}]};
const SEEN="tour-visti-v1";
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let T = SAMPLE;
let seen = new Set((a=>Array.isArray(a)?a.filter(x=>typeof x==="string"):[])(store.get(SEEN)));
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const col=(c,i,d)=>/^#[0-9a-f]{3,8}$/i.test(c?.[i]||"")?c[i]:d;
const sid=(s,i)=>"t"+(i+1)+"-"+String(s.base??s.titolo).toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,30);

function art(s){
  if(s.immagine&&!s.rotta&&/^https:\/\/[^"'()\\\s]+$/i.test(s.immagine))
    // immagine come sfondo (niente "salva immagine" con pressione lunga) con filigrana sopra; risoluzione invariata
    return `<div class="foto" role="img" aria-label="${esc(s.titolo)}" data-k="${esc(s.id||"")}" data-src="${esc(s.immagine)}" style="background-image:url('${esc(s.immagine)}')"></div><div class="filigrana" aria-hidden="true"></div>`;
  const c=s.colori, k=s.disegno||"quadro";
  const wall=`<rect width="400" height="300" fill="#5a1626"/><rect y="240" width="400" height="60" fill="#3d0e19"/><ellipse cx="200" cy="40" rx="140" ry="60" fill="#ffffff" opacity=".07"/>`;
  if(k==="vaso"){const a=col(c,0,"#c2662d"),b=col(c,1,"#1c1410");
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${wall}
    <rect x="130" y="236" width="140" height="64" fill="#e9e3d8"/><rect x="130" y="236" width="140" height="8" fill="#fff"/>
    <ellipse cx="200" cy="236" rx="48" ry="7" fill="#000" opacity=".3"/>
    <path d="M178 70h44v14c0 10 36 26 38 70s-24 72-38 82h-44c-14-10-40-38-38-82s38-60 38-70z" fill="${a}"/>
    <path d="M200 70h22v14c0 10 36 26 38 70s-24 72-38 82h-22z" fill="#000" opacity=".16"/>
    <path d="M150 140h100v34H150z" fill="${b}" opacity=".85"/><circle cx="185" cy="157" r="9" fill="${a}"/><circle cx="215" cy="157" r="9" fill="${a}"/>
    <path d="M178 84c-14 2-24 14-20 34M222 84c14 2 24 14 20 34" stroke="${b}" stroke-width="7" fill="none"/>
    <path d="M170 98c4-6 10-8 14-8" stroke="#fff" stroke-width="5" fill="none" opacity=".4" stroke-linecap="round"/></svg>`}
  if(k==="statua"){const a=col(c,0,"#eeeae2"),b=col(c,1,"#a39c90");
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${wall}
    <rect x="150" y="200" width="100" height="100" fill="#cfc8bb"/><rect x="150" y="200" width="100" height="10" fill="#e6e0d4"/><rect x="200" y="210" width="50" height="90" fill="#000" opacity=".12"/>
    <path d="M168 200c0-22 12-34 32-36s32 14 32 36z" fill="${a}"/>
    <ellipse cx="200" cy="112" rx="34" ry="44" fill="${a}"/><path d="M200 68a34 44 0 0 1 0 88z" fill="${b}" opacity=".55"/>
    <rect x="188" y="148" width="24" height="22" fill="${a}"/><rect x="200" y="148" width="12" height="22" fill="${b}" opacity=".55"/>
    <path d="M168 96c4-30 60-36 66 0-14-12-50-14-66 0z" fill="${b}" opacity=".7"/>
    <path d="M190 120l-4 14h10M178 108h10M210 108h10" stroke="${b}" stroke-width="3" fill="none"/></svg>`}
  const a=col(c,0,"#2b3a2f"),b=col(c,1,"#c99a6b"),d=col(c,2,"#7a1f2b");
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${wall}
  <rect x="96" y="36" width="208" height="214" fill="#c8a24f"/><rect x="96" y="36" width="208" height="6" fill="#f0d68f"/><rect x="108" y="48" width="184" height="190" fill="#8a6a28"/>
  <rect x="114" y="54" width="172" height="178" fill="${a}"/>
  ${c&&c.length>2&&/ritratto|gentil|donna|uomo/i.test(s.titolo)
   ?`<path d="M150 232c0-40 20-62 50-62s50 22 50 62z" fill="${d}"/><ellipse cx="200" cy="128" rx="26" ry="32" fill="${b}"/><path d="M174 120c0-30 52-30 52 0-6-14-46-14-52 0z" fill="#2a1a12"/><circle cx="190" cy="188" r="3" fill="#fff"/><circle cx="200" cy="191" r="3" fill="#fff"/><circle cx="210" cy="188" r="3" fill="#fff"/><rect x="176" y="208" width="48" height="16" fill="#efe6d2"/>`
   :`<rect x="114" y="54" width="172" height="90" fill="${a}"/><path d="M114 150l40-40 30 26 36-46 66 62v20H114z" fill="${a}" opacity=".6"/><path d="M114 170c50-14 120-14 172 0v62H114z" fill="${b}"/><path d="M150 232c20-30 60-50 136-52v14c-60 4-96 18-110 38z" fill="${d}"/><circle cx="250" cy="86" r="12" fill="#fff" opacity=".7"/>`}
  <rect x="114" y="54" width="172" height="178" fill="#000" opacity=".06"/>
  <rect x="170" y="262" width="60" height="12" fill="#eadfca"/></svg>`;
}

function credit(c){if(!c||typeof c!=="object")return"";
  const ref=[c.autore&&esc(c.autore),c.opera&&`<i>${esc(c.opera)}</i>`,c.editore&&esc(c.editore),c.anno&&esc(c.anno),c.pagina&&"p. "+esc(c.pagina)].filter(Boolean).join(", ");
  return `<p class="credit"><b>${esc(c.tipo||t("image"))}:</b> ${ref}${c.licenza?`<span class="lic">${esc(c.licenza)}</span>`:""}${c.nota?`<br>${esc(c.nota)}`:""}</p>`}
function minutes(){return T.tappe.reduce((n,s)=>n+(+s.durata||0),0)}
function prog(){const p=Math.round(T.tappe.filter((s,i)=>seen.has(sid(s,i))).length/T.tappe.length*100);$("progHome").style.width=$("progStop").style.width=p+"%";return p}

function renderHome(){
  $("museo").textContent=T.museo||"";
  $("titolo").textContent=T.titolo||"Tour";
  $("intro").textContent=T.intro||"";
  const done=T.tappe.filter((s,i)=>seen.has(sid(s,i))).length;
  $("meta").innerHTML=`<span><b>${T.tappe.length}</b> ${t("stops")}</span>${minutes()?`<span>${t("about")} <b>${minutes()}</b> ${t("minutes")}</span>`:""}<span><b>${done}</b> ${t("viewed")}</span>`;
  $("list").innerHTML=T.tappe.map((s,i)=>`<li class="${seen.has(sid(s,i))?"done":""}"><a href="#${sid(s,i)}">
    <span class="num">${i+1}</span><span><h3>${esc(s.titolo)}</h3><small>${esc(s.sala||"")}${s.durata?" · "+esc(s.durata)+" min":""}</small></span>
    <span class="thumb">${art(s)}</span></a></li>`).join("");
  const firstOpen=T.tappe.findIndex((s,i)=>!seen.has(sid(s,i)));
  $("go").textContent=done===0?t("start"):firstOpen<0?t("again"):t("resume")(firstOpen+1);
  prog();checkFoto();
}

let cur=0;
function renderStop(i){
  cur=i;const s=T.tappe[i],n=T.tappe.length;
  $("pos").textContent=t("pos")(i+1,n);
  $("hero").innerHTML=art(s);
  $("room").textContent=[s.sala,s.durata?s.durata+" min":""].filter(Boolean).join(" · ");
  $("sTitle").textContent=s.titolo;
  $("sBody").innerHTML=String(s.descrizione||"").split(/\n+/).filter(Boolean).map(p=>`<p>${esc(p)}</p>`).join("")
    +(s.curiosita?`<div class="note"><b>${esc(t("know"))}</b>${esc(s.curiosita)}</div>`:"")+credit(s.credito);
  $("seen").checked=seen.has(sid(s,i));
  $("prev").disabled=i===0;
  $("next").textContent=i===n-1?t("finish"):t("next");
  prog();checkFoto();
}

function show(view){for(const v of ["home","stop","fine"])$(v).hidden=v!==view;window.scrollTo(0,0)}
function route(){
  let h=location.hash.slice(1);
  if(/^p-[0-9a-f]{8}$/.test(h)){const k=T.tappe.findIndex(s=>String(s.id||"").startsWith(h.slice(2)));if(k>=0){h=sid(T.tappe[k],k);history.replaceState(null,"","#"+h)}}
  if(h==="fine"){ fillSurvey(); $("fineTxt").textContent=t("summary")(T.tappe.filter((s,i)=>seen.has(sid(s,i))).length,T.tappe.length); show("fine"); return }
  const i=T.tappe.findIndex((s,k)=>sid(s,k)===h);
  if(i>=0){renderStop(i);show("stop");$("sTitle").focus({preventScroll:true})} else {renderHome();show("home")}
}
function go(i){location.hash=i>=T.tappe.length?"fine":sid(T.tappe[i],i)}
function mark(i,v){const k=sid(T.tappe[i],i);v?seen.add(k):seen.delete(k);store.set(SEEN,[...seen])}

$("go").onclick=()=>{const f=T.tappe.findIndex((s,i)=>!seen.has(sid(s,i)));go(f<0?0:f)};
$("reset").onclick=()=>{seen.clear();store.set(SEEN,[]);renderHome()};
$("toList").onclick=()=>{location.hash="elenco"};
$("again").onclick=()=>{location.hash="elenco"};
$("prev").onclick=()=>go(cur-1);
$("next").onclick=()=>{mark(cur,true);go(cur+1)};
$("seen").onchange=e=>{mark(cur,e.target.checked);prog()};
document.addEventListener("keydown",e=>{if($("stop").hidden||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==="ArrowRight")$("next").click();if(e.key==="ArrowLeft"&&cur>0)go(cur-1);if(e.key==="Escape")location.hash="elenco"});
let sx=null;
$("stop").addEventListener("touchstart",e=>{sx=e.touches[0].clientX},{passive:true});
$("stop").addEventListener("touchend",e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>80){dx<0?$("next").click():cur>0&&go(cur-1)}});

const C=window.TOUR_CONFIG||{};
function build(){
  const r=RAW,img=r.img,tr=(o,k)=>{const v=o.traduzioni?.[lang]?.[k];return typeof v==="string"&&v.trim()?v:o[k]};
  T={museo:r.museo,titolo:tr(r,"titolo"),intro:tr(r,"intro"),tappe:r.tappe.map(x=>({id:x.id,base:x.titolo,titolo:tr(x,"titolo"),sala:tr(x,"sala"),durata:x.durata_min,descrizione:tr(x,"descrizione"),curiosita:tr(x,"curiosita"),
    disegno:x.disegno,colori:x.colori,immagine:img(x.immagine_path),
    credito:x.credito_tipo||x.credito_autore||x.credito_licenza?{tipo:x.credito_tipo,autore:x.credito_autore,opera:x.credito_opera,editore:x.credito_editore,anno:x.credito_anno,pagina:x.credito_pagina,licenza:x.credito_licenza,nota:tr(x,"credito_nota")}:null}))};
  document.title=T.titolo;applyStatic();
}
/* offline: registra il service worker e scarica le foto del tour */
function precache(){
  if(!("serviceWorker" in navigator))return;
  navigator.serviceWorker.ready.then(()=>{
    const urls=T.tappe.map(s=>s.immagine).filter(Boolean);
    Promise.all(urls.map(u=>fetch(u,{mode:"cors"}).then(r=>r.ok).catch(()=>false))).then(ok=>{
      if(ok.includes(false)||$("offOk"))return;
      const p=document.createElement("p");p.className="sample";p.id="offOk";p.dataset.i="offline";p.textContent=t("offline");$("list").after(p)});
  });
}
if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
async function load(){
  const slug=new URLSearchParams(location.search).get("tour")||C.tour||"battaglia-del-solstizio";
  slugNow=slug;
  if(!C.url||!C.anonKey)throw new Error("Supabase non configurato")
  const q=`${C.url}/rest/v1/tours?slug=eq.${encodeURIComponent(slug)}&select=museo,titolo,intro,lingua,lingue_extra,traduzioni,tappe(*)&tappe.order=ordine`;
  const r=await fetch(q,{headers:{apikey:C.anonKey}});
  if(!r.ok)throw new Error("HTTP "+r.status);
  const d=await r.json().catch(()=>null),t=Array.isArray(d)?d[0]:null;
  if(!t||typeof t!=="object")throw new Error("tour non trovato");
  const txt=v=>typeof v==="string"?v:v==null?"":String(v);
  t.tappe=(Array.isArray(t.tappe)?t.tappe:[]).filter(x=>x&&typeof x==="object").map(x=>({...x,titolo:txt(x.titolo)||"—",sala:txt(x.sala),descrizione:txt(x.descrizione),curiosita:txt(x.curiosita),
    durata_min:Number.isFinite(+x.durata_min)&&+x.durata_min>0?Math.min(600,Math.round(+x.durata_min)):null,colori:Array.isArray(x.colori)?x.colori:null,
    immagine_path:typeof x.immagine_path==="string"?x.immagine_path:"",traduzioni:x.traduzioni&&typeof x.traduzioni==="object"?x.traduzioni:{}}));
  if(!t.tappe.length)throw new Error("tour senza tappe");
  t.titolo=txt(t.titolo);t.intro=txt(t.intro);t.museo=txt(t.museo);if(!t.traduzioni||typeof t.traduzioni!=="object")t.traduzioni={};
  const img=p=>p?`${C.url}/storage/v1/object/public/tour-immagini/${p.split("/").map(encodeURIComponent).join("/")}`:"";
  RAW={...t,img};
  const langs=[t.lingua||"it",...(Array.isArray(t.lingue_extra)?t.lingue_extra:[])].filter((v,i,a)=>/^[a-z]{2}$/.test(v)&&a.indexOf(v)===i);
  const want=new URLSearchParams(location.search).get("lang")||store.get("tour-lingua")||"";
  const wantL=String(want).toLowerCase().slice(0,2);
  const nav=(navigator.languages||[navigator.language||""]).map(l=>String(l).slice(0,2).toLowerCase());
  lang=[wantL,...nav].find(l=>langs.includes(l))||langs[0];
  const sel=$("lang");
  sel.innerHTML=langs.map(l=>`<option value="${l}">${esc(NAMES[l]||l.toUpperCase())}</option>`).join("");
  sel.value=lang;sel.hidden=langs.length<2;
  sel.onchange=()=>{lang=sel.value;store.set("tour-lingua",lang);build();route()};
  build();
  $("status").hidden=true;
  precache();
}
/* statistiche anonime: nessun cookie, nessun dato personale; un id casuale vale solo per questa scheda */
const SID=(()=>{const n=()=>crypto.randomUUID?crypto.randomUUID():"10000000-1000-4000-8000-100000000000".replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
  try{let v=sessionStorage.getItem("tour-sessione");if(!v){v=n();sessionStorage.setItem("tour-sessione",v)}return v}catch(e){return n()}})();
const DEV=matchMedia("(pointer:coarse)").matches?(Math.min(screen.width,screen.height)>=700?"tablet":"mobile"):"desktop";
let slugNow="",vw=null;
const scrollPct=()=>{const h=document.documentElement.scrollHeight-innerHeight;return h<=0?100:Math.min(100,Math.max(0,Math.round(scrollY/h*100)))};
function send(row){try{fetch(C.url+"/rest/v1/visite",{method:"POST",keepalive:true,headers:{apikey:C.anonKey,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(row)}).catch(()=>{})}catch(e){}}
function flush(){if(!vw)return;const ms=vw.acc+(vw.t0?Date.now()-vw.t0:0),d=Math.min(7200,Math.round(ms/1000));
  if(d>=1&&!vw.sent){send({sessione:SID,tour_slug:slugNow,vista:vw.vista,tappa:vw.tappa,durata_sec:d,scroll_pct:vw.sc,dispositivo:DEV});vw.sent=true}}
function track(){flush();const h=location.hash.slice(1),i=T.tappe.findIndex((s,k)=>sid(s,k)===h);
  vw={vista:h==="fine"?"fine":i>=0?"tappa":"elenco",tappa:i>=0?i+1:null,t0:Date.now(),acc:0,sc:scrollPct(),sent:false}}
addEventListener("scroll",()=>{if(vw)vw.sc=Math.max(vw.sc,scrollPct())},{passive:true});
document.addEventListener("visibilitychange",()=>{if(!vw)return;if(document.hidden){vw.acc+=vw.t0?Date.now()-vw.t0:0;vw.t0=null;flush()}else if(vw.sent){const v=vw;track();vw.vista=v.vista;vw.tappa=v.tappa}else vw.t0=Date.now()});
addEventListener("pagehide",()=>{if(vw){vw.acc+=vw.t0?Date.now()-vw.t0:0;vw.t0=null}flush()});
/* questionario di gradimento */
function fillSurvey(){
  $("fav").innerHTML=`<option value="">${esc(t("fbNone"))}</option>`+T.tappe.map((s,i)=>`<option value="${i+1}">${i+1}. ${esc(s.titolo)}</option>`).join("");
  const sent=store.get("tour-gradimento-"+slugNow);$("fbMsg").textContent="";if(sent){$("survey").querySelectorAll("fieldset,select,textarea,button[type=submit]").forEach(e=>e.disabled=true);$("fbMsg").textContent=inCoda(slugNow)?t("fbQueued"):t("fbThanks")}
}
const QK="tour-gradimento-coda";let fbBusy=false;
async function postFb(row){const r=await fetch(C.url+"/rest/v1/gradimento",{method:"POST",headers:{apikey:C.anonKey,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(row)});
  if(!r.ok&&r.status!==409){const e=new Error("HTTP "+r.status);e.status=r.status;throw e}}
/* coda delle risposte inviate senza rete: una per tour, ritentata al ritorno della rete, della scheda e ogni minuto */
const coda=()=>{const q=store.get(QK);return Array.isArray(q)?q.filter(r=>r&&typeof r==="object"&&r.tour_slug):q&&typeof q==="object"?[q]:[]};
const setCoda=a=>{if(a.length)store.set(QK,a);else try{localStorage.removeItem(QK)}catch(e){}};
const inCoda=slug=>coda().some(r=>r.tour_slug===slug);
let flushing=false;
async function flushFb(){if(flushing||fbBusy)return;const q=coda();if(!q.length)return;flushing=true;
  try{for(const row of q){
    try{await postFb(row);setCoda(coda().filter(r=>r.tour_slug!==row.tour_slug))}
    catch(e){if(e.status>=400&&e.status<500&&e.status!==429)setCoda(coda().filter(r=>r.tour_slug!==row.tour_slug));else break}
  }}finally{flushing=false}
  if(!$("fine").hidden)fillSurvey()}
addEventListener("online",flushFb);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)flushFb()});
setInterval(flushFb,60000);
$("survey").onsubmit=async e=>{e.preventDefault();if(fbBusy)return;
  const f=$("survey"),voto=+(f.querySelector("[name=voto]:checked")?.value||0),cons=f.querySelector("[name=cons]:checked")?.value;
  if(!voto){$("fbMsg").textContent=t("fbNeed");return}
  const row={sessione:SID,tour_slug:slugNow,lingua:lang,voto,consiglia:cons==null?null:cons==="1",tappa_preferita:+$("fav").value||null,commento:$("cmt").value.trim().slice(0,1000)||null};
  const btn=$("survey").querySelector("button[type=submit]");fbBusy=true;btn.disabled=true;$("fbMsg").textContent=t("fbSending");
  try{await postFb(row);store.set("tour-gradimento-"+slugNow,1);fillSurvey()}
  catch(err){
    if(err.status==null){setCoda([...coda().filter(r=>r.tour_slug!==row.tour_slug),row]);store.set("tour-gradimento-"+slugNow,1);fillSurvey();$("fbMsg").textContent=t("fbQueued")}
    else $("fbMsg").textContent=t("fbErr");
  }finally{fbBusy=false;if(!store.get("tour-gradimento-"+slugNow))btn.disabled=false}
};
/* app installabile */
let deferred=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;$("install").hidden=false});
$("install").onclick=async()=>{if(!deferred)return;deferred.prompt();await deferred.userChoice.catch(()=>{});deferred=null;$("install").hidden=true};
addEventListener("appinstalled",()=>{$("install").hidden=true});
{const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!navigator.standalone;$("iosHint").hidden=!ios}
/* foto che non si caricano: al loro posto il disegno */
function checkFoto(){document.querySelectorAll(".foto[data-src]:not([data-ok])").forEach(el=>{el.dataset.ok="1";const im=new Image();
  im.onerror=()=>{const s=T.tappe.find(x=>String(x.id||"")===el.dataset.k);if(!s)return;s.rotta=true;el.nextElementSibling?.classList.contains("filigrana")&&el.nextElementSibling.remove();el.outerHTML=art(s)};im.src=el.dataset.src})}
/* --- deterrenti contro copia e screenshot (sul web non si possono impedire del tutto) --- */
const CODICE=SID.replace(/-/g,"").slice(0,6).toUpperCase();
function filigrana(){const d=new Date(),p=n=>String(n).padStart(2,"0");
  const txt=`Battaglia del Solstizio · ${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())} · #${CODICE}`;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="200"><g transform="rotate(-24 180 100)" font-family="Georgia,serif" font-size="15" fill="#fff" fill-opacity=".34" stroke="#000" stroke-opacity=".22" stroke-width=".5"><text x="-10" y="70">${esc(txt)}</text><text x="80" y="160">${esc(txt)}</text></g></svg>`;
  document.documentElement.style.setProperty("--filigrana",`url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`)}
filigrana();setInterval(filigrana,60000);
const campo=el=>!!el?.closest?.("input,textarea,select,[contenteditable]");
document.addEventListener("contextmenu",e=>{if(!campo(e.target))e.preventDefault()});
document.addEventListener("selectstart",e=>{if(!campo(e.target))e.preventDefault()});
document.addEventListener("dragstart",e=>e.preventDefault());
document.addEventListener("copy",e=>{if(!campo(document.activeElement))e.preventDefault()});
document.addEventListener("keydown",e=>{const k=e.key.toLowerCase(),mod=e.ctrlKey||e.metaKey;
  if(mod&&["s","p","u"].includes(k)){e.preventDefault();return}
  if(mod&&k==="c"&&!campo(e.target)){e.preventDefault();return}
  if(e.key==="PrintScreen"||(e.metaKey&&e.shiftKey)||(mod&&e.shiftKey&&["s","3","4","5"].includes(k)))vela(3000)},true);
document.addEventListener("keyup",e=>{if(e.key==="PrintScreen"){vela(3000);try{navigator.clipboard?.writeText?.("")?.catch?.(()=>{})}catch(x){}}},true);
let veloT=null;
function vela(ms){document.documentElement.classList.add("velato");$("velo").hidden=false;clearTimeout(veloT);if(ms)veloT=setTimeout(svela,ms)}
function svela(){if(document.hidden)return;document.documentElement.classList.remove("velato");$("velo").hidden=true}
addEventListener("blur",()=>{if(!campo(document.activeElement))vela()});
addEventListener("focus",()=>svela());
document.addEventListener("visibilitychange",()=>{document.hidden?vela():svela()});
addEventListener("beforeprint",()=>vela());addEventListener("afterprint",()=>svela());
$("velo").addEventListener("click",svela);
const go2=()=>{route();track()};
load().then(()=>{go2();window.addEventListener("hashchange",go2);flushFb()}).catch(e=>{const net=e instanceof TypeError||!navigator.onLine;
  $("status").innerHTML=`${esc(t("error"))}${net?". "+esc(t("net")):` (${esc(e.message)}).`} <button type="button" id="retry">${esc(t("retry"))}</button>`;$("retry").onclick=()=>location.reload()});
}
