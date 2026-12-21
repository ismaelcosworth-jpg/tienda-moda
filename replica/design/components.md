# silvilu · Componentes

Especificaciones por componente. Cada bloque: variantes, tamaños, estados,
tokens y accesibilidad. Los estados son los vistos en el recon más los que
deberían existir (focus, disabled, loading, error, empty).

## Button
- variantes  primary, secondary, ghost, danger
- tamaños    sm 32px, md 40px, lg 48px
- estados    default, hover, active, focus-visible (anillo 2px accent), disabled, loading
- tokens     primary: bg accent / text on-accent · secondary: bg surface / borde border / text text · ghost: transparente / text text · danger: bg danger / text on-accent · radius md · font sm/600
- a11y       `<button>` real, foco visible, loading conserva el label para lectores de pantalla
- usos       hero, tarjetas, formulario, newsletter

## Chip / Filtro
- variantes  default, active
- tamaños    md 36px
- estados    default (surface + border), hover, active (bg text / text on-accent), focus-visible
- tokens     radius pill, border border, font sm/600
- a11y       grupo de chips con `aria-pressed` o botón dentro de un group con rol
- usos       cabecera de catálogo, filtros de talla/categoría

## Badge
- variantes  new (neutral), sale (accent), soldout (surface-muted)
- tamaños    sm 22px
- tokens     bg text (o accent), text on-accent, radius pill, font xs/600, mayúsculas
- a11y       texto, no solo color (incluye "Nuevo"/"Rebaja"/"Agotado")
- usos       esquina de la tarjeta de producto

## ProductCard
- variantes  default, hover, soldout
- estados    default, hover (levanta 4px + shadow card→pop), focus, empty (placeholder)
- tokens     surface, border border, radius lg, shadow card, image ratio 4:5
- estructura imagen (con badge) → cuerpo (categoría xs muted, título lg, descripción sm muted, precio xl semibold, CTA)
- a11y       enlace/artículo con `aria-label` del producto, alt descriptivo en imagen
- usos       cuadrícula de catálogo

## GalleryGrid
- variantes  3-col, 6-col, auto-fit
- tokens     gap space-5, columna mínima 250px (`repeat(auto-fit, minmax(250px,1fr))`)
- estados    loading (skeletons), empty
- a11y       imágenes con alt, figcaption cuando aporta
- usos       secciones "novedades" y "favoritos"

## Input
- variantes  default, error
- tamaños    md 40px
- estados    default, hover, focus-visible (border-input→accent), disabled, error (danger)
- tokens     bg surface, border border-input (3:1), radius sm, font base
- a11y       label asociado, mensaje de error con `aria-describedby`
- usos       formulario de contacto, newsletter

## Textarea
- igual que Input, min-height 120px, resize vertical

## Select
- igual que Input, con chevron propio (Lucide), `aria-label` cuando no hay label visible

## FormField
- estructura label (sm/600) + control + helper/error (xs)
- a11y       `for`/`id`, error con `aria-live="polite"`
- usos       contacto, newsletter

## Header
- estructura topbar opcional (bg text, xs, centrado) → barra principal (height 72px, logo izquierda, nav derecha)
- layout     `--layout-max`, gutters 24px
- responsive se colapsa a menú móvil en 921px
- a11y       `<header>` + `<nav aria-label>`, saltar navegación
- usos       todas las páginas

## NavMenu
- variantes  desktop (horizontal), mobile (stack)
- niveles    un solo nivel (Inicio, Sobre nosotros, Productos, Contacto)
- estados    link default (text-muted), hover, current (accent o text)
- a11y       `aria-current="page"` en el activo

## MobileMenu
- disparador hamburguesa (botón 44px, `aria-expanded`), iconos hamburguesa/cierre
- panel     desplegable, apila enlaces, cierra con Escape y foco retorna al botón
- a11y       foco atrapado dentro del panel abierto

## Hero
- estructura título display (font display), subtítulo base muted, CTA primary
- tokens     bg bg, padding vertical space-8
- estados    texto + CTA (sin imagen de fondo por defecto)
- a11y       un único `<h1>`

## InfoBox (característica/servicio)
- variantes  icono arriba (circle), icono izquierda (stack en móvil)
- tokens     icono 44px en accent-soft con icono accent, título lg, texto sm muted
- a11y       icono decorativo (`aria-hidden`), texto describe el beneficio
- usos       bandas de beneficios y servicios

## Testimonial
- estructura estrellas (accent) → cita (base, font display opcional) → avatar 40px + nombre sm/600
- a11y       estrellas con `aria-label` de valoración
- usos       sección "lo que dicen"

## Rating (estrellas)
- variantes  1..5
- tokens     estrella accent, vacía surface-muted
- a11y       `role="img"` con `aria-label="X de 5"`

## Footer
- layout     3 columnas (copyright | vacía | menú legal) → 1 columna en móvil
- tokens     surface, border superior, text-muted, font sm
- contenido  copyright, enlaces legales (Privacidad, Cookies, Aviso legal), sello de agencia
- a11y       `<footer>` con nav etiquetado

## Newsletter
- estructura título lg + input + Button primary
- estados    default, éxito (success), error (danger)
- a11y       label oculto asociado al input, feedback con `aria-live`
