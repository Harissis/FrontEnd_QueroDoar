// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Gerenciamento de Doações',
  description: 'Administração de doações realizadas pelos usuários',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        {/* FAVICON FIXO 100% GARANTIDO */}
        <link rel="icon" href="/logocolorida.png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/logocolorida.png" />
        <meta name="theme-color" content="#ffffff" />
      </head>

      <body className={inter.className}>{children}</body>
    </html>
  );
}
