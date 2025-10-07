// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css'; // A importação CRÍTICA está aqui

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Casa do Coffee Break - Eventos Corporativos em Palmas',
  description: 'O Coffee Break que seu evento corporativo merece.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}