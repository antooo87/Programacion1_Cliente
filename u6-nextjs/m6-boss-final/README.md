# Ludo · M6 Boss Final (Next.js 16)

**Ludo** es un gestor de hábitos con rachas al estilo Duolingo: ves tus hábitos, cuántos días seguidos llevas haciendo cada uno (🔥 racha) y puedes crear hábitos nuevos. Es la versión en Next.js 16 (App Router) de la landing de Ludo de la M5, y junta en una sola app Server Components, una ruta dinámica y un Route Handler propio (mi mini-API).

## Cómo probarlo

Requisitos: Node.js 20 o superior.

```bash
cd u6-nextjs/m6-boss-final
npm install
npm run dev
```

Abre <http://localhost:3000>.

| Prueba | Qué tiene que pasar |
|---|---|
| `/` → «Ver mis hábitos» | Navega a `/habitos` sin recargar la página |
| `/habitos` | Lista de hábitos en tarjetas, con su racha 🔥 |
| Formulario «Nuevo hábito» | Crea el hábito y aparece en la lista sin recargar (POST → 201) |
| Formulario con el nombre vacío | Mensaje de error (POST → 400) |
| Crear un hábito que ya existe, p. ej. «Jugar al fútbol» | Mensaje de error (POST → 409) |
| Clic en una tarjeta → `/habitos/jugar-futbol` | Detalle del hábito con su racha y sus fechas |
| `/habitos/nadar` | 404 propio de hábitos |
| `/cualquier-cosa` | 404 propio de toda la web |
| `/api/habitos` | JSON con todos los hábitos (200) |
| `/api/habitos/jugar-futbol` · `/api/habitos/nadar` | JSON del hábito (200) · `{ "error": … }` (404) |

## Estructura

```
src/
├─ lib/
│  └─ habitos.js                ← datos en memoria + funciones (obtener, crear, slug, racha)
└─ app/
   ├─ layout.js                 ← layout raíz: <html>, <body>, fuente Fredoka, Cabecera
   ├─ page.js                   ← inicio (/)
   ├─ not-found.js              ← 404 de toda la web
   ├─ globals.css               ← Tailwind v4 + tokens de Ludo en @theme
   ├─ componentes/
   │  ├─ Cabecera.jsx           ← logo y navegación con <Link>          (servidor)
   │  ├─ TarjetaHabito.jsx      ← tarjeta de un hábito                   (servidor)
   │  └─ FormularioHabito.jsx   ← formulario que hace POST a la API      ('use client')
   ├─ habitos/
   │  ├─ layout.js              ← layout anidado: título «Tus hábitos» y contenedor
   │  ├─ page.js                ← /habitos: formulario + lista           (servidor)
   │  ├─ error.js               ← pantalla de error con «Reintentar»     ('use client')
   │  └─ [slug]/
   │     ├─ page.js             ← /habitos/:slug: detalle                (servidor, async)
   │     └─ not-found.js        ← 404 de un hábito que no existe
   └─ api/habitos/
      ├─ route.js               ← GET (lista, 200) · POST (201 / 400 / 409)
      └─ [slug]/route.js        ← GET (un hábito, 200 / 404)
```

### Mi API

| Método y ruta | Respuesta |
|---|---|
| `GET /api/habitos` | **200** con la lista de hábitos |
| `GET /api/habitos/:slug` | **200** con el hábito · **404** si no existe |
| `POST /api/habitos` con `{ nombre, descripcion }` | **201** con el hábito creado · **400** si falta el nombre o el JSON no es válido · **409** si ya existe un hábito con ese nombre |

## Uso de IA

He usado **Claude** (Anthropic) en modo chat, con acceso a mi carpeta del repo para revisar el código.

- **Commits 1–5** (proyecto limpio, layouts, cabecera, capa de datos + API GET, lista y detalle con `[slug]`): los he programado yo, con la IA de **consultora**. Le pedía que me explicara cada concepto nuevo (Server vs Client Components, `children`, layouts anidados, `<Link>`, `params` como Promise, `notFound()`, `Response.json`…), que me diera pistas y que revisara mi código diciéndome en qué línea estaba cada fallo para arreglarlo yo. Me equivoqué mucho y lo fui corrigiendo: rutas de import mal contadas, dos `export default` en un archivo, `{slug}` creando un objeto en vez de usar la variable, elementos JSX sin padre, mover el layout raíz a `habitos/` en vez de crear uno nuevo… En algunos puntos le pedí que me diera la solución explicada línea a línea (la sintaxis del layout raíz con `next/font`, el `.find` de `obtenerHabitoPorSlug`, el `[slug]/route.js` del 404, las clases de Tailwind y la versión final de `TarjetaHabito` y `habitos/page.js`).
- **Commits 6–9** (formulario + POST, `error.js` y 404 global, cálculo de la racha y este README): por falta de tiempo antes de la entrega, **los ha generado la IA** y yo los he revisado. Le pedí que me explicara línea a línea todo lo nuevo para poder defenderlo.
- **Cómo lo he supervisado:** comprobando en el navegador cada ruta y los códigos de estado en F12 → Red (200, 201, 400, 404, 409), y revisando que no hubiera `'use client'` donde no hacía falta.

## Autopsia: decisiones técnicas

- **Server Components por defecto; `'use client'` solo en dos sitios.** `FormularioHabito` lo necesita porque usa `useState` (lo que escribe el usuario, el error y si se está enviando) y `onSubmit`. `error.js` lo exige Next porque tiene que reaccionar a un clic («Reintentar»). Todo lo demás (cabecera, tarjetas, lista, detalle) solo pinta datos, así que se queda en el servidor y no manda JavaScript al navegador.
- **Las páginas leen de `lib/` directamente; el formulario usa la API.** Un Server Component ya se ejecuta en el servidor, así que hacer `fetch` a mi propia API sería un viaje de ida y vuelta inútil. El formulario está en el navegador y no puede tocar `lib/`, por eso pasa por `POST /api/habitos`. Así la API se consume desde la propia app.
- **`lib/habitos.js` fuera de `app/`.** No es una ruta, es lógica compartida que usan a la vez la API y las páginas. El array no se exporta: solo se accede a él con funciones (`obtenerHabitos`, `obtenerHabitoPorSlug`, `crearHabito`).
- **Slug en vez de id.** URLs legibles (`/habitos/jugar-futbol`). El slug se genera desde el nombre (minúsculas, sin tildes, espacios → guiones), y por eso el POST devuelve **409** si el slug ya existe: dos hábitos con el mismo slug harían que el detalle siempre enseñara el primero.
- **Códigos de estado.** 201 al crear (no 200, porque se ha creado algo nuevo), 400 si los datos están mal y 404 si no existe. Valido en el servidor aunque el formulario esté bien hecho, porque a la API se le puede llamar sin el formulario.
- **`router.refresh()` tras el POST.** Vuelve a pedir al servidor la página `/habitos`, que lee la lista actualizada, sin recargar la página entera.
- **Racha calculada, no guardada.** Cada hábito guarda las fechas en que se completó (`'AAAA-MM-DD'`), y `calcularRacha` cuenta los días seguidos **hasta el último día completado**. Guardar un número a mano no tendría de dónde salir. Limitación conocida: no comprueba si el último día es hoy, así que una racha antigua sigue mostrándose.
- **Datos en memoria.** Los hábitos viven en un array: si se reinicia el servidor, los creados desaparecen. Una base de datos quedaba fuera del alcance de la misión.
- **Errores.** `notFound()` + `not-found.js` para hábitos que no existen (con código 404 real) y otro `not-found.js` global; `error.js` en `habitos/` recoge cualquier error de esa sección sin tumbar la cabecera.
- **`AGENTS.md`.** Lo genera Next 16 para agentes de IA y `next dev` lo vuelve a crear si se borra, así que lo dejo en el repo para que no quede siempre como cambio pendiente.
