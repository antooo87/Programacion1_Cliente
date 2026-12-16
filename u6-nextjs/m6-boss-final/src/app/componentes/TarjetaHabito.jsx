import Link from 'next/link';

export default function TarjetaHabito({ habito }) {
  return (
    <Link
      href={`/habitos/${habito.slug}`}
      className="block rounded-tarjeta border border-niebla bg-white p-5 shadow-sm transition hover:border-fuego hover:shadow-md"
    >
      <h2 className="text-xl font-bold">{habito.nombre}</h2>
      <p className="mt-1 text-sm text-tinta-suave">{habito.descripcion}</p>
      <p className="mt-3 font-semibold text-fuego">
        ✅ {habito.diasCompletados.length} días
      </p>
    </Link>
  );
}