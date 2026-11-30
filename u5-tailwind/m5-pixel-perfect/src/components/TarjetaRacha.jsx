const semana = [
  { dia: 'L', hecho: true },
  { dia: 'M', hecho: true },
  { dia: 'X', hecho: true },
  { dia: 'J', hecho: true },
  { dia: 'V', hecho: true },
  { dia: 'S', hecho: false },
  { dia: 'D', hecho: false },
]

export default function TarjetaRacha() {
  return (
    <div className="mx-auto w-full max-w-sm rotate-2 rounded-tarjeta bg-white p-6 shadow-xl dark:bg-noche-suave">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-tinta-suave dark:text-niebla">Tu racha</p>
        <span className="rounded-full bg-fuego/15 px-3 py-1 text-sm font-semibold text-fuego-oscuro dark:text-brasa">
          Nivel 4
        </span>
      </div>

      <p className="mt-4 text-6xl font-bold">
        12 <span className="text-2xl font-semibold text-tinta-suave dark:text-niebla">días</span>
      </p>

      <ul className="mt-6 grid grid-cols-7 gap-2">
        {semana.map((item) => (
          <li key={item.dia} className="flex flex-col items-center gap-1">
            <span
              className={`flex size-9 items-center justify-center rounded-full text-base ${
                item.hecho ? 'bg-fuego' : 'border-2 border-dashed border-tinta/25 dark:border-crema/25'
              }`}
            >
              {item.hecho ? '🔥' : ''}
              <span className="sr-only">{item.hecho ? 'cumplido' : 'pendiente'}</span>
            </span>
            <span className="text-xs font-semibold text-tinta-suave dark:text-niebla">{item.dia}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-2xl bg-crema p-4 dark:bg-noche">
        <p className="text-sm font-semibold">Hoy: 2 de 3 tareas</p>
        <div className="mt-2 h-3 rounded-full bg-tinta/10 dark:bg-crema/10">
          <div className="h-3 w-2/3 rounded-full bg-fuego" />
        </div>
      </div>
    </div>
  )
}
