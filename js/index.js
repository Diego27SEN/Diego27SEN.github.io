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
     Núcleo 3D interactivo (Canvas 2D, sin librerías)
     --------------------------------------------------------- */
  function setupHeroCanvas() {
    const canvas = $("#heroCanvas");
    const host = canvas && canvas.closest(".hero__visual");
    if (!canvas || !host) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const PHI = (1 + Math.sqrt(5)) / 2;
    const normalize = (v) => {
      const len = Math.hypot(v[0], v[1], v[2]) || 1;
      return [v[0] / len, v[1] / len, v[2] / len];
    };
    const distance = (a, b) =>
      Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

    // Icosaedro unitario
    const verts = [
      [0, 1, PHI], [0, -1, PHI], [0, 1, -PHI], [0, -1, -PHI],
      [1, PHI, 0], [-1, PHI, 0], [1, -PHI, 0], [-1, -PHI, 0],
      [PHI, 0, 1], [-PHI, 0, 1], [PHI, 0, -1], [-PHI, 0, -1]
    ].map(normalize);

    const edges = [];
    for (let i = 0; i < verts.length; i += 1) {
      for (let j = i + 1; j < verts.length; j += 1) {
        if (distance(verts[i], verts[j]) < 1.2) edges.push([i, j]);
      }
    }

    // Partículas en una cáscara esférica
    const particles = [];
    for (let i = 0; i < 120; i += 1) {
      const u = Math.random() * 2 - 1;
      const theta = Math.random() * Math.PI * 2;
      const radius = 1.55 + Math.random() * 1.05;
      const s = Math.sqrt(1 - u * u);
      particles.push({
        p: [Math.cos(theta) * s * radius, u * radius, Math.sin(theta) * s * radius],
        size: 0.6 + Math.random() * 1.3,
        cyan: Math.random() < 0.35
      });
    }

    // Anillos orbitales inclinados
    const ringDefs = [
      { r: 1.95, ax: 1.15, ay: 0 },
      { r: 2.2, ax: -0.55, ay: 0.6 },
      { r: 1.72, ax: 0.2, ay: 1.2 }
    ];
    const rings = ringDefs.map((def) => {
      const pts = [];
      for (let i = 0; i < 96; i += 1) {
        const a = (i / 96) * Math.PI * 2;
        const x = Math.cos(a) * def.r;
        const y = 0;
        const z = Math.sin(a) * def.r;

        const cx = Math.cos(def.ax);
        const sx = Math.sin(def.ax);
        const y1 = y * cx - z * sx;
        const z1 = y * sx + z * cx;

        const cy = Math.cos(def.ay);
        const sy = Math.sin(def.ay);
        pts.push([x * cy + z1 * sy, y1, -x * sy + z1 * cy]);
      }
      return pts;
    });

    const state = {
      w: 0, h: 0, dpr: 1, t: 0, mx: 0, my: 0, tx: 0, ty: 0,
      visible: true, raf: 0, last: 0
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      state.dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.w = Math.max(1, rect.width);
      state.h = Math.max(1, rect.height);
      canvas.width = Math.round(state.w * state.dpr);
      canvas.height = Math.round(state.h * state.dpr);
      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    };

    const rotate = (p, ax, ay) => {
      const cy = Math.cos(ay);
      const sy = Math.sin(ay);
      const x = p[0] * cy - p[2] * sy;
      const z = p[0] * sy + p[2] * cy;
      const cx = Math.cos(ax);
      const sx = Math.sin(ax);
      return [x, p[1] * cx - z * sx, p[1] * sx + z * cx];
    };

    const draw = () => {
      const { w, h } = state;
      ctx.clearRect(0, 0, w, h);
      if (!w || !h) return;

      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.3;
      const ay = state.t * 0.22 + state.mx * 0.6;
      const ax = 0.32 + state.my * 0.42 + Math.sin(state.t * 0.18) * 0.08;

      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 2.3);
      halo.addColorStop(0, "rgba(91, 140, 255, 0.16)");
      halo.addColorStop(0.5, "rgba(56, 189, 248, 0.05)");
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      const project = (p, scale = 1) => {
        const q = rotate(p, ax, ay);
        const persp = 1 / (1 - q[2] * 0.16);
        return [cx + q[0] * R * scale * persp, cy + q[1] * R * scale * persp, q[2]];
      };

      // Anillos
      ctx.lineWidth = 1;
      rings.forEach((pts, idx) => {
        ctx.beginPath();
        pts.forEach((p, i) => {
          const s = project(p, 1.02);
          if (i) ctx.lineTo(s[0], s[1]);
          else ctx.moveTo(s[0], s[1]);
        });
        ctx.closePath();
        ctx.strokeStyle = idx === 1
          ? "rgba(56, 189, 248, 0.16)"
          : "rgba(91, 140, 255, 0.14)";
        ctx.stroke();
      });

      // Partículas
      const projected = particles.map((pt) => ({
        s: project(pt.p),
        size: pt.size,
        cyan: pt.cyan
      }));
      projected.sort((a, b) => a.s[2] - b.s[2]);
      projected.forEach(({ s, size, cyan }) => {
        const depth = Math.max(0, Math.min(1, (s[2] + 2.6) / 5.2));
        const alpha = 0.12 + depth * 0.62;
        ctx.beginPath();
        ctx.arc(s[0], s[1], size * (0.7 + depth * 0.8), 0, Math.PI * 2);
        ctx.fillStyle = cyan
          ? `rgba(56, 189, 248, ${alpha})`
          : `rgba(150, 180, 255, ${alpha})`;
        ctx.fill();
      });

      // Aristas del icosaedro
      ctx.lineWidth = 1;
      edges.forEach(([i, j]) => {
        const a = project(verts[i]);
        const b = project(verts[j]);
        const depth = Math.max(0, Math.min(1, ((a[2] + b[2]) / 2 + 1.6) / 3.2));
        ctx.strokeStyle = `rgba(91, 140, 255, ${0.1 + depth * 0.55})`;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      });

      // Vértices
      verts.forEach((p) => {
        const s = project(p);
        const depth = Math.max(0, Math.min(1, (s[2] + 1.6) / 3.2));
        ctx.beginPath();
        ctx.arc(s[0], s[1], 1.1 + depth * 1.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(190, 215, 255, ${0.2 + depth * 0.7})`;
        ctx.fill();
      });

      // Núcleo pulsante
      ctx.beginPath();
      ctx.arc(cx, cy, R * (0.13 + Math.sin(state.t * 2.1) * 0.02), 0, Math.PI * 2);
      ctx.fillStyle = "rgba(91, 140, 255, 0.22)";
      ctx.fill();

      // Satélite en órbita
      const oa = state.t * 0.9;
      const op = project(
        [Math.cos(oa) * 2.3, Math.sin(oa * 0.7) * 0.35, Math.sin(oa) * 2.3],
        1.02
      );
      ctx.beginPath();
      ctx.arc(op[0], op[1], 2.1, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(56, 189, 248, 0.9)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(op[0], op[1], 6, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.3)";
      ctx.stroke();
    };

    const frame = (now) => {
      state.raf = 0;
      const dt = state.last ? Math.min(0.05, (now - state.last) / 1000) : 0.016;
      state.last = now;
      state.t += dt;
      state.mx += (state.tx - state.mx) * 0.06;
      state.my += (state.ty - state.my) * 0.06;
      draw();
      if (state.visible && !document.hidden && !REDUCED_MOTION) {
        state.raf = requestAnimationFrame(frame);
      }
    };

    const start = () => {
      if (!state.raf && !REDUCED_MOTION) {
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

    const hero = $("#inicio") || host;
    hero.addEventListener("pointermove", (event) => {
      const rect = hero.getBoundingClientRect();
      state.tx = (event.clientX - rect.left) / rect.width - 0.5;
      state.ty = (event.clientY - rect.top) / rect.height - 0.5;
    }, { passive: true });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          state.visible = entry.isIntersecting;
          if (entry.isIntersecting) start();
          else stop();
        });
      }, { threshold: 0 });
      io.observe(host);
    } else {
      start();
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else if (state.visible) start();
    });

    window.addEventListener("resize", () => {
      resize();
      if (REDUCED_MOTION) draw();
    });

    resize();
    if (REDUCED_MOTION) draw();
    else start();
  }

  /* ---------------------------------------------------------
     HUD: coordenadas, reloj y sección activa
     --------------------------------------------------------- */
  function setupHUD() {
    const coords = $("#hudCoords");
    const clock = $("#hudClock");
    const sectionEl = $("#hudSection");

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
      const line = window.scrollY + window.innerHeight * 0.36;
      let current = sections[0];
      sections.forEach((section) => {
        if (section.offsetTop <= line) current = section;
      });
      if (!current) return;
      const index = sections.indexOf(current) + 1;
      sectionEl.textContent = `SEC ${pad(index)} / ${labels[current.id] || current.id.toUpperCase()}`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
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
