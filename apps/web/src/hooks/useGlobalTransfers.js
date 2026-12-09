import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'northshield_global_transfers';

export function useGlobalTransfers() {
  const [transfers, setTransfers] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setTransfers(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse global transfers', e);
      }
    }
  }, []);

  const saveToStorage = (newTransfers) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newTransfers));
    setTransfers(newTransfers);
  };

  const getGlobalTransfers = useCallback(() => {
    return [...transfers].sort((a, b) => new Date(b.dateCreated) - new Date(a.dateCreated));
  }, [transfers]);

  const addGlobalTransfer = useCallback((transferData) => {
    const newTransfer = {
      ...transferData,
      id: `gt-${Date.now()}`,
      dateCreated: new Date().toISOString(),
      status: transferData.status || 'Pending'
    };
    saveToStorage([newTransfer, ...transfers]);
    return newTransfer;
  }, [transfers]);

  const updateTransferStatus = useCallback((transferId, status) => {
    const updated = transfers.map(t => {
      if (t.id === transferId) {
        return {
          ...t,
          status,
          dateCompleted: status === 'Completed' ? new Date().toISOString() : t.dateCompleted
        };
      }
      return t;
    });
    saveToStorage(updated);
  }, [transfers]);

  const getTransferById = useCallback((transferId) => {
    return transfers.find(t => t.id === transferId);
  }, [transfers]);

  const deleteTransfer = useCallback((transferId) => {
    const filtered = transfers.filter(t => t.id !== transferId);
    saveToStorage(filtered);
  }, [transfers]);

  const getTransfersByFilter = useCallback((filterType) => {
    const all = getGlobalTransfers();
    if (filterType === 'All') return all;
    if (filterType === 'Bank Account') return all.filter(t => t.transferMethod === 'bankAccount');
    if (filterType === 'VISA Direct') return all.filter(t => t.transferMethod === 'visaDirect');
    if (filterType === 'Completed') return all.filter(t => t.status === 'Completed');
    if (filterType === 'Pending') return all.filter(t => t.status === 'Pending');
    return all;
  }, [getGlobalTransfers]);

  return {
    transfers,
    getGlobalTransfers,
    addGlobalTransfer,
    updateTransferStatus,
    getTransferById,
    deleteTransfer,
    getTransfersByFilter
  };
}