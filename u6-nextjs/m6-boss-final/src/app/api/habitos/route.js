import { obtenerHabitos } from '@/lib/habitos';

export async function GET() {
  const datos = obtenerHabitos();
  return Response.json(datos);
}