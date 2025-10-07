// src/data/menu.ts
import { MenuItem } from '@/types';

export const menuData: MenuItem[] = [
  {
    id: 1,
    category: 'Pastas e Terrines',
    name: 'Terrine Gorgonzola e Peras',
    price: 159.90,
    unit: 'kg',
  },
  {
    id: 2,
    category: 'Pastas e Terrines',
    name: 'Terrine Gorgonzola e Damasco',
    price: 159.00,
    unit: 'kg',
  },
  {
    id: 3,
    category: 'Salgados',
    name: 'Pastel de Feira (Carne/Goiabada)',
    price: 80.00,
    unit: '50 Unid.',
  },
  {
    id: 4,
    category: 'Kits e Tábuas',
    name: 'Tábua de Frios (4 a 20 pessoas)',
    price: '159,00 a 519,00', // Exemplo de faixa de preço [cite: 27]
    unit: 'Tábua',
  },
  // ... adicione os outros itens do cardápio aqui
];