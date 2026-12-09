
import React from 'react';
import { ArrowUpRight, ArrowDownRight, ArrowLeftRight, ShoppingBag, Coffee, Fuel, Building2, Utensils } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from '@/hooks/useTranslation.js';

function TransactionItem({ transaction, onClick }) {
  const { t } = useTranslation();
  const isIncome = transaction.type === 'Income';
  const isExpense = transaction.type === 'Expense';
  const isTransfer = transaction.type === 'Transfer';

  const getIcon = () => {
    if (isIncome) return <ArrowDownRight className="w-5 h-5 text-green-600" />;
    if (isTransfer) return <ArrowLeftRight className="w-5 h-5 text-blue-600" />;
    
    // Expense icons based on merchant
    const merchant = transaction.merchant.toLowerCase();
    if (merchant.includes('food') || merchant.includes('grocery')) return <ShoppingBag className="w-5 h-5 text-gray-600" />;
    if (merchant.includes('coffee') || merchant.includes('roasters')) return <Coffee className="w-5 h-5 text-gray-600" />;
    if (merchant.includes('shell') || merchant.includes('gas')) return <Fuel className="w-5 h-5 text-gray-600" />;
    if (merchant.includes('restaurant') || merchant.includes('bistro')) return <Utensils className="w-5 h-5 text-gray-600" />;
    
    return <ArrowUpRight className="w-5 h-5 text-gray-600" />;
  };

  const formatAmount = (amount) => {
    const absAmount = Math.abs(amount);
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(absAmount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-CA', {
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  const typeKey = transaction.type ? transaction.type.toLowerCase().replace(/\s+/g, '') : 'expense';

  return (
    <div 
      className="flex items-center justify-between py-4 border-b border-border last:border-b-0 cursor-pointer transition-all duration-200 hover:bg-muted/50 px-4 -mx-4 rounded-lg"
      onClick={onClick}
    >
      <div className="flex items-center gap-4 flex-1">
        <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
          {getIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-medium text-foreground">{transaction.title}</div>
          <div className="text-sm text-muted-foreground">{transaction.merchant}</div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className={`font-semibold ${isIncome ? 'text-green-600' : 'text-foreground'}`} style={{ fontVariantNumeric: 'tabular-nums' }}>
            {isIncome ? '+' : ''}{formatAmount(transaction.amount)}
          </div>
          <div className="text-sm text-muted-foreground">{formatDate(transaction.date)}</div>
        </div>
        <Badge variant="outline" className="text-xs">
          {t(`transactionTypes.${typeKey}`) || transaction.type}
        </Badge>
      </div>
    </div>
  );
}

export default TransactionItem;
