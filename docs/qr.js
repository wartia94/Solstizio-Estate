{
const C=window.TOUR_CONFIG,$=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const base=new URL("./",location.href).href;
let tours=[];
async function api(q){const r=await fetch(q,{headers:{accept:"application/json"}});if(!r.ok)throw new Error("HTTP "+r.status);return r.json()}
function svg(text){const q=qrcode(0,"M");q.addData(text);q.make();return q.createSvgTag({cellSize:4,margin:2,scalable:true})}
function render(){
  const t=tours.find(x=>x.slug===$("tour").value);if(!t)return;
  const home=t.slug===(C.tour||"")?base:`${base}?tour=${encodeURIComponent(t.slug)}`; // tour principale: indirizzo pulito
  const cards=[{n:"",titolo:"Inizio del tour",sala:t.museo,url:home,cta:"Inquadra per iniziare la visita"}]
    .concat(t.tappe.map((s,i)=>({n:i+1,titolo:s.titolo,sala:s.sala,url:`${home}#p-${s.id.slice(0,8)}`,cta:"Inquadra per leggere la scheda"})));
  $("grid").innerHTML=cards.map(c=>`<div class="card"><span class="tour">${esc(t.titolo)}</span>${c.n?`<span class="n">${c.n}</span>`:""}
    <h2>${esc(c.titolo)}</h2>${c.sala?`<span class="sala">${esc(c.sala)}</span>`:""}${svg(c.url)}<span class="cta">${esc(c.cta)}</span><span class="url">${esc(c.url)}</span></div>`).join("");
  $("msg").textContent=`${t.tappe.length} tappe più il QR di inizio. Il link di ogni tappa resta valido anche se cambi l'ordine o il titolo.`;
  setCols();
}
function setCols(){const n=+$("size").value;let st=$("pst");if(!st){st=document.createElement("style");st.id="pst";document.head.append(st)}
  st.textContent=`@media print{.grid{grid-template-columns:repeat(${n},1fr)}${n===1?".card{page-break-after:always;min-height:240mm;justify-content:center}.card svg{width:110mm;height:110mm}.card h2{font-size:34pt}":""}${n===3?".card svg{width:45mm;height:45mm}":""}}`}
$("tour").onchange=render;$("size").onchange=setCols;$("print").onclick=()=>window.print();
if(typeof qrcode!=="function"){$("msg").textContent="Impossibile caricare il generatore di QR: controlla la connessione e ricarica la pagina."}else api("api/tours")
  .then(d=>{tours=(Array.isArray(d)?d:[]).filter(t=>Array.isArray(t.tappe)&&t.tappe.length);
    // stessa numerazione della pagina dei visitatori: prima per sezione, poi per ordine
    for(const t of tours)t.tappe=t.tappe.map((s,k)=>[s,k]).sort((a,b)=>(a[0].sezione>=1&&a[0].sezione<=4?a[0].sezione:9)-(b[0].sezione>=1&&b[0].sezione<=4?b[0].sezione:9)||(a[0].ordine??a[1])-(b[0].ordine??b[1])).map(x=>x[0]);if(!tours.length){$("msg").textContent="Nessun tour pubblicato.";return}
    $("tour").innerHTML=tours.map(t=>`<option value="${esc(t.slug)}">${esc(t.titolo)}</option>`).join("");
    const want=new URLSearchParams(location.search).get("tour");if(want&&tours.some(t=>t.slug===want))$("tour").value=want;render()})
  .catch(e=>{$("msg").textContent="Impossibile caricare i tour ("+e.message+")."});
}
