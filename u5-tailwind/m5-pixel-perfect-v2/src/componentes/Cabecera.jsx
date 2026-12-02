const enlaces = [
    { texto: 'Características', href: '#caracteristicas' },
    { texto: 'Cómo funciona', href:'#como-funciona' },
    { texto: 'Precios', href:'#precios'},
]

export default function Cabecera() {

    return (
        <header className="sticky top-0 border-b border-tinta/10 bg-crema">
            <nav className=" flex items-center  justify-between mx-auto max-w-6xl px-4 py-3">
                <a href="#inicio" className="text-2xl font-bold text-fuego-oscuro">
                    <span aria-hidden="true">🔥</span>
                    LUDO
                </a>
                <ul className="hidden md:flex items-center gap-8">
                    {enlaces.map((enlace) => (
                    <li key={enlace.texto}>
                        <a href={enlace.href} className="font-semibold hover:text-fuego-oscuro">{enlace.texto}</a>
                    </li>
                    ))}
                </ul>

            </nav>
        </header >

    )
}
