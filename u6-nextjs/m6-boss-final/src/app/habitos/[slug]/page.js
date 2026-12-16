import { calcularRacha, obtenerHabitoPorSlug } from '@/lib/habitos';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function Page({ params }) {
  const { slug } = await params;
  const habito = obtenerHabitoPorSlug(slug);
  if (!habito) {
    notFound();
  }

  return (
    <>
      <Link href="/habitos" className="mb-4 inline-block text-sm text-tinta-suave hover:text-fuego">
        ← Volver a mis hábitos
      </Link>
      <article className="rounded-tarjeta border border-niebla bg-white p-6 shadow-sm">
        <h2 className="text-3xl font-bold">{habito.nombre}</h2>
        <p className="mt-2 text-tinta-suave">{habito.descripcion}</p>
        <p className="mt-4 text-lg font-semibold text-fuego">
          🔥 Racha de {calcularRacha(habito.diasCompletados)} días
        </p>
        <p className="mt-1 text-sm text-tinta-suave">
          ✅ {habito.diasCompletados.length} días completados en total
        </p>
        <h3 className="mt-6 font-semibold">Días que lo hiciste</h3>
        <ul className="mt-2 space-y-1 text-sm text-tinta-suave">
          {habito.diasCompletados.map((fecha) => (
            <li key={fecha}>{fecha}</li>
          ))}
        </ul>
      </article>
    </>
  );
}
