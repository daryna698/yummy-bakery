import { useContext } from 'react';
import { OrderContext, type OrderContextValue } from '../context/orderContext';

export function useOrder(): OrderContextValue {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error('useOrder має використовуватися всередині OrderProvider.');
  }

  return context;
}
