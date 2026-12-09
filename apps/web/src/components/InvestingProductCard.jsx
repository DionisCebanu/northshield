import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, TrendingDown } from 'lucide-react';

function InvestingProductCard({ product, onClick }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  const formatPercent = (percent) => {
    return `${percent > 0 ? '+' : ''}${percent.toFixed(2)}%`;
  };

  const isDayPositive = product.dayChange > 0;
  const isTotalPositive = product.totalGainLoss > 0;

  return (
    <Card className="shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1 cursor-pointer" onClick={onClick}>
      <CardHeader>
        <CardTitle className="text-lg">{product.productType}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <div className="text-sm text-muted-foreground mb-1">Total balance</div>
            <div className="text-3xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {formatCurrency(product.balance)}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div>
              <div className="text-xs text-muted-foreground mb-1">Today</div>
              <div className={`flex items-center gap-1 font-semibold ${isDayPositive ? 'text-green-600' : 'text-red-600'}`} style={{ fontVariantNumeric: 'tabular-nums' }}>
                {isDayPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {formatCurrency(Math.abs(product.dayChange))}
                <span className="text-xs">({formatPercent(product.dayChangePercent)})</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-muted-foreground mb-1">Total gain/loss</div>
              <div className={`font-semibold ${isTotalPositive ? 'text-green-600' : 'text-red-600'}`} style={{ fontVariantNumeric: 'tabular-nums' }}>
                {formatCurrency(Math.abs(product.totalGainLoss))}
                <span className="text-xs ml-1">({formatPercent(product.totalGainLossPercent)})</span>
              </div>
            </div>
          </div>

          <Button type="button" onClick={event => { event.stopPropagation(); onClick?.(); }} variant="ghost" className="w-full justify-between group transition-all duration-200">
            View holdings
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default InvestingProductCard;