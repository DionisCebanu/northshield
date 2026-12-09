import { useState, useMemo } from 'react';
import { mockBillers } from '@/data/mockBillers.js';

export function usePayeeSearch() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBillers = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase();
    return mockBillers.filter(biller => 
      biller.name.toLowerCase().includes(query) || 
      biller.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return {
    searchQuery,
    setSearchQuery,
    filteredBillers,
    allBillers: mockBillers
  };
}