import { obtenerHabitos } from '@/lib/habitos';
import FormularioHabito from '@/app/componentes/FormularioHabito';
import TarjetaHabito from '@/app/componentes/TarjetaHabito';

export default function Page() {
  const habitos = obtenerHabitos();

  return (
    <>
      <FormularioHabito />
      <ul className="grid gap-4 md:grid-cols-2">
        {habitos.map((habito) => (
          <li key={habito.slug}>
            <TarjetaHabito habito={habito} />
          </li>
        ))}
      </ul>
    </>
  );
}
