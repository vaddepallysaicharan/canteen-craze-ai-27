import React, { useState, useEffect } from 'react';
import { FloatingNotification } from './FloatingNotification';
import { useRealTimeUpdates } from '@/hooks/useRealTimeUpdates';

export const NotificationSystem: React.FC = () => {
  const { notifications, clearNotification } = useRealTimeUpdates();
  const [visibleNotifications, setVisibleNotifications] = useState<string[]>([]);

  useEffect(() => {
    // Show new notifications
    notifications.forEach(notification => {
      if (!visibleNotifications.includes(notification.id)) {
        setVisibleNotifications(prev => [...prev, notification.id]);
      }
    });
  }, [notifications, visibleNotifications]);

  const handleClose = (notificationId: string) => {
    setVisibleNotifications(prev => prev.filter(id => id !== notificationId));
    clearNotification(notificationId);
  };

  return (
    <div className="fixed top-0 right-0 z-50 p-4 space-y-4">
      {notifications
        .filter(notification => visibleNotifications.includes(notification.id))
        .slice(-3) // Show max 3 notifications
        .map((notification, index) => (
          <div key={notification.id} style={{ zIndex: 1000 - index }}>
            <FloatingNotification
              title={notification.title}
              message={notification.message}
              type={notification.type}
              onClose={() => handleClose(notification.id)}
              duration={5000}
            />
          </div>
        ))}
    </div>
  );
};