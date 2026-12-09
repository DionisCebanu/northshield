import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Clock } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation.js';

function PaymentConfirmationCard({ payee, account, amount, note }) {
  const { t } = useTranslation();

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(val);
  };

  return (
    <Card className="shadow-lg">
      <CardHeader className="bg-muted/30 border-b border-border">
        <CardTitle>{t('billPayments.reviewPayment')}</CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="text-center py-8 bg-muted/30 rounded-2xl">
          <div className="text-sm text-muted-foreground mb-2">{t('billPayments.amount')}</div>
          <div className="text-5xl font-bold mb-2" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {formatCurrency(amount)}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <span className="text-muted-foreground">{t('billPayments.payeeDetails')}</span>
            <div className="text-right">
              <div className="font-medium">{payee.nickname || payee.billerName}</div>
              <div className="text-sm text-muted-foreground">{payee.billerName}</div>
              <div className="text-sm text-muted-foreground masked-account">{payee.accountNumber}</div>
            </div>
          </div>
          
          <Separator />
          
          <div className="flex justify-between items-start">
            <span className="text-muted-foreground">{t('billPayments.sourceAccount')}</span>
            <div className="text-right font-medium">
              {account.accountType} ({account.accountNumber})
            </div>
          </div>

          {note && (
            <>
              <Separator />
              <div className="flex justify-between items-start">
                <span className="text-muted-foreground">{t('billPayments.notes')}</span>
                <div className="text-right font-medium max-w-[60%] text-balance">
                  "{note}"
                </div>
              </div>
            </>
          )}

          <Separator />
          
          <div className="bg-blue-500/10 p-4 rounded-xl flex gap-3 items-start">
            <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-blue-900 mb-1">{t('billPayments.estimatedDelivery')}</div>
              <div className="text-sm text-blue-800">1-2 business days</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default PaymentConfirmationCard;