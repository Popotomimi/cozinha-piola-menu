import { useNavigate } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi';
import { toast } from 'react-toastify';
import useOrder from '../hooks/useOrder';
import useLocalStorage from '../hooks/useLocalStorage';
import type { Customer } from '../types';
import OrderSummary from '../components/OrderSummary';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import PageContainer from '../components/PageContainer';
import { sendWhatsapp } from '../services/WhatsappService';
import styles from './Resumo.module.css';

const defaultCustomer: Customer = {
  name: '',
  phone: '',
  address: '',
  paymentMethod: '',
  observation: '',
};

function Resumo() {
  const navigate = useNavigate();
  const {
    products,
    extras,
    productQuantities,
    extraQuantities,
    total,
    hasItems,
  } = useOrder();
  const [customer] = useLocalStorage<Customer>('customer', defaultCustomer);

  function handleSend() {
    if (!hasItems) {
      toast.error('El pedido está vacío. Agregue productos antes de enviar.');
      return;
    }

    if (!customer.name.trim()) {
      toast.error('Datos del cliente incompletos. Complete la información antes de enviar.');
      return;
    }

    try {
      sendWhatsapp(products, extras, productQuantities, extraQuantities, customer, total);
    } catch {
      toast.error('No se pudo generar el pedido. Intente nuevamente.');
    }
  }

  return (
    <PageContainer>
      <SectionTitle>Resumen del Pedido</SectionTitle>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Productos y Extras</h3>
        <OrderSummary
          products={products}
          extras={extras}
          productQuantities={productQuantities}
          extraQuantities={extraQuantities}
          total={total}
        />
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Datos del Cliente</h3>
        <div className={styles.customerData}>
          <div className={styles.customerField}>
            <span className={styles.fieldLabel}>Nombre</span>
            <span className={styles.fieldValue}>{customer.name || '—'}</span>
          </div>
          <div className={styles.customerField}>
            <span className={styles.fieldLabel}>Teléfono</span>
            <span className={styles.fieldValue}>{customer.phone || '—'}</span>
          </div>
          <div className={styles.customerField}>
            <span className={styles.fieldLabel}>Dirección</span>
            <span className={styles.fieldValue}>{customer.address || '—'}</span>
          </div>
          <div className={styles.customerField}>
            <span className={styles.fieldLabel}>Forma de pago</span>
            <span className={styles.fieldValue}>{customer.paymentMethod || '—'}</span>
          </div>
          <div className={styles.customerField}>
            <span className={styles.fieldLabel}>Observaciones</span>
            <span className={styles.fieldValue}>
              {customer.observation || 'Sin observaciones.'}
            </span>
          </div>
        </div>
      </section>

      <div className={styles.buttons}>
        <Button
          variant="secondary"
          icon={<HiArrowLeft />}
          onClick={() => navigate('/cliente')}
        >
          Volver
        </Button>

        <Button
          variant="primary"
          onClick={handleSend}
        >
          Enviar Pedido
        </Button>
      </div>
    </PageContainer>
  );
}

export default Resumo;
