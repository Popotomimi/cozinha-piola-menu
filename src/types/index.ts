export interface Product {
  id: string;
  name: string;
  description: string;
  items: string[];
  price: number;
  serves: string;
}

export interface Extra {
  id: string;
  name: string;
  price: number;
}

export interface Customer {
  name: string;
  phone: string;
  address: string;
  paymentMethod: string;
  observation: string;
}
