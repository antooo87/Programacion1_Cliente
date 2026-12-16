const UN_DIA_EN_MS = 24 * 60 * 60 * 1000;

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
    diasCompletados: ['2026-12-08', '2026-12-09', '2026-12-11', '2026-12-12'],
  },
  {
    slug: 'jugar-futbol',
    nombre: 'Jugar al fútbol',
    descripcion: 'Jugar al fútbol todos los días',
    diasCompletados: ['2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14'],
  },
  {
    slug: 'ducha-champu',
    nombre: 'Ducha con champú',
    descripcion: 'Te tienes que enjabonar todos los días',
    diasCompletados: [],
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

export function calcularRacha(fechas) {
  if (fechas.length === 0) {
    return 0;
  }

  const ordenadas = [...fechas].sort();
  let racha = 1;

  for (let i = ordenadas.length - 1; i > 0; i--) {
    const diferencia = new Date(ordenadas[i]) - new Date(ordenadas[i - 1]);
    if (diferencia !== UN_DIA_EN_MS) {
      break;
    }
    racha++;
  }

  return racha;
}
