# Ludo · Landing page con Tailwind CSS v4

Landing page de **Ludo**, el gestor de tareas con rachas tipo Duolingo de mi proyecto de grupo. Está maquetada con React y **Tailwind CSS v4** con configuración CSS-first (`@import` + `@theme`, sin `tailwind.config.js`), es mobile-first, tiene modo oscuro con botón y un sistema de diseño propio con tokens.

## Cómo probarlo

```
npm install
npm run dev
```

Abre `http://localhost:5173`. Para ver el responsive, abre DevTools (F12) y prueba los anchos 360px, 768px y 1280px. El botón 🌙/☀️ de la cabecera cambia entre modo claro y oscuro. Al cargar, la página arranca en el modo que tenga tu sistema operativo.

## Estructura

```
src/
├── main.jsx                    monta <App /> e importa index.css
├── index.css                   @import de Tailwind, variante dark y tokens en @theme
├── estilos.js                  clases compartidas: anillo de foco y botones
├── App.jsx                     estado del tema y composición de la página
└── components/
    ├── Cabecera.jsx            barra fija con Flexbox; los enlaces aparecen desde md
    ├── BotonTema.jsx           botón de icono para el modo oscuro (con aria-label)
    ├── Hero.jsx                portada: 1 columna en móvil, 2 desde md (Grid)
    ├── TarjetaRacha.jsx        tarjeta de ejemplo con la racha de la semana
    ├── Caracteristicas.jsx     6 tarjetas en Grid: 1, 2 y 3 columnas
    ├── ComoFunciona.jsx        3 pasos en Flexbox: columna en móvil, fila desde md
    ├── Precios.jsx             2 planes en Grid
    └── Pie.jsx                 pie de página con Flexbox
```

## Sistema de diseño (`@theme`)

| Token | Valor | Uso |
|---|---|---|
| `--color-fuego` | `#f97316` | color de marca: fondos de botones y decoración |
| `--color-fuego-oscuro` | `#a8380b` | naranja para texto sobre fondo claro (contraste AA) |
| `--color-brasa` | `#fdba74` | acento en modo oscuro |
| `--color-crema` / `--color-tinta` | `#fffbf5` / `#1c1917` | fondo y texto en modo claro |
| `--color-tinta-suave` | `#57534e` | texto secundario en modo claro |
| `--color-noche` / `--color-noche-suave` | `#1c1917` / `#292524` | fondo y tarjetas en modo oscuro |
| `--color-niebla` | `#d6d3d1` | texto secundario en modo oscuro |
| `--font-display` | Fredoka | tipografía redondeada, con personalidad |
| `--spacing-seccion` | `5rem` | espacio vertical de cada sección (`py-seccion`) |
| `--radius-tarjeta` | `1.5rem` | esquinas de las tarjetas (`rounded-tarjeta`) |
| `--animate-entrada` | `@keyframes entrada` | bonus: animación de entrada (`animate-entrada`) |

## Uso de IA

He usado Claude (Anthropic). El commit de estructura (Vite + Tailwind v4) lo hice yo con Claude como tutor. Por falta de tiempo antes de la entrega, el resto de commits (tokens, secciones, modo oscuro, animación y este README) los generó Claude. Después de la entrega voy a rehacerlo a mano para poder defender cada línea.

## Autopsia

**1. Flex o Grid según la dimensión.** He usado Grid cuando el contenido se reparte en filas *y* columnas (características, precios y las dos mitades del hero) y Flexbox cuando va en una sola dirección (cabecera, botones, pasos de "Cómo funciona", pie). No hay ningún `absolute` ni margen mágico para colocar cosas.

**2. Mobile-first.** Todas las clases sin prefijo son para móvil, y solo añado `sm:`, `md:` y `lg:` para ampliar. Por ejemplo, las características van en 1 columna, `sm:grid-cols-2` y `lg:grid-cols-3`. Los enlaces de la cabecera están ocultos en móvil (`hidden md:flex`) porque en 360px no caben junto al logo.

**3. Modo oscuro por clase.** Con `@custom-variant dark (&:where(.dark, .dark *))`, el modo oscuro depende de la clase `dark` y no solo del sistema operativo. La clase la pone el `<div>` principal según un `useState`, así que no necesito un efecto que toque el `<html>` a mano. El valor inicial sale de `prefers-color-scheme`.

**4. Contraste.** El naranja de marca `#f97316` no llega a 4.5:1 como texto sobre crema, así que solo lo uso de fondo (con texto `tinta` encima, unos 6:1). Para texto uso `fuego-oscuro` `#a8380b`, que supera AA incluso sobre la etiqueta con fondo `fuego/15`. En modo oscuro, el acento es `brasa`.

**5. Accesibilidad visual.** Todos los elementos interactivos tienen `focus-visible:ring-2`. El botón de tema mide `size-11` (44px) y tiene `aria-label`. Los iconos decorativos llevan `aria-hidden`, y los días de la racha tienen texto `sr-only` para no depender solo del color. La animación solo se ejecuta con `motion-safe:`.
