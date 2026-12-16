import {
  crearHabito,
  crearSlug,
  obtenerHabitoPorSlug,
  obtenerHabitos,
} from '@/lib/habitos';

export async function GET() {
  const habitos = obtenerHabitos();
  return Response.json(habitos);
}

export async function POST(request) {
  let datos;
  try {
    datos = await request.json();
  } catch {
    return Response.json({ error: 'El cuerpo debe ser JSON válido' }, { status: 400 });
  }

  const nombre = typeof datos.nombre === 'string' ? datos.nombre.trim() : '';
  const descripcion = typeof datos.descripcion === 'string' ? datos.descripcion.trim() : '';

  if (!nombre) {
    return Response.json({ error: 'El nombre es obligatorio' }, { status: 400 });
  }

  if (obtenerHabitoPorSlug(crearSlug(nombre))) {
    return Response.json({ error: 'Ya tienes un hábito con ese nombre' }, { status: 409 });
  }

  const habitoNuevo = crearHabito(nombre, descripcion);
  return Response.json(habitoNuevo, { status: 201 });
}
