import { useState } from 'react'

function prefiereOscuro() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export default function App() {
  const [oscuro] = useState(prefiereOscuro)

  return (
    <div
      className={`${oscuro ? 'dark' : ''} min-h-screen bg-crema font-display text-tinta dark:bg-noche dark:text-crema`}
    >
      <h1 className="p-8 text-center text-3xl font-bold text-fuego-oscuro dark:text-brasa">Ludo</h1>
    </div>
  )
}
