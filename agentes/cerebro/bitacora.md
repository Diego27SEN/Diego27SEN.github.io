# Bitácora

Registro de cambios y decisiones del proyecto. Cada entrada indica qué se hizo, en qué archivos y por qué.

---

## 2026-11-28 — Lectura inicial del prompt

- Se leyó `agentes/promts/promt_para_portafolio.md` (7 líneas).
- Resumen del pedido: crear un portafolio web en tema oscuro, responsivo, con HTML/CSS/JS puro (`index.html`, `styles.css`, `script.js`) en la raíz del proyecto, usando como referencia visual https://kurusudes.github.io/ y los repositorios reales de https://api.github.com/users/Diego27SEN/repos.
- Secciones solicitadas: Hero (Diego Benites, Diseño y Desarrollo de Videojuegos), Sobre mí, Proyectos destacados (tarjetas con repos reales, etiquetas de tecnologías y enlace al código) y Habilidades + Contacto (GitHub, Upwork).
- Se revisó el estado del repositorio: contiene `.gitattributes`, `README.md`, y las carpetas vacías `css/`, `js/`, `image/`. No existe aún `index.html`.
- No se modificó ningún archivo del sitio todavía. Solo se creó esta bitácora.

---

## 2026-11-29 — Construcción del portafolio

### Investigación previa
- Se revisó https://kurusudes.github.io/ como referencia visual: tema oscuro, tipografía display de gran tamaño, grano, secciones numeradas y tarjetas de proyecto.
- Se consultó la API de GitHub (`/users/Diego27SEN/repos`) y se obtuvieron **42 repositorios públicos**.
- Se inspeccionaron lenguajes y contenido raíz de los repos para elegir los destacados y describirlos con precisión. `PROYECTOEXODO` se descartó por estar vacío (solo README).
- Repos destacados:
  1. `Microbe_OPS` — Unity 6, C#, estrategia por turnos, IA y online con autoridad en servidor.
  2. `OPERACIONEXODO` — Unreal Engine 5 (`.uproject`), C++ y TypeScript.
  3. `NavalWarfare-PFINAL3CICLO-JDF` — Unity, C#, combate naval.
  4. `FastWaiterAndHauntedRestaurant` — Unity, C#, prototipo de restaurante embrujado.
  5. `ForniteFinal` — Unity, C#, shooter con ShaderLab.
  6. `Unity-proyect` — proyecto colaborativo en Unity (`.unitypackage`).

### Archivos creados
- `index.html`: estructura semántica con Hero, marquee de tecnologías, Sobre mí, Proyectos, Habilidades, Contacto y footer. Incluye metadatos SEO/Open Graph, JSON-LD de tipo `Person`, favicon y `noscript` con enlaces directos.
- `styles.css`: tema oscuro (`#07080c`), acento lima (`#c6ff4a`) y violeta, tipografías Syne/Inter/JetBrains Mono, grano y glows, tarjetas, animaciones de revelado, responsive en 1024/860/640 px y soporte de `prefers-reduced-motion`.
- `script.js`: render de 6 tarjetas desde datos curados, sincronización con la API de GitHub (número de repos, lenguaje y fecha de actualización) con caché de 30 min en `sessionStorage`, menú móvil accesible, enlace activo por sección, año automático y animaciones con `IntersectionObserver`. Sin dependencias.
- `image/favicon.svg`: monograma DB en formato SVG.

### Ajustes de QA (Chrome headless)
- Se probó el sitio a 1440×900 y 390×844 con capturas reales.
- Se corrigió el tamaño del título del hero: `BENITES` se solapaba con la tarjeta de código en escritorio.
- Se corrigió el desbordamiento horizontal del título en móvil (`12.5vw`).
- Se ajustó el título de contacto: pasó de «¿Construimos algo juntos?» a «¿Hacemos algo juntos?» y se redujo en móvil para evitar el recorte de la palabra.
- Se verificó que `document.scrollWidth` coincide con el viewport móvil (390 px) y que `node --check script.js` no reporta errores.

### Otros cambios
- `README.md`: se reemplazó el texto mínimo por una descripción del sitio, estructura de archivos, secciones e instrucciones de desarrollo local.
- Las carpetas vacías `css/` y `js/` se mantuvieron sin cambios.
- No se modificó `agentes/promts/promt_para_portafolio.md`.

### Notas / pendientes
- La API pública de GitHub sin token tiene un límite de 60 peticiones por hora; la caché de sesión mitiga el problema y hay datos de respaldo.
- Las descripciones de las tarjetas son curadas (varios repos no tienen descripción ni README útil); `ForniteFinal` conserva el nombre exacto del repositorio.
- El sitio no define correo electrónico porque el prompt no lo proporciona: el contacto usa GitHub y Upwork.
- No se inventó una ubicación: el bloque de contacto solo indica «Trabajo remoto · Freelance».
- Falta publicar/desplegar para validar en GitHub Pages (el repo ya se llama `Diego27SEN.github.io`).

---

## 2026-11-29 (2ª iteración) — Mejora visual, efectos y página de detalle

Se releyó `agentes/promts/promt_para_portafolio.md` (ahora 23 líneas) y se aplicaron las mejoras nuevas.

### Restructuración
- `styles.css` → `css/index.css` y `script.js` → `js/index.js`. Se eliminaron los duplicados de la raíz y se actualizaron las rutas en `index.html`.
- Tema cambiado de acento lima a **azul elegante** (`--accent: #5b8cff`, secundario `#38bdf8`) en todo el sitio y en el favicon.

### Tarjetas de proyectos con imagen/video
- Cada tarjeta ahora muestra su captura real (`image/*.png`) en **16:9** con `object-fit: cover`, zoom suave al hover y **fallback** (monograma con el número) si la imagen no existe.
- Vista previa en movimiento: `image/*.mp4` en bucle al pasar el cursor (solo se carga en hover, `preload="none"`, para no penalizar la carga inicial). Indicador ▶.
- Mapeo por nombre de archivo:
  - Microbe_OPS → `MicrobeOps.png` / `MicrobeOps.mp4`
  - Operación Éxodo → `OperacionExodo (1).png` (espacio codificado como `%20`) / `OperacioExodo.mp4`
  - Naval Warfare → `NavalWarfare.png` / `NavalWarfare.mp4`
  - Fast Waiter → `FastWaiterAndHauntedRestaurant.png` / `.mp4`
  - Innovación Proyecto → `InnovacionProyecto.png` / `.mp4`
  - Downhill Chaos → `DownhillChaos.png` / `.mp4`

### Efectos interactivos
- **Spotlight** (brillo radial que sigue el cursor) en tarjetas de proyectos y de habilidades (con `--mx`/`--my`).
- **Tilt 3D sutil** (±6°) sobre cada tarjeta mediante un contenedor `.card__tilt` (no interfiere con la animación de entrada).
- **Fondo con cuadrícula técnica sutil** (`.bg-grid`) y **barra de progreso de scroll** superior (`.scroll-progress`).
- **Texto rotativo** en el subtítulo del hero (Unity / Unreal Engine 5 / C# & C++ / 3D Rigging).

### Página de detalle
- Nuevos `html/proyecto1.html`, `css/proyecto1.css` y `js/proyecto1.js` para **Microbe OPS**: galería (imagen + video con miniaturas) y ficha técnica (motor, lenguaje, género, plataforma, modos, red, interfaz, estado) más lista de características. Enlazada desde la tarjeta con «Ficha técnica».

### Proyectos sustituidos
- Se quitaron **ForniteFinal** y **Unity Proyect**.
- Se añadieron **Innovación Proyecto** (github.com/wassup-999/InnovacionProyecto, C#/ShaderLab/HLSL) y **Downhill Chaos** (github.com/diegoapena/DownhillChaos, C#/ShaderLab/HLSL). Ambos son repos externos (no aparecen en la API de Diego27SEN), así que sus tarjetas usan la URL directa del repo y una descripción genérica basada en el lenguaje, porque no tienen README útil.

### Contacto
- Se añadió **itch.io** (https://b3nny-7.itch.io) y el **correo** diegobenitesv27@gmail.com (botón `mailto:`), en la sección de contacto, el footer y el JSON-LD.

### Verificación
- `node --check` sobre `js/index.js` y `js/proyecto1.js`: sin errores.
- Capturas con Chrome headless (1440 px) de inicio, proyectos, contacto y de `html/proyecto1.html`: tema azul, imágenes y galería se ven correctamente.
- Se confirmó que no quedan referencias a `styles.css` ni `script.js`.

### Notas / pendientes
- Los videos son pesados (varios superan 50–120 MB); solo se cargan al hacer hover. Si se quiere mejorar, conviene comprimirlos a GIF cortos o WebM.
- La página de detalle cubre únicamente Microbe OPS; se puede generalizar el `js/proyecto1.js` para reutilizar la plantilla con otros proyectos.
- Falta publicar/desplegar en GitHub Pages para validar en producción.

---

## 2026-11-29 (3ª iteración) — Compresión del video de Operación Éxodo

El push a GitHub fallaba porque `image/OperacioExodo.mp4` pesaba **117.63 MB** (límite duro de GitHub: 100 MB por archivo).

### Cambios
- Se instaló `ffmpeg` (winget, `Gyan.FFmpeg` 9.1) para poder re-encodear sin depender de software externo.
- Se re-encodeó `image/OperacioExodo.mp4` con:
  - Resolución: **2520×1184 → 1532×720** (escala proporcional, alto 720p, `flags=lanczos`).
  - Códec: H.264 (`libx264`, perfil high, nivel 4.0), `-crf 29 -preset slow`, `yuv420p`.
  - **Audio eliminado** (`-an`): las previsualizaciones web son mudas y no se usa la pista.
  - `-movflags +faststart` para que empiece a reproducirse antes de descargarse completa.
- Resultado: **117.63 MB → 19.71 MB** (−83 %), misma duración (78 s) y mismo nombre de archivo.

### Notas
- El nombre del archivo no cambió, así que `js/index.js` sigue apuntando a `image/OperacioExodo.mp4` sin tocar nada.
- Se conservó una copia del original en `%LOCALAPPDATA%\Temp\opencode\OperacioExodo.original.mp4` (fuera del repo), por si hiciera falta.
- Pendiente opcional: `NavalWarfare.mp4` (66.95 MB) y `FastWaiterAndHauntedRestaurant.mp4` (55.46 MB) superan el umbral de aviso de 50 MB de GitHub; no bloquean el push, pero podrían comprimirse igual.

---

## 2026-12-02 (4ª iteración) — Fichas técnicas de los 5 proyectos restantes

Se leyó `agentes/promts/promt_para_portafolio.md`: pedía completar la ficha técnica de los cinco proyectos que aún no la tenían (todos menos Microbe OPS).

### Páginas nuevas
- `html/proyecto2.html` — Operación Éxodo
- `html/proyecto3.html` — Naval Warfare
- `html/proyecto4.html` — Fast Waiter & Haunted Restaurant
- `html/proyecto5.html` — Innovación Proyecto
- `html/proyecto6.html` — Downhill Chaos

Cada una incluye galería (capturas + video), ficha técnica y lista de características, con el mismo diseño oscuro/azul que `proyecto1.html`.

### Refactor para no duplicar código
- `css/proyecto1.css` → **`css/proyecto.css`** (estilos compartidos por las 6 fichas).
- `js/proyecto1.js` → **`js/proyecto.js`**: ahora contiene un mapa `PROJECTS` con los datos de los seis proyectos y elige cuál renderizar según `<body data-project="...">`. Claves: `microbe-ops`, `exodo`, `naval`, `fastwaiter`, `innovacion`, `downhill`.
- `html/proyecto1.html` actualizado a los archivos compartidos; se eliminaron `css/proyecto1.css` y `js/proyecto1.js` con `git rm`.
- Los enlaces «Volver» de las fichas apuntan a `../index.html#proyectos`.

### Datos reales usados (nada inventado)
La información se sacó de los repositorios:
- `ProjectSettings/ProjectVersion.txt` → versión exacta de Unity: Naval `6000.3.9f1`, Fast Waiter `6000.0.59f2`, Innovación `6000.3.25f1`, Downhill `6000.3.23f1`.
- `OPERACIONEXODO.uproject` → **Unreal Engine 5.7** y plugins `ModelingToolsEditorMode` / `GameplayStateTree`.
- `Packages/manifest.json` → URP, Cinemachine, Input System, AI Navigation, DOTween, Feel, Odin, Addressables, UI Toolkit, etc.
- Nombres reales de escenas y scripts (`DiceTurnController`, `ShipController`, `RaycastCar`, `HazardSpawner`, `ControllerMesero`, `ScriptsNPC`, `GameManager`, `AudioManager`…).
- `Bitacora/InfromeDelProyectoFinal.txt` de Operación Éxodo → mecánicas, IA, armas, HUD y flujo de juego.

### Portada (`js/index.js`)
- Se añadió `detail` a los cinco proyectos restantes, así que las **6 tarjetas** muestran el enlace «Ficha técnica».
- Se corrigió la tarjeta de Operación Éxodo: motor `Unreal Engine 5.7`, lenguaje `Blueprints` (el repo no tiene C++ de gameplay), descripción y tags ajustados a lo que hay realmente.
- Se añadió `data-lang-fixed` para que la API de GitHub no sobrescriba ese «Blueprints» con el lenguaje detectado (C++ del stub de la plantilla).

### Corrección responsive
- El título de las fichas (`clamp(3rem, 9vw, 6.5rem)`) desbordaba en móvil con nombres largos: «Innovación Proyecto» generaba `scrollWidth` 514 px en un viewport de 390 px.
- Se cambió a `clamp(1.9rem, 8.5vw, 6.5rem)` con `overflow-wrap: break-word`. Ahora `document.scrollWidth === innerWidth` (390 px) en las tres fichas con títulos largos.

### Verificación
- `node --check` en `js/index.js` y `js/proyecto.js`: sin errores.
- Chrome headless: las 6 fichas cargan con 0 errores de consola, sin imágenes rotas (`naturalWidth > 0`), con 8 filas de ficha técnica y sus características.
- Galería: el visor cambia a `<video>` y reproduce `OperacioExodo.mp4` (1532×720, 78 s, `readyState 4`, sin errores).
- Portada: 6 tarjetas y 6 enlaces «Ficha técnica» apuntando a `proyecto1..6.html`.
- Móvil 390 px verificado en proyecto2, proyecto3 y proyecto5: sin desbordamiento horizontal.

### Notas
- `README.md` actualizado con la nueva estructura y las seis fichas.
- Los cambios **no se han commiteado ni pusheado**.

---

## 2026-12-02 (5ª iteración) — El enlace a la ficha técnica no se veía

El usuario reportó que seguía sin poder ver la ficha técnica. Las páginas ya existían y respondían 200, pero el enlace era un texto de 9.5 px en gris al fondo de la tarjeta: pasaba desapercibido.

### Cambios
- `.card__link--detail` ahora es una píldora visible: borde y fondo azul, texto en `--accent`, padding, radio 999 px y flecha. En hover se ilumina.
- La **imagen** de la tarjeta ahora es un `<a>` que abre la ficha; el **título** también es enlace.
- `.card__links` con `flex-wrap` para que en móvil no se apriete.

### Verificación
- Chrome headless: la imagen y el título son `A` con `href=html/proyecto1.html`; el clic en la imagen navega a la ficha.
- Móvil 390 px: `scrollWidth === innerWidth` (390) y la fila de enlaces mide 308 px dentro de una tarjeta de 350 px.
- 0 errores de consola.

### Incidente de despliegue
El primer push de esta iteración rompió el build de GitHub Pages: PowerShell escribió `bitacora.md` en ANSI y Jekyll falló con «invalid byte sequence in UTF-8». Se restauró el archivo desde el commit anterior y se reescribió en UTF-8 sin BOM con `.NET UTF8Encoding(False)`.

---

## 2026-12-03 (6ª iteración) — Capa inmersiva estilo bruno-simon

El prompt actualizado pide dejar atrás la portada «muy simple» y acercarla a la experiencia de https://bruno-simon.com/, pero con una estética más tecnológica. Se añadió una capa inmersiva completa sin frameworks ni librerías: todo sigue siendo HTML/CSS/JS puro.

### Portada (`index.html`)
- **Pantalla de arranque** tipo terminal (`#boot`): marca, log que cambia, barra de progreso y porcentaje. Se oculta sola a los ~1,2 s; además tiene una red de seguridad CSS a los 4,5 s por si el JS falla, así nunca tapa la portada.
- **HUD perimetral**: estado `SYS.ONLINE`, coordenadas del puntero, reloj en vivo y sección activa (`SEC 03 / PROJECTS`).
- **Retícula de cursor** (`#cursor`) con anillo, punto y etiqueta «VER» sobre las tarjetas.
- **Núcleo 3D** (`#heroCanvas`): icosaedro con aristas, vértices, partículas, anillos orbitales y un satélite; reacciona al puntero. Se dibuja con Canvas 2D y matemática propia (sin WebGL ni dependencias).
- **Barrido de transición** (`#pageWipe`) al abrir una ficha: cubre la pantalla con una retícula y el texto `LOADING PROJECT`, luego navega.
- Capa de **scanlines** CRT sutil sobre todo el sitio.

### Estilos (`css/index.css`)
- Boot, HUD, cursor, canvas, scanlines, esquinas técnicas en las tarjetas y barrido de escaneo sobre las miniaturas.
- Botones `.btn` y `.nav__cta` con atracción magnética; glows con parallax suave.
- En móvil se simplifica: HUD y cursor ocultos, chips flotantes secundarios ocultos y la ficha de código baja a 10 px para no saturar.
- Los campos de texto conservan el cursor nativo aunque el cursor personalizado esté activo.
- Todo respeta `prefers-reduced-motion` (boot, canvas, cursor y transición se desactivan).

### Lógica (`js/index.js`)
- `setupBoot`, `setupHeroCanvas`, `setupHUD`, `setupCursor`, `setupMagnetic`, `setupParallax`, `setupPageTransition`.
- El canvas se pausa cuando el hero sale de pantalla o la pestaña se oculta, y limita el `devicePixelRatio` a 2 para no gastar GPU.
- El cursor nativo solo se oculta en el primer `pointermove`, cuando el cursor propio ya está posicionado.
- La transición intercepta únicamente enlaces `html/proyectoN.html`; respeta clic con modificadores y navegación normal si el JS falla.
- `pageshow` retira el barrido al volver con el botón atrás (también desde bfcache), para que la portada no quede tapada.

### Caché de GitHub Pages
- El usuario no veía los cambios aunque el deploy era correcto: GitHub Pages envía `Cache-Control: max-age=600` para HTML, CSS y JS. Se añadió versionado a los assets (`css/index.css?v=20261203b`, `js/index.js?v=20261203b`) para forzar su descarga; el HTML puede requerir una recarga forzada (Ctrl+F5) o esperar hasta 10 minutos.

### Verificación (Chrome headless con `prefers-reduced-motion: no-preference`)
- Boot visible a los 350 ms con barra al ~35 % y se oculta correctamente.
- Clic en la primera tarjeta: se ve el barrido y a los ~460 ms navega a `html/proyecto1.html` (título «Microbe OPS»).
- Escritorio 1440×900: `scrollWidth === innerWidth` (1440), 6 tarjetas, canvas 517×500, 0 errores de consola.
- Móvil 390×844: `scrollWidth === innerWidth` (390), HUD y cursor ocultos, canvas 700×840, 0 errores de consola.
- `node --check js/index.js` sin errores; `bitacora.md` validado como UTF-8 estricto.