// Deterrenti per la pagina dei QR: niente tasto destro, selezione o trascinamento, pagina sfocata quando è in secondo piano.
// La stampa resta permessa: è lo scopo della pagina.
{
  const campo = el => !!el?.closest?.("input,textarea,select");
  document.addEventListener("contextmenu", e => { if (!campo(e.target)) e.preventDefault(); });
  document.addEventListener("selectstart", e => { if (!campo(e.target)) e.preventDefault(); });
  document.addEventListener("dragstart", e => e.preventDefault());
  document.addEventListener("copy", e => { if (!campo(document.activeElement)) e.preventDefault(); });
  const vela = on => document.documentElement.classList.toggle("velato", on);
  let t = null;
  document.addEventListener("visibilitychange", () => vela(document.hidden));
  addEventListener("blur", () => { if (!campo(document.activeElement)) vela(true); });
  addEventListener("focus", () => vela(false));
  document.addEventListener("keyup", e => { if (e.key === "PrintScreen") { vela(true); clearTimeout(t); t = setTimeout(() => vela(false), 3000); } });
  // durante la stampa la pagina non deve risultare sfocata
  addEventListener("beforeprint", () => vela(false));
}
