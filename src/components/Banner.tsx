import styles from './Banner.module.css';

function Banner() {
  return (
    <div className={styles.banner}>
      <img
        className={styles.image}
        src="/banner.png"
        alt="Cozinha Piola - Hecha con amor y sabor casero"
        loading="lazy"
      />
    </div>
  );
}

export default Banner;
