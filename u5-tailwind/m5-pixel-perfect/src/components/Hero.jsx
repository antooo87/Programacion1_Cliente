import TarjetaRacha from './TarjetaRacha.jsx'
import { botonPrincipal, botonSecundario } from '../estilos.js'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-seccion md:grid-cols-2 md:px-8"
    >
      <div className="flex flex-col items-start gap-6 motion-safe:animate-entrada">
        <p className="rounded-full bg-fuego/15 px-4 py-1 text-sm font-semibold text-fuego-oscuro dark:text-brasa">
          Tareas con racha
        </p>
        <h1 className="text-4xl leading-tight font-bold md:text-5xl lg:text-6xl">
          No rompas la <span className="text-fuego-oscuro dark:text-brasa">racha</span>.
        </h1>
        <p className="max-w-prose text-lg text-tinta-suave dark:text-niebla">
          Ludo convierte tu lista de tareas en un juego: cada día que cumples suma una llama y tu
          racha crece. Si fallas, empiezas de cero. Así de simple, así de adictivo.
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href="#precios" className={botonPrincipal}>
            Empezar mi racha
          </a>
          <a href="#como-funciona" className={botonSecundario}>
            Ver cómo funciona
          </a>
        </div>
      </div>

      <div className="motion-safe:animate-entrada motion-safe:[animation-delay:200ms]">
        <TarjetaRacha />
      </div>
    </section>
  )
}
