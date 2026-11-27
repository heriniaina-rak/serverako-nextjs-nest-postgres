import type { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'Next.js + NestJS + Postgres sur Serverako',
  description: 'Modèle : frontend Next.js 16, backend NestJS, PostgreSQL',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
