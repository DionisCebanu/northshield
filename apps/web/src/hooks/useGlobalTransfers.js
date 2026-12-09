import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage.js';

const STORAGE_KEY = 'northshield_global_transfers';

export function useGlobalTransfers() {
  const [transfers, setTransfers] = useLocalStorage(STORAGE_KEY, []);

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
    setTransfers(prev => [newTransfer, ...prev]);
    return newTransfer;
  }, [setTransfers]);

  const updateTransferStatus = useCallback((transferId, status) => {
    setTransfers(prev => prev.map(t => {
      if (t.id === transferId) {
        return {
          ...t,
          status,
          dateCompleted: status === 'Completed' ? new Date().toISOString() : t.dateCompleted
        };
      }
      return t;
    }));
  }, [setTransfers]);

  const getTransferById = useCallback((transferId) => {
    return transfers.find(t => t.id === transferId);
  }, [transfers]);

  const deleteTransfer = useCallback((transferId) => {
    setTransfers(prev => prev.filter(t => t.id !== transferId));
  }, [setTransfers]);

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