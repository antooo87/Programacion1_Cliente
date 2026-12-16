import Link from 'next/link';

export default function Page() {
  return (
    <main className="px-4 py-16 text-center">
      <h1 className="text-5xl font-bold text-fuego">Ludo</h1>
      <p className="mt-4 text-lg text-tinta-suave">Tu gestor de tareas con rachas</p>
      <Link
        href="/habitos"
        className="mt-8 inline-block rounded-lg bg-fuego px-6 py-3 font-semibold text-white hover:bg-fuego-oscuro"
      >
        Ver mis hábitos
      </Link>
    </main>
  );
}
