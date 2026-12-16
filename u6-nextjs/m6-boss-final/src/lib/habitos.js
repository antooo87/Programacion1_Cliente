const habitos = [
  {
    slug: 'leer-20-minutos',
    nombre: 'Leer 20 minutos al día',
    descripcion: 'Tienes que ponerte a leer 20 minutos al día',
    diasCompletados: ['2026-12-12', '2026-12-13', '2026-12-14'],
  },
  {
    slug: 'aprender-ingles',
    nombre: 'Aprender inglés',
    descripcion: 'Hace falta coger nivel de inglés',
    diasCompletados: ['2026-12-12', '2026-12-13', '2026-12-14'],
  },
  {
    slug: 'jugar-futbol',
    nombre: 'Jugar al fútbol',
    descripcion: 'Jugar al fútbol todos los días',
    diasCompletados: ['2026-12-12', '2026-12-13', '2026-12-14'],
  },
  {
    slug: 'ducha-champu',
    nombre: 'Ducha con champú',
    descripcion: 'Te tienes que enjabonar todos los días',
    diasCompletados: ['2026-12-12', '2026-12-13', '2026-12-14'],
  },
];

export function obtenerHabitos() {
  return habitos;
}

export function obtenerHabitoPorSlug(slug) {
  return habitos.find((habito) => habito.slug === slug);
}

export function crearSlug(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function crearHabito(nombre, descripcion) {
  const habitoNuevo = {
    slug: crearSlug(nombre),
    nombre,
    descripcion,
    diasCompletados: [],
  };
  habitos.push(habitoNuevo);
  return habitoNuevo;
}
