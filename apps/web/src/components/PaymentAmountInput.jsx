import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useTranslation } from '@/hooks/useTranslation.js';

function PaymentAmountInput({ value, onChange, error, availableBalance }) {
  const { t } = useTranslation();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount || 0);
  };

  return (
    <div className="space-y-2 ft-form-field">
      <Label htmlFor="amount">{t('billPayments.amount')} <span className="text-destructive">*</span></Label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
        <Input 
          id="amount" 
          type="number"
          step="0.01"
          value={value} 
          onChange={onChange} 
          placeholder="0.00"
          className={`pl-7 text-lg ${error ? 'border-destructive' : ''}`}
          style={{ fontVariantNumeric: 'tabular-nums' }}
        />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      {availableBalance !== undefined && (
        <p className="text-xs text-muted-foreground">
          {t('billPayments.availableBalance')}: {formatCurrency(availableBalance)}
        </p>
      )}
    </div>
  );
}

export default PaymentAmountInput;