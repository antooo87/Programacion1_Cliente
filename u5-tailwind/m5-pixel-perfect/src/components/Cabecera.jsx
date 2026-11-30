import BotonTema from './BotonTema.jsx'
import { anilloFoco } from '../estilos.js'

const enlaces = [
  { texto: 'Características', href: '#caracteristicas' },
  { texto: 'Cómo funciona', href: '#como-funciona' },
  { texto: 'Precios', href: '#precios' },
]

export default function Cabecera({ oscuro, alCambiarTema }) {
  return (
    <header className="sticky top-0 z-10 border-b border-tinta/10 bg-crema/90 backdrop-blur dark:border-crema/10 dark:bg-noche/90">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <a
          href="#inicio"
          className={`flex items-center gap-2 rounded-lg text-2xl font-bold text-fuego-oscuro dark:text-brasa ${anilloFoco}`}
        >
          <span aria-hidden="true">🔥</span>
          Ludo
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {enlaces.map((enlace) => (
            <li key={enlace.href}>
              <a
                href={enlace.href}
                className={`rounded font-semibold transition hover:text-fuego-oscuro dark:hover:text-brasa ${anilloFoco}`}
              >
                {enlace.texto}
              </a>
            </li>
          ))}
        </ul>

        <BotonTema oscuro={oscuro} alCambiar={alCambiarTema} />
      </nav>
    </header>
  )
}
