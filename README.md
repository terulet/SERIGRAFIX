# SERIGRAFIX ROSES — Custom Textile Workshop

Web one-page estática (HTML + CSS + JS vanilla) lista para publicar en **GitHub Pages**.
Sin frameworks, sin build, sin dependencias.

> Web concept by **FLAMA Studio**

---

## 📁 Estructura

```
serigrafix-roses/
├── index.html          ← Home one-page completa
├── css/
│   └── styles.css      ← Todo el sistema visual
├── js/
│   └── main.js         ← CONFIG + menú, filtros, formulario, WhatsApp
├── images/             ← (vacía) aquí van las fotos reales
└── README.md
```

---

## 🚀 Publicar en GitHub Pages

1. Crear repo nuevo (p. ej. `serigrafix`) en la cuenta **terulet**.
2. Subir los archivos manteniendo las carpetas `css/`, `js/`, `images/`.
3. *Settings → Pages → Branch:* `main` / `(root)` → **Save**.
4. La web queda en `https://terulet.github.io/serigrafix/`.

**Desde iPhone:** en github.com → repo → `Add file → Upload files`. Para que
`css/styles.css` quede dentro de su carpeta, escribir `css/styles.css` en el
nombre del archivo al subirlo (GitHub crea la carpeta sola). Igual con
`js/main.js` e `images/...`.

**Vista previa local:** abrir `index.html` con Live Server (VS Code) o doble clic.

---

## ⚠️ CHECKLIST — cambiar antes/después de publicar

| Qué | Dónde | Estado |
|---|---|---|
| **Nº WhatsApp real** | `js/main.js` → `CONFIG.whatsapp` (formato `34XXXXXXXXX`) | 🔴 placeholder `34600000000` |
| **Clave Web3Forms** | `js/main.js` → `CONFIG.web3formsKey` | 🔴 placeholder |
| **URL canónica + og:url** | `index.html` (head) | 🔴 apunta a `terulet.github.io/serigrafix/` — cambiar si hay dominio propio |
| **Imagen OG** | subir `images/og-cover.jpg` (1200×630) | 🔴 pendiente |
| **Teléfono JSON-LD** | `index.html` → bloque `application/ld+json` | 🔴 placeholder |
| **Coordenadas JSON-LD** | mismo bloque (`geo`) — ahora centro de Roses, ajustar a Carrer del Puig Rom 19 | 🟡 aproximadas |
| **Horario** | añadir `openingHoursSpecification` al JSON-LD cuando se confirme | 🔴 pendiente |
| **Fotos reales** | carpeta `images/` (ver lista abajo) | 🔴 pendiente |

### Formulario (importante)

El formulario ya **funciona desde el día 1**:

- **Sin clave Web3Forms** (estado actual): al pulsar *Enviar solicitud* se abre
  WhatsApp con todos los datos del formulario ya escritos.
- **Con clave Web3Forms**: pegar la access key en `CONFIG.web3formsKey` y los
  envíos llegan por email a `serigrafixprint@gmail.com`. Crear la clave gratis
  en <https://web3forms.com> con ese email.
- El adjunto de archivo por email requiere plan de pago de Web3Forms; mientras
  tanto el propio formulario sugiere mandar el diseño por WhatsApp.

---

## 🖼 Sistema de imágenes (automático)

Los placeholders **desaparecen solos** en cuanto subes la foto con el nombre
correcto a `images/`. No hay que tocar código: si el archivo existe, se ve la
foto; si no, se ve el placeholder premium.

| Archivo | Dónde aparece |
|---|---|
| `images/tshirt-black.jpg` | Mockup del hero |
| `images/flama-drop-01.jpg` | Mockup sección FLAMA Wear |
| `images/work-01.jpg` | Trabajos — Uniformes restaurante |
| `images/work-02.jpg` | Trabajos — Camisetas despedida |
| `images/work-03.jpg` | Trabajos — FLAMA Drop 001 |
| `images/work-04.jpg` | Trabajos — Merch hotel |
| `images/work-05.jpg` | Trabajos — Carnaval Roses |
| `images/work-06.jpg` | Trabajos — Hoodies club |
| `images/work-07.jpg` | Trabajos — Cápsula creador |
| `images/work-08.jpg` | Trabajos — Delantales bordados |
| `images/og-cover.jpg` | Imagen al compartir (1200×630) |
| `images/hero-workshop.jpg` | Reservada (foto del taller, uso futuro) |
| `images/logo-serigrafix.png` | Reservada (logo, uso futuro) |
| `images/logo-flama.png` | Reservada (logo FLAMA, uso futuro) |

Recomendado: JPG ≤ 300 KB, ~1200 px de ancho (los `work-XX` en 4:3).

> Nota: la etiqueta "foto pendiente" de las tarjetas de trabajos queda tapada
> por la foto al subirla.

---

## 🧭 Anclas y futuras páginas

La home funciona por secciones: `#inicio · #que-hacemos · #personaliza ·
#empresas · #tecnicas · #marcas · #flama · #trabajos · #confianza · #contacto`.

Cuando toque crecer, crear estas páginas y cambiar los enlaces del menú de
ancla a página:

```
/personaliza.html  /empresas.html  /marcas.html
/flama-wear.html   /trabajos.html  /contacto.html
```

---

## 🔎 SEO incluido

- Title + meta description optimizados (serigrafía Roses, ropa personalizada
  Roses, estampación textil Costa Brava, ropa laboral Girona…)
- Open Graph + Twitter Card
- Canonical (placeholder)
- JSON-LD `LocalBusiness` con dirección real (C/ del Puig Rom 19, 17480 Roses)
- HTML semántico, un solo H1, alt en todas las imágenes
- Footer con servicios geolocalizados

---

## 🎨 Tokens del diseño

| Token | Valor |
|---|---|
| Negro carbón | `#080808` |
| Grafito | `#171717` |
| Negro suave | `#0F0F0F` |
| Blanco roto | `#F4F0E8` |
| Gris acero | `#A3A3A3` |
| Naranja fuego | `#FF4A1F` |
| Rojo flama (FLAMA Wear) | `#E63218` |
| Borde | `rgba(255,255,255,0.12)` |

Tipografías (Google Fonts): **Bebas Neue** (títulos) · **Inter** (texto) ·
**Space Mono** (etiquetas técnicas).
