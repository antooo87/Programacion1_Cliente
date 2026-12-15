import './globals.css';
import { Fredoka } from 'next/font/google';
import Cabecera from "./componentes/Cabecera.jsx";

const fredoka = Fredoka({ subsets: ['latin'], variable: '--font-fredoka' });

export const metadata = {
  title: 'Ludo',
  description: 'Ludo página para seguir tus tareas',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={fredoka.variable}>
      <body className="bg-crema text-tinta font-display">
        <Cabecera />
        {children}
      </body>
    </html>
  );
}