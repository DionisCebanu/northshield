import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage.js';
import { accounts as initialAccounts } from '@/data/mockData.js';

export function useAccounts() {
  const [accounts, setAccounts] = useLocalStorage('northshield_accounts', initialAccounts);

  const getAccount = useCallback((id) => {
    return accounts.find(a => a.id === id);
  }, [accounts]);

  const updateBalance = useCallback((id, amountChange) => {
    setAccounts(prev => prev.map(acc => {
      if (acc.id === id) {
        return {
          ...acc,
          availableBalance: acc.availableBalance + amountChange,
          currentBalance: acc.currentBalance + amountChange
        };
      }
      return acc;
    }));
  }, [setAccounts]);

  return {
    accounts,
    getAccount,
    updateBalance
  };
}