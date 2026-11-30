import { botonPrincipal, botonSecundario } from '../estilos.js'

const planes = [
  {
    nombre: 'Gratis',
    precio: '0 €',
    destacado: false,
    ventajas: ['Hasta 5 tareas al día', 'Racha diaria', 'Recordatorio nocturno'],
  },
  {
    nombre: 'Pro',
    precio: '3 €/mes',
    destacado: true,
    ventajas: ['Tareas ilimitadas', 'Retos con amigos', 'Estadísticas completas', 'Protector de racha (1 al mes)'],
  },
]

export default function Precios() {
  return (
    <section id="precios" className="bg-fuego/10 py-seccion">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <h2 className="text-center text-3xl font-bold md:text-4xl">Elige tu plan</h2>

        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {planes.map((plan) => (
            <li
              key={plan.nombre}
              className={`flex flex-col rounded-tarjeta bg-white p-8 shadow-md dark:bg-noche-suave ${
                plan.destacado ? 'border-4 border-fuego' : 'border-4 border-transparent'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-2xl font-bold">{plan.nombre}</h3>
                {plan.destacado && (
                  <span className="rounded-full bg-fuego px-3 py-1 text-sm font-semibold text-tinta">Más popular</span>
                )}
              </div>
              <p className="mt-4 text-4xl font-bold">{plan.precio}</p>
              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {plan.ventajas.map((ventaja) => (
                  <li key={ventaja} className="flex gap-2">
                    <span aria-hidden="true" className="font-bold text-fuego-oscuro dark:text-brasa">✓</span>
                    {ventaja}
                  </li>
                ))}
              </ul>
              <a href="#inicio" className={`mt-8 ${plan.destacado ? botonPrincipal : botonSecundario}`}>
                Empezar con {plan.nombre}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
