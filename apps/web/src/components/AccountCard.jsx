import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Wallet } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation.js';

function AccountCard({ account, onClick }) {
  const { t } = useTranslation();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  return (
    <Card className="shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1 cursor-pointer" onClick={onClick}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Wallet className="w-6 h-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">{account.accountType}</CardTitle>
              <div className="text-sm text-muted-foreground" style={{ fontVariantNumeric: 'tabular-nums' }}>{account.accountNumber}</div>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div>
            <div className="text-sm text-muted-foreground mb-1">{t('accounts.availableBalance')}</div>
            <div className="text-3xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {formatCurrency(account.availableBalance)}
            </div>
          </div>
          <Button type="button" onClick={event => { event.stopPropagation(); onClick?.(); }} variant="ghost" className="w-full justify-between group transition-all duration-200">
            {t('accounts.viewDetails')}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default AccountCard;