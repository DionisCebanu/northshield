import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage.js';
import { useAccounts } from './useAccounts.js';
import { transactions as mockTransactions } from '@/data/mockData.js';

export function useTransfers() {
  const [transfers, setTransfers] = useLocalStorage('northshield_transfers', []);
  const [transactions, setTransactions] = useLocalStorage('northshield_transactions', mockTransactions);
  const { updateBalance } = useAccounts();

  const createTransfer = useCallback((fromAccountId, toAccountId, amount, note) => {
    const transferId = `trf-${Date.now()}`;
    const referenceNumber = `TRF-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
    const date = new Date().toISOString();

    const newTransfer = {
      id: transferId,
      fromAccountId,
      toAccountId,
      amount,
      note,
      referenceNumber,
      date,
      status: 'Completed'
    };

    // Update balances
    updateBalance(fromAccountId, -amount);
    updateBalance(toAccountId, amount);

    // Create transaction records
    const txOut = {
      id: `tx-out-${Date.now()}`,
      title: 'Transfer Out',
      merchant: 'Internal Transfer',
      date: date.split('T')[0],
      amount: -amount,
      type: 'Transfer',
      status: 'Completed',
      accountId: fromAccountId,
      cardId: null,
      description: note || `Transfer to account ${toAccountId}`
    };

    const txIn = {
      id: `tx-in-${Date.now()}`,
      title: 'Transfer In',
      merchant: 'Internal Transfer',
      date: date.split('T')[0],
      amount: amount,
      type: 'Transfer',
      status: 'Completed',
      accountId: toAccountId,
      cardId: null,
      description: note || `Transfer from account ${fromAccountId}`
    };

    setTransfers(prev => [newTransfer, ...prev]);
    setTransactions(prev => [txOut, txIn, ...prev]);

    return newTransfer;
  }, [updateBalance, setTransfers, setTransactions]);

  const getTransfers = useCallback(() => {
    return transfers;
  }, [transfers]);

  const getTransfersByAccount = useCallback((accountId) => {
    return transfers.filter(t => t.fromAccountId === accountId || t.toAccountId === accountId);
  }, [transfers]);

  const getTransactions = useCallback(() => {
    return transactions;
  }, [transactions]);

  return {
    transfers,
    transactions,
    createTransfer,
    getTransfers,
    getTransfersByAccount,
    getTransactions
  };
}