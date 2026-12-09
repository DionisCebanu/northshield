import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage.js';

export function usePayees() {
  const [payees, setPayees] = useLocalStorage('northshield_payees', []);

  const addPayee = useCallback((payee) => {
    const newPayee = {
      ...payee,
      id: `p-${Date.now()}`,
      status: 'Active',
      lastPaymentDate: null,
      createdAt: new Date().toISOString()
    };
    setPayees(prev => [...prev, newPayee]);
    return newPayee;
  }, [setPayees]);

  const updatePayee = useCallback((id, updates) => {
    setPayees(prev => prev.map(p => 
      p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
    ));
  }, [setPayees]);

  const removePayee = useCallback((id) => {
    setPayees(prev => prev.filter(p => p.id !== id));
  }, [setPayees]);

  const toggleStatus = useCallback((id) => {
    setPayees(prev => prev.map(p => {
      if (p.id === id) {
        return { 
          ...p, 
          status: p.status === 'Active' ? 'Stopped' : 'Active',
          updatedAt: new Date().toISOString()
        };
      }
      return p;
    }));
  }, [setPayees]);

  const getPayee = useCallback((id) => {
    return payees.find(p => p.id === id);
  }, [payees]);

  const updateLastPaymentDate = useCallback((id, date) => {
    setPayees(prev => prev.map(p => 
      p.id === id ? { ...p, lastPaymentDate: date } : p
    ));
  }, [setPayees]);

  return {
    payees,
    addPayee,
    updatePayee,
    removePayee,
    toggleStatus,
    getPayee,
    updateLastPaymentDate
  };
}