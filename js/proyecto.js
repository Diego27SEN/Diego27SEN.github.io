/* =========================================================
   Diego Benites — Fichas técnicas de proyectos
   Un solo archivo para las 6 páginas de detalle.
   La página indica su proyecto con <body data-project="...">.
   ========================================================= */

(() => {
  "use strict";

  const PROJECTS = {
    /* -------------------------------------------------------
       Microbe OPS
       ------------------------------------------------------- */
    "microbe-ops": {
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
    },

    /* -------------------------------------------------------
       Operación Éxodo — Unreal Engine 5.7
       ------------------------------------------------------- */
    exodo: {
      tags: ["Unreal Engine 5.7", "Blueprints", "TPS", "Git LFS"],

      media: [
        {
          type: "image",
          src: "../image/OperacionExodo%20(1).png",
          alt: "Escenario desértico de Operación Éxodo",
          thumb: "../image/OperacionExodo%20(1).png"
        },
        {
          type: "image",
          src: "../image/OperacionExodo%20(2).png",
          alt: "Laboratorio de Operación Éxodo",
          thumb: "../image/OperacionExodo%20(2).png"
        },
        {
          type: "video",
          src: "../image/OperacioExodo.mp4",
          poster: "../image/OperacionExodo%20(1).png",
          alt: "Vista previa en movimiento de Operación Éxodo",
          thumb: "../image/OperacionExodo%20(1).png"
        }
      ],

      tech: [
        { label: "Motor", value: "Unreal Engine 5.7" },
        { label: "Gameplay", value: "Blueprints (100 %)" },
        { label: "Género", value: "TPS de supervivencia" },
        { label: "Plantilla base", value: "Third Person BP" },
        { label: "IA enemiga", value: "Behavior Trees + Blackboards" },
        { label: "Armamento", value: "Pistola, rifle M4A1, granadas" },
        { label: "Interfaz", value: "HUD, menú, intro, victoria y derrota" },
        { label: "Versiones", value: "Git + Git LFS" }
      ],

      features: [
        "Prototipo de shooter en tercera persona con soldado SWAT en escenarios desérticos y laboratorios secretos.",
        "Movimiento completo (WASD), salto, carrera, agacharse y strafe sobre un Character de Unreal.",
        "Apuntado sobre el hombro con cámara interpolada por Timeline y disparo mediante LineTrace con daño e impulso.",
        "Sistema de armas con equipar/guardar (Anim Montages), recarga y daño distinto para pistola y rifle.",
        "Cuatro tipos de zombi (común, furioso, ácido y jefe) con Pawn Sensing, Behavior Trees y Blackboards.",
        "Trampas láser, cajas de munición, granadas, triggers de daño y curación repartidos por el nivel.",
        "Misión de rescate de supervivientes con zona de extracción.",
        "HUD con vida y resistencia, más pantallas de introducción, menú principal, victoria y derrota.",
        "Assets binarios (.uasset y .umap) versionados con Git LFS."
      ],

      links: [
        {
          label: "Ver código en GitHub",
          url: "https://github.com/Diego27SEN/OPERACIONEXODO",
          solid: true
        }
      ]
    },

    /* -------------------------------------------------------
       Naval Warfare — Unity 6
       ------------------------------------------------------- */
    naval: {
      tags: ["Unity 6", "C#", "URP", "Cinemachine", "ShaderLab"],

      media: [
        {
          type: "image",
          src: "../image/NavalWarfare.png",
          alt: "Captura de Naval Warfare",
          thumb: "../image/NavalWarfare.png"
        },
        {
          type: "image",
          src: "../image/Naval%20Warfare.png",
          alt: "Combate naval en Naval Warfare",
          thumb: "../image/Naval%20Warfare.png"
        },
        {
          type: "video",
          src: "../image/NavalWarfare.mp4",
          poster: "../image/NavalWarfare.png",
          alt: "Vista previa en movimiento de Naval Warfare",
          thumb: "../image/NavalWarfare.png"
        }
      ],

      tech: [
        { label: "Motor", value: "Unity 6 (6000.3.9f1)" },
        { label: "Pipeline", value: "URP 17.3.0" },
        { label: "Lenguajes", value: "C#, ShaderLab, HLSL" },
        { label: "Cámara", value: "Cinemachine 3.1.6" },
        { label: "Entrada", value: "Input System 1.18.0" },
        { label: "Navegación", value: "AI Navigation 2.0.10" },
        { label: "Herramientas", value: "DOTween, Feel, Odin, Addressables" },
        { label: "Plataforma", value: "PC" }
      ],

      features: [
        "Combate naval por turnos: `DiceTurnController` resuelve el turno y `StatePattern` organiza los estados de la partida.",
        "Cañones con `CannonController`, `CannonBall`, `CannonInputs` y predicción de trayectoria del disparo.",
        "Barcos con `ShipController`, `ShipHealth` y `ShipStats` para movimiento, daño y estadísticas.",
        "Habilidades y cajas misteriosas con mejoras (`Skills`, `MysteryCratePowerUp`).",
        "Feedback de impactos con Feel y Cartoon FX Remaster; animaciones UI con DOTween.",
        "Cámara de proyectil (`BulletCameraController`) y secuencias cinemáticas.",
        "HUD de partida con temporizador, nombres de jugadores y paneles de interfaz.",
        "Shaders propios en ShaderLab/HLSL y escenario con skybox dedicado."
      ],

      links: [
        {
          label: "Ver código en GitHub",
          url: "https://github.com/Diego27SEN/NavalWarfare-PFINAL3CICLO-JDF",
          solid: true
        }
      ]
    },

    /* -------------------------------------------------------
       Fast Waiter & Haunted Restaurant — Unity 6
       ------------------------------------------------------- */
    fastwaiter: {
      tags: ["Unity 6", "C#", "URP", "2D", "Input System"],

      media: [
        {
          type: "image",
          src: "../image/FastWaiterAndHauntedRestaurant.png",
          alt: "Captura de Fast Waiter & Haunted Restaurant",
          thumb: "../image/FastWaiterAndHauntedRestaurant.png"
        },
        {
          type: "video",
          src: "../image/FastWaiterAndHauntedRestaurant.mp4",
          poster: "../image/FastWaiterAndHauntedRestaurant.png",
          alt: "Vista previa en movimiento de Fast Waiter & Haunted Restaurant",
          thumb: "../image/FastWaiterAndHauntedRestaurant.png"
        }
      ],

      tech: [
        { label: "Motor", value: "Unity 6 (6000.0.59f2)" },
        { label: "Pipeline", value: "URP 17.0.4" },
        { label: "Lenguaje", value: "C#" },
        { label: "Conjunto 2D", value: "com.unity.feature.2d 2.0.1" },
        { label: "Entrada", value: "Input System 1.14.2" },
        { label: "UI", value: "uGUI + TextMeshPro" },
        { label: "Escenas", value: "Menú · Restaurante · Victoria · Derrota" },
        { label: "Plataforma", value: "PC" }
      ],

      features: [
        "Juego 2D con estética de restaurante de servicio rápido y ambientación de casa embrujada.",
        "Control del jugador como mesero mediante `ControllerMesero` y `Mesero`.",
        "Enemigos con `Enemy` y `MainEnemy`, además de NPCs y puntos de aparición (`Spawns`).",
        "Flujo de partida completo con `GameManager` y escenas separadas de menú, juego, victoria y derrota.",
        "Datos de configuración en ScriptableObjects para ajustar valores sin tocar código.",
        "Interfaz de juego (`Interface`, `UI`) y cámara propia (`MyCamera`).",
        "Efectos de sonido y animaciones organizados en módulos propios."
      ],

      links: [
        {
          label: "Ver código en GitHub",
          url: "https://github.com/Diego27SEN/FastWaiterAndHauntedRestaurant",
          solid: true
        }
      ]
    },

    /* -------------------------------------------------------
       Innovación Proyecto — Unity 6
       ------------------------------------------------------- */
    innovacion: {
      tags: ["Unity 6", "C#", "UI Toolkit", "Cinemachine"],

      media: [
        {
          type: "image",
          src: "../image/InnovacionProyecto.png",
          alt: "Captura de Innovación Proyecto",
          thumb: "../image/InnovacionProyecto.png"
        },
        {
          type: "video",
          src: "../image/InnovacionProyecto.mp4",
          poster: "../image/InnovacionProyecto.png",
          alt: "Vista previa en movimiento de Innovación Proyecto",
          thumb: "../image/InnovacionProyecto.png"
        }
      ],

      tech: [
        { label: "Motor", value: "Unity 6 (6000.3.25f1)" },
        { label: "Pipeline", value: "URP 17.3.0" },
        { label: "Lenguaje", value: "C#" },
        { label: "Interfaz", value: "UI Toolkit" },
        { label: "Cámara", value: "Cinemachine 3.1.7" },
        { label: "Navegación", value: "AI Navigation 2.0.14" },
        { label: "Datos", value: "ScriptableObjects" },
        { label: "Escenas", value: "StartMenu · InteractiveTourTrip · Npc" }
      ],

      features: [
        "Tour interactivo repartido en tres escenas: menú de inicio, recorrido y escena de NPCs.",
        "NPCs con lógica propia (`ScriptsNPC`) y objetos interactuables repartidos por el escenario.",
        "Gestión de la experiencia con `GameManager` y sonido con `AudioManager`.",
        "Interfaz construida con UI Toolkit en lugar de uGUI.",
        "Datos editables mediante ScriptableObjects.",
        "Cámara con Cinemachine y navegación con AI Navigation.",
        "Incluye el paquete de texturas estilizadas «Billion Mucks» usado en los modelos del tour."
      ],

      links: [
        {
          label: "Ver código en GitHub",
          url: "https://github.com/wassup-999/InnovacionProyecto",
          solid: true
        }
      ]
    },

    /* -------------------------------------------------------
       Downhill Chaos — Unity 6
       ------------------------------------------------------- */
    downhill: {
      tags: ["Unity 6", "C#", "URP", "Shaders", "Física"],

      media: [
        {
          type: "image",
          src: "../image/DownhillChaos.png",
          alt: "Captura de Downhill Chaos",
          thumb: "../image/DownhillChaos.png"
        },
        {
          type: "video",
          src: "../image/DownhillChaos.mp4",
          poster: "../image/DownhillChaos.png",
          alt: "Vista previa en movimiento de Downhill Chaos",
          thumb: "../image/DownhillChaos.png"
        }
      ],

      tech: [
        { label: "Motor", value: "Unity 6 (6000.3.23f1)" },
        { label: "Pipeline", value: "URP 17.3.0" },
        { label: "Lenguaje", value: "C#, ShaderLab, HLSL" },
        { label: "Vehículo", value: "RaycastCar (física por raycast)" },
        { label: "Cámara", value: "ArcadeCamera + Cinemachine 3.1.7" },
        { label: "Shaders", value: "Carretera, RoadShader, ToonSpecular" },
        { label: "Escenas", value: "MenúPrincipal · DownhillChaos · Nivel1" },
        { label: "Terreno", value: "Terrain + CarreteraPremium.fbx" }
      ],

      features: [
        "Juego de descenso en carro con conducción arcade sobre un circuito de montaña.",
        "Física de vehículo implementada desde cero en `RaycastCar`, con parámetros ajustables.",
        "Cámara arcade de seguimiento (`ArcadeCamera`) adaptada a la velocidad.",
        "Sistema de obstáculos con `HazardSpawner` y `HazardBehavior`.",
        "Shaders propios para la carretera, la montaña low-poly y el acabado toon.",
        "Escenario 3D con terreno, skybox propio y efectos de partículas.",
        "Menú principal (`MainMenu`), gestión de escenas y niveles jugables.",
        "Carpetas de audio, animaciones y modelos 3D organizadas por sistema."
      ],

      links: [
        {
          label: "Ver código en GitHub",
          url: "https://github.com/diegoapena/DownhillChaos",
          solid: true
        }
      ]
    }
  };

  const key = document.body.dataset.project || "microbe-ops";
  const PROJECT = PROJECTS[key];

  const $ = (selector) => document.querySelector(selector);

  const arrowIcon = `
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`;

  /* ---------- Tags y acciones ---------- */
  function renderTags() {
    const el = $("#pTags");
    if (!el || !PROJECT) return;
    el.innerHTML = PROJECT.tags.map((tag) => `<li>${tag}</li>`).join("");
  }

  function renderActions() {
    const el = $("#pActions");
    if (!el || !PROJECT) return;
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
    if (!viewer || !PROJECT) return;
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
    if (!el || !PROJECT) return;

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
    if (!el || !PROJECT) return;
    el.innerHTML = PROJECT.tech
      .map((row) => `<div><dt>${row.label}</dt><dd>${row.value}</dd></div>`)
      .join("");
  }

  /* ---------- Características ---------- */
  function renderFeatures() {
    const el = $("#featuresList");
    if (!el || !PROJECT) return;
    el.innerHTML = PROJECT.features.map((feature) => `<li>${feature}</li>`).join("");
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
    if (!PROJECT) {
      console.warn(`Proyecto no encontrado: ${key}`);
      return;
    }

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
