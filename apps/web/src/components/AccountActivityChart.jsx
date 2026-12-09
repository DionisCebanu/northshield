
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from '@/hooks/useTranslation.js';

export default function AccountActivityChart({ transactions = [] }) {
  const { t } = useTranslation();

  let income = 0;
  let expenses = 0;

  transactions.forEach(tx => {
    const type = tx.type || '';
    const isIncomeType = ['Income', 'Deposit', 'TransferIn', 'Refund'].includes(type);
    const isExpenseType = ['Expense', 'Payment', 'TransferOut', 'Withdrawal', 'Fee'].includes(type);

    if (isIncomeType) {
      income += Math.abs(tx.amount);
    } else if (isExpenseType) {
      expenses += Math.abs(tx.amount);
    } else if (tx.amount > 0) {
      income += tx.amount;
    } else if (tx.amount < 0) {
      expenses += Math.abs(tx.amount);
    } else {
      expenses += Math.abs(tx.amount); // Fallback for generic transfers
    }
  });

  const data = [
    { name: t('accountDetails.chart.income'), value: income, color: 'hsl(var(--chart-income))' },
    { name: t('accountDetails.chart.expenses'), value: expenses, color: 'hsl(var(--chart-expense))' }
  ].filter(d => d.value > 0);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(val);
  };

  return (
    <Card className="shadow-sm mb-8">
      <CardHeader>
        <CardTitle>{t('accountDetails.chart.title')}</CardTitle>
      </CardHeader>
      <CardContent>
        {data.length > 0 ? (
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="h-48 w-full md:w-1/2 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{ 
                      borderRadius: '8px', 
                      border: 'none', 
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' 
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
                <span className="text-xs text-muted-foreground">{t('accountDetails.chart.total')}</span>
                <span className="font-bold text-sm" style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {formatCurrency(income + expenses)}
                </span>
              </div>
            </div>
            <div className="w-full md:w-1/2 space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[hsl(var(--chart-income))]"></div>
                  <span className="text-sm font-medium">{t('accountDetails.chart.income')}</span>
                </div>
                <span className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {formatCurrency(income)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[hsl(var(--chart-expense))]"></div>
                  <span className="text-sm font-medium">{t('accountDetails.chart.expenses')}</span>
                </div>
                <span className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {formatCurrency(expenses)}
                </span>
              </div>
              <div className="pt-4 border-t border-border flex justify-between items-center">
                <span className="text-sm font-medium text-muted-foreground">
                  {t('accountDetails.chart.total')}
                </span>
                <span className="font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {formatCurrency(income + expenses)}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-8 text-center text-muted-foreground">
            {t('accountDetails.noTransactions')}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
