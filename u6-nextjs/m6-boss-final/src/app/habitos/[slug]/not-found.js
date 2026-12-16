import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <p className="text-2xl font-bold">Este hábito no existe</p>
      <Link href="/habitos" className="mt-4 inline-block font-semibold text-fuego hover:underline">
        Volver a mis hábitos
      </Link>
    </div>
  );
}
