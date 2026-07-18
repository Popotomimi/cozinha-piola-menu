import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/globals.css';
import App from './App';
import { OrderProvider } from './contexts/OrderContext';
import ToastProvider from './components/ToastProvider';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <OrderProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </OrderProvider>
  </StrictMode>,
);
