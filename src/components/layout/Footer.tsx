// src/components/layout/Footer.tsx
import Link from 'next/link';
import Image from 'next/image';

const socialLinks = [
  { 
    name: 'WhatsApp',
    href: 'https://wa.me/5563984002871',
    icon: (props: any) => (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
    ),
    text: '(63) 98400-2871' //
  },
  { 
    name: 'Instagram',
    href: 'https://www.instagram.com/casadocoffeebreakpalmas',
    icon: (props: any) => (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
    ),
    text: '@casadocoffeebreakpalmas' //
  },
];


export const Footer = () => {
  return (
    <footer id="contato" className="bg-brand-teal text-white">
      <div className="container mx-auto px-6 py-12">
        
        <div className="flex flex-col items-center text-center">
          <Image 
            src="/logo-white.png" // Você precisará de uma versão branca do seu logo
            alt="Casa do Coffee Break Logo" 
            width={180} 
            height={50}
          />
          <p className="max-w-md mt-4 text-white/80">
            Transformando seu evento corporativo em Palmas com sabores e uma apresentação inesquecível.
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-12">
          {socialLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              target="_blank"
              className="flex items-center gap-3 text-lg font-medium hover:text-white transition-colors"
            >
              <item.icon className="h-6 w-6" />
              <span>{item.text}</span>
            </Link>
          ))}
        </div>

        <div className="mt-12 border-t border-white/20 pt-8 text-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} Casa do Coffee Break. Todos os direitos reservados.</p>
        </div>

      </div>
    </footer>
  );
};