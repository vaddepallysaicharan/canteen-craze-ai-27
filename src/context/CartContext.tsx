import React, { createContext, useContext, useState, ReactNode } from 'react';
import { MenuItem } from '../data/mockData';

export interface CartItem extends MenuItem {
  quantity: number;
  selectedSpiceLevel?: 'Less' | 'Normal' | 'Extra';
}

export interface ComboOffer {
  id: string;
  name: string;
  items: string[];
  originalPrice: number;
  discountedPrice: number;
  discount: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: MenuItem, quantity?: number, selectedSpiceLevel?: string) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  appliedCombos: ComboOffer[];
  applyCombo: (combo: ComboOffer) => void;
  removeCombo: (comboId: string) => void;
  subtotal: number;
  comboDiscount: number;
  total: number;
  firstOrderDiscount: number;
  setFirstOrderDiscount: (discount: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedCombos, setAppliedCombos] = useState<ComboOffer[]>([]);
  const [firstOrderDiscount, setFirstOrderDiscount] = useState(0);

  const addItem = (item: MenuItem, quantity = 1, selectedSpiceLevel = 'Normal') => {
    const existingItem = items.find(i => i.id === item.id);
    if (existingItem) {
      setItems(items.map(i => 
        i.id === item.id 
          ? { ...i, quantity: i.quantity + quantity }
          : i
      ));
    } else {
      setItems([...items, { 
        ...item, 
        quantity, 
        selectedSpiceLevel: selectedSpiceLevel as 'Less' | 'Normal' | 'Extra'
      }]);
    }
  };

  const removeItem = (itemId: string) => {
    setItems(items.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setItems(items.map(item => 
      item.id === itemId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCombos([]);
    setFirstOrderDiscount(0);
  };

  const applyCombo = (combo: ComboOffer) => {
    setAppliedCombos([...appliedCombos, combo]);
  };

  const removeCombo = (comboId: string) => {
    setAppliedCombos(appliedCombos.filter(combo => combo.id !== comboId));
  };

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const comboDiscount = appliedCombos.reduce((sum, combo) => sum + (combo.originalPrice - combo.discountedPrice), 0);
  const total = Math.max(0, subtotal - comboDiscount - firstOrderDiscount);

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      appliedCombos,
      applyCombo,
      removeCombo,
      subtotal,
      comboDiscount,
      total,
      firstOrderDiscount,
      setFirstOrderDiscount
    }}>
      {children}
    </CartContext.Provider>
  );
};