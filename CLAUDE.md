# CLAUDE.md

Este archivo guía a Claude Code al trabajar en este proyecto. Léelo antes de crear o modificar código.

---

## 1. Descripción del proyecto

Sitio web para el **Minimarket Virgen de Chapi**, un negocio de venta de abarrotes y productos de primera necesidad en Arequipa, Perú.

**Objetivo del sitio:** dar presencia digital al minimarket, mostrar productos/categorías, ofertas, horarios y ubicación, y facilitar el contacto/pedido por WhatsApp. No es una tienda con pasarela de pago; los pedidos se cierran por WhatsApp.

**Público objetivo:** vecinos de la zona que navegan **mayormente desde el celular**. Por eso el diseño es **mobile-first** y debe cargar rápido incluso con conexión lenta.

---

## 2. Tecnología y restricciones

- **HTML5 + CSS3 + JavaScript vanilla (ES6+).** Nada de frameworks (sin React, sin Vue), nada de compiladores ni build tools.
- **Sin dependencias de npm.** Si se necesita un ícono o fuente, se carga por CDN o se incluye local, pero se prioriza mantener el proyecto ligero.
- **Sin backend.** Todo es estático. El "carrito"/pedido se arma en el cliente y se envía como mensaje de WhatsApp con `https://wa.me/`.
- **JavaScript modular:** usar `<script type="module">` y separar por responsabilidad, no un solo archivo gigante.
- No usar `localStorage`/`sessionStorage` si el sitio se va a probar dentro de vistas previas restringidas; para persistencia real (ej. recordar carrito) sí se puede usar en el navegador del usuario final, pero avísame antes de agregarlo.

---

## 3. Estructura de carpetas

```
/
├── index.html            # Página principal (one-page o punto de entrada)
├── css/
│   └── styles.css        # Estilos globales (usar variables CSS)
├── js/
│   ├── main.js           # Lógica principal / arranque
│   └── whatsapp.js       # Armado del pedido y enlace wa.me
├── assets/
│   ├── img/              # Fotos de productos, logo, hero
│   └── icons/            # Íconos SVG
├── data/
│   └── productos.js      # Catálogo de productos (array de objetos)
└── CLAUDE.md
```

Si el sitio crece a varias páginas, crear `pages/` (ej. `pages/productos.html`, `pages/contacto.html`) manteniendo rutas relativas.

---

## 4. Cómo previsualizar

No hay build. Para ver el sitio localmente, servir la carpeta con un servidor estático:

```bash
# Opción 1: Python
python -m http.server 8000

# Opción 2: VS Code
# Usar la extensión "Live Server" (clic derecho en index.html → Open with Live Server)
```

Luego abrir `http://localhost:8000`. **No abrir el HTML con doble clic** (`file://`) porque los módulos JS fallan.

---

## 5. Secciones del sitio

1. **Header** – logo + menú de navegación + botón fijo de WhatsApp.
2. **Hero (Inicio)** – nombre del minimarket, frase corta y llamada a la acción.
3. **Categorías / Productos** – grid de productos con foto, nombre y precio (en **S/**).
4. **Ofertas** – productos destacados o promociones de la semana.
5. **Nosotros** – breve historia y valores del negocio.
6. **Horarios y ubicación** – horario de atención + mapa embebido (Google Maps iframe).
7. **Contacto** – teléfono, WhatsApp, dirección.
8. **Footer** – datos del negocio, redes y copyright.

---

## 6. Convenciones de código

**HTML**
- HTML semántico: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.
- Toda imagen lleva `alt` descriptivo. Usar `loading="lazy"` en imágenes que no estén en el hero.
- Atributos y contenido en **español**.

**CSS**
- **Mobile-first**: estilos base para móvil y `@media (min-width: ...)` para pantallas grandes.
- Definir la paleta y tipografía como **variables CSS** en `:root` (ver sección 7).
- Nombres de clase claros en español o BEM simple (ej. `.producto-card`, `.producto-card__precio`).
- Nada de estilos en línea salvo casos justificados.

**JavaScript**
- ES6+: `const`/`let`, arrow functions, `template literals`, módulos `import/export`.
- Nombres de variables y funciones descriptivos en español (ej. `agregarAlPedido`, `formatearPrecio`).
- El catálogo vive en `data/productos.js` como array de objetos; el HTML de productos se genera desde ahí (no hardcodear cada card a mano).
- Precios siempre formateados como `S/ 0.00`.

---

## 7. Guía de marca y diseño

- **Estilo:** limpio, cercano y confiable. Nada recargado. Que se lea bien al sol en un celular.
- **Paleta sugerida (ajústala si el negocio ya tiene uno):**
  - Primario: verde/azul confiable (define el HEX en `:root`).
  - Acento: un color cálido para botones de acción (ej. WhatsApp usa verde `#25D366`).
  - Neutros: blancos y grises para fondo y texto.
- **Tipografía:** una sans-serif legible (system font stack o una de Google Fonts). Máximo 2 familias.
- **Botón de WhatsApp** siempre visible y destacado: es el canal principal de conversión.
- **Responsive obligatorio:** probar en 360px de ancho como mínimo.
- **Accesibilidad:** contraste suficiente, foco visible, tamaños de toque ≥ 44px.

---

## 8. Reglas para Claude Code

- Antes de crear código nuevo, **revisar la estructura existente** y respetarla.
- Mantener el sitio **estático y sin dependencias pesadas**; si crees que hace falta una librería, propónmelo primero, no la agregues sin avisar.
- Preferir **soluciones simples y mantenibles** por encima de las "elegantes pero complejas".
- No inventar datos del negocio (precios, dirección, horario, teléfono). Si falta un dato, dejar un **placeholder claro** (ej. `<!-- TODO: confirmar horario -->`) y avisarme.
- Todo el contenido visible va en **español**.
- Al terminar un cambio, resumir qué archivos tocaste y por qué.
