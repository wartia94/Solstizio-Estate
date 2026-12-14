// Verifica Cloudflare Turnstile sul login admin: si attiva solo se config.js contiene turnstileSiteKey
window.captcha=(()=>{
  const key=(window.TOUR_CONFIG||{}).turnstileSiteKey;let token=null,wid=null;
  function mount(el){if(!key||!el)return;el.hidden=false;
    const s=document.createElement("script");s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";s.async=true;
    s.onload=()=>{wid=window.turnstile.render(el,{sitekey:key,language:"it",callback:t=>{token=t},"expired-callback":()=>{token=null},"error-callback":()=>{token=null}})};
    document.head.append(s)}
  return {on:!!key,mount,get:()=>token,reset(){token=null;if(wid!==null&&window.turnstile)window.turnstile.reset(wid)}};
})();
