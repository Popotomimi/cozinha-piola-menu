import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logoArea}>
        <img
          className={styles.logo}
          src="/logo.jpg"
          alt="Cozinha Piola"
        />
      </div>
      <h1 className={styles.title}>Cozinha Piola</h1>
      <p className={styles.subtitle}>Brazilian Food</p>
      <p className={styles.est}>Est. 2026</p>
    </header>
  );
}

export default Header;
