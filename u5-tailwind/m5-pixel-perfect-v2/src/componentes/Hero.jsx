import TarjetaRacha from "./TarjetaRacha.jsx"

export default function Hero() {
    return (
        <section id="inicio" className="md:grid-cols-2 items-center gap-12 grid mx-auto max-w-6xl px-4 py-seccion">
            <div className="flex flex-col items-start gap-6">
                <p className="rounded-full bg-fuego/15 px-4 py-1 text-sm font-semibold text-fuego-oscuro">Tareas con racha</p>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">No rompas la <span className="text-fuego-oscuro">racha</span>.</h1>
                <p className="max-w-prose text-lg text-tinta-suave">Ludo convierte tu lista de tareas en un juego: cada día que cumples suma una llama y tu racha crece. Si fallas, empiezas de cero.</p>
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                    <a className="inline-flex justify-center rounded-full bg-fuego px-6 py-3 font-semibold text-tinta shadow-md transition hover:bg-brasa active:scale-95" href="#precios">Empezar mi racha</a>
                    <a className="inline-flex justify-center rounded-full border-2 border-tinta/20 px-6 py-3 font-semibold transition hover:border-fuego active:scale-95" href="#como-funciona">Ver cómo funciona</a>
                </div>
            </div>
            <TarjetaRacha></TarjetaRacha>
        </section>

    )
}