import styles from './PriceTag.module.css';

interface PriceTagProps {
  value: number;
}

function PriceTag({ value }: PriceTagProps) {
  const formatted = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);

  return <span className={styles.price}>{formatted}</span>;
}

export default PriceTag;
