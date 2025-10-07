// src/components/layout/Header.tsx
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b">
      <div className="container mx-auto flex h-20 items-center justify-between px-6">
        
        {/* Logo */}
        <Link href="/">
          <Image 
            src="/logo.png" // Certifique-se que o logo está na pasta `public`
            alt="Casa do Coffee Break Logo" 
            width={160} 
            height={45}
            priority
          />
        </Link>

        {/* Navegação para Desktop */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/#sobre" className="text-gray-600 hover:text-brand-teal transition-colors duration-300 font-medium">
            Sobre
          </Link>
          <Link href="/#pacotes" className="text-gray-600 hover:text-brand-teal transition-colors duration-300 font-medium">
            Pacotes
          </Link>
          <Link href="/#contato" className="text-gray-600 hover:text-brand-teal transition-colors duration-300 font-medium">
            Contato
          </Link>
        </nav>

        {/* Botão de Ação */}
        <div className="hidden md:block">
          <Button asChild className="bg-brand-wine hover:bg-brand-wine/90 shadow-sm">
            <Link href="/simulador">
              Simule seu Evento
            </Link>
          </Button>
        </div>

        {/* Menu Mobile (Placeholder) - A lógica será implementada depois */}
        <div className="md:hidden">
          <Button size="icon" variant="outline">
            {/* Ícone de Menu (Hamburguer) */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </Button>
        </div>
      </div>
    </header>
  );
};