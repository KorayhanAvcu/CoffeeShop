// Fiyatı Türk lirası olarak yazar: 95 -> ₺95,00
export const tl = (value: number) =>
  value.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' });
