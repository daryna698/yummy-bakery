import { createContext, useContext } from 'react';
import type { Dessert } from '../../data/desserts';

export interface DessertCardContextValue {
  dessert: Dessert;
}

export const DessertCardContext = createContext<DessertCardContextValue | null>(
  null
);

export function useDessertCardContext(): DessertCardContextValue {
  const context = useContext(DessertCardContext);

  if (!context) {
    throw new Error(
      'Підкомпоненти DessertCard.* мають використовуватися всередині <DessertCard>.'
    );
  }

  return context;
}
