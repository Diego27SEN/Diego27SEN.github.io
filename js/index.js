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
    const content = $("#contenido");
    if (!bar || !content) return;

    const update = () => {
      const max = content.scrollHeight - content.clientHeight;
      const progress = max > 0 ? content.scrollTop / max : 0;
      bar.style.width = `${Math.max(0, content.clientWidth * Math.min(1, Math.max(0, progress)))}px`;
    };

    update();
    content.addEventListener("scroll", update, { passive: true });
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

    const content = $("#contenido");
    const onScroll = () => nav.classList.toggle("is-scrolled", Boolean(content && content.scrollTop > 24));

    onScroll();
    if (content) content.addEventListener("scroll", onScroll, { passive: true });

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
      { root: $("#contenido"), rootMargin: "-5% 0px -88% 0px", threshold: 0 }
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
     Boot tipo terminal
     --------------------------------------------------------- */
  function setupBoot() {
    const boot = $("#boot");
    if (!boot) return;

    if (REDUCED_MOTION) {
      boot.classList.add("is-done");
      return;
    }

    const bar = $("#bootBar");
    const pct = $("#bootPct");
    const log = $("#bootLog");
    const lines = [
      "mounting renderer…",
      "linking unity + unreal…",
      "loading shaders…",
      "compiling ideas…",
      "system ready"
    ];

    let value = 0;

    const tick = () => {
      value = Math.min(100, value + 7 + Math.random() * 17);
      if (bar) bar.style.width = `${value}%`;
      if (pct) pct.textContent = `${Math.round(value)}%`;
      if (log) log.textContent = lines[Math.min(lines.length - 1, Math.floor(value / 21))];

      if (value < 100) {
        setTimeout(tick, 80 + Math.random() * 110);
      } else {
        setTimeout(() => boot.classList.add("is-done"), 260);
      }
    };

    setTimeout(tick, 120);
    // Red de seguridad: nunca dejar la portada tapada
    setTimeout(() => boot.classList.add("is-done"), 2600);
  }

  /* ---------------------------------------------------------
     Mundo isométrico interactivo (Canvas 2D, sin librerías)
     --------------------------------------------------------- */
  function setupHeroCanvas() {
    const canvas = $("#heroCanvas");
    const host = canvas && canvas.closest(".world-stage");
    if (!canvas || !host) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const content = $("#contenido");
    const sections = content ? $$('section[id]', content) : [];
    const districtButtons = $$("[data-section]", $("#worldUI"));
    const routeStops = [0, -7, -15, -24, -32];

    const projects = [
      { name: "Microbe OPS", img: "image/MicrobeOps.png", href: "html/proyecto1.html", x: -5, z: -14 },
      { name: "Operación Éxodo", img: "image/OperacionExodo%20(1).png", href: "html/proyecto2.html", x: 0, z: -16 },
      { name: "Naval Warfare", img: "image/NavalWarfare.png", href: "html/proyecto3.html", x: 5, z: -14 },
      { name: "Fast Waiter", img: "image/FastWaiterAndHauntedRestaurant.png", href: "html/proyecto4.html", x: 6, z: -18 },
      { name: "Innovación Proyecto", img: "image/InnovacionProyecto.png", href: "html/proyecto5.html", x: 0, z: -21 },
      { name: "Downhill Chaos", img: "image/DownhillChaos.png", href: "html/proyecto6.html", x: -6, z: -19 }
    ];
    const landmarks = [
      { name: "PERFIL", id: "sobre-mi", x: 0, z: -7 },
      { name: "PROYECTOS", id: "proyectos", x: 0, z: -15 },
      { name: "SKILLS", id: "habilidades", x: 0, z: -24 },
      { name: "CONTACTO", id: "contacto", x: 0, z: -32 }
    ];
    const card = $("#sceneProject");
    const cardName = $("#sceneProjectName");
    const cardImage = $("#sceneProjectImage");
    const cardLabel = $("#sceneProjectLabel");
    const cardHint = $("#sceneProjectHint");
    const live = $("#sceneLive");
    const counter = $("#sceneCounter");
    const worldSector = $("#worldSector");
    const worldCoords = $("#worldCoords");
    const state = {
      w: 0, h: 0, dpr: 1, t: 0, x: 0, z: 0, vx: 0, vz: 0,
      routeZ: 0, routeTarget: 0, scrollProgress: 0, activeSectionIndex: 0,
      visible: false, raf: 0, last: 0, keys: new Set(), nearby: -1, nearbyLandmark: -1,
      nodeScreens: [], landmarkScreens: [], lastAnnounced: -2, wheelLocked: false, wheelDelta: 0
    };
    const worldUI = $("#worldUI");
    const controls = $$("[data-drive]", worldUI || document);
    const keyDirections = { w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      state.dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.w = Math.max(1, rect.width || window.innerWidth);
      state.h = Math.max(1, rect.height || window.innerHeight);
      canvas.width = Math.round(state.w * state.dpr);
      canvas.height = Math.round(state.h * state.dpr);
      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    };

    const project = (x, z, height = 0) => {
      const unit = Math.min(state.w, state.h) * 0.105;
      const dx = x - state.x;
      const dz = z - (state.z + state.routeZ);
      return {
        x: state.w * 0.5 + (dx - dz) * unit * 0.72,
        y: state.h * 0.49 + (dx + dz) * unit * 0.32 - height * unit * 0.78,
        unit
      };
    };

    const polygon = (points, fill, stroke, width = 1) => {
      ctx.beginPath();
      points.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
      ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.lineWidth = width; ctx.strokeStyle = stroke; ctx.stroke(); }
    };

    const drawFloor = () => {
      const step = 1.4;
      const startX = Math.floor(state.x / step) * step;
      const worldZ = state.z + state.routeZ;
      const startZ = Math.floor(worldZ / step) * step;
      for (let sum = -18; sum <= 18; sum += 1) {
        for (let i = -14; i <= 14; i += 1) {
          const gx = startX + i * step;
          const gz = startZ + (sum - i) * step;
          const a = project(gx, gz), b = project(gx + step, gz);
          const c = project(gx + step, gz + step), d = project(gx, gz + step);
          const distance = Math.hypot(gx - state.x, gz - worldZ);
          if (distance > 15) continue;
          const alpha = Math.max(0.025, 0.13 - distance * 0.007);
          polygon([a, b, c, d], (i + sum) % 2 ? `rgba(20, 50, 89, ${alpha * 0.3})` : null,
            `rgba(75, 145, 222, ${alpha})`, 0.7);
        }
      }
      // Ruta luminosa que conduce entre las estaciones.
      ctx.save();
      ctx.setLineDash([4, 9]);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "rgba(62, 202, 255, .28)";
      ctx.beginPath();
      projects.forEach((node, i) => {
        const p = project(node.x, node.z);
        if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y);
      });
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    };

    const drawBuilding = (x, z, width, depth, height, active) => {
      const a = project(x - width / 2, z - depth / 2);
      const b = project(x + width / 2, z - depth / 2);
      const c = project(x + width / 2, z + depth / 2);
      const d = project(x - width / 2, z + depth / 2);
      const lift = Math.min(state.w, state.h) * 0.105 * height * 0.78;
      const at = { x: a.x, y: a.y - lift }, bt = { x: b.x, y: b.y - lift };
      const ct = { x: c.x, y: c.y - lift }, dt = { x: d.x, y: d.y - lift };
      const glow = active ? "98, 255, 193" : "73, 155, 255";
      polygon([d, c, ct, dt], "rgba(8, 21, 40, .92)", `rgba(${glow}, .72)`);
      polygon([b, c, ct, bt], "rgba(11, 31, 57, .94)", `rgba(${glow}, .48)`);
      polygon([at, bt, ct, dt], "rgba(29, 72, 116, .68)", `rgba(${glow}, .8)`);
      ctx.strokeStyle = `rgba(${glow}, .52)`;
      ctx.lineWidth = 1;
      for (let i = 1; i <= 3; i += 1) {
        const t = i / 4;
        ctx.beginPath();
        ctx.moveTo(at.x + (dt.x - at.x) * t, at.y + (dt.y - at.y) * t);
        ctx.lineTo(bt.x + (ct.x - bt.x) * t, bt.y + (ct.y - bt.y) * t);
        ctx.stroke();
      }
      return { top: { x: (at.x + bt.x + ct.x + dt.x) / 4, y: (at.y + bt.y + ct.y + dt.y) / 4 } };
    };

    const drawNode = (node, index, active) => {
      const p = project(node.x, node.z);
      if (p.x < -110 || p.x > state.w + 110 || p.y < -130 || p.y > state.h + 130) return null;
      const radius = Math.max(18, Math.min(state.w, state.h) * 0.045);
      const pulse = 1 + Math.sin(state.t * 2.4 + index) * 0.08;
      ctx.fillStyle = "rgba(0, 0, 0, .35)";
      ctx.beginPath(); ctx.ellipse(p.x, p.y + 12, radius * 1.5, radius * .48, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = active ? "rgba(79, 244, 187, .15)" : "rgba(63, 151, 255, .13)";
      ctx.beginPath(); ctx.ellipse(p.x, p.y, radius * 1.6 * pulse, radius * .56 * pulse, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = active ? "rgba(110, 255, 196, .9)" : "rgba(83, 184, 255, .62)";
      ctx.lineWidth = active ? 2 : 1;
      ctx.beginPath(); ctx.ellipse(p.x, p.y, radius * 1.35 * pulse, radius * .48 * pulse, 0, 0, Math.PI * 2); ctx.stroke();
      const building = drawBuilding(node.x, node.z, 0.62, 0.62, active ? 1.05 : 0.72 + (index % 3) * 0.17, active);
      const labelY = building.top.y - 12;
      ctx.fillStyle = active ? "#a3ffcf" : "#94caff";
      ctx.font = `600 ${Math.max(8, Math.min(10, state.w / 52))}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.fillText(`${String(index + 1).padStart(2, "0")} / ${node.name.toUpperCase()}`, building.top.x, labelY);
      state.nodeScreens[index] = { x: p.x, y: p.y, radius: radius * 1.6 };
      return p;
    };

    const drawVehicle = () => {
      const worldZ = state.z + state.routeZ;
      const p = project(state.x, worldZ);
      const unit = p.unit;
      const angle = Math.atan2(state.vx, -state.vz);
      const local = [[0, -0.65], [0.43, 0.42], [0, 0.22], [-0.43, 0.42]];
      const pts = local.map(([x, z]) => {
        const rx = x * Math.cos(angle) - z * Math.sin(angle);
        const rz = x * Math.sin(angle) + z * Math.cos(angle);
        const q = project(state.x + rx, worldZ + rz, 0.28);
        return { x: q.x, y: q.y };
      });
      const engine = project(state.x, worldZ + 0.35, 0.12);
      const glow = ctx.createRadialGradient(engine.x, engine.y, 1, engine.x, engine.y, 22);
      glow.addColorStop(0, "rgba(70, 231, 255, .48)");
      glow.addColorStop(1, "rgba(70, 231, 255, 0)");
      ctx.fillStyle = glow; ctx.fillRect(engine.x - 22, engine.y - 22, 44, 44);
      polygon(pts, "rgba(212, 244, 255, .96)", "#4eeaff", 1.5);
      polygon([pts[0], pts[1], pts[2]], "rgba(59, 198, 255, .84)", null);
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(p.x, p.y - unit * .12, 2.4, 0, Math.PI * 2); ctx.fill();
    };

    const updateCard = () => {
      let nearest = -1;
      let nearestDistance = Infinity;
      projects.forEach((node, i) => {
        const distance = Math.hypot(node.x - state.x, node.z - (state.z + state.routeZ));
        if (distance < nearestDistance) { nearest = i; nearestDistance = distance; }
      });
      state.nearbyLandmark = landmarks.reduce((best, node, i) => {
        const distance = Math.hypot(node.x - state.x, node.z - (state.z + state.routeZ));
        if (distance > 1.5) return best;
        if (best < 0) return i;
        const bestDistance = Math.hypot(landmarks[best].x - state.x, landmarks[best].z - (state.z + state.routeZ));
        return distance < bestDistance ? i : best;
      }, -1);
      const next = nearestDistance <= 1.35 ? nearest : -1;
      if (next !== state.nearby) {
        state.nearby = next;
        if (next >= 0) {
          const node = projects[next];
          card.href = node.href;
          card.setAttribute("aria-label", `Abrir proyecto ${node.name}`);
          cardName.textContent = node.name;
          cardImage.src = node.img;
          cardLabel.textContent = `NODO ${String(next + 1).padStart(2, "0")} · DESCUBIERTO`;
          cardHint.innerHTML = "Pulsa <b>Enter</b> o abre la ficha ↗";
          live.textContent = `Nodo ${next + 1} de 6: ${node.name}. Pulsa Enter para abrir su ficha.`;
          state.lastAnnounced = next;
        } else {
          const node = projects[nearest];
          card.href = "#proyectos";
          card.setAttribute("aria-label", `Ver todos los proyectos. El nodo más cercano es ${node.name}`);
          cardName.textContent = node.name;
          cardImage.src = node.img;
          cardLabel.textContent = `NODO ${String(nearest + 1).padStart(2, "0")} · A ${nearestDistance.toFixed(1)} M`;
          cardHint.innerHTML = "Acércate para descubrirlo <b>↗</b>";
          live.textContent = state.nearbyLandmark >= 0
            ? `Estás en el sector ${landmarks[state.nearbyLandmark].name}. Pulsa Enter para abrirlo.`
            : `Nodo más cercano: ${node.name}, a ${nearestDistance.toFixed(0)} metros.`;
          state.lastAnnounced = -1;
        }
        if (counter) counter.textContent = next >= 0
          ? `NODO ${String(next + 1).padStart(2, "0")} / 06`
          : `RECORRIDO ${String(Math.round(state.scrollProgress * 100)).padStart(2, "0")}%`;
      }
    };

    const drawLandmark = (node, index) => {
      const p = project(node.x, node.z);
      state.landmarkScreens[index] = { x: p.x, y: p.y, radius: 38 };
      if (p.x < -150 || p.x > state.w + 150 || p.y < -180 || p.y > state.h + 180) return;
      const active = index === state.nearbyLandmark;
      const b = drawBuilding(node.x, node.z, 1.55, 1.25, 1.8 + (index % 2) * .35, active);
      ctx.strokeStyle = active ? "rgba(110,255,196,.86)" : "rgba(91,183,255,.42)";
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(p.x, p.y, 32, 11, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = active ? "#a3ffcf" : "#8fbaff";
      ctx.font = `600 ${Math.max(9, Math.min(12, state.w / 115))}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.fillText(`SECTOR 0${index + 2} · ${node.name}`, b.top.x, b.top.y - 14);
      const beacon = project(node.x, node.z, 2.45);
      ctx.strokeStyle = "rgba(88, 203, 255, .32)";
      ctx.setLineDash([3, 5]);
      ctx.beginPath(); ctx.moveTo(beacon.x, beacon.y); ctx.lineTo(p.x, p.y - 8); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = active ? "#a3ffcf" : "#5acfff";
      ctx.beginPath(); ctx.arc(beacon.x, beacon.y, active ? 4 : 2.8, 0, Math.PI * 2); ctx.fill();
    };

    const draw = () => {
      const { w, h } = state;
      ctx.clearRect(0, 0, w, h);
      if (!w || !h) return;
      const halo = ctx.createRadialGradient(w * .5, h * .48, 4, w * .5, h * .48, Math.max(w, h) * .65);
      halo.addColorStop(0, "rgba(25, 81, 146, .24)");
      halo.addColorStop(1, "rgba(2, 7, 16, 0)");
      ctx.fillStyle = halo; ctx.fillRect(0, 0, w, h);
      state.nodeScreens = [];
      state.landmarkScreens = [];
      drawFloor();
      landmarks.forEach(drawLandmark);
      projects.forEach((node, index) => drawNode(node, index, index === state.nearby));
      drawVehicle();
      // Tiny beacons make the route readable before reaching a project.
      state.nodeScreens.forEach((p, index) => {
        if (!p) return;
        ctx.fillStyle = "rgba(98, 219, 255, .8)";
        ctx.beginPath(); ctx.arc(p.x, p.y - 20, 1.5 + Math.sin(state.t * 3 + index) * .6, 0, Math.PI * 2); ctx.fill();
      });
    };

    const sectionTop = (section) => section.getBoundingClientRect().top - content.getBoundingClientRect().top + content.scrollTop;

    const setSection = (index) => {
      if (!content || !sections.length) return;
      const next = Math.max(0, Math.min(sections.length - 1, index));
      state.activeSectionIndex = next;
      content.scrollTo({ top: sectionTop(sections[next]), behavior: REDUCED_MOTION ? "auto" : "smooth" });
    };

    const setSectionById = (id) => {
      const index = sections.findIndex((section) => section.id === id);
      if (index >= 0) setSection(index);
    };

    const activateNearby = () => {
      if (state.nearby >= 0) {
        const project = projects[state.nearby];
        setSectionById("proyectos");
        window.setTimeout(() => { window.location.href = project.href; }, REDUCED_MOTION ? 0 : 360);
      } else if (state.nearbyLandmark >= 0) setSectionById(landmarks[state.nearbyLandmark].id);
    };

    districtButtons.forEach((button) => button.addEventListener("click", () => setSectionById(button.dataset.section)));

    let wheelTimer = 0;
    const handleWheel = (event) => {
      if (!content || event.ctrlKey || Math.abs(event.deltaY) < 1) return;
      const direction = event.deltaY > 0 ? 1 : -1;
      const target = event.target instanceof Element ? event.target : null;
      const current = sections[state.activeSectionIndex];
      const insideCurrent = Boolean(current && target && current.contains(target));
      const canScrollCurrent = insideCurrent && current.scrollHeight > current.clientHeight + 3 &&
        ((direction > 0 && current.scrollTop + current.clientHeight < current.scrollHeight - 3) ||
         (direction < 0 && current.scrollTop > 3));
      if (canScrollCurrent && !state.wheelLocked) return;

      event.preventDefault();
      if (state.wheelLocked) return;
      state.wheelDelta += event.deltaY;
      if (Math.abs(state.wheelDelta) < 24) return;
      const step = state.wheelDelta > 0 ? 1 : -1;
      state.wheelDelta = 0;
      state.wheelLocked = true;
      setSection(state.activeSectionIndex + step);
      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => { state.wheelLocked = false; }, 760);
    };
    window.addEventListener("wheel", handleWheel, { passive: false });

    document.addEventListener("keydown", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target && target.closest("a, button, input, textarea, select, [contenteditable='true']")) return;
      const stepKeys = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 };
      if (event.key === " " || stepKeys[event.key]) {
        event.preventDefault();
        if (state.wheelLocked || (event.repeat && !REDUCED_MOTION)) return;
        state.wheelLocked = true;
        setSection(state.activeSectionIndex + (event.key === " " ? 1 : stepKeys[event.key]));
        window.setTimeout(() => { state.wheelLocked = false; }, 700);
      }
    });

    const frame = (now) => {
      state.raf = 0;
      const dt = state.last ? Math.min(0.05, (now - state.last) / 1000) : 0.016;
      state.last = now;
      state.t += dt;
      state.routeZ = REDUCED_MOTION ? state.routeTarget : state.routeZ + (state.routeTarget - state.routeZ) * Math.min(1, dt * 2.4);
      let dx = 0, dz = 0;
      state.keys.forEach((key) => {
        const direction = keyDirections[key];
        if (direction) { dx += direction[0]; dz += direction[1]; }
      });
      const length = Math.hypot(dx, dz) || 1;
      const speed = 4.1;
      state.vx += (dx / length * speed - state.vx) * Math.min(1, dt * 8);
      state.vz += (dz / length * speed - state.vz) * Math.min(1, dt * 8);
      if (!dx && !dz) { state.vx *= .82; state.vz *= .82; }
      state.x += state.vx * dt;
      state.z += state.vz * dt;
      updateCard();
      const formatCoordinate = (value) => `${value < 0 ? "−" : "+"}${Math.abs(value).toFixed(1).padStart(4, "0")}`;
      if (worldCoords) worldCoords.textContent = `X ${formatCoordinate(state.x)} · Z ${formatCoordinate(state.z + state.routeZ)}`;
      draw();
      if (state.visible && !document.hidden && (!REDUCED_MOTION || state.keys.size > 0)) {
        state.raf = requestAnimationFrame(frame);
      }
    };

    const start = () => {
      if (!state.raf) {
        state.last = 0;
        state.raf = requestAnimationFrame(frame);
      }
    };
    const stop = () => {
      if (state.raf) {
        cancelAnimationFrame(state.raf);
        state.raf = 0;
      }
    };

    const onKeyDown = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const active = document.activeElement;
      if (!state.visible || (active !== document.body && !(worldUI && worldUI.contains(active))) ||
          (target && target.closest("a, button, input, textarea, select, [contenteditable='true']") && !target.closest("[data-drive]"))) return;
      if (event.key === "Enter" && (state.nearby >= 0 || state.nearbyLandmark >= 0)) { event.preventDefault(); activateNearby(); return; }
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (!keyDirections[key]) return;
      state.keys.add(key);
      start();
    };
    const onKeyUp = (event) => state.keys.delete(event.key.length === 1 ? event.key.toLowerCase() : event.key);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", () => state.keys.clear());

    controls.forEach((button) => {
      const key = { forward: "w", back: "s", left: "a", right: "d" }[button.dataset.drive];
      const press = (event) => { event.preventDefault(); state.keys.add(key); button.classList.add("is-pressed"); start(); };
      const release = () => { state.keys.delete(key); button.classList.remove("is-pressed"); };
      button.addEventListener("pointerdown", press);
      ["pointerup", "pointercancel", "pointerleave"].forEach((name) => button.addEventListener(name, release));
    });

    canvas.addEventListener("click", (event) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left, y = event.clientY - rect.top;
      let closest = -1, distance = Infinity;
      state.nodeScreens.forEach((point, i) => {
        if (!point) return;
        const d = Math.hypot(point.x - x, point.y - y);
        if (d < Math.max(28, point.radius) && d < distance) { closest = i; distance = d; }
      });
      let landmark = -1, landmarkDistance = Infinity;
      state.landmarkScreens.forEach((point, i) => {
        if (!point) return;
        const d = Math.hypot(point.x - x, point.y - y);
        if (d < Math.max(30, point.radius) && d < landmarkDistance) { landmark = i; landmarkDistance = d; }
      });
      if (closest >= 0 && closest === state.nearby) activateNearby();
      else if (landmark >= 0) {
        setSectionById(landmarks[landmark].id);
      } else if (closest >= 0) {
        const node = projects[closest];
        live.textContent = `${node.name}. Abriendo el sector de proyectos.`;
        setSectionById("proyectos");
      }
    });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          state.visible = entry.isIntersecting;
          if (entry.isIntersecting) start();
          else { state.keys.clear(); stop(); }
        });
      }, { threshold: 0 });
      io.observe(host);
    } else {
      start();
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { state.keys.clear(); stop(); }
      else if (state.visible) start();
    });

    window.addEventListener("resize", () => {
      resize();
      draw();
    });

    const updateRoute = () => {
      if (!content || !sections.length) return;
      const currentTop = content.scrollTop;
      let closestIndex = 0;
      let closestDistance = Infinity;
      sections.forEach((section, index) => {
        const distance = Math.abs(sectionTop(section) - currentTop);
        if (distance < closestDistance) { closestDistance = distance; closestIndex = index; }
      });
      state.activeSectionIndex = closestIndex;
      state.scrollProgress = sections.length > 1 ? closestIndex / (sections.length - 1) : 0;
      state.routeTarget = routeStops[closestIndex] ?? -32 * state.scrollProgress;
      const section = sections[closestIndex];
      const names = { inicio: "INICIO", "sobre-mi": "PERFIL", proyectos: "PROYECTOS", habilidades: "SKILLS", contacto: "CONTACTO" };
      if (worldSector && section) worldSector.textContent = `SECTOR 0${closestIndex + 1} / ${names[section.id] || "PORTAFOLIO"}`;
      districtButtons.forEach((button) => button.classList.toggle("is-active", button.dataset.section === section?.id));
      if (counter && state.nearby < 0) counter.textContent = `SECTOR 0${closestIndex + 1} / 0${sections.length}`;
      const navLinks = $$("#navLinks a");
      navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${section?.id}`));
      start();
    };
    content.addEventListener("scroll", updateRoute, { passive: true });

    resize();
    updateRoute();
    updateCard();
    draw();
    state.visible = true;
    start();
  }

  /* ---------------------------------------------------------
     HUD: coordenadas, reloj y sección activa
     --------------------------------------------------------- */
  function setupHUD() {
    const coords = $("#hudCoords");
    const clock = $("#hudClock");
    const sectionEl = $("#hudSection");
    const content = $("#contenido");

    const pad = (n) => String(n).padStart(2, "0");

    window.addEventListener("pointermove", (event) => {
      if (coords) coords.textContent = `X ${pad(event.clientX)} · Y ${pad(event.clientY)}`;
    }, { passive: true });

    if (clock) {
      const tick = () => {
        const d = new Date();
        clock.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
      };
      tick();
      setInterval(tick, 1000);
    }

    if (!sectionEl) return;

    const labels = {
      inicio: "HERO",
      "sobre-mi": "ABOUT",
      proyectos: "PROJECTS",
      habilidades: "SKILLS",
      contacto: "CONTACT"
    };
    const sections = $$("main section[id]");

    const update = () => {
      const line = (content ? content.getBoundingClientRect().top : 0) + window.innerHeight * 0.36;
      let current = sections[0];
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= line) current = section;
      });
      if (!current) return;
      const index = sections.indexOf(current) + 1;
      sectionEl.textContent = `SEC ${pad(index)} / ${labels[current.id] || current.id.toUpperCase()}`;
    };

    update();
    if (content) content.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  /* ---------------------------------------------------------
     Cursor personalizado (solo puntero fino)
     --------------------------------------------------------- */
  function setupCursor() {
    const cursor = $("#cursor");
    if (!cursor || !FINE_POINTER || REDUCED_MOTION) return;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;
    let raf = 0;
    let shown = false;

    const loop = () => {
      raf = 0;
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      cursor.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      if (Math.abs(tx - cx) > 0.15 || Math.abs(ty - cy) > 0.15) {
        raf = requestAnimationFrame(loop);
      }
    };

    window.addEventListener("pointermove", (event) => {
      tx = event.clientX;
      ty = event.clientY;
      if (!shown) {
        // Solo ocultamos el cursor nativo cuando el propio ya está listo
        cx = tx;
        cy = ty;
        cursor.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        document.body.classList.add("has-cursor");
        shown = true;
      }
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });

    const interactive = "a, button, .card, .skill-group, .soft-card, .btn";
    document.addEventListener("pointerover", (event) => {
      if (event.target.closest(interactive)) cursor.classList.add("is-active");
      if (event.target.closest(".card__media, .card__title-link")) cursor.classList.add("is-card");
    });
    document.addEventListener("pointerout", (event) => {
      if (event.target.closest(interactive)) cursor.classList.remove("is-active");
      if (event.target.closest(".card__media, .card__title-link")) cursor.classList.remove("is-card");
    });
    document.addEventListener("pointerleave", () => {
      cursor.style.opacity = "0";
    });
    document.addEventListener("pointerenter", () => {
      cursor.style.opacity = "1";
    });
  }

  /* ---------------------------------------------------------
     Botones magnéticos
     --------------------------------------------------------- */
  function setupMagnetic() {
    if (!FINE_POINTER || REDUCED_MOTION) return;

    $$(".btn, .nav__cta").forEach((el) => {
      let raf = 0;
      let cx = 0;
      let cy = 0;
      let tx = 0;
      let ty = 0;

      const loop = () => {
        raf = 0;
        cx += (tx - cx) * 0.2;
        cy += (ty - cy) * 0.2;
        el.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
        if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) {
          raf = requestAnimationFrame(loop);
        }
      };

      el.addEventListener("pointermove", (event) => {
        const rect = el.getBoundingClientRect();
        tx = (event.clientX - (rect.left + rect.width / 2)) * 0.22;
        ty = (event.clientY - (rect.top + rect.height / 2)) * 0.3;
        if (!raf) raf = requestAnimationFrame(loop);
      });

      el.addEventListener("pointerleave", () => {
        tx = 0;
        ty = 0;
        if (!raf) raf = requestAnimationFrame(loop);
      });
    });
  }

  /* ---------------------------------------------------------
     Parallax suave de los glows
     --------------------------------------------------------- */
  function setupParallax() {
    if (!FINE_POINTER || REDUCED_MOTION) return;

    const glows = $$(".glow");
    if (!glows.length) return;

    window.addEventListener("pointermove", (event) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      glows.forEach((glow, index) => {
        const factor = index === 0 ? 1 : -1;
        glow.style.setProperty("--gx", `${(nx * 30 * factor).toFixed(1)}px`);
        glow.style.setProperty("--gy", `${(ny * 24 * factor).toFixed(1)}px`);
      });
    }, { passive: true });
  }

  /* ---------------------------------------------------------
     Transición al abrir una ficha técnica
     --------------------------------------------------------- */
  function setupPageTransition() {
    const wipe = $("#pageWipe");
    if (!wipe || REDUCED_MOTION) return;

    document.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

      const link = event.target.closest("a[href]");
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href || link.target === "_blank" || href.startsWith("#")) return;
      if (!/^html\/proyecto\d+\.html$/.test(href)) return;

      event.preventDefault();
      wipe.classList.add("is-active");
      setTimeout(() => {
        window.location.href = href;
      }, 460);
    });

    // Al volver con el botón atrás (incluso desde bfcache) no debe quedar tapado
    window.addEventListener("pageshow", () => {
      wipe.classList.remove("is-active");
    });
  }

  /* ---------------------------------------------------------
     Arranque
     --------------------------------------------------------- */
  function init() {
    renderProjects();
    setupBoot();
    setupHeroCanvas();
    setupHUD();
    setupCursor();
    setupMagnetic();
    setupParallax();
    setupPageTransition();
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
