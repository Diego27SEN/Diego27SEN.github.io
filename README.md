# Portafolio — Diego Benites

Sitio personal de **Diego Benites**, estudiante de Diseño y Desarrollo de Videojuegos.
Portafolio en tema oscuro construido con HTML, CSS y JavaScript puro, sin frameworks ni
dependencias de build.

**Sitio en vivo:** https://diego27sen.github.io/

## Estructura

```
index.html          Contenido y secciones del portafolio
styles.css          Diseño, tema oscuro y responsive
script.js           Render de proyectos, datos de GitHub y navegación
image/favicon.svg   Icono del sitio
```

## Secciones

- **Inicio:** presentación, enfoque profesional y accesos a GitHub y proyectos.
- **Sobre mí:** perfil técnico y habilidades blandas.
- **Proyectos:** selección de repositorios públicos reales con etiquetas de tecnología.
- **Habilidades:** motores, lenguajes, arte 3D y herramientas.
- **Contacto:** enlaces a GitHub y Upwork.

## Desarrollo local

Al ser un sitio estático, basta con abrir `index.html` en el navegador. También se puede
servir la carpeta con cualquier servidor estático:

```bash
python -m http.server 8000
```

## Datos de GitHub

`script.js` consulta la API pública de GitHub (`Diego27SEN`) para sincronizar el número de
repositorios, el lenguaje principal y la fecha de actualización de las tarjetas. La
respuesta se guarda en `sessionStorage` durante 30 minutos para respetar el límite de
peticiones. Si la API no responde, se mantienen los datos curados del archivo.
