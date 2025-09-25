import { useState, useEffect } from 'react';
import { Order } from '@/data/mockData';

export const useRealTimeUpdates = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [notifications, setNotifications] = useState<Array<{
    id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    timestamp: Date;
  }>>([]);

  // Simulate real-time order updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly update order statuses
      setOrders(prev => prev.map(order => {
        const shouldUpdate = Math.random() > 0.7;
        if (!shouldUpdate) return order;

        const statuses: Array<'Queued' | 'Preparing' | 'Ready' | 'Completed'> = 
          ['Queued', 'Preparing', 'Ready', 'Completed'];
        const currentIndex = statuses.indexOf(order.status);
        
        if (currentIndex < statuses.length - 1) {
          const newStatus = statuses[currentIndex + 1];
          
          // Add notification for status change
          setNotifications(prev => [...prev, {
            id: Date.now().toString(),
            title: `Order ${order.id} Updated`,
            message: `Your order is now ${newStatus.toLowerCase()}`,
            type: newStatus === 'Ready' ? 'success' : 'info',
            timestamp: new Date()
          }]);

          return { ...order, status: newStatus };
        }
        
        return order;
      }));
    }, 8000); // Update every 8 seconds

    return () => clearInterval(interval);
  }, []);

  // Simulate vendor actions
  const simulateVendorAction = (orderId: string, action: 'accept' | 'prepare' | 'ready') => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        let newStatus: 'Queued' | 'Preparing' | 'Ready' | 'Completed';
        let message: string;

        switch (action) {
          case 'accept':
            newStatus = 'Preparing';
            message = 'Your order has been accepted and is being prepared';
            break;
          case 'prepare':
            newStatus = 'Preparing';
            message = 'Your order is being prepared';
            break;
          case 'ready':
            newStatus = 'Ready';
            message = 'Your order is ready for pickup!';
            break;
          default:
            return order;
        }

        setNotifications(prev => [...prev, {
          id: Date.now().toString(),
          title: `Order ${orderId} Updated`,
          message,
          type: action === 'ready' ? 'success' : 'info',
          timestamp: new Date()
        }]);

        return { ...order, status: newStatus };
      }
      return order;
    }));
  };

  const addOrder = (order: Order) => {
    setOrders(prev => [...prev, order]);
  };

  const clearNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  return {
    orders,
    notifications,
    simulateVendorAction,
    addOrder,
    clearNotification
  };
};