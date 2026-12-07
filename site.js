// ---- Configuración: pon aquí el enlace del Discord cuando exista (déjalo vacío mientras tanto) ----
const DISCORD_URL = "https://discord.gg/eFJdPbFxGN";

// Discord
const dc = document.getElementById("discord");
if (DISCORD_URL) {
  dc.href = DISCORD_URL; dc.target = "_blank"; dc.rel = "noopener"; dc.removeAttribute("data-soon");
  dc.querySelector("span").textContent = "Únete al servidor";
  // Enlaces extra (menú y pie): se muestran solo cuando hay enlace
  document.querySelectorAll("[data-discord]").forEach((el) => {
    el.hidden = false;
    const a = el.matches("a") ? el : el.querySelector("a");
    if (a) { a.href = DISCORD_URL; a.target = "_blank"; a.rel = "noopener"; }
  });
} else {
  dc.addEventListener("click", (e) => e.preventDefault());
}

// Pestañas con imagen y texto sincronizados
function tabs(tabsId, stageId, textId) {
  const bar = document.getElementById(tabsId), media = [...document.querySelectorAll(`#${stageId} img`)], text = [...document.querySelectorAll(`#${textId} > div`)];
  const btns = [...bar.querySelectorAll("button")];
  const go = (i) => {
    btns.forEach((b, k) => b.setAttribute("aria-selected", String(k === i)));
    media.forEach((m, k) => m.classList.toggle("on", k === i));
    text.forEach((t, k) => t.classList.toggle("on", k === i));
  };
  btns.forEach((b, i) => b.addEventListener("click", () => { go(i); clearInterval(timer); }));
  let cur = 0, timer = null;
  const start = () => { timer = setInterval(() => { cur = (cur + 1) % btns.length; go(cur); }, 6500); };
  bar.closest("section").addEventListener("mouseenter", () => clearInterval(timer));
  const io = new IntersectionObserver((e) => { if (e[0].isIntersecting && !timer) start(); }, { threshold: .4 });
  io.observe(bar);
  btns.forEach((b, i) => b.addEventListener("click", () => { cur = i; }));
}
tabs("tabs-ifuel", "stage-ifuel", "text-ifuel");
tabs("tabs-opt", "stage-opt", "text-opt");

// Aparición al hacer scroll
const rev = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rev.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach((el) => rev.observe(el));

// Cabecera con fondo al bajar
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("nav--solid", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// Vídeos en ventana
const modal = document.getElementById("modal"), mv = document.getElementById("modal-video");
const closeModal = () => { mv.pause(); mv.removeAttribute("src"); mv.load(); modal.hidden = true; };
document.querySelectorAll("[data-video]").forEach((b) => b.addEventListener("click", () => { mv.src = b.dataset.video; modal.hidden = false; mv.play().catch(() => {}); }));
modal.addEventListener("click", (e) => { if (e.target === modal || e.target.classList.contains("modal__x")) closeModal(); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

// El vídeo de portada se pausa si el usuario prefiere menos movimiento
if (matchMedia("(prefers-reduced-motion: reduce)").matches) document.querySelector(".hero__video")?.pause();

// Vídeos de YouTube: se carga el reproductor solo al pulsar (la página pesa menos)
document.querySelectorAll("[data-yt]").forEach((b) => b.addEventListener("click", () => {
  mv.removeAttribute("src"); mv.hidden = true;
  const f = document.createElement("iframe");
  f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`;
  f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.className = "modal__frame";
  modal.append(f); modal.hidden = false;
}));
const stopYT = () => { modal.querySelector(".modal__frame")?.remove(); mv.hidden = false; };
modal.addEventListener("click", (e) => { if (e.target === modal || e.target.classList.contains("modal__x")) stopYT(); });
addEventListener("keydown", (e) => { if (e.key === "Escape") stopYT(); });
