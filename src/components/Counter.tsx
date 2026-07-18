import styles from './Counter.module.css';

interface CounterProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

function Counter({ quantity, onIncrement, onDecrement }: CounterProps) {
  return (
    <div className={styles.counter}>
      <button
        type="button"
        className={styles.btn}
        onClick={onDecrement}
        disabled={quantity === 0}
        aria-label="Disminuir cantidad"
      >
        -
      </button>
      <span className={styles.value}>{quantity}</span>
      <button
        type="button"
        className={styles.btn}
        onClick={onIncrement}
        aria-label="Aumentar cantidad"
      >
        +
      </button>
    </div>
  );
}

export default Counter;
