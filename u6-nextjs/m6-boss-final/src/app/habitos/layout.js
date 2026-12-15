
export default function Layout({ children }) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Tus hábitos</h1>
      {children}
    </main>
  );
}