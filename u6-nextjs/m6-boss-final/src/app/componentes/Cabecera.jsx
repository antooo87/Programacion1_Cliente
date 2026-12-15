import Link from 'next/link';

export default function Cabecera() {
  return (
    <header className="sticky top-0 border-b border-tinta/10 bg-crema">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-2xl font-bold text-fuego">Ludo</Link>
        <div className="flex gap-6">
          <Link href="/" className="font-semibold hover:text-fuego">Inicio</Link>
          <Link href="/habitos" className="font-semibold hover:text-fuego">Hábitos</Link>
        </div>
      </nav>
    </header>
  );
}