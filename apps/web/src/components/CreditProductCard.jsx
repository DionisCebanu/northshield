import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowRight, CreditCard, Home } from 'lucide-react';

function CreditProductCard({ product, onClick }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  const isLineOfCredit = product.productType === 'Line of Credit';
  const isMortgage = product.productType === 'Mortgage';

  const utilizationPercent = isLineOfCredit 
    ? (product.usedAmount / product.creditLimit) * 100 
    : 0;

  const getIcon = () => {
    if (isLineOfCredit) return <CreditCard className="w-6 h-6 text-primary" />;
    if (isMortgage) return <Home className="w-6 h-6 text-primary" />;
    return <CreditCard className="w-6 h-6 text-primary" />;
  };

  return (
    <Card className="shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1 cursor-pointer" onClick={onClick}>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            {getIcon()}
          </div>
          <CardTitle className="text-lg">{product.productType}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {isLineOfCredit && (
            <>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Available credit</div>
                <div className="text-3xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {formatCurrency(product.availableCredit)}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  of {formatCurrency(product.creditLimit)} limit
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Used</span>
                  <span className="font-medium" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {formatCurrency(product.usedAmount)} ({utilizationPercent.toFixed(1)}%)
                  </span>
                </div>
                <Progress value={utilizationPercent} className="h-2" />
              </div>

              <div className="flex justify-between pt-3 border-t border-border">
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Interest rate</div>
                  <div className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>{product.interestRate}%</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted-foreground mb-1">Min. payment</div>
                  <div className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>{formatCurrency(product.minimumPayment)}</div>
                </div>
              </div>
            </>
          )}

          {isMortgage && (
            <>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Remaining balance</div>
                <div className="text-3xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {formatCurrency(product.balance)}
                </div>
              </div>

              <div className="flex justify-between pt-3 border-t border-border">
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Monthly payment</div>
                  <div className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>{formatCurrency(product.paymentAmount)}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted-foreground mb-1">Interest rate</div>
                  <div className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>{product.interestRate}%</div>
                </div>
              </div>

              {product.propertyInfo && (
                <div className="pt-3 border-t border-border">
                  <div className="text-xs text-muted-foreground mb-1">Property</div>
                  <div className="text-sm font-medium">{product.propertyInfo.address}</div>
                  <div className="text-xs text-muted-foreground">{product.propertyInfo.city}, {product.propertyInfo.province}</div>
                </div>
              )}
            </>
          )}

          <Button type="button" onClick={event => { event.stopPropagation(); onClick?.(); }} variant="ghost" className="w-full justify-between group transition-all duration-200">
            View details
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default CreditProductCard;