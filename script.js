/* =========================================================
   Diego Benites — Portafolio
   Lógica: render de proyectos, datos de GitHub, navegación
   y animaciones de entrada. Sin dependencias.
   ========================================================= */

(() => {
  "use strict";

  /* ---------------------------------------------------------
     Proyectos destacados (repositorios públicos reales)
     --------------------------------------------------------- */
  const PROJECTS = [
    {
      name: "Microbe_OPS",
      repo: "Microbe_OPS",
      engine: "Unity 6",
      lang: "C#",
      desc: "Juego 2D de estrategia por turnos con temática biológica: glóbulos blancos contra bacterias en un tablero 12×6, dado de 9 caras, IA y online 1v1 con autoridad en el servidor.",
      tags: ["Unity 6", "C#", "UI Toolkit", "Cloud Code"],
      g1: "rgba(198, 255, 74, 0.34)",
      g2: "rgba(94, 234, 212, 0.26)"
    },
    {
      name: "Operación Éxodo",
      repo: "OPERACIONEXODO",
      engine: "Unreal Engine 5",
      lang: "C++",
      desc: "Proyecto desarrollado en Unreal Engine 5 con C++, contenido propio, plugins y una arquitectura montada directamente sobre el motor.",
      tags: ["Unreal Engine 5", "C++", "Plugins"],
      g1: "rgba(77, 166, 255, 0.3)",
      g2: "rgba(139, 92, 246, 0.32)"
    },
    {
      name: "Naval Warfare",
      repo: "NavalWarfare-PFINAL3CICLO-JDF",
      engine: "Unity",
      lang: "C#",
      desc: "Juego de combate naval en Unity: lógica de batalla, escenas e interfaz, acompañado de un análisis asintótico del proyecto.",
      tags: ["Unity", "C#", "ShaderLab", "Gameplay"],
      g1: "rgba(56, 189, 248, 0.3)",
      g2: "rgba(59, 130, 246, 0.28)"
    },
    {
      name: "Fast Waiter & Haunted Restaurant",
      repo: "FastWaiterAndHauntedRestaurant",
      engine: "Unity",
      lang: "C#",
      desc: "Prototipo en Unity que mezcla el ritmo de un restaurante de servicio rápido con una ambientación de casa embrujada.",
      tags: ["Unity", "C#", "Gameplay"],
      g1: "rgba(251, 146, 60, 0.3)",
      g2: "rgba(239, 68, 68, 0.26)"
    },
    {
      name: "ForniteFinal",
      repo: "ForniteFinal",
      engine: "Unity",
      lang: "C#",
      desc: "Proyecto final de shooter en Unity: movimiento, combate y shaders personalizados para dar identidad visual al juego.",
      tags: ["Unity", "C#", "ShaderLab"],
      g1: "rgba(167, 139, 250, 0.32)",
      g2: "rgba(236, 72, 153, 0.24)"
    },
    {
      name: "Unity Proyect",
      repo: "Unity-proyect",
      engine: "Unity",
      lang: "C#",
      desc: "Proyecto colaborativo desarrollado en Unity junto a un compañero y compartido como paquete .unitypackage.",
      tags: ["Unity", "C#", "Trabajo en equipo"],
      g1: "rgba(198, 255, 74, 0.3)",
      g2: "rgba(139, 92, 246, 0.3)"
    }
  ];

  const GITHUB_USER = "Diego27SEN";
  const GITHUB_API = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`;

  /* ---------------------------------------------------------
     Utilidades
     --------------------------------------------------------- */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const escapeHTML = (value) =>
    String(value).replace(/[&<>"']/g, (char) => {
      const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return map[char];
    });

  const arrowIcon = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>`;

  /* ---------------------------------------------------------
     Render de tarjetas
     --------------------------------------------------------- */
  const grid = $("#projectsGrid");

  function renderProjects() {
    if (!grid) return;

    grid.innerHTML = PROJECTS.map((project, index) => {
      const num = String(index + 1).padStart(2, "0");
      const url = `https://github.com/${GITHUB_USER}/${project.repo}`;
      const tags = project.tags
        .map((tag) => `<li>${escapeHTML(tag)}</li>`)
        .join("");

      return `
        <article class="card" style="--g1:${project.g1};--g2:${project.g2}" data-repo="${escapeHTML(project.repo)}">
          <div class="card__art" aria-hidden="true">
            <span class="card__engine">${escapeHTML(project.engine)}</span>
            <span class="card__num">${num}</span>
          </div>
          <div class="card__body">
            <div class="card__top">
              <h3>${escapeHTML(project.name)}</h3>
              <span class="card__lang">${escapeHTML(project.lang)}</span>
            </div>
            <p class="card__desc">${escapeHTML(project.desc)}</p>
            <ul class="card__tags">${tags}</ul>
            <a class="card__link" href="${url}" target="_blank" rel="noopener"
               aria-label="Ver el código de ${escapeHTML(project.name)} en GitHub">
              Ver código
              ${arrowIcon}
            </a>
          </div>
        </article>`;
    }).join("");
  }

  /* ---------------------------------------------------------
     Datos en vivo de GitHub (con caché de sesión)
     --------------------------------------------------------- */
  const CACHE_KEY = "db-portfolio-github-v1";
  const CACHE_TTL = 30 * 60 * 1000; // 30 minutos

  function readCache() {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || Date.now() - parsed.time > CACHE_TTL) return null;
      return parsed.repos;
    } catch (error) {
      return null;
    }
  }

  function writeCache(repos) {
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), repos }));
    } catch (error) {
      /* sessionStorage puede estar deshabilitado; no es crítico */
    }
  }

  function applyRepoData(repos) {
    if (!grid || !Array.isArray(repos) || !repos.length) return;

    const stat = $('[data-stat="repos"]');
    if (stat) stat.textContent = String(repos.length);

    const byName = new Map(
      repos.map((repo) => [String(repo.name).toLowerCase(), repo])
    );

    $$(".card", grid).forEach((card) => {
      const repo = byName.get(card.dataset.repo.toLowerCase());
      if (!repo) return;

      if (repo.language) {
        const lang = $(".card__lang", card);
        if (lang) lang.textContent = repo.language;
      }

      if (repo.updated_at) {
        const date = new Date(repo.updated_at);
        if (!Number.isNaN(date.getTime())) {
          card.title = `Actualizado en ${new Intl.DateTimeFormat("es", {
            month: "long",
            year: "numeric"
          }).format(date)}`;
        }
      }
    });
  }

  async function loadGitHubData() {
    const cached = readCache();
    if (cached) {
      applyRepoData(cached);
      return;
    }

    try {
      const response = await fetch(GITHUB_API, {
        headers: { Accept: "application/vnd.github+json" }
      });

      if (!response.ok) throw new Error(`GitHub API ${response.status}`);

      const repos = await response.json();
      if (!Array.isArray(repos)) return;

      writeCache(repos);
      applyRepoData(repos);
    } catch (error) {
      // Los datos curados siguen funcionando sin conexión o con rate limit.
      console.info("Datos en vivo de GitHub no disponibles:", error.message);
    }
  }

  /* ---------------------------------------------------------
     Animaciones de entrada
     --------------------------------------------------------- */
  function setupReveals() {
    const items = $$(".reveal, .card");
    if (!items.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    items.forEach((item, index) => {
      if (item.classList.contains("card")) {
        item.style.transitionDelay = `${(index % 3) * 70}ms`;
      }
      observer.observe(item);
    });
  }

  /* ---------------------------------------------------------
     Navegación
     --------------------------------------------------------- */
  function setupNav() {
    const nav = $("#nav");
    const toggle = $("#navToggle");
    const links = $("#navLinks");

    if (!nav || !toggle || !links) return;

    const onScroll = () => {
      nav.classList.toggle("is-scrolled", window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      links.classList.remove("is-open");
      document.body.classList.remove("is-locked");
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeMenu();
      } else {
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Cerrar menú");
        links.classList.add("is-open");
        document.body.classList.add("is-locked");
      }
    });

    $$("a", links).forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("click", (event) => {
      if (!links.classList.contains("is-open")) return;
      if (links.contains(event.target) || toggle.contains(event.target)) return;
      closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  function setupActiveLink() {
    const sections = $$("main section[id]");
    const navLinks = $$("#navLinks a");
    if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) return;

    const map = new Map();
    navLinks.forEach((link) => {
      const id = link.getAttribute("href");
      if (id && id.startsWith("#")) map.set(id.slice(1), link);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const active = map.get(entry.target.id);
          if (!active) return;
          navLinks.forEach((link) => link.classList.remove("is-active"));
          active.classList.add("is-active");
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ---------------------------------------------------------
     Detalles finales
     --------------------------------------------------------- */
  function setupMisc() {
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());

    const codeCard = $("#codeCard");
    if (codeCard && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      codeCard.style.transform = "none";
    }
  }

  /* ---------------------------------------------------------
     Arranque
     --------------------------------------------------------- */
  function init() {
    renderProjects();
    setupReveals();
    setupNav();
    setupActiveLink();
    setupMisc();
    loadGitHubData();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
