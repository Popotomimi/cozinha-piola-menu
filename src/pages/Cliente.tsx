import { useNavigate } from 'react-router-dom';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import { toast } from 'react-toastify';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Select from '../components/Select';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import PageContainer from '../components/PageContainer';
import useLocalStorage from '../hooks/useLocalStorage';
import type { Customer } from '../types';
import styles from './Cliente.module.css';

const defaultCustomer: Customer = {
  name: '',
  phone: '',
  address: '',
  paymentMethod: '',
  observation: '',
};

const paymentOptions = [
  { value: 'transferencia', label: 'Transferencia en Pesos' },
  { value: 'pix', label: 'PIX' },
];

function Cliente() {
  const navigate = useNavigate();
  const [customer, setCustomer] = useLocalStorage<Customer>('customer', defaultCustomer);

  function updateField(field: keyof Customer, value: string) {
    setCustomer((prev) => ({ ...prev, [field]: value }));
  }

  function handleNext() {
    const emptyFields: string[] = [];

    if (!customer.name.trim()) {
      emptyFields.push('Nombre');
    }

    if (!customer.phone.trim()) {
      emptyFields.push('Teléfono');
    }

    if (!customer.address.trim()) {
      emptyFields.push('Dirección');
    }

    if (!customer.paymentMethod) {
      emptyFields.push('Forma de pago');
    }

    if (emptyFields.length > 0) {
      toast.warning(`Complete todos los campos obligatorios: ${emptyFields.join(', ')}.`);
      return;
    }

    navigate('/resumo');
  }

  return (
    <PageContainer>
      <SectionTitle>Datos del Cliente</SectionTitle>

      <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
        <Input
          label="Nombre"
          value={customer.name}
          placeholder="Tu nombre"
          required
          onChange={(value) => updateField('name', value)}
        />

        <Input
          label="Teléfono"
          value={customer.phone}
          placeholder="(11) 99999-9999"
          required
          onChange={(value) => updateField('phone', value)}
        />

        <Input
          label="Dirección completa"
          value={customer.address}
          placeholder="Calle, número, barrio"
          required
          onChange={(value) => updateField('address', value)}
        />

        <Select
          label="Forma de pago"
          value={customer.paymentMethod}
          options={paymentOptions}
          placeholder="Seleccionar"
          required
          onChange={(value) => updateField('paymentMethod', value)}
        />

        <Textarea
          label="Observaciones"
          value={customer.observation}
          placeholder="Sin cebolla, tocar el timbre..."
          onChange={(value) => updateField('observation', value)}
        />

        <div className={styles.buttons}>
          <Button
            variant="secondary"
            icon={<HiArrowLeft />}
            onClick={() => navigate('/')}
          >
            Volver
          </Button>

          <Button
            variant="primary"
            icon={<HiArrowRight />}
            onClick={handleNext}
          >
            Continuar
          </Button>
        </div>
      </form>
    </PageContainer>
  );
}

export default Cliente;
