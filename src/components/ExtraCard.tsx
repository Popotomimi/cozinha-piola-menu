import PriceTag from './PriceTag';
import Counter from './Counter';
import styles from './ExtraCard.module.css';

interface ExtraCardProps {
  name: string;
  price: number;
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

function ExtraCard({
  name,
  price,
  quantity,
  onIncrement,
  onDecrement,
}: ExtraCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <span className={styles.name}>{name}</span>
        <PriceTag value={price} />
      </div>
      <Counter
        quantity={quantity}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
      />
    </div>
  );
}

export default ExtraCard;
