/* =========================================================
   Diego Benites — Portafolio
   Lógica: proyectos (con imagen y vista previa), efectos
   interactivos ligeros, navegación y datos de GitHub.
   ========================================================= */

(() => {
  "use strict";

  /* ---------------------------------------------------------
     Proyectos destacados
     --------------------------------------------------------- */
  const PROJECTS = [
    {
      name: "Microbe_OPS",
      repo: "Microbe_OPS",
      engine: "Unity 6",
      lang: "C#",
      desc: "Juego 2D de estrategia por turnos con temática biológica: glóbulos blancos contra bacterias en un tablero 12×6, dado de 9 caras, IA y online 1v1 con autoridad en el servidor.",
      tags: ["Unity 6", "C#", "UI Toolkit", "Cloud Code"],
      img: "image/MicrobeOps.png",
      video: "image/MicrobeOps.mp4",
      url: "https://github.com/Diego27SEN/Microbe_OPS",
      detail: "html/proyecto1.html"
    },
    {
      name: "Operación Éxodo",
      repo: "OPERACIONEXODO",
      engine: "Unreal Engine 5.7",
      lang: "Blueprints",
      langFixed: true,
      desc: "TPS de supervivencia con zombis en Unreal Engine 5.7: soldado SWAT, armas con recarga, IA con Behavior Trees, trampas y rescate de supervivientes en escenarios desérticos.",
      tags: ["Unreal Engine 5.7", "Blueprints", "TPS", "Git LFS"],
      img: "image/OperacionExodo%20(1).png",
      video: "image/OperacioExodo.mp4",
      url: "https://github.com/Diego27SEN/OPERACIONEXODO",
      detail: "html/proyecto2.html"
    },
    {
      name: "Naval Warfare",
      repo: "NavalWarfare-PFINAL3CICLO-JDF",
      engine: "Unity",
      lang: "C#",
      desc: "Juego de combate naval en Unity: lógica de batalla, escenas e interfaz, acompañado de un análisis asintótico del proyecto.",
      tags: ["Unity", "C#", "ShaderLab", "Gameplay"],
      img: "image/NavalWarfare.png",
      video: "image/NavalWarfare.mp4",
      url: "https://github.com/Diego27SEN/NavalWarfare-PFINAL3CICLO-JDF",
      detail: "html/proyecto3.html"
    },
    {
      name: "Fast Waiter & Haunted Restaurant",
      repo: "FastWaiterAndHauntedRestaurant",
      engine: "Unity",
      lang: "C#",
      desc: "Prototipo en Unity que mezcla el ritmo de un restaurante de servicio rápido con una ambientación de casa embrujada.",
      tags: ["Unity", "C#", "Gameplay"],
      img: "image/FastWaiterAndHauntedRestaurant.png",
      video: "image/FastWaiterAndHauntedRestaurant.mp4",
      url: "https://github.com/Diego27SEN/FastWaiterAndHauntedRestaurant",
      detail: "html/proyecto4.html"
    },
    {
      name: "Innovación Proyecto",
      repo: "InnovacionProyecto",
      engine: "Unity",
      lang: "C#",
      desc: "Proyecto de innovación en Unity centrado en el prototipado de mecánicas y la exploración técnica con C# y ShaderLab.",
      tags: ["Unity", "C#", "ShaderLab"],
      img: "image/InnovacionProyecto.png",
      video: "image/InnovacionProyecto.mp4",
      url: "https://github.com/wassup-999/InnovacionProyecto",
      detail: "html/proyecto5.html"
    },
    {
      name: "Downhill Chaos",
      repo: "DownhillChaos",
      engine: "Unity",
      lang: "C#",
      desc: "Juego de descenso en Unity con enfoque en velocidad y caos, desarrollado en C# con físicas y shaders propios.",
      tags: ["Unity", "C#", "Física", "ShaderLab"],
      img: "image/DownhillChaos.png",
      video: "image/DownhillChaos.mp4",
      url: "https://github.com/diegoapena/DownhillChaos",
      detail: "html/proyecto6.html"
    }
  ];

  const GITHUB_USER = "Diego27SEN";
  const GITHUB_API = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`;

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE_POINTER = window.matchMedia("(pointer: fine)").matches;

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
      const url = project.url;
      const tags = project.tags
        .map((tag) => `<li>${escapeHTML(tag)}</li>`)
        .join("");

      const detailLink = project.detail
        ? `<a class="card__link card__link--detail" href="${escapeHTML(project.detail)}"
              aria-label="Ver la ficha técnica de ${escapeHTML(project.name)}">
             Ficha técnica ${arrowIcon}
           </a>`
        : "";

      // La imagen y el título también abren la ficha técnica
      const mediaTag = project.detail ? "a" : "div";
      const mediaAttrs = project.detail
        ? ` href="${escapeHTML(project.detail)}" aria-label="Abrir la ficha técnica de ${escapeHTML(project.name)}"`
        : "";
      const title = project.detail
        ? `<a class="card__title-link" href="${escapeHTML(project.detail)}">${escapeHTML(project.name)}</a>`
        : escapeHTML(project.name);

      return `
        <article class="card" data-repo="${escapeHTML(project.repo)}" data-video="${escapeHTML(project.video)}" data-lang-fixed="${project.langFixed ? "true" : "false"}">
          <div class="card__tilt">
            <${mediaTag} class="card__media"${mediaAttrs}>
              <div class="card__media-fallback" aria-hidden="true"><span>${num}</span></div>
              <img src="${escapeHTML(project.img)}" alt="Captura de ${escapeHTML(project.name)}" loading="lazy" />
              <video class="card__video" muted loop playsinline preload="none"
                     data-src="${escapeHTML(project.video)}"></video>
              <span class="card__engine">${escapeHTML(project.engine)}</span>
              <span class="card__num">${num}</span>
              <span class="card__play" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </span>
            </${mediaTag}>
            <div class="card__body">
              <div class="card__top">
                <h3>${title}</h3>
                <span class="card__lang">${escapeHTML(project.lang)}</span>
              </div>
              <p class="card__desc">${escapeHTML(project.desc)}</p>
              <ul class="card__tags">${tags}</ul>
              <div class="card__links">
                <a class="card__link" href="${url}" target="_blank" rel="noopener"
                   aria-label="Ver el código de ${escapeHTML(project.name)} en GitHub">
                  Ver código ${arrowIcon}
                </a>
                ${detailLink}
              </div>
            </div>
          </div>
        </article>`;
    }).join("");

    attachCardBehaviors();
  }

  /* ---------------------------------------------------------
     Comportamientos de las tarjetas
     (fallback de imagen, vista previa, spotlight y tilt)
     --------------------------------------------------------- */
  function attachCardBehaviors() {
    if (!grid) return;

    $$(".card", grid).forEach((card) => {
      const img = $(".card__media img", card);
      const video = $(".card__video", card);
      const tilt = $(".card__tilt", card);

      // Fallback elegante si falta la imagen
      if (img) {
        img.addEventListener("error", () => card.classList.add("is-fallback"));
      }

      // Vista previa en movimiento al pasar el cursor
      if (video && FINE_POINTER && !REDUCED_MOTION) {
        card.addEventListener("pointerenter", () => {
          if (!video.src) video.src = video.dataset.src;
          video.play().catch(() => {});
          card.classList.add("is-playing");
        });
        card.addEventListener("pointerleave", () => {
          video.pause();
          card.classList.remove("is-playing");
        });
      }

      // Spotlight que sigue al cursor
      if (!REDUCED_MOTION) {
        card.addEventListener("pointermove", (event) => {
          const rect = card.getBoundingClientRect();
          const x = ((event.clientX - rect.left) / rect.width) * 100;
          const y = ((event.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty("--mx", `${x}%`);
          card.style.setProperty("--my", `${y}%`);
        });
      }

      // Inclinación 3D sutil
      if (tilt && FINE_POINTER && !REDUCED_MOTION) {
        card.addEventListener("pointermove", (event) => {
          const rect = card.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width - 0.5;
          const py = (event.clientY - rect.top) / rect.height - 0.5;
          tilt.style.setProperty("--ry", `${(px * 6).toFixed(2)}deg`);
          tilt.style.setProperty("--rx", `${(-py * 6).toFixed(2)}deg`);
        });
        card.addEventListener("pointerleave", () => {
          tilt.style.setProperty("--rx", "0deg");
          tilt.style.setProperty("--ry", "0deg");
        });
      }
    });

    // Spotlight en las tarjetas de habilidades
    if (!REDUCED_MOTION) {
      $$(".skill-group").forEach((group) => {
        group.addEventListener("pointermove", (event) => {
          const rect = group.getBoundingClientRect();
          const x = ((event.clientX - rect.left) / rect.width) * 100;
          const y = ((event.clientY - rect.top) / rect.height) * 100;
          group.style.setProperty("--mx", `${x}%`);
          group.style.setProperty("--my", `${y}%`);
        });
      });
    }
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
      /* sessionStorage puede estar deshabilitado */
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

      if (repo.language && card.dataset.langFixed !== "true") {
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
      console.info("Datos en vivo de GitHub no disponibles:", error.message);
    }
  }

  /* ---------------------------------------------------------
     Texto rotativo del hero
     --------------------------------------------------------- */
  function setupRotatingText() {
    const el = $("#heroRotate");
    if (!el) return;

    const words = ["Unity", "Unreal Engine 5", "C# & C++", "3D Rigging"];
    let index = 0;

    if (REDUCED_MOTION) {
      el.textContent = words.join(" · ");
      return;
    }

    setInterval(() => {
      index = (index + 1) % words.length;
      el.classList.remove("is-swap");
      void el.offsetWidth; // reinicia la animación
      el.textContent = words[index];
      el.classList.add("is-swap");
    }, 2400);
  }

  /* ---------------------------------------------------------
     Barra de progreso de scroll
     --------------------------------------------------------- */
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

  /* ---------------------------------------------------------
     Animaciones de entrada
     --------------------------------------------------------- */
  function setupReveals() {
    const items = $$(".reveal, .card");
    if (!items.length) return;

    if (REDUCED_MOTION || !("IntersectionObserver" in window)) {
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
  }

  /* ---------------------------------------------------------
     Arranque
     --------------------------------------------------------- */
  function init() {
    renderProjects();
    setupReveals();
    setupNav();
    setupActiveLink();
    setupRotatingText();
    setupScrollProgress();
    setupMisc();
    loadGitHubData();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
