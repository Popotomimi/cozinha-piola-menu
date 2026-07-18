import type { Product, Extra } from '../types';
import { calculateSubtotal, formatCurrency } from '../utils/calculateTotal';
import PriceTag from './PriceTag';
import styles from './OrderSummary.module.css';

interface OrderSummaryProps {
  products: readonly Product[];
  extras: readonly Extra[];
  productQuantities: Record<string, number>;
  extraQuantities: Record<string, number>;
  total: number;
}

function OrderSummary({
  products,
  extras,
  productQuantities,
  extraQuantities,
  total,
}: OrderSummaryProps) {
  const selectedProducts = products.filter(
    (product) => (productQuantities[product.id] || 0) > 0,
  );

  const selectedExtras = extras.filter(
    (extra) => (extraQuantities[extra.id] || 0) > 0,
  );

  const subtotal = products.reduce((sum, product) => {
    return sum + calculateSubtotal(product.price, productQuantities[product.id] || 0);
  }, 0);

  return (
    <div>
      {selectedProducts.length > 0 && (
        <div className={styles.group}>
          {selectedProducts.map((product) => {
            const qty = productQuantities[product.id] || 0;
            return (
              <div key={product.id} className={styles.row}>
                <div className={styles.info}>
                  <span className={styles.name}>{product.name}</span>
                  <span className={styles.qty}>x{qty}</span>
                </div>
                <div className={styles.prices}>
                  <PriceTag value={product.price} />
                  <span className={styles.subtotal}>
                    {formatCurrency(calculateSubtotal(product.price, qty))}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedExtras.length > 0 && (
        <div className={styles.group}>
          {selectedExtras.map((extra) => {
            const qty = extraQuantities[extra.id] || 0;
            return (
              <div key={extra.id} className={styles.row}>
                <div className={styles.info}>
                  <span className={styles.name}>{extra.name}</span>
                  <span className={styles.qty}>x{qty}</span>
                </div>
                <div className={styles.prices}>
                  <PriceTag value={extra.price} />
                  <span className={styles.subtotal}>
                    {formatCurrency(calculateSubtotal(extra.price, qty))}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedProducts.length === 0 && selectedExtras.length === 0 && (
        <div className={styles.empty}>
          <p>Ningún producto seleccionado.</p>
        </div>
      )}

      <div className={styles.totalSection}>
        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>Subtotal</span>
          <span className={styles.totalValue}>{formatCurrency(subtotal)}</span>
        </div>
        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>Total General</span>
          <span className={styles.totalFinal}>{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
}

export default OrderSummary;
