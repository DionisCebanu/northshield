import React, { createContext, useContext, useCallback } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage.js';

const FastTransferContext = createContext(null);

export function FastTransferProvider({ children }) {
  const [recipients, setRecipients] = useLocalStorage('ft_recipients', []);
  const [transfers, setTransfers] = useLocalStorage('ft_transfers', []);

  // Recipients Methods
  const addRecipient = useCallback((recipient) => {
    const newRecipient = {
      ...recipient,
      id: `rec-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setRecipients(prev => [...prev, newRecipient]);
    return newRecipient;
  }, [setRecipients]);

  const updateRecipient = useCallback((id, updates) => {
    setRecipients(prev => prev.map(r => r.id === id ? { ...r, ...updates, updatedAt: new Date().toISOString() } : r));
  }, [setRecipients]);

  const removeRecipient = useCallback((id) => {
    setRecipients(prev => prev.filter(r => r.id !== id));
  }, [setRecipients]);

  // Transfers Methods
  const addTransfer = useCallback((transfer) => {
    const newTransfer = {
      ...transfer,
      id: `trf-${Date.now()}`,
      date: new Date().toISOString()
    };
    setTransfers(prev => [newTransfer, ...prev]);
    return newTransfer;
  }, [setTransfers]);

  const updateTransferStatus = useCallback((id, status) => {
    setTransfers(prev => prev.map(t => t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t));
  }, [setTransfers]);

  const getTransfers = useCallback(() => {
    return [...transfers].sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [transfers]);

  const getTransferById = useCallback((id) => {
    return transfers.find(t => t.id === id);
  }, [transfers]);

  const getRecentTransfers = useCallback((limit = 5) => {
    return getTransfers().slice(0, limit);
  }, [getTransfers]);

  const getMonthlyStats = useCallback(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    let totalSent = 0;
    let totalReceived = 0;
    let pendingCount = 0;

    transfers.forEach(t => {
      const tDate = new Date(t.date);
      if (tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear) {
        if (t.type === 'Sent' && (t.status === 'Completed' || t.status === 'Sent')) {
          totalSent += parseFloat(t.amount);
        } else if (t.type === 'Received' && t.status === 'Completed') {
          totalReceived += parseFloat(t.amount);
        }
      }
      if (t.status === 'Pending' || t.status === 'Pending Request') {
        pendingCount++;
      }
    });

    return { totalSent, totalReceived, pendingCount };
  }, [transfers]);

  const value = {
    recipients,
    addRecipient,
    updateRecipient,
    removeRecipient,
    transfers,
    addTransfer,
    updateTransferStatus,
    getTransfers,
    getTransferById,
    getRecentTransfers,
    getMonthlyStats
  };

  return (
    <FastTransferContext.Provider value={value}>
      {children}
    </FastTransferContext.Provider>
  );
}

export function useFastTransfer() {
  const context = useContext(FastTransferContext);
  if (!context) {
    throw new Error('useFastTransfer must be used within a FastTransferProvider');
  }
  return context;
}