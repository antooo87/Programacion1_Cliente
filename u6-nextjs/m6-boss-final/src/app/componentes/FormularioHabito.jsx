'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function FormularioHabito() {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const router = useRouter();

  async function manejarEnvio(e) {
    e.preventDefault();
    setError('');
    setEnviando(true);

    try {
      const respuesta = await fetch('/api/habitos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, descripcion }),
      });

      if (!respuesta.ok) {
        const datos = await respuesta.json();
        setError(datos.error);
        return;
      }

      setNombre('');
      setDescripcion('');
      router.refresh();
    } catch {
      setError('No se ha podido conectar con el servidor');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form
      onSubmit={manejarEnvio}
      className="mb-8 space-y-4 rounded-tarjeta border border-niebla bg-white p-6 shadow-sm"
    >
      <h2 className="text-xl font-bold">Nuevo hábito</h2>

      <div>
        <label htmlFor="nombre" className="block text-sm font-semibold">
          Nombre
        </label>
        <input
          id="nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="mt-1 w-full rounded-lg border border-niebla px-3 py-2 focus:border-fuego focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="descripcion" className="block text-sm font-semibold">
          Descripción
        </label>
        <input
          id="descripcion"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          className="mt-1 w-full rounded-lg border border-niebla px-3 py-2 focus:border-fuego focus:outline-none"
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={enviando}
        className="rounded-lg bg-fuego px-4 py-2 font-semibold text-white hover:bg-fuego-oscuro disabled:opacity-50"
      >
        {enviando ? 'Creando…' : 'Crear hábito'}
      </button>
    </form>
  );
}
