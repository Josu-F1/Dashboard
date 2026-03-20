# PROMPT PARA FIGMA AI — Dashboard de Usabilidad
## freeCodeCamp vs. Coursera · 3 Pestañas · Métricas WAVE & Lighthouse

---

## 🎯 INSTRUCCIÓN PRINCIPAL

Design a **professional usability analysis dashboard** with **3 tabs** for a university UX/HCI course project. The dashboard presents a comparative usability study between **freeCodeCamp** and **Coursera**, evaluated with **WAVE** (accessibility) and **Lighthouse** (performance/SEO). The audience is a professor grading on the quality of findings, severity classification, and proposed solutions.

**Design style:** Clean, data-dense, editorial. Inspired by Vercel / Linear / Notion dashboards. Dark sidebar + white content area. Use a professional font like IBM Plex Sans or DM Sans. Color system: neutral grays as base, red for High severity, amber for Medium, green for passes/good practices. Every tab must feel like a real product audit tool, not a slide deck.

---

## 📐 GLOBAL LAYOUT

```
┌─────────────────────────────────────────────────────────────┐
│  HEADER: "Usability Audit Dashboard · freeCodeCamp vs Coursera" │
│  Subtitle: "IHC · Nivel 6 · Herramientas: WAVE + Lighthouse"    │
├──────────┬──────────────────────────────────────────────────┤
│          │  [ Tab 1: Hallazgos ] [ Tab 2: Soluciones ] [ Tab 3: Conclusión ] │
│ SIDEBAR  ├──────────────────────────────────────────────────┤
│          │                                                  │
│ Platform │         MAIN CONTENT AREA                        │
│ filter:  │         (changes per tab)                        │
│ • Ambas  │                                                  │
│ • fCC    │                                                  │
│ • Cour.  │                                                  │
│          │                                                  │
│ Severity │                                                  │
│ • Alta   │                                                  │
│ • Media  │                                                  │
│ • N/A    │                                                  │
└──────────┴──────────────────────────────────────────────────┘
```

**Frame size:** 1440 × 900 px (desktop). Design all 3 tabs as separate frames, stacked vertically in the Figma file, labeled Tab1, Tab2, Tab3.

---

## 📋 TAB 1 — "HALLAZGOS DE USABILIDAD"

### Purpose
Show all 8 detected usability problems as a scannable table + KPI cards at top, categorized by platform and severity. This is what the professor sees first — must be dense and precise.

### Top KPI Cards Row (4 cards, horizontally)
Design 4 metric cards with icon + number + label:

| Card | Value | Label | Color accent |
|------|-------|-------|--------------|
| Total problemas detectados | **8** | Hallazgos totales | Blue |
| Severidad Alta | **5** | Problemas críticos | Red |
| Severidad Media | **3** | Problemas moderados | Amber |
| Alertas WAVE (Coursera) | **11** | Alertas de contraste | Orange |

### Problems Table
Full-width table below the cards. 8 rows of data. Columns:

| # | Plataforma | Tarea | Problema detectado | Herramienta | Severidad | Frecuencia |
|---|-----------|-------|-------------------|-------------|-----------|-----------|

**Row data to fill in exactly:**

**Row 1**
- Plataforma: Coursera · badge orange
- Tarea: T1 – Barra de búsqueda
- Problema: Placeholder genérico "¿Qué deseas aprender?" genera falsa expectativa. No informa qué formatos existen.
- Herramienta: WAVE
- Severidad: 🔴 Alta
- Frecuencia: 1/1

**Row 2**
- Plataforma: Coursera · badge orange
- Tarea: T1 – Barra de búsqueda
- Problema: Autocompletado sugiere términos clave, no contenido directo. Requiere 2 clics extra + página intermedia.
- Herramienta: WAVE
- Severidad: 🔴 Alta
- Frecuencia: 1/1

**Row 3**
- Plataforma: Ambas · badge gray
- Tarea: T2 – Formulario de registro
- Problema: Campos sin etiquetas (labels) visibles permanentes. Placeholder desaparece al escribir.
- Herramienta: WAVE
- Severidad: 🟡 Media
- Frecuencia: 2/2

**Row 4**
- Plataforma: Coursera · badge orange
- Tarea: T2 – Formulario de registro
- Problema: Mensajes de error genéricos. No indican qué campo falla ni cómo corregirlo. Usuario repitió 3 veces.
- Herramienta: WAVE
- Severidad: 🔴 Alta
- Frecuencia: 1/1

**Row 5**
- Plataforma: freeCodeCamp · badge teal
- Tarea: T3 – Inscripción a curso
- Problema: Inscripción silenciosa. Sin Toast ni confirmación al pulsar "Start learning". Genera incertidumbre.
- Herramienta: WAVE
- Severidad: 🟡 Media
- Frecuencia: 1/1

**Row 6**
- Plataforma: Coursera · badge orange
- Tarea: T3 – Inscripción a curso
- Problema: Obliga a ingresar tarjeta de crédito para auditoría gratuita. Barrera infranqueable para muchos usuarios.
- Herramienta: WAVE
- Severidad: 🔴 Alta
- Frecuencia: 1/1

**Row 7**
- Plataforma: Coursera · badge orange
- Tarea: T3 – Inscripción a curso
- Problema: 11 alertas de contraste insuficiente en formulario de pago. Incumple WCAG 2.1 ratio 4.5:1.
- Herramienta: WAVE + Lighthouse
- Severidad: 🟡 Media
- Frecuencia: 1/1

**Row 8**
- Plataforma: Ambas · badge gray
- Tarea: T4 – Catálogo
- Problema: Sin indicador "Inscrito" en tarjetas del catálogo. Usuario abre cada curso para verificar estado.
- Herramienta: WAVE
- Severidad: 🔴 Alta
- Frecuencia: 2/2

### Row styling
- Alternate row background: white / very light gray (#F9FAFB)
- Severity badge: pill shape, colored background (red/amber/green)
- Platform badge: small rounded tag with color per platform
- Hover state: subtle blue left border highlight
- Row with Severidad Alta: faint red left border (3px)

---

## 🔧 TAB 2 — "PLAN DE SOLUCIONES"

### Purpose
For each problem found in Tab 1, show the proposed solution with implementation detail, priority, and effort level. Structured as **cards**, not a table — more visual, scannable.

### Layout
Two-column card grid. Left column = freeCodeCamp problems. Right column = Coursera problems. Header bar labels each column with platform name and logo placeholder.

### Solution Cards — exact content

Design each card with:
- **Top colored band** (red = Alta priority, amber = Media)
- **Problem title** (short, bold)
- **Tarea tag** (T1 / T2 / T3 / T4)
- **Herramienta:** WAVE / Lighthouse badge
- **Problema resumido** (1 line italic gray)
- **Solución propuesta** (bullet list, black, readable)
- **Criterio WCAG/Heurística afectada** (small tag at bottom)
- **Prioridad pill** (Alta / Media)

---

### COLUMN LEFT — freeCodeCamp (2 cards)

**Card FCC-1**
- Band: Amber (Media)
- Título: Etiqueta ausente en campo de código
- Tarea: T2
- Herramienta: WAVE
- Problema: Campo de verificación sin label visible. Afecta lectores de pantalla.
- Solución:
  - Agregar `<label>` permanente: "Código de verificación" sobre el campo
  - Mejorar jerarquía visual entre campos del formulario
  - Validar con WAVE: 0 errores de label ausente
- Criterio: WCAG 1.3.1 · Heurística #6 Reconocimiento
- Prioridad: Media

**Card FCC-2**
- Band: Amber (Media)
- Título: Inscripción silenciosa sin confirmación
- Tarea: T3
- Herramienta: WAVE
- Problema: "Start learning" redirige sin Toast. Usuario no sabe si quedó inscrito.
- Solución:
  - Implementar notificación Toast: "✅ Inscripción completada correctamente"
  - Cambiar estado visual del botón tras inscripción (color + texto)
  - Añadir badge "En curso" en tarjeta del catálogo
- Criterio: Heurística #1 Visibilidad del estado · WCAG 4.1.3
- Prioridad: Media

---

### COLUMN RIGHT — Coursera (6 cards, scroll internally or 2×3 grid)

**Card COU-1**
- Band: Red (Alta)
- Título: Placeholder ambiguo en buscador
- Tarea: T1
- Herramienta: WAVE
- Problema: "¿Qué deseas aprender?" no informa los formatos disponibles.
- Solución:
  - Cambiar a: "Buscar cursos, certificados y proyectos"
  - Documentar catálogo disponible en microcopy del campo
  - Lighthouse: mejorar accesibilidad label del input de búsqueda
- Criterio: Heurística #5 Prevención de errores · #6 Reconocimiento
- Prioridad: Alta

**Card COU-2**
- Band: Red (Alta)
- Título: Autocompletado no enlaza a contenido
- Tarea: T1
- Herramienta: WAVE
- Problema: Dropdown sugiere términos, no resultados. +2 clics extra.
- Solución:
  - Enriquecer dropdown con top 3 cursos más relevantes
  - Añadir miniaturas + título + duración en cada sugerencia
  - Eliminar página de resultados intermedia para búsquedas directas
- Criterio: Heurística #7 Eficiencia · #1 Visibilidad del estado
- Prioridad: Alta

**Card COU-3**
- Band: Red (Alta)
- Título: Campos sin labels permanentes
- Tarea: T2
- Herramienta: WAVE
- Problema: Labels desaparecen al escribir. Afecta comprensión y accesibilidad cognitiva.
- Solución:
  - Implementar floating labels o labels fijas encima de cada campo
  - WAVE target: 0 alertas de "Missing form label"
  - Lighthouse Accessibility score target: ≥ 90
- Criterio: WCAG 1.3.1 · Heurística #6 Reconocimiento
- Prioridad: Alta

**Card COU-4**
- Band: Red (Alta)
- Título: Mensajes de error genéricos
- Tarea: T2
- Herramienta: WAVE
- Problema: Errores no dicen qué campo falló ni cómo corregirlo.
- Solución:
  - Mensaje por campo: "La contraseña debe tener mín. 8 caracteres y un número"
  - Mostrar requisitos inline antes del envío
  - Resaltar campo con error en rojo + ícono de alerta
- Criterio: Heurística #9 Ayuda a reconocer y recuperarse de errores · WCAG 3.3.1
- Prioridad: Alta

**Card COU-5**
- Band: Red (Alta)
- Título: Tarjeta de crédito obligatoria para auditoría
- Tarea: T3
- Herramienta: WAVE
- Problema: Barrera infranqueable para acceder a cursos gratuitos.
- Solución:
  - Permitir "Auditar gratis" sin solicitar datos de pago
  - Destacar opción gratuita con igual jerarquía visual que planes de pago
  - Rediseñar flujo: botón "Auditar" en primer nivel, no oculto
- Criterio: Heurística #4 Consistencia · #10 Ayuda y documentación
- Prioridad: Alta

**Card COU-6**
- Band: Amber (Media)
- Título: 11 alertas de contraste (WAVE)
- Tarea: T3
- Herramienta: WAVE + Lighthouse
- Problema: Textos legales y etiquetas con contraste insuficiente. Incumple WCAG AA.
- Solución:
  - Cambiar grises claros (#9E9E9E) por texto oscuro (#3D3D3D o más)
  - Target: ratio de contraste ≥ 4.5:1 para texto normal (WCAG 1.4.3)
  - WAVE target: 0 alertas de contraste · Lighthouse Accessibility: ≥ 90
- Criterio: WCAG 1.4.3 Contraste Mínimo · Nivel AA
- Prioridad: Alta (para calificación Lighthouse)

---

### Bottom strip — Shared problem (full width card)

**Card SHARED**
- Band: Red (Alta) — full width
- Título: Sin indicador "Inscrito" en catálogo — Ambas plataformas
- Tarea: T4
- Herramienta: WAVE
- Problema: Usuario no puede diferenciar cursos inscritos de explorados sin abrirlos uno a uno.
- Solución:
  - Añadir badge "✅ Inscrito" o "▶ En progreso" en miniatura del curso
  - 3 estados visuales: No iniciado / En progreso / Completado
  - Icono + color diferenciado por estado en la tarjeta del catálogo
- Criterio: Heurística #1 Visibilidad del estado del sistema · WCAG 1.3.3
- Prioridad: Alta

---

## 📊 TAB 3 — "CONCLUSIÓN Y MÉTRICAS"

### Purpose
Final tab for the professor. Shows the comparative verdict, a visual score comparison between platforms using WAVE and Lighthouse metrics, and a priority action matrix. This is the tab that gets graded.

### Section 1 — Veredicto (top banner, full width)
Large hero-style banner, green background, white text:

```
🏆  freeCodeCamp presenta MEJOR nivel de usabilidad general
Eficiencia · Minimalismo · Sin barreras de pago · Menor carga cognitiva
```

Below it, a smaller amber banner:
```
⚠️  Ambas plataformas comparten una debilidad crítica:
ausencia de indicadores de estado "Inscrito" en el catálogo
```

### Section 2 — Scorecard comparativo (2 columns)

Two platform cards side by side. Each card contains:
- Platform name + color bar
- WAVE score (badge): errors, alerts, features, structural elements
- Lighthouse estimated score (badge): Accessibility, Best Practices
- Overall usability rating (stars or 1–5 scale)

**freeCodeCamp card (left, green border):**
```
WAVE Results
  Errores:  0
  Alertas:  1  (label ausente campo código)
  Features: ✓

Lighthouse (estimado)
  Accesibilidad: ~85/100
  Best Practices: ~90/100

Usabilidad general: ⭐⭐⭐⭐ (4/5)
Falla en: retroalimentación post-inscripción
```

**Coursera card (right, red border):**
```
WAVE Results
  Errores:  2  (labels ausentes)
  Alertas:  11 (contraste insuficiente)
  Features: ✗ parcial

Lighthouse (estimado)
  Accesibilidad: ~62/100
  Best Practices: ~70/100

Usabilidad general: ⭐⭐½ (2.5/5)
Falla en: accesibilidad, flujo de pago, feedback
```

### Section 3 — Tabla comparativa por dimensión (8 rows)

Full-width comparison table. 3 columns: Dimensión | freeCodeCamp | Coursera
Use green checkmark cells for good, red X for bad, amber ~ for partial.

| Dimensión | freeCodeCamp ✅ | Coursera ⚠️ |
|-----------|----------------|------------|
| Eficiencia en búsqueda | Dropdown directo, 0 clics extra | +2 clics, página intermedia |
| Prevención de errores | Placeholder descriptivo | Placeholder genérico, falsa expectativa |
| Claridad del formulario | Funcional, 1 alerta WAVE | Labels ausentes, 3 intentos necesarios |
| Accesibilidad WAVE | 1 alerta · fácil corrección | 11 alertas · incumple WCAG AA |
| Proceso de inscripción | 1 clic, sin barreras de pago | Tarjeta obligatoria, flujo bloqueante |
| Retroalimentación | ❌ Inscripción silenciosa | ❌ Sin confirmación clara |
| Visibilidad del estado | ❌ Sin badge "Inscrito" | ❌ Sin badge "Inscrito" |
| Carga cognitiva | Minimalista, directa | Densa, puede abrumar |

### Section 4 — Matriz de prioridades (2×2 Impact/Effort)

A classic 2×2 priority matrix chart:
- X axis: Esfuerzo de implementación (Bajo → Alto)
- Y axis: Impacto en usabilidad (Bajo → Alto)

Place each problem as a labeled dot:
- **Alto impacto + Bajo esfuerzo** (Do First, green zone):
  - Cambiar placeholder buscador Coursera
  - Agregar label campo código fCC
  - Toast de confirmación fCC
- **Alto impacto + Alto esfuerzo** (Plan, blue zone):
  - Eliminar tarjeta obligatoria Coursera
  - Enriquecer dropdown con resultados
  - Badge "Inscrito" en catálogo (ambas)
- **Bajo impacto + Bajo esfuerzo** (Fill-in, gray zone):
  - Mejorar contraste textos (WAVE: 11 alertas)
- **Bajo impacto + Alto esfuerzo** (Reconsider, red zone):
  - (empty for this project)

### Section 5 — Conclusión narrativa (card, full width, subtle yellow bg)

```
Con base en la inspección heurística y validación con WAVE, freeCodeCamp supera 
a Coursera en eficiencia, accesibilidad y reducción de barreras de acceso. 
Su diseño minimalista permite alcanzar el contenido con menos pasos y menor 
carga cognitiva.

Coursera requiere mejoras urgentes: corregir 11 alertas WAVE (contraste WCAG 4.5:1), 
eliminar la barrera de tarjeta de crédito para auditoría gratuita, y añadir 
mensajes de error descriptivos por campo.

Debilidad compartida: ambas plataformas carecen de indicadores de estado 
"Inscrito" en el catálogo, afectando la heurística #1 de Nielsen 
(Visibilidad del estado del sistema).
```

---

## 🎨 DESIGN TOKENS (use exactly)

```
Background:     #F8F9FA
Sidebar bg:     #111827
Header bg:      #1E293B
Card bg:        #FFFFFF
Border:         #E5E7EB

Severity Alta:  bg #FEE2E2  text #991B1B  border #F87171
Severity Media: bg #FEF3C7  text #92400E  border #FBBF24
OK / Pass:      bg #D1FAE5  text #065F46  border #34D399

freeCodeCamp:   #0A0A23 (brand dark) / accent #99C9FF
Coursera:       #0056D2 (brand blue) / accent orange #F5A623
Ambas:          #6B7280

Font:           IBM Plex Sans or DM Sans (Google Fonts)
Font sizes:     Title 24px · Section 16px · Body 13px · Label 11px
Radius:         Card 8px · Badge 4px · Button 6px
Shadow:         Card: 0 1px 3px rgba(0,0,0,0.1)
```

---

## 📌 ADDITIONAL FIGMA INSTRUCTIONS

1. **Auto Layout everywhere** — all cards, rows, and columns must use Auto Layout for clean spacing.
2. **Components** — create reusable components for: SeverityBadge, PlatformTag, KPICard, SolutionCard, TableRow.
3. **Tab navigation** — design the 3 tabs as a top pill-nav component. Active tab has dark fill, inactive tabs are ghost.
4. **Sidebar filters** — design as a vertical list with checkbox style. Labels: "Todas las plataformas", "Solo freeCodeCamp", "Solo Coursera", separator, "Severidad Alta", "Severidad Media".
5. **Responsive hint** — design for 1440px but add a note frame showing how it collapses to 768px (tablet) with stacked cards.
6. **Naming convention** — name all layers descriptively: `Tab1/Table/Row-Coursera-T1`, `Tab2/Card/FCC-1`, `Tab3/Scorecard/fCC`.
7. **Accessibility note frame** — add a small sticky-note frame in the corner of Tab 3 with: "Evaluado con WAVE · Objetivo Lighthouse Accesibilidad ≥ 90 · WCAG 2.1 Nivel AA"

---

## ✅ ENTREGABLE ESPERADO EN FIGMA

- 3 frames (1440×900) uno por tab, alineados verticalmente
- Todos los datos del Excel reflejados con precisión
- Componentes reutilizables en la página de Components
- Paleta de colores y texto styles definidos
- Listo para presentar y exportar a PDF

---

*Proyecto: Análisis de Usabilidad freeCodeCamp vs. Coursera · IHC Nivel 6 · Estudiante: Saimol Steph Jimenez Chango · Docente: Ing. José Ruben Caiza Caizabuano, Mg.*