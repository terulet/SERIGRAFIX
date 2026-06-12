/* ============================================================
   SERIGRAFIX ROSES — js/main.js
   ------------------------------------------------------------
   ⚙️  CONFIGURACIÓN — CAMBIAR AQUÍ LOS DATOS REALES
   ============================================================ */

const CONFIG = {
  // ⚠️ CAMBIAR: número real de WhatsApp SIN espacios, con prefijo de país.
  // Ejemplo real: "34612345678"
  whatsapp: "34600000000",            // ← PLACEHOLDER

  email: "serigrafixprint@gmail.com",

  // ⚠️ CAMBIAR: clave de acceso de Web3Forms (gratis en https://web3forms.com).
  // Mientras siga el placeholder, el botón "Enviar solicitud" abrirá
  // WhatsApp con los datos del formulario ya escritos (la web sigue
  // captando pedidos desde el día 1).
  web3formsKey: "TU_ACCESS_KEY_AQUI"  // ← PLACEHOLDER
};

/* ============================================================
   A partir de aquí no hace falta tocar nada.
   ============================================================ */

const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ---------- 1 · Enlaces de WhatsApp ---------- */
function waUrl(msg = "Hola Serigrafix 👋") {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
}

$$("[data-wa]").forEach(el => {
  el.href = waUrl(el.dataset.msg || "Hola Serigrafix 👋");
  el.target = "_blank";
  el.rel = "noopener";
});

/* Muestra el número formateado en la sección de contacto */
const waLink = $("#waNumberLink");
if (waLink) {
  const n = CONFIG.whatsapp.replace(/\D/g, "");
  if (n && n !== "34600000000") {
    waLink.textContent = "+" + n.replace(/^(\d{2})(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3 $4");
    const pending = waLink.parentElement.querySelector(".pending");
    if (pending) pending.remove();
  }
}

/* ---------- 2 · Header con efecto al hacer scroll ---------- */
const header = $("#header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- 3 · Menú móvil ---------- */
const burger = $("#navToggle");
const nav    = $("#navPanel");

function setMenu(open) {
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  nav.classList.toggle("is-open", open);
  document.body.classList.toggle("nav-open", open);
}

burger.addEventListener("click", () =>
  setMenu(burger.getAttribute("aria-expanded") !== "true")
);

$$("a", nav).forEach(a => a.addEventListener("click", () => setMenu(false)));

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && nav.classList.contains("is-open")) setMenu(false);
});

/* ---------- 4 · Animaciones de aparición (reveal) ---------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = $$(".js-reveal");

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach(el => el.classList.add("is-in"));
} else {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      // pequeño escalonado entre elementos hermanos visibles a la vez
      const siblings = entry.target.parentElement
        ? [...entry.target.parentElement.children].filter(c => c.classList.contains("js-reveal"))
        : [entry.target];
      const idx = Math.max(0, siblings.indexOf(entry.target));
      entry.target.style.transitionDelay = `${Math.min(idx * 70, 350)}ms`;
      entry.target.classList.add("is-in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  revealEls.forEach(el => io.observe(el));
}

/* ---------- 5 · Filtros de la galería ---------- */
const filterBtns = $$(".filter");
const workCards  = $$(".work");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("is-active"));
    btn.classList.add("is-active");

    const f = btn.dataset.filter;
    workCards.forEach(card => {
      const cats = (card.dataset.cat || "").split(/\s+/);
      const show = f === "todos" || cats.includes(f);
      card.classList.toggle("is-hide", !show);
    });
  });
});

/* ---------- 6 · Enlace activo en el menú según scroll ---------- */
const sectionMap = [
  ["#inicio",      "inicio"],
  ["#personaliza", "personaliza"],
  ["#empresas",    "empresas"],
  ["#marcas",      "marcas"],
  ["#flama",       "flama"],
  ["#trabajos",    "trabajos"],
  ["#contacto",    "contacto"]
];

if ("IntersectionObserver" in window) {
  const navLinks = $$(".nav__link");
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = "#" + entry.target.id;
      navLinks.forEach(l =>
        l.classList.toggle("is-active", l.getAttribute("href") === id)
      );
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  sectionMap.forEach(([sel]) => {
    const s = $(sel);
    if (s) spy.observe(s);
  });
}

/* ---------- 7 · Formulario de presupuesto ---------- */
const form   = $("#quoteForm");
const status = $("#formStatus");

function setStatus(msg, type = "") {
  status.textContent = msg;
  status.classList.remove("is-ok", "is-error");
  if (type) status.classList.add(type);
}

function formToMessage(data) {
  const lines = [
    "🧾 *Solicitud de presupuesto — Serigrafix Roses*",
    `• Nombre: ${data.get("nombre") || "—"}`,
    `• Teléfono: ${data.get("telefono") || "—"}`,
    `• Email: ${data.get("email") || "—"}`,
    `• Tipo de pedido: ${data.get("tipo") || "—"}`,
    `• Cantidad aprox.: ${data.get("cantidad") || "—"}`,
    `• Fecha deseada: ${data.get("fecha") || "—"}`,
    `• Mensaje: ${data.get("mensaje") || "—"}`
  ];
  const file = form.querySelector('input[name="archivo"]');
  if (file && file.files.length) {
    lines.push(`• Diseño adjunto: ${file.files[0].name} (lo envío a continuación)`);
  }
  return lines.join("\n");
}

if (form) {
  form.addEventListener("submit", async e => {
    e.preventDefault();

    if (!form.reportValidity()) return;
    if (form.querySelector('input[name="botcheck"]').checked) return; // honeypot

    const data = new FormData(form);
    const keyReady = CONFIG.web3formsKey && !CONFIG.web3formsKey.includes("TU_");

    /* --- Modo provisional: sin Web3Forms → abrir WhatsApp con los datos --- */
    if (!keyReady) {
      setStatus("Abriendo WhatsApp con tu solicitud…");
      window.open(waUrl(formToMessage(data)), "_blank", "noopener");
      setStatus("Solicitud preparada en WhatsApp. Si no se ha abierto, pulsa «Hablar por WhatsApp».", "is-ok");
      return;
    }

    /* --- Modo definitivo: envío por Web3Forms --- */
    data.append("access_key", CONFIG.web3formsKey);
    data.append("subject", "Nueva solicitud de presupuesto — serigrafixroses");
    data.append("from_name", "Web Serigrafix Roses");
    data.delete("botcheck");

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    setStatus("Enviando solicitud…");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data
      });
      const json = await res.json();

      if (json.success) {
        form.reset();
        setStatus("✓ Solicitud enviada. Te responderemos lo antes posible.", "is-ok");
      } else {
        throw new Error(json.message || "Error de envío");
      }
    } catch (err) {
      setStatus("No se pudo enviar el formulario. Escríbenos por WhatsApp o email.", "is-error");
    } finally {
      btn.disabled = false;
    }
  });
}

/* ---------- 8 · Año del footer ---------- */
const year = $("#year");
if (year) year.textContent = new Date().getFullYear();
