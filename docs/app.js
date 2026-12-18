{
const L={
 it:{install:"Installa l'app",iosHint:"Tocca il pulsante Condividi del browser (il quadrato con la freccia verso l'alto), scorri e scegli \"Aggiungi alla schermata Home\", poi conferma con \"Aggiungi\".",fbTitle:"Ti è piaciuta la visita?",fbVote:"Il tuo voto",fbRec:"La consiglieresti a un amico?",yes:"Sì",no:"No",fbFav:"La tappa che ti è piaciuta di più",fbNone:"Nessuna in particolare",fbCmt:"Un commento (facoltativo)",fbPrivacy:"Le risposte sono anonime. Non scrivere nomi, email o altri dati personali.",fbSend:"Invia",fbNeed:"Scegli un voto da 1 a 5 stelle.",fbThanks:"Grazie, la tua risposta è stata registrata.",fbErr:"Invio non riuscito: riprova più tardi.",fbSending:"Invio in corso…",fbQueued:"Sei senza connessione: la risposta è salvata e verrà inviata appena torna la rete.",veil:"Contenuto protetto: tocca qui o torna sulla pagina per continuare.",net:"Nessuna connessione, e il tour non è ancora salvato su questo dispositivo. Riprova quando hai campo.",v1:"1 stella",v2:"2 stelle",v3:"3 stelle",v4:"4 stelle",v5:"5 stelle",name:"Italiano",loading:"Caricamento del tour…",reset:"Azzera progresso",list:"← Elenco",backList:"Torna all'elenco",seen:"Ho visto questa tappa",prev:"← Precedente",next:"Successiva →",finish:"Termina il tour →",done:"Tour completato",thanks:"Grazie della visita",
   secs:"Sezioni del tour",soon:"Tappe in arrivo",other:"Altre tappe",stop1:"tappa",photoNote:"Le foto sono di proprietà dell'Esercito Italiano.",photoLink:"Note sulle immagini",biblio:"Bibliografia",biblioAuto:"Fonti citate nelle tappe",stops:"tappe",about:"circa",minutes:"minuti",viewed:"viste",start:"Inizia il tour",again:"Rivedi dalla prima tappa",resume:n=>"Riprendi dalla tappa "+n,pos:(i,n)=>`Tappa ${i} di ${n}`,know:"Lo sapevi?",image:"Immagine",
   summary:(a,b)=>`Hai visto ${a} tappe su ${b}.`,error:"Impossibile caricare il tour",retry:"Riprova",offline:"Tour salvato su questo dispositivo: funziona anche senza connessione."},
 en:{install:"Install the app",iosHint:"Tap the browser's Share button (the square with an upward arrow), scroll down, choose \"Add to Home Screen\" and confirm with \"Add\".",fbTitle:"Did you enjoy the visit?",fbVote:"Your rating",fbRec:"Would you recommend it to a friend?",yes:"Yes",no:"No",fbFav:"The stop you liked most",fbNone:"None in particular",fbCmt:"A comment (optional)",fbPrivacy:"Answers are anonymous. Please do not write names, emails or other personal data.",fbSend:"Send",fbNeed:"Choose a rating from 1 to 5 stars.",fbThanks:"Thank you, your answer has been recorded.",fbErr:"Sending failed: please try again later.",fbSending:"Sending…",fbQueued:"You are offline: your answer is saved and will be sent as soon as you are back online.",veil:"Protected content: tap here or return to the page to continue.",net:"No connection, and the tour is not saved on this device yet. Try again when you have signal.",v1:"1 star",v2:"2 stars",v3:"3 stars",v4:"4 stars",v5:"5 stars",name:"English",loading:"Loading the tour…",reset:"Reset progress",list:"← List",backList:"Back to the list",seen:"I have seen this stop",prev:"← Previous",next:"Next →",finish:"Finish the tour →",done:"Tour completed",thanks:"Thank you for visiting",
   secs:"Tour sections",soon:"Stops coming soon",other:"Other stops",stop1:"stop",photoNote:"Photos are the property of the Italian Army.",photoLink:"Image notice",biblio:"Bibliography",biblioAuto:"Sources cited in the stops",stops:"stops",about:"about",minutes:"minutes",viewed:"seen",start:"Start the tour",again:"See again from the first stop",resume:n=>"Resume from stop "+n,pos:(i,n)=>`Stop ${i} of ${n}`,know:"Did you know?",image:"Image",
   summary:(a,b)=>`You saw ${a} of ${b} stops.`,error:"Could not load the tour",retry:"Try again",offline:"Tour saved on this device: it also works without a connection."},
 de:{install:"App installieren",iosHint:"Tippen Sie auf die Teilen-Taste des Browsers (das Quadrat mit dem Pfeil nach oben), wählen Sie \"Zum Home-Bildschirm\" und bestätigen Sie mit \"Hinzufügen\".",fbTitle:"Hat Ihnen der Besuch gefallen?",fbVote:"Ihre Bewertung",fbRec:"Würden Sie ihn weiterempfehlen?",yes:"Ja",no:"Nein",fbFav:"Die Station, die Ihnen am besten gefallen hat",fbNone:"Keine bestimmte",fbCmt:"Ein Kommentar (optional)",fbPrivacy:"Die Antworten sind anonym. Bitte keine Namen, E-Mails oder andere persönliche Daten angeben.",fbSend:"Senden",fbNeed:"Wählen Sie eine Bewertung von 1 bis 5 Sternen.",fbThanks:"Danke, Ihre Antwort wurde gespeichert.",fbErr:"Senden fehlgeschlagen: bitte später erneut versuchen.",fbSending:"Wird gesendet…",fbQueued:"Sie sind offline: Ihre Antwort ist gespeichert und wird gesendet, sobald wieder eine Verbindung besteht.",veil:"Geschützter Inhalt: hier tippen oder zur Seite zurückkehren, um fortzufahren.",net:"Keine Verbindung, und der Rundgang ist noch nicht auf diesem Gerät gespeichert. Bitte erneut versuchen, wenn Empfang besteht.",v1:"1 Stern",v2:"2 Sterne",v3:"3 Sterne",v4:"4 Sterne",v5:"5 Sterne",name:"Deutsch",loading:"Rundgang wird geladen…",reset:"Fortschritt zurücksetzen",list:"← Liste",backList:"Zurück zur Liste",seen:"Diese Station habe ich gesehen",prev:"← Zurück",next:"Weiter →",finish:"Rundgang beenden →",done:"Rundgang abgeschlossen",thanks:"Danke für Ihren Besuch",
   secs:"Abschnitte der Tour",soon:"Stationen folgen",other:"Weitere Stationen",stop1:"Station",photoNote:"Die Fotos sind Eigentum des italienischen Heeres.",photoLink:"Hinweise zu den Bildern",biblio:"Bibliografie",biblioAuto:"In den Stationen zitierte Quellen",stops:"Stationen",about:"etwa",minutes:"Minuten",viewed:"gesehen",start:"Rundgang starten",again:"Von der ersten Station ansehen",resume:n=>"Weiter bei Station "+n,pos:(i,n)=>`Station ${i} von ${n}`,know:"Wussten Sie schon?",image:"Bild",
   summary:(a,b)=>`Sie haben ${a} von ${b} Stationen gesehen.`,error:"Der Rundgang konnte nicht geladen werden",retry:"Erneut versuchen",offline:"Rundgang auf diesem Gerät gespeichert: funktioniert auch ohne Verbindung."},
 fr:{install:"Installer l'application",iosHint:"Touchez le bouton Partager du navigateur (le carré avec une flèche vers le haut), choisissez \"Sur l'écran d'accueil\" puis confirmez avec \"Ajouter\".",fbTitle:"La visite vous a plu ?",fbVote:"Votre note",fbRec:"La recommanderiez-vous à un ami ?",yes:"Oui",no:"Non",fbFav:"L'étape que vous avez préférée",fbNone:"Aucune en particulier",fbCmt:"Un commentaire (facultatif)",fbPrivacy:"Les réponses sont anonymes. N'écrivez pas de noms, d'e-mails ni d'autres données personnelles.",fbSend:"Envoyer",fbNeed:"Choisissez une note de 1 à 5 étoiles.",fbThanks:"Merci, votre réponse a été enregistrée.",fbErr:"Échec de l'envoi : réessayez plus tard.",fbSending:"Envoi en cours…",fbQueued:"Vous êtes hors ligne : votre réponse est enregistrée et sera envoyée dès le retour de la connexion.",veil:"Contenu protégé : touchez ici ou revenez sur la page pour continuer.",net:"Pas de connexion, et la visite n'est pas encore enregistrée sur cet appareil. Réessayez quand vous aurez du réseau.",v1:"1 étoile",v2:"2 étoiles",v3:"3 étoiles",v4:"4 étoiles",v5:"5 étoiles",name:"Français",loading:"Chargement de la visite…",reset:"Réinitialiser",list:"← Liste",backList:"Retour à la liste",seen:"J'ai vu cette étape",prev:"← Précédente",next:"Suivante →",finish:"Terminer la visite →",done:"Visite terminée",thanks:"Merci de votre visite",
   secs:"Sections de la visite",soon:"Étapes à venir",other:"Autres étapes",stop1:"étape",photoNote:"Les photos sont la propriété de l'Armée italienne.",photoLink:"Mentions sur les images",biblio:"Bibliographie",biblioAuto:"Sources citées dans les étapes",stops:"étapes",about:"environ",minutes:"minutes",viewed:"vues",start:"Commencer la visite",again:"Revoir depuis la première étape",resume:n=>"Reprendre à l'étape "+n,pos:(i,n)=>`Étape ${i} sur ${n}`,know:"Le saviez-vous ?",image:"Image",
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
  if(s.immagine&&!s.rotta&&/^https?:\/\/[^"'()\\\s]+$/i.test(s.immagine))
    // immagine come sfondo (niente "salva immagine" con pressione lunga) con filigrana sopra; risoluzione invariata
    return `<div class="foto" role="img" aria-label="${esc(s.titolo)}" data-k="${esc(s.id||"")}" data-src="${esc(s.immagine)}" style="background-image:url('${esc(s.immagine)}')"></div><div class="filigrana" aria-hidden="true"></div>`;
  // disegni a tema Grande Guerra; i vecchi valori da museo restano validi e vengono ricondotti ai nuovi
  const c=s.colori, k={quadro:"trincea",vaso:"bunker",statua:"galleria"}[s.disegno]||s.disegno||"trincea";
  const a=col(c,0,"#6b7a45"),b=col(c,1,"#8a7350"),d=col(c,2,"#c9a227");
  const g="cl"+(art.n=(art.n||0)+1); // id unico: un gradiente in una vista nascosta non verrebbe disegnato
  const cielo=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d9479"/><stop offset="1" stop-color="#c9c3a8"/></linearGradient></defs><rect width="400" height="300" fill="url(#${g})"/>`;
  const svg=x=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${x}</svg>`;
  const filo=(y,x0,x1)=>{let o="";for(let x=x0;x<=x1;x+=46)o+=`<path d="M${x} ${y+34}l4-44" stroke="#3b2f22" stroke-width="5"/>`;
    for(let x=x0;x<x1;x+=12)o+=`<path d="M${x} ${y}l6 -5m0 5l-6 -5" stroke="#2a2520" stroke-width="1.6"/>`;
    return o+`<path d="M${x0} ${y}C${x0+60} ${y-14} ${x1-60} ${y+14} ${x1} ${y}M${x0} ${y+14}C${x0+60} ${y+2} ${x1-60} ${y+26} ${x1} ${y+12}" stroke="#2a2520" stroke-width="2" fill="none"/>`};
  if(k==="bunker")return svg(`${cielo}
    <path d="M0 150C90 118 170 128 260 110S380 120 400 112V300H0z" fill="${a}"/>
    <path d="M0 196C120 176 260 186 400 170V300H0z" fill="#4b5233"/>
    <path d="M96 222V152c0-20 18-34 40-36h128c22 2 40 16 40 36v70z" fill="#a3a08f"/>
    <path d="M96 152c0-20 18-34 40-36h128c22 2 40 16 40 36z" fill="#b9b6a5"/><path d="M200 116h64c22 2 40 16 40 36v70h-104z" fill="#000" opacity=".12"/>
    <rect x="140" y="160" width="120" height="16" rx="2" fill="#1d1f16"/><rect x="146" y="176" width="108" height="5" fill="#000" opacity=".25"/>
    <path d="M86 222h228v14H86z" fill="#6f6a57"/><path d="M60 236c50-10 230-10 280 0v64H60z" fill="${b}"/>
    ${[0,1,2,3,4].map(i=>`<ellipse cx="${84+i*30}" cy="244" rx="16" ry="9" fill="#c2b48c" stroke="#7d6c48"/>`).join("")}
    ${[0,1,2,3].map(i=>`<ellipse cx="${232+i*30}" cy="244" rx="16" ry="9" fill="#c2b48c" stroke="#7d6c48"/>`).join("")}
    <path d="M120 120l6-14 10 10M290 124l-4-16-10 12" stroke="${a}" stroke-width="6" fill="none"/>`);
  if(k==="galleria")return svg(`<rect width="400" height="300" fill="#5d5544"/>
    <path d="M0 0h400v300H0z" fill="#4a4436"/><path d="M0 40c60 20 90-10 150 6s110-20 170 0 80-6 80-6V0H0z" fill="#6b624e"/>
    <path d="M90 300V150C90 84 142 52 200 52s110 32 110 98v150z" fill="#17150f"/>
    <path d="M130 300V170c0-42 30-66 70-66s70 24 70 66v130z" fill="#2a2519"/>
    <path d="M168 300v-96c0-20 14-32 32-32s32 12 32 32v96z" fill="${d}" opacity=".35"/>
    <circle cx="200" cy="196" r="9" fill="${d}"/><circle cx="200" cy="196" r="22" fill="${d}" opacity=".18"/>
    <path d="M96 300V150M304 300V150" stroke="${b}" stroke-width="14"/><path d="M90 150C96 96 140 64 200 62s104 34 110 88" stroke="${b}" stroke-width="12" fill="none"/>
    <path d="M140 300V174M260 300V174M134 176c6-32 30-50 66-50s60 18 66 50" stroke="${b}" stroke-width="8" fill="none" opacity=".75"/>
    <path d="M150 300l30-60M250 300l-30-60" stroke="#8a7d5c" stroke-width="3" opacity=".6"/><path d="M175 244h50M168 262h64M160 282h80" stroke="#8a7d5c" stroke-width="4" opacity=".6"/>`);
  if(k==="fiume")return svg(`${cielo}
    <path d="M0 140C70 104 150 96 230 110s130 18 170 6V300H0z" fill="${a}"/>
    <path d="M0 150C80 140 140 126 210 134s120 6 190 10v40H0z" fill="#4b5233" opacity=".6"/>
    <path d="M0 190h400v110H0z" fill="#b8ad8d"/>
    <path d="M0 212C90 198 170 226 260 210s110-6 140 0v56C320 280 240 252 150 268S40 270 0 262z" fill="#5f7b82"/>
    <path d="M30 232c40-6 70 4 110-2M180 246c40-8 80 4 130-4M60 252c30-2 50 2 80 0" stroke="#c9d6d4" stroke-width="2" fill="none" opacity=".7"/>
    ${[0,1,2,3,4,5].map(i=>`<rect x="${70+i*44}" y="${222+(i%2)*4}" width="34" height="12" rx="6" fill="#3d3528"/>`).join("")}
    <path d="M60 222h296" stroke="${b}" stroke-width="5"/><path d="M60 214h296" stroke="${b}" stroke-width="2"/>
    ${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${66+i*40} 222v-8" stroke="${b}" stroke-width="2"/>`).join("")}
    <path d="M300 112l6-30 6 30M340 118l5-22 5 22" fill="#3b4026"/><text x="18" y="290" font-family="Oswald,sans-serif" font-size="14" fill="#3f4a2a" opacity=".55">PIAVE</text>`);
  if(k==="reticolato")return svg(`${cielo}
    <path d="M0 170C100 150 300 160 400 146V300H0z" fill="${b}"/><path d="M0 230c90-14 300-8 400-20V300H0z" fill="#6d5a3a"/>
    <circle cx="90" cy="250" r="16" fill="#5a4a30"/><circle cx="300" cy="262" r="22" fill="#5a4a30"/><circle cx="300" cy="262" r="12" fill="#3f3322"/>
    ${filo(178,20,380)}${filo(214,0,400)}
    <path d="M330 168l20-60M330 168l-14-40" stroke="#3b2f22" stroke-width="4"/>`);
  return svg(`${cielo}
    <path d="M0 120C100 100 200 112 300 98s80 4 100 0V300H0z" fill="${a}" opacity=".65"/>
    ${filo(116,10,390)}
    <path d="M0 150h400v150H0z" fill="#5a4a30"/>
    <path d="M0 150h400v18H0z" fill="${b}"/>
    ${[0,1,2,3,4,5,6,7,8].map(i=>`<ellipse cx="${22+i*46}" cy="152" rx="24" ry="11" fill="#c2b48c" stroke="#7d6c48" stroke-width="2"/><ellipse cx="${45+i*46}" cy="138" rx="24" ry="11" fill="#cbbd95" stroke="#7d6c48" stroke-width="2"/>`).join("")}
    <path d="M0 168h400v70H0z" fill="#6b5a3c"/>
    ${[0,1,2,3,4,5,6,7,8,9].map(i=>`<path d="M${i*44} 168v70" stroke="#4a3d28" stroke-width="5"/>`).join("")}
    <path d="M0 182h400M0 206h400" stroke="#4a3d28" stroke-width="3" opacity=".7"/>
    <path d="M0 238h400v62H0z" fill="#3f3322"/>
    ${[0,1,2,3,4,5,6,7,8,9,10].map(i=>`<rect x="${i*38+4}" y="246" width="30" height="40" fill="#7d6a48" transform="skewX(-12)"/>`).join("")}
    <path d="M232 168l16-40M236 166l18-36" stroke="#2a2520" stroke-width="3"/><circle cx="250" cy="126" r="5" fill="#2a2520"/>
    <path d="M300 154c0-14 10-22 22-22s22 8 22 22z" fill="${a}"/><path d="M296 154h52" stroke="#3b4026" stroke-width="4"/>`);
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
  // testata: la prima foto d'epoca del tour fa da sfondo, velata di verde
  const f=T.tappe.find(s=>s.immagine&&!s.rotta&&/^https?:\/\/[^"'()\\\s]+$/i.test(s.immagine));
  document.querySelector("#home header").style.setProperty("--testata",f?`url("${f.immagine}")`:"none");
  const done=T.tappe.filter((s,i)=>seen.has(sid(s,i))).length;
  $("meta").innerHTML=`<span><b>${T.tappe.length}</b> ${t(T.tappe.length===1?"stop1":"stops")}</span>${minutes()?`<span>${t("about")} <b>${minutes()}</b> ${t("minutes")}</span>`:""}<span><b>${done}</b> ${t("viewed")}</span>`;
  $("sezioni").hidden=!T.sezioni.length;$("sezioni").setAttribute("aria-label",t("secs"));
  $("sezioni").innerHTML=T.sezioni.length?`<h2 class="vis">${esc(t("secs"))}</h2>`+T.sezioni.map(z=>{
    const tt=T.tappe.filter(s=>s.sezione===z.n),f=tt.find(s=>s.immagine&&!s.rotta);
    const fig=f?art(f):art({titolo:z.titolo,disegno:z.disegno||tt[0]?.disegno});
    return `<button class="sez" data-sez="${z.n}" ${tt.length?"":"disabled"}><span class="sez-fig">${fig}</span>
      <span class="sez-txt"><b>${z.n}</b><strong>${esc(z.titolo)}</strong><small>${tt.length?tt.length+" "+esc(t(tt.length===1?"stop1":"stops")):esc(t("soon"))}</small></span></button>`}).join(""):"";
  let prevSez;
  $("list").innerHTML=T.tappe.map((s,i)=>{let h="";
    if(T.sezioni.length&&s.sezione!==prevSez){prevSez=s.sezione;const z=T.sezioni.find(q=>q.n===s.sezione);
      h=`<li class="sez-h" id="sez-${s.sezione||0}"><h2 tabindex="-1">${z?`<span>${z.n}</span>${esc(z.titolo)}`:esc(t("other"))}</h2>${z?.descrizione?`<p>${esc(z.descrizione)}</p>`:""}</li>`}
    return h+`<li class="${seen.has(sid(s,i))?"done":""}"><a href="#${sid(s,i)}">
    <span class="num">${i+1}</span><span><h3>${esc(s.titolo)}</h3><small>${esc(s.sala||"")}${s.durata?" · "+esc(s.durata)+" min":""}</small></span>
    <span class="thumb">${art(s)}</span></a></li>`}).join("");
  const firstOpen=T.tappe.findIndex((s,i)=>!seen.has(sid(s,i)));
  $("go").textContent=done===0?t("start"):firstOpen<0?t("again"):t("resume")(firstOpen+1);
  renderBiblio();
  prog();checkFoto();
}

function renderBiblio(){
  // un indirizzo web dentro una voce diventa un link
  const voce=s=>esc(s).replace(/https:\/\/[^\s<]+/g,u=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`);
  const lista=a=>`<ol>${a.map(s=>`<li>${voce(s)}</li>`).join("")}</ol>`;
  $("biblio").hidden=!T.biblio.length&&!T.biblioAuto.length;
  $("biblioList").innerHTML=(T.biblio.length?lista(T.biblio):"")+(T.biblioAuto.length?`<h3>${esc(t("biblioAuto"))}</h3>`+lista(T.biblioAuto):"");
}
let cur=0;
function renderStop(i){
  cur=i;const s=T.tappe[i],n=T.tappe.length;
  $("pos").textContent=t("pos")(i+1,n);
  $("hero").innerHTML=art(s);
  $("room").textContent=[T.sezioni.find(z=>z.n===s.sezione)?.titolo,s.sala,s.durata?s.durata+" min":""].filter(Boolean).join(" · ");
  $("sTitle").textContent=s.titolo;
  $("sBody").innerHTML=String(s.descrizione||"").split(/\n+/).filter(Boolean).map(p=>`<p>${esc(p)}</p>`).join("")
    +(s.citazione?`<figure class="cit"><blockquote>${String(s.citazione).split(/\n+/).filter(Boolean).map(p=>`<p>${esc(p)}</p>`).join("")}</blockquote>${s.citAutore?`<figcaption>${esc(s.citAutore)}</figcaption>`:""}</figure>`:"")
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

$("sezioni").onclick=e=>{const b=e.target.closest(".sez");if(!b||b.disabled)return;
  const h=document.getElementById("sez-"+b.dataset.sez);if(h){h.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});h.querySelector("h2").focus({preventScroll:true})}};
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
    citazione:tr(x,"citazione"),citAutore:x.citazione_autore||"",sezione:x.sezione>=1&&x.sezione<=4?+x.sezione:null,
    disegno:x.disegno,colori:x.colori,immagine:img(x.immagine_path),
    credito:x.credito_tipo||x.credito_autore||x.credito_licenza?{tipo:x.credito_tipo,autore:x.credito_autore,opera:x.credito_opera,editore:x.credito_editore,anno:x.credito_anno,pagina:x.credito_pagina,licenza:x.credito_licenza,nota:tr(x,"credito_nota")}:null}))};
  // sezioni: al massimo 4, titoli tradotti in traduzioni[lingua].sezioni[n]
  const ts=r.traduzioni?.[lang]?.sezioni;
  T.sezioni=(Array.isArray(r.sezioni)?r.sezioni:[]).slice(0,4).map((z,k)=>({n:k+1,
    titolo:(typeof ts?.[k]?.titolo==="string"&&ts[k].titolo.trim())||String(z?.titolo||"").trim()||"—",
    descrizione:(typeof ts?.[k]?.descrizione==="string"&&ts[k].descrizione.trim())||String(z?.descrizione||""),
    disegno:z?.disegno})).filter(z=>z.titolo!=="—"||T.tappe.some(s=>s.sezione===z.n));
  // il percorso segue l'ordine delle sezioni, e dentro ogni sezione l'ordine delle tappe
  const ok=new Set(T.sezioni.map(z=>z.n));
  T.tappe.forEach(s=>{if(!ok.has(s.sezione))s.sezione=null});
  T.tappe=T.tappe.map((s,k)=>[s,k]).sort((a,b)=>(a[0].sezione||9)-(b[0].sezione||9)||a[1]-b[1]).map(x=>x[0]);
  // bibliografia: le voci scritte nell'admin, più le fonti indicate nelle tappe (senza doppioni)
  const vista=new Set(),uniche=a=>a.filter(x=>{const k=x.toLowerCase().replace(/\s+/g," ").trim();if(!k||vista.has(k))return false;vista.add(k);return true});
  T.biblio=uniche((Array.isArray(r.bibliografia)?r.bibliografia:[]).filter(x=>typeof x==="string").map(x=>x.trim()));
  T.biblioAuto=uniche(r.tappe.flatMap(x=>[
    x.credito_opera?[x.credito_autore,x.credito_opera,x.credito_editore,x.credito_anno].filter(Boolean).join(", "):"",
    typeof x.citazione_autore==="string"?x.citazione_autore.trim():""]).filter(Boolean));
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
  // testi e foto arrivano dal sito stesso (Cloudflare), non direttamente dal database
  const r=await fetch(`api/tour?tour=${encodeURIComponent(slug)}`,{headers:{accept:"application/json"}});
  if(r.status===404)throw new Error("tour non trovato");
  if(!r.ok)throw new Error("HTTP "+r.status);
  const d=await r.json().catch(()=>null),t=Array.isArray(d)?d[0]:d&&typeof d==="object"&&!d.errore?d:null;
  if(!t||typeof t!=="object")throw new Error("tour non trovato");
  const txt=v=>typeof v==="string"?v:v==null?"":String(v);
  t.tappe=(Array.isArray(t.tappe)?t.tappe:[]).filter(x=>x&&typeof x==="object").map(x=>({...x,titolo:txt(x.titolo)||"—",sala:txt(x.sala),descrizione:txt(x.descrizione),curiosita:txt(x.curiosita),citazione:txt(x.citazione),citazione_autore:txt(x.citazione_autore),
    durata_min:Number.isFinite(+x.durata_min)&&+x.durata_min>0?Math.min(600,Math.round(+x.durata_min)):null,colori:Array.isArray(x.colori)?x.colori:null,
    immagine_path:typeof x.immagine_path==="string"?x.immagine_path:"",traduzioni:x.traduzioni&&typeof x.traduzioni==="object"?x.traduzioni:{}}));
  if(!t.tappe.length)throw new Error("tour senza tappe");
  t.titolo=txt(t.titolo);t.intro=txt(t.intro);t.museo=txt(t.museo);if(!t.traduzioni||typeof t.traduzioni!=="object")t.traduzioni={};
  const img=p=>p?new URL("img/"+p.split("/").map(encodeURIComponent).join("/"),location.href).href:"";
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
// iPhone e iPad non mostrano l'invito automatico: il pulsante apre le istruzioni per "Aggiungi alla schermata Home"
const IOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const INSTALLATA=navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;
$("install").onclick=async()=>{
  if(IOS){const h=$("iosHint");h.hidden=!h.hidden;if(!h.hidden)h.scrollIntoView({block:"nearest",behavior:"smooth"});return}
  if(!deferred)return;deferred.prompt();await deferred.userChoice.catch(()=>{});deferred=null;$("install").hidden=true};
addEventListener("appinstalled",()=>{$("install").hidden=true;$("iosHint").hidden=true});
if(IOS&&!INSTALLATA)$("install").hidden=false;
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
