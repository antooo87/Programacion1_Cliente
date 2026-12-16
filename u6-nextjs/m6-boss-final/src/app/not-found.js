import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="py-16 text-center">
      <p className="text-2xl font-bold">Esta página no existe</p>
      <Link href="/" className="mt-4 inline-block font-semibold text-fuego hover:underline">
        Volver al inicio
      </Link>
    </main>
  );
}
