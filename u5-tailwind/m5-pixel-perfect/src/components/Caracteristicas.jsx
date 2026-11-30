const caracteristicas = [
  { icono: '🔥', titulo: 'Rachas diarias', texto: 'Cada día que completas tus tareas suma una llama. Romperla duele, y por eso funciona.' },
  { icono: '🎯', titulo: 'Metas pequeñas', texto: 'Divide lo grande en tareas de diez minutos. Empezar deja de dar pereza.' },
  { icono: '🏆', titulo: 'Niveles y logros', texto: 'Sube de nivel al mantener la racha y desbloquea medallas por tus hitos.' },
  { icono: '👥', titulo: 'Retos con amigos', texto: 'Compara rachas con tu grupo y picaos sanamente para no fallar ningún día.' },
  { icono: '🔔', titulo: 'Avisos a tiempo', texto: 'Un recordatorio antes de medianoche para que no pierdas la racha por un despiste.' },
  { icono: '📈', titulo: 'Tu progreso', texto: 'Gráficas semanales y mensuales para ver cuánto has avanzado de verdad.' },
]

export default function Caracteristicas() {
  return (
    <section id="caracteristicas" className="bg-fuego/10 py-seccion">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <h2 className="text-center text-3xl font-bold md:text-4xl">Todo lo que necesitas para no fallar</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-tinta-suave dark:text-niebla">
          Pensado para estudiantes y equipos que quieren constancia, no otra lista olvidada.
        </p>

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {caracteristicas.map((item) => (
            <li
              key={item.titulo}
              className="rounded-tarjeta bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl dark:bg-noche-suave"
            >
              <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-2xl bg-fuego/15 text-2xl">
                {item.icono}
              </span>
              <h3 className="mt-4 text-xl font-semibold">{item.titulo}</h3>
              <p className="mt-2 text-tinta-suave dark:text-niebla">{item.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
