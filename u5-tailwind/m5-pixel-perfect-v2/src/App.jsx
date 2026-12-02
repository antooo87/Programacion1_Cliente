import Cabecera from "./componentes/Cabecera.jsx"
import Hero from "./componentes/Hero.jsx"

export default function App() {

  return (
    <div className="min-h-screen bg-crema text-tinta font-display">
      <Cabecera />
      <main>
        <Hero />
      </main>
    </div>
  )
}