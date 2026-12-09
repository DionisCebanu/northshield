import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Clock, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation.js';
import StatusBadge from '@/components/StatusBadge.jsx';

function PaymentDetailsCard({ payment }) {
  const { t } = useTranslation();

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(val);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <Card className="shadow-lg">
      <CardContent className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <StatusBadge status={payment.status} className="text-sm px-3 py-1" />
          <div className="text-sm text-muted-foreground">{formatDate(payment.date)}</div>
        </div>

        <div className="text-center py-8 bg-muted/30 rounded-2xl">
          <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-sm text-muted-foreground mb-2">{t('billPayments.amount')}</div>
          <div className="text-5xl font-bold mb-2" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {formatCurrency(payment.amount)}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <span className="text-muted-foreground">{t('billPayments.payeeDetails')}</span>
            <div className="text-right">
              <div className="font-medium">{payment.payeeName}</div>
              <div className="text-sm text-muted-foreground">{payment.billerName}</div>
              <div className="text-sm text-muted-foreground masked-account">{payment.accountNumber}</div>
            </div>
          </div>
          
          <Separator />
          
          <div className="flex justify-between items-start">
            <span className="text-muted-foreground">{t('billPayments.sourceAccount')}</span>
            <div className="text-right font-medium">
              {payment.sourceAccountName} ({payment.sourceAccountNumber})
            </div>
          </div>

          <Separator />
          
          <div className="flex justify-between items-start">
            <span className="text-muted-foreground">{t('billPayments.referenceNumber')}</span>
            <div className="text-right font-mono text-sm text-muted-foreground">
              {payment.referenceNumber}
            </div>
          </div>

          {payment.note && (
            <>
              <Separator />
              <div className="flex justify-between items-start">
                <span className="text-muted-foreground">{t('billPayments.notes')}</span>
                <div className="text-right font-medium max-w-[60%] text-balance">
                  "{payment.note}"
                </div>
              </div>
            </>
          )}

          <Separator />
          
          <div className="bg-blue-500/10 p-4 rounded-xl flex gap-3 items-start">
            <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-blue-900 mb-1">{t('billPayments.estimatedDelivery')}</div>
              <div className="text-sm text-blue-800">{payment.estimatedDelivery}</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default PaymentDetailsCard;