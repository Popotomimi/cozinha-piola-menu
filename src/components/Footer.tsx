import styles from './Footer.module.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        Cozinha Piola &copy; {currentYear}
      </p>
      <p className={styles.thanks}>
        Gracias por elegir Cozinha Piola.
      </p>
    </footer>
  );
}

export default Footer;
