import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit2, Trash2, Ban, PlayCircle, CreditCard } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation.js';

function PayeeCard({ payee, onEdit, onRemove, onToggleStatus, onPay }) {
  const { t } = useTranslation();

  const maskAccountNumber = (number) => {
    if (!number) return '';
    if (number.length <= 4) return number;
    return `•••• ${number.slice(-4)}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return t('billPayments.never');
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  return (
    <Card className="overflow-hidden transition-all duration-200 hover:shadow-md">
      <CardContent className="p-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="font-semibold text-lg truncate">
                {payee.nickname || payee.billerName}
              </h3>
              <Badge 
                variant={payee.status === 'Active' ? 'default' : 'secondary'}
                className={payee.status === 'Active' 
                  ? 'bg-green-500/10 text-green-700 hover:bg-green-500/20 border-green-200' 
                  : 'bg-amber-500/10 text-amber-700 hover:bg-amber-500/20 border-amber-200'}
              >
                {t(`common.${payee.status.toLowerCase()}`)}
              </Badge>
            </div>
            <div className="text-sm text-muted-foreground mb-2">
              {payee.billerName} • <span className="masked-account">{maskAccountNumber(payee.accountNumber)}</span>
            </div>
            <div className="text-xs text-muted-foreground">
              {t('billPayments.lastPayment')}: {formatDate(payee.lastPaymentDate)}
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-2 sm:flex-shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-border">
            {payee.status === 'Active' && (
              <Button 
                size="sm"
                onClick={() => onPay(payee)}
                className="w-full sm:w-auto mb-2 sm:mb-0"
              >
                <CreditCard className="w-4 h-4 mr-2" />
                {t('billPayments.payBill')}
              </Button>
            )}
            
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onEdit(payee)}
              className="text-muted-foreground hover:text-foreground"
            >
              <Edit2 className="w-4 h-4 mr-2 sm:mr-0" />
              <span className="sm:hidden">{t('billPayments.edit')}</span>
            </Button>
            
            {payee.status === 'Active' ? (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onToggleStatus(payee, 'stop')}
                className="text-amber-600 hover:text-amber-700 hover:bg-amber-50"
              >
                <Ban className="w-4 h-4 mr-2 sm:mr-0" />
                <span className="sm:hidden">{t('billPayments.stop')}</span>
              </Button>
            ) : (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onToggleStatus(payee, 'reactivate')}
                className="text-green-600 hover:text-green-700 hover:bg-green-50"
              >
                <PlayCircle className="w-4 h-4 mr-2 sm:mr-0" />
                <span className="sm:hidden">{t('billPayments.resume')}</span>
              </Button>
            )}
            
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onRemove(payee)}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="w-4 h-4 mr-2 sm:mr-0" />
              <span className="sm:hidden">{t('billPayments.remove')}</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default PayeeCard;