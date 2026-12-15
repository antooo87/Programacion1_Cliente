import { obtenerHabitoPorSlug } from '@/lib/habitos';
export async function GET(request, { params }) {
  const { slug } = await params;
  const habito = obtenerHabitoPorSlug(slug);
  if (!habito) {
    return Response.json({ error: 'Hábito no encontrado' }, { status: 404 });
  }
  return Response.json(habito);
}