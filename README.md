# El viaje de Chihiro

Fansite estático de *El viaje de Chihiro* (2001), de Hayao Miyazaki: sinopsis con la ficha del director y una galería de 20 escenas con lightbox.

**Demo:** https://leandrocarlino.github.io/chihiro-page/

## Qué cambió en la reescritura

| | Antes | Ahora |
|---|---|---|
| Peso | 7,5 MB | **1,62 MB** |
| `Director.jpg` | 2,65 MB (2420×3012) | `Director.webp` 29 KB (514×640) |
| GIF del tren | 656 KB y **no se usaba** | `spiritedawaytrain.webp` animado, 185 KB, en su propia sección |
| Iconos | 3 PNG que no se usaban + 1 con `onclick` | un solo SVG inline en un `<summary>` |
| Semántica | `figcaption` suelto, cita como `<h3>` | cita en `<blockquote>`, figure correctamente anidadas |
| Aside | `onclick` inline con `style.width = "300px"` | **`<details>` nativo**: teclado, focus y cerrar sin JS |
| Accesibilidad | botones `<img alt="open">` en inglés | `aria-current`, skip link, foco visible, `alt` descriptivos con acentos |
| Gestión | `Roboto Flex` declarada pero sin `@font-face` | stack con Georgia/Palatino, sin dependencias de red |
| SEO | dos páginas con el mismo `<title>` | título y descripción propios, Open Graph, favicon, sitemap y robots |

### Peso de las imágenes

| Archivo | Antes | Ahora |
|---|---|---|
| Galeria (20 fotos) | ~2,6 MB (JPG/PNG) | 1,1 MB (WebP, 1200 px máx) |
| Portada (`Principal.jpg`) | 675 KB | 146 KB |
| Logo | 145 KB | 13 KB |
| Tren (animado) | 656 KB GIF | 185 KB WebP animado |
| Director | 2.652 KB | 29 KB |
| `.png` de flechas | 14 KB | eliminados |
| **Sin usar** | **tren 656 KB + 2 flechas** | ahora el tren es una sección |

## Estructura

```
.
├── index.html            # sinopsis, director y tren
├── html/galeria.html     # 20 escenas con lightbox
├── css/estilo.css
├── js/chihiro.js         # solo el lightbox
├── img/                  # todo en WebP + tarjeta Open Graph
├── favicon.svg
├── sitemap.xml · robots.txt
```

## Correrlo localmente

```bash
npx serve .
# o
python -m http.server 8000
```

## Créditos

Imágenes e información de la película: [Studio Ghibli](https://www.ghibli.jp/) / Wikipedia.
