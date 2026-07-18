import PriceTag from './PriceTag';
import Counter from './Counter';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  name: string;
  description: string;
  items: string[];
  price: number;
  serves: string;
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

function ProductCard({
  name,
  description,
  items,
  price,
  serves,
  quantity,
  onIncrement,
  onDecrement,
}: ProductCardProps) {
  return (
    <div className={styles.card}>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.serves}>{serves}</p>
      <p className={styles.description}>{description}</p>
      <ul className={styles.items}>
        {items.map((item) => (
          <li key={item} className={styles.item}>
            {item}
          </li>
        ))}
      </ul>
      <div className={styles.footer}>
        <PriceTag value={price} />
        <Counter
          quantity={quantity}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
        />
      </div>
    </div>
  );
}

export default ProductCard;
