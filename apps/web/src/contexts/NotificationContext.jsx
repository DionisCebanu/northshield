
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage.js';

const NotificationContext = createContext();

const mockNotifications = [
  {
    id: '1',
    title: 'fraudAlert',
    description: 'Suspicious activity detected on your credit card ending in 4321.',
    type: 'alert',
    date: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
    read: false
  },
  {
    id: '2',
    title: 'creditCardPreApproval',
    description: 'You are pre-approved for the NorthShield Infinite Visa.',
    type: 'offer',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    read: false
  },
  {
    id: '3',
    title: 'paymentReminder',
    description: 'Your mortgage payment of $1,250.00 is due tomorrow.',
    type: 'reminder',
    date: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
    read: false
  },
  {
    id: '4',
    title: 'transferConfirmation',
    description: 'Your global transfer of $500.00 to France has been completed.',
    type: 'success',
    date: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), // 3 days ago
    read: true
  },
  {
    id: '5',
    title: 'feePolicyUpdate',
    description: 'We have updated our fee policy for international transfers.',
    type: 'info',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(), // 5 days ago
    read: true
  },
  {
    id: '6',
    title: 'lineOfCreditOffer',
    description: 'Increase your line of credit limit by $5,000 today.',
    type: 'offer',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(), // 7 days ago
    read: true
  }
];

export function NotificationProvider({ children }) {
  const [storedNotifications, setStoredNotifications] = useLocalStorage('northshield_notifications', mockNotifications);
  const [notifications, setNotifications] = useState(storedNotifications);

  useEffect(() => {
    setStoredNotifications(notifications);
  }, [notifications, setStoredNotifications]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      markAsRead,
      markAllAsRead,
      clearAll
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  return useContext(NotificationContext);
}
