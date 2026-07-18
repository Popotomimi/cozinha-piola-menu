import type { Product, Extra } from '../types';

export function calculateSubtotal(price: number, quantity: number): number {
  return price * quantity;
}

export function calculateTotal(
  products: readonly Product[],
  extras: readonly Extra[],
  productQuantities: Record<string, number>,
  extraQuantities: Record<string, number>,
): number {
  const productTotal = products.reduce((sum, product) => {
    return sum + (product.price * (productQuantities[product.id] || 0));
  }, 0);

  const extraTotal = extras.reduce((sum, extra) => {
    return sum + (extra.price * (extraQuantities[extra.id] || 0));
  }, 0);

  return productTotal + extraTotal;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}
