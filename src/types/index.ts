// src/types/index.ts
export interface MenuItem {
  id: number;
  category: string;
  name: string;
  price: number | string; // Usar string para faixas de preço como "159.00 a 519.00" [cite: 27]
  unit: string;
  image?: string; // Opcional, para futuras imagens
}