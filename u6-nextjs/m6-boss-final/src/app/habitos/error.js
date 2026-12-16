'use client';

export default function Error({ reset }) {
  return (
    <div className="py-16 text-center">
      <p className="text-2xl font-bold">Algo ha fallado al cargar tus hábitos</p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-4 rounded-lg bg-fuego px-4 py-2 font-semibold text-white hover:bg-fuego-oscuro"
      >
        Reintentar
      </button>
    </div>
  );
}
