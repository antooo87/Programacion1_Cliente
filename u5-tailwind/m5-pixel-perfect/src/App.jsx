import { useState } from 'react'
import Cabecera from './components/Cabecera.jsx'
import Hero from './components/Hero.jsx'
import Caracteristicas from './components/Caracteristicas.jsx'
import ComoFunciona from './components/ComoFunciona.jsx'
import Precios from './components/Precios.jsx'
import Pie from './components/Pie.jsx'

function prefiereOscuro() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export default function App() {
  const [oscuro, setOscuro] = useState(prefiereOscuro)

  return (
    <div
      className={`${oscuro ? 'dark' : ''} min-h-screen bg-crema font-display text-tinta dark:bg-noche dark:text-crema`}
    >
      <Cabecera oscuro={oscuro} alCambiarTema={() => setOscuro(!oscuro)} />
      <main>
        <Hero />
        <Caracteristicas />
        <ComoFunciona />
        <Precios />
      </main>
      <Pie />
    </div>
  )
}
