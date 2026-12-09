
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Filter, ChevronDown, ChevronUp, X } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation.js';
import { useLocalStorage } from '@/hooks/useLocalStorage.js';

export default function TransactionFilter({ transactions, onFilter }) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [savedFilters, setSavedFilters] = useLocalStorage('northshield_tx_filters', {
    dateRange: 'all',
    minAmount: '',
    maxAmount: '',
    types: []
  });

  const [filters, setFilters] = useState(savedFilters);

  const transactionTypes = ['Income', 'Expense', 'Transfer', 'Payment', 'Deposit', 'Withdrawal'];

  useEffect(() => {
    applyFilters(filters);
  }, [transactions]); // Re-apply when transactions change

  const handleTypeToggle = (type) => {
    setFilters(prev => {
      const newTypes = prev.types.includes(type)
        ? prev.types.filter(t => t !== type)
        : [...prev.types, type];
      return { ...prev, types: newTypes };
    });
  };

  const applyFilters = (currentFilters) => {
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

    setSavedFilters(currentFilters);
    onFilter(filtered);
  };

  const handleApply = () => {
    applyFilters(filters);
    setIsOpen(false);
  };

  const handleClear = () => {
    const resetFilters = { dateRange: 'all', minAmount: '', maxAmount: '', types: [] };
    setFilters(resetFilters);
    applyFilters(resetFilters);
  };

  const activeFilterCount = (filters.dateRange !== 'all' ? 1 : 0) + 
                            (filters.minAmount ? 1 : 0) + 
                            (filters.maxAmount ? 1 : 0) + 
                            (filters.types.length > 0 ? 1 : 0);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <CollapsibleTrigger asChild>
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            {t('filters.title')}
            {activeFilterCount > 0 && (
              <span className="ml-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
            {isOpen ? <ChevronUp className="w-4 h-4 ml-2" /> : <ChevronDown className="w-4 h-4 ml-2" />}
          </Button>
        </CollapsibleTrigger>
        {activeFilterCount > 0 && (
          <Button variant="ghost" size="sm" onClick={handleClear} className="text-muted-foreground h-8">
            <X className="w-4 h-4 mr-1" />
            {t('filters.clearFilters')}
          </Button>
        )}
      </div>

      <CollapsibleContent>
        <Card className="shadow-sm border-border">
          <CardContent className="p-4 space-y-6">
            
            {/* Date Range */}
            <div>
              <Label className="mb-3 block">{t('filters.dateRange')}</Label>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: 'All time' },
                  { id: '7days', label: t('filters.last7Days') },
                  { id: '30days', label: t('filters.last30Days') },
                  { id: '90days', label: t('filters.last90Days') },
                  { id: 'thisMonth', label: t('filters.thisMonth') },
                  { id: 'thisYear', label: t('filters.thisYear') }
                ].map(preset => (
                  <Button
                    key={preset.id}
                    variant={filters.dateRange === preset.id ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilters(prev => ({ ...prev, dateRange: preset.id }))}
                    className="rounded-full"
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Amount Range */}
            <div>
              <Label className="mb-3 block">{t('filters.amount')}</Label>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <Input 
                    type="number" 
                    placeholder={t('filters.minAmount')} 
                    value={filters.minAmount}
                    onChange={(e) => setFilters(prev => ({ ...prev, minAmount: e.target.value }))}
                  />
                </div>
                <span className="text-muted-foreground">-</span>
                <div className="flex-1">
                  <Input 
                    type="number" 
                    placeholder={t('filters.maxAmount')} 
                    value={filters.maxAmount}
                    onChange={(e) => setFilters(prev => ({ ...prev, maxAmount: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            {/* Transaction Types */}
            <div>
              <Label className="mb-3 block">{t('filters.transactionType')}</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {transactionTypes.map(type => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox 
                      id={`type-${type}`} 
                      checked={filters.types.includes(type)}
                      onCheckedChange={() => handleTypeToggle(type)}
                    />
                    <label 
                      htmlFor={`type-${type}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {t(`transactionTypes.${type.toLowerCase()}`) || type}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border flex justify-end gap-2">
              <Button variant="outline" onClick={handleClear}>{t('filters.clearFilters')}</Button>
              <Button onClick={handleApply}>{t('filters.applyFilters')}</Button>
            </div>

          </CardContent>
        </Card>
      </CollapsibleContent>
    </Collapsible>
  );
}
