
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { useTranslation } from '@/hooks/useTranslation.js';

function TransactionDetailsModal({ transaction, open, onOpenChange }) {
  const { t } = useTranslation();
  const [isDisputing, setIsDisputing] = useState(false);
  const [disputeSubmitted, setDisputeSubmitted] = useState(false);

  if (!transaction) return null;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(Math.abs(amount));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  const handleDispute = () => {
    setIsDisputing(true);
  };

  const confirmDispute = () => {
    setDisputeSubmitted(true);
    toast.success(t('transactions.disputeSubmitted'));
    setTimeout(() => {
      setIsDisputing(false);
      setDisputeSubmitted(false);
      onOpenChange(false);
    }, 2000);
  };

  const cancelDispute = () => {
    setIsDisputing(false);
  };

  const typeKey = transaction.type ? transaction.type.toLowerCase().replace(/\s+/g, '') : 'expense';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{t('transactions.title')}</DialogTitle>
          <DialogDescription>
            Review transaction information and take action if needed
          </DialogDescription>
        </DialogHeader>

        {!disputeSubmitted ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-lg">{transaction.title}</div>
                <div className="text-sm text-muted-foreground">{transaction.merchant}</div>
              </div>
              <Badge variant="outline">{t(`transactionTypes.${typeKey}`) || transaction.type}</Badge>
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('transactions.amount')}</span>
                <span className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {transaction.type === 'Income' ? '+' : ''}{formatCurrency(transaction.amount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('transactions.date')}</span>
                <span className="font-medium">{formatDate(transaction.date)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('transactions.status')}</span>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  {t(`common.${transaction.status.toLowerCase()}`) || transaction.status}
                </Badge>
              </div>
              {transaction.description && (
                <div>
                  <div className="text-muted-foreground mb-1">{t('transactions.description')}</div>
                  <div className="text-sm">{transaction.description}</div>
                </div>
              )}
            </div>

            {transaction.type === 'Expense' && !isDisputing && (
              <>
                <Separator />
                <Button 
                  variant="outline" 
                  className="w-full transition-all duration-200 active:scale-[0.98]"
                  onClick={handleDispute}
                >
                  <AlertCircle className="w-4 h-4 mr-2" />
                  {t('transactions.dispute')}
                </Button>
              </>
            )}

            {isDisputing && (
              <div className="bg-muted rounded-lg p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="font-medium mb-1">{t('transactions.confirmDispute')}</div>
                    <div className="text-sm text-muted-foreground">
                      {t('transactions.disputeDesc')}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    className="flex-1 transition-all duration-200 active:scale-[0.98]"
                    onClick={cancelDispute}
                  >
                    {t('common.cancel')}
                  </Button>
                  <Button 
                    className="flex-1 transition-all duration-200 active:scale-[0.98]"
                    onClick={confirmDispute}
                  >
                    {t('transactions.confirmDispute')}
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <div className="font-semibold text-lg mb-1">{t('transactions.disputeSubmitted')}</div>
              <div className="text-sm text-muted-foreground">
                {t('transactions.disputeSubmittedDesc')}
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default TransactionDetailsModal;
