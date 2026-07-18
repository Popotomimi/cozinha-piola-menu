import { useNavigate } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import { toast } from 'react-toastify';
import Banner from '../components/Banner';
import ProductCard from '../components/ProductCard';
import ExtraCard from '../components/ExtraCard';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import PageContainer from '../components/PageContainer';
import useOrder from '../hooks/useOrder';
import styles from './Home.module.css';

function Home() {
  const navigate = useNavigate();
  const {
    products,
    extras,
    productQuantities,
    extraQuantities,
    incrementProduct,
    decrementProduct,
    incrementExtra,
    decrementExtra,
    hasItems,
  } = useOrder();

  function handleNext() {
    if (!hasItems) {
      toast.warning('Debe seleccionar al menos un producto');
      return;
    }

    navigate('/cliente');
  }

  return (
    <PageContainer>
      <Banner />

      <section>
        <SectionTitle>Productos</SectionTitle>
        <div className={styles.productsGrid}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              description={product.description}
              serves={product.serves}
              price={product.price}
              items={product.items}
              quantity={productQuantities[product.id] || 0}
              onIncrement={() => incrementProduct(product.id)}
              onDecrement={() => decrementProduct(product.id)}
            />
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>Extras</SectionTitle>
        <div className={styles.extrasList}>
          {extras.map((extra) => (
            <ExtraCard
              key={extra.id}
              name={extra.name}
              price={extra.price}
              quantity={extraQuantities[extra.id] || 0}
              onIncrement={() => incrementExtra(extra.id)}
              onDecrement={() => decrementExtra(extra.id)}
            />
          ))}
        </div>
      </section>

      <div className={styles.nextArea}>
        <Button
          variant="primary"
          icon={<HiArrowRight />}
          onClick={handleNext}
        >
          Continuar
        </Button>
      </div>
    </PageContainer>
  );
}

export default Home;
