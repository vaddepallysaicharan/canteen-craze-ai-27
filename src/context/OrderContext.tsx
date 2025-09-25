import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Order } from '../data/mockData';

interface OrderContextType {
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  updateOrderETA: (orderId: string, eta: string) => void;
  currentServingNumber: number;
  setCurrentServingNumber: (number: number) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentServingNumber, setCurrentServingNumber] = useState(1);

  const addOrder = (order: Order) => {
    setOrders(prev => [...prev, order]);
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  const updateOrderETA = (orderId: string, eta: string) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId ? { ...order, eta } : order
      )
    );
  };

  return (
    <OrderContext.Provider value={{
      orders,
      addOrder,
      updateOrderStatus,
      updateOrderETA,
      currentServingNumber,
      setCurrentServingNumber
    }}>
      {children}
    </OrderContext.Provider>
  );
};