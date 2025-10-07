// src/app/(main)/page.tsx
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
export default function HomePage() {
  return (
    <>
      <Header />
      {/* Seção Hero */}
      <section className="bg-white">
        <div className="container mx-auto flex flex-col items-center px-6 py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-brand-teal leading-tight">
            O Coffee Break que seu evento corporativo merece.
          </h1>
          <p className="mt-6 text-lg text-gray-700 max-w-2xl">
            Qualidade, personalização e uma apresentação impecável para impressionar seus convidados. Montamos o cardápio ideal para qualquer ocasião.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-brand-wine hover:bg-brand-wine/90">
              <Link href="/simulador">
                Simule seu Evento Agora
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <Footer />
      {/* Próximas seções virão aqui: Diferenciais, Pacotes, etc. */}
      {/* <section id="diferenciais" className="py-20"> ... </section> */}
      {/* <section id="pacotes" className="py-20 bg-gray-50"> ... </section> */}
    </>
  );
}