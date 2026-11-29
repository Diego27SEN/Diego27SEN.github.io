/* =========================================================
   Diego Benites — Página de detalle (Microbe OPS)
   Render de galería, ficha técnica y características.
   ========================================================= */

(() => {
  "use strict";

  const PROJECT = {
    tags: ["Unity 6", "C#", "UI Toolkit", "Cloud Code", "Multiplayer"],

    media: [
      {
        type: "image",
        src: "../image/MicrobeOps.png",
        alt: "Captura de Microbe OPS",
        thumb: "../image/MicrobeOps.png"
      },
      {
        type: "video",
        src: "../image/MicrobeOps.mp4",
        poster: "../image/MicrobeOps.png",
        alt: "Vista previa en movimiento de Microbe OPS",
        thumb: "../image/MicrobeOps.png"
      }
    ],

    tech: [
      { label: "Motor", value: "Unity 6 (6000.3.23f1)" },
      { label: "Lenguaje", value: "C#" },
      { label: "Género", value: "Estrategia por turnos 2D" },
      { label: "Plataforma", value: "PC" },
      { label: "Modos", value: "Vs IA · Local · Online 1v1" },
      { label: "Red", value: "Autoridad en servidor (Cloud Code)" },
      { label: "Interfaz", value: "UI Toolkit" },
      { label: "Estado", value: "Prototipo funcional" }
    ],

    features: [
      "Tablero de 12×6 con cinco organismos ocultos por jugador, cada uno con una forma distinta.",
      "Dado de 9 caras que decide la acción: 1 disparo, 2 disparos, misil de área 2×2 o reubicar (y curar) un organismo.",
      "Turnos de 30 segundos; gana quien elimina todos los organismos rivales.",
      "Modo online 1 contra 1 con autoridad en el servidor: el dado, los turnos, el reloj y el tablero rival los controla Unity Cloud Code.",
      "Reglas puras en C# sin dependencias de Unity, compartidas entre cliente y servidor.",
      "Pruebas del módulo de servidor con `dotnet test`."
    ],

    links: [
      {
        label: "Ver código en GitHub",
        url: "https://github.com/Diego27SEN/Microbe_OPS",
        solid: true
      },
      {
        label: "Juega en itch.io",
        url: "https://b3nny-7.itch.io",
        solid: false
      }
    ]
  };

  const $ = (selector) => document.querySelector(selector);

  const arrowIcon = `
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`;

  /* ---------- Tags y acciones ---------- */
  function renderTags() {
    const el = $("#pTags");
    if (!el) return;
    el.innerHTML = PROJECT.tags
      .map((tag) => `<li>${tag}</li>`)
      .join("");
  }

  function renderActions() {
    const el = $("#pActions");
    if (!el) return;
    el.innerHTML = PROJECT.links
      .map((link) => {
        const cls = link.solid ? "btn btn--solid" : "btn btn--ghost";
        const external = link.url.startsWith("http") ? ' target="_blank" rel="noopener"' : "";
        return `<a class="${cls}" href="${link.url}"${external}>${link.label} ${arrowIcon}</a>`;
      })
      .join("");
  }

  /* ---------- Galería ---------- */
  let activeIndex = 0;

  function renderViewer() {
    const viewer = $("#galleryViewer");
    if (!viewer) return;
    const item = PROJECT.media[activeIndex];

    if (item.type === "video") {
      viewer.innerHTML = `
        <video controls preload="metadata" poster="${item.poster}" playsinline>
          <source src="${item.src}" type="video/mp4" />
          Tu navegador no soporta video.
        </video>`;
    } else {
      viewer.innerHTML = `<img src="${item.src}" alt="${item.alt}" loading="lazy" />`;
    }
  }

  function renderThumbs() {
    const el = $("#galleryThumbs");
    if (!el) return;

    el.innerHTML = PROJECT.media
      .map((item, index) => {
        const badge =
          item.type === "video"
            ? `<span class="p-thumb__badge"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>`
            : "";
        return `
          <button type="button" class="p-thumb${index === activeIndex ? " is-active" : ""}"
                  data-index="${index}" aria-label="Ver ${item.alt}">
            <img src="${item.thumb}" alt="" loading="lazy" />
            ${badge}
          </button>`;
      })
      .join("");

    el.querySelectorAll(".p-thumb").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        activeIndex = Number(thumb.dataset.index);
        renderViewer();
        renderThumbs();
      });
    });
  }

  /* ---------- Ficha técnica ---------- */
  function renderSheet() {
    const el = $("#techSheet");
    if (!el) return;
    el.innerHTML = PROJECT.tech
      .map((row) => `<div><dt>${row.label}</dt><dd>${row.value}</dd></div>`)
      .join("");
  }

  /* ---------- Características ---------- */
  function renderFeatures() {
    const el = $("#featuresList");
    if (!el) return;
    el.innerHTML = PROJECT.features.map((f) => `<li>${f}</li>`).join("");
  }

  /* ---------- Barra de progreso ---------- */
  function setupScrollProgress() {
    const bar = $("#scrollProgress");
    if (!bar) return;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      bar.style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  function setupYear() {
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function init() {
    renderTags();
    renderActions();
    renderViewer();
    renderThumbs();
    renderSheet();
    renderFeatures();
    setupScrollProgress();
    setupYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
