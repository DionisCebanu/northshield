export const DEFAULT_FILTERS = { dateRange: 'all', minAmount: '', maxAmount: '', types: [] };

export function filterTransactions(transactions, currentFilters) {
    let filtered = [...transactions];

    // Date Range
    if (currentFilters.dateRange !== 'all') {
      const now = new Date();
      let cutoff = new Date();
      
      if (currentFilters.dateRange === '7days') cutoff.setDate(now.getDate() - 7);
      if (currentFilters.dateRange === '30days') cutoff.setDate(now.getDate() - 30);
      if (currentFilters.dateRange === '90days') cutoff.setDate(now.getDate() - 90);
      if (currentFilters.dateRange === 'thisMonth') cutoff.setDate(1);
      if (currentFilters.dateRange === 'thisYear') {
        cutoff.setMonth(0);
        cutoff.setDate(1);
      }

      filtered = filtered.filter(tx => new Date(tx.date) >= cutoff);
    }

    // Amount
    if (currentFilters.minAmount) {
      filtered = filtered.filter(tx => Math.abs(tx.amount) >= parseFloat(currentFilters.minAmount));
    }
    if (currentFilters.maxAmount) {
      filtered = filtered.filter(tx => Math.abs(tx.amount) <= parseFloat(currentFilters.maxAmount));
    }

    // Types
    if (currentFilters.types.length > 0) {
      filtered = filtered.filter(tx => currentFilters.types.includes(tx.type));
    }

    return filtered;
}

