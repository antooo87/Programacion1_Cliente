const pasos = [
  { numero: 1, titulo: 'Apunta tus tareas', texto: 'Las de hoy, ni una más. Ludo te sugiere partirlas si son muy grandes.' },
  { numero: 2, titulo: 'Complétalas', texto: 'Márcalas como hechas y mira cómo se llena la barra del día.' },
  { numero: 3, titulo: 'Suma a tu racha', texto: 'Día cumplido, llama nueva. Mañana, a por la siguiente.' },
]

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="mx-auto max-w-6xl px-4 py-seccion md:px-8">
      <h2 className="text-center text-3xl font-bold md:text-4xl">Cómo funciona</h2>

      <ol className="mt-12 flex flex-col gap-8 md:flex-row">
        {pasos.map((paso) => (
          <li key={paso.numero} className="flex flex-1 gap-4 md:flex-col">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-fuego text-xl font-bold text-tinta">
              {paso.numero}
            </span>
            <div>
              <h3 className="text-xl font-semibold">{paso.titulo}</h3>
              <p className="mt-2 text-tinta-suave dark:text-niebla">{paso.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
