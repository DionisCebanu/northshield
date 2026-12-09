import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage.js';

export function useBillPayments() {
  const [payments, setPayments] = useLocalStorage('northshield_bill_payments', []);

  const addPayment = useCallback((paymentData) => {
    const newPayment = {
      ...paymentData,
      id: `bp-${Date.now()}`,
      referenceNumber: `BP-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
      date: new Date().toISOString(),
      status: 'Paid',
      estimatedDelivery: '1-2 business days'
    };
    setPayments(prev => [newPayment, ...prev]);
    return newPayment;
  }, [setPayments]);

  const getPaymentById = useCallback((id) => {
    return payments.find(p => p.id === id);
  }, [payments]);

  const getPaymentsByFilter = useCallback((filterType) => {
    if (filterType === 'All') return payments;
    return payments.filter(p => p.status === filterType);
  }, [payments]);

  const cancelPayment = useCallback((id) => {
    setPayments(prev => prev.map(p => 
      p.id === id ? { ...p, status: 'Cancelled' } : p
    ));
  }, [setPayments]);

  return {
    payments,
    addPayment,
    getPaymentById,
    getPaymentsByFilter,
    cancelPayment
  };
}