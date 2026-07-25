import {createContext, useState} from 'react';
import type {ReactNode} from 'react';

type CartContextValue = {
  ids: number[];
  addDish: (id: number) => void;
  removeDish: (id: number) => void;
};

export const CartContext = createContext<CartContextValue>({
  ids: [],
  addDish: () => {},
  removeDish: () => {},
});

type CartContextProviderProps = {
  children: ReactNode;
};

export const CartContextProvider = ({children}: CartContextProviderProps) => {
  const [ids, setIds] = useState<number[]>([]);

  function addDish(id: number) {
    setIds(currentIds => [...currentIds, id]);
  }

  function removeDish(id: number) {
    setIds(currentIds => currentIds.filter(currentId => currentId !== id));
  }

  return (
    <CartContext.Provider value={{ids, addDish, removeDish}}>
      {children}
    </CartContext.Provider>
  );
};
