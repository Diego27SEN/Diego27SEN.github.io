# Portafolio — Diego Benites

Sitio personal de **Diego Benites**, estudiante de Diseño y Desarrollo de Videojuegos.
Portafolio en tema oscuro (azul elegante) construido con HTML, CSS y JavaScript puro, sin
frameworks ni dependencias de build.

**Sitio en vivo:** https://diego27sen.github.io/

## Estructura

```
index.html             Página principal del portafolio
css/index.css          Estilos y tema (azul oscuro, responsive)
js/index.js            Render de proyectos, efectos interactivos y navegación
html/proyecto1.html    Ficha técnica — Microbe OPS
html/proyecto2.html    Ficha técnica — Operación Éxodo
html/proyecto3.html    Ficha técnica — Naval Warfare
html/proyecto4.html    Ficha técnica — Fast Waiter & Haunted Restaurant
html/proyecto5.html    Ficha técnica — Innovación Proyecto
html/proyecto6.html    Ficha técnica — Downhill Chaos
css/proyecto.css       Estilos compartidos de las fichas técnicas
js/proyecto.js         Datos y render de las fichas (según data-project)
image/                 Imágenes, videos (vista previa) y favicon del sitio
```

### Fichas técnicas

Cada proyecto tiene su propia página de detalle con galería (capturas + video),
ficha técnica y lista de características. Las seis páginas comparten
`css/proyecto.css` y `js/proyecto.js`; el proyecto se elige con
`<body data-project="...">` (`microbe-ops`, `exodo`, `naval`, `fastwaiter`,
`innovacion`, `downhill`).

## Secciones de la página principal

- **Inicio:** presentación con subtítulo rotativo, enfoque y accesos a GitHub.
- **Sobre mí:** perfil técnico y habilidades blandas.
- **Proyectos:** tarjetas con captura real (16:9), vista previa en movimiento al pasar el
  cursor, etiquetas de tecnología y enlace al código.
- **Habilidades:** motores, lenguajes, arte 3D y herramientas.
- **Contacto:** correo, GitHub, itch.io y Upwork.

## Efectos interactivos

- Núcleo 3D en el hero (icosaedro, partículas y órbitas) dibujado con Canvas 2D y reactivo al puntero.
- Pantalla de arranque tipo terminal, HUD con reloj/sección activa y cursor personalizado con etiqueta «VER».
- Transición con retícula al abrir una ficha técnica.
- Spotlight (brillo radial que sigue al cursor) en tarjetas de proyectos y habilidades.
- Inclinación 3D sutil (tilt) al pasar el mouse sobre cada tarjeta.
- Fondo con cuadrícula técnica sutil, scanlines y barra de progreso de scroll.
- Texto rotativo en el subtítulo del hero.

Todos los efectos se desactivan con `prefers-reduced-motion` y se simplifican en móvil.

## Desarrollo local

Al ser un sitio estático, basta con abrir `index.html` en el navegador. También se puede
servir la carpeta con cualquier servidor estático:

```bash
python -m http.server 8000
```

## Datos de GitHub

`js/index.js` consulta la API pública de GitHub (`Diego27SEN`) para sincronizar el número de
repositorios, el lenguaje principal y la fecha de actualización de las tarjetas. La
respuesta se guarda en `sessionStorage` durante 30 minutos para respetar el límite de
peticiones. Si la API no responde, se mantienen los datos curados del archivo.

## Nota sobre los videos

Las vistas previas de las tarjetas usan videos cortos (`image/*.mp4`) que solo se cargan y
reproducen al pasar el cursor (`preload="none"`), para no penalizar la carga inicial.
