import { anilloFoco } from '../estilos.js'

export default function BotonTema({ oscuro, alCambiar }) {
  return (
    <button
      type="button"
      onClick={alCambiar}
      aria-label={oscuro ? 'Activar modo claro' : 'Activar modo oscuro'}
      className={`flex size-11 items-center justify-center rounded-full text-xl transition hover:bg-tinta/10 dark:hover:bg-crema/10 ${anilloFoco}`}
    >
      <span aria-hidden="true">{oscuro ? '☀️' : '🌙'}</span>
    </button>
  )
}
