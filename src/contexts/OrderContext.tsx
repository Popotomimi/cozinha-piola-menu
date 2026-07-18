import { createContext, useState, useCallback, useMemo, type ReactNode } from 'react';
import type { Product, Extra } from '../types';
import { calculateTotal } from '../utils/calculateTotal';

const PRODUCTS: readonly Product[] = [
  {
    id: 'la-mia',
    name: 'La Mía',
    description: 'Feijoada completa',
    serves: 'Sirve aproximadamente 1 persona',
    price: 18000,
    items: [
      'Feijoada',
      'Arroz branco',
      'Kale crispy',
      'Mandioca frita',
      'Farofa',
      'Vinagrete',
    ],
  },
  {
    id: 'la-nuestra',
    name: 'La Nuestra',
    description: 'Feijoada completa',
    serves: 'Sirve aproximadamente 2 personas',
    price: 31000,
    items: [
      'Feijoada',
      'Arroz branco',
      'Kale crispy',
      'Mandioca frita',
      'Farofa',
      'Vinagrete',
    ],
  },
  {
    id: 'la-familia',
    name: 'La Familia',
    description: 'Feijoada completa',
    serves: 'Sirve aproximadamente 3 personas',
    price: 44000,
    items: [
      'Feijoada',
      'Arroz branco',
      'Kale crispy',
      'Mandioca frita',
      'Farofa',
      'Vinagrete',
    ],
  },
];

const EXTRAS: readonly Extra[] = [
  { id: 'farofa', name: 'Farofa', price: 3000 },
  { id: 'vinagrete', name: 'Vinagrete', price: 3000 },
  { id: 'mandioca', name: 'Mandioca Frita', price: 4000 },
  { id: 'kale', name: 'Kale Crispy', price: 3500 },
];

interface OrderContextValue {
  products: readonly Product[];
  extras: readonly Extra[];
  productQuantities: Record<string, number>;
  extraQuantities: Record<string, number>;
  incrementProduct: (id: string) => void;
  decrementProduct: (id: string) => void;
  incrementExtra: (id: string) => void;
  decrementExtra: (id: string) => void;
  total: number;
  hasItems: boolean;
}

const OrderContext = createContext<OrderContextValue | null>(null);

function OrderProvider({ children }: { children: ReactNode }) {
  const [productQuantities, setProductQuantities] = useState<Record<string, number>>({});
  const [extraQuantities, setExtraQuantities] = useState<Record<string, number>>({});

  const incrementProduct = useCallback((id: string) => {
    setProductQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  }, []);

  const decrementProduct = useCallback((id: string) => {
    setProductQuantities((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] || 0) - 1, 0),
    }));
  }, []);

  const incrementExtra = useCallback((id: string) => {
    setExtraQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  }, []);

  const decrementExtra = useCallback((id: string) => {
    setExtraQuantities((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] || 0) - 1, 0),
    }));
  }, []);

  const total = useMemo(
    () => calculateTotal(PRODUCTS, EXTRAS, productQuantities, extraQuantities),
    [productQuantities, extraQuantities],
  );

  const hasItems = useMemo(() => {
    const hasProduct = Object.values(productQuantities).some((qty) => qty > 0);
    const hasExtra = Object.values(extraQuantities).some((qty) => qty > 0);
    return hasProduct || hasExtra;
  }, [productQuantities, extraQuantities]);

  const value: OrderContextValue = useMemo(
    () => ({
      products: PRODUCTS,
      extras: EXTRAS,
      productQuantities,
      extraQuantities,
      incrementProduct,
      decrementProduct,
      incrementExtra,
      decrementExtra,
      total,
      hasItems,
    }),
    [
      productQuantities,
      extraQuantities,
      incrementProduct,
      decrementProduct,
      incrementExtra,
      decrementExtra,
      total,
      hasItems,
    ],
  );

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
}

export { OrderContext, OrderProvider };
