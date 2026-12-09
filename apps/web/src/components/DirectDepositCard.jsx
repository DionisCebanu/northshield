import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, CheckCircle2, Building } from 'lucide-react';
import { toast } from 'sonner';
import { useTranslation } from '@/hooks/useTranslation.js';

function DirectDepositCard({ account }) {
  const { t } = useTranslation();
  const { directDeposit } = account;

  if (!directDeposit) return null;

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} ${t('directDeposit.copied').toLowerCase()}`);
  };

  const handleCopyAll = () => {
    const text = `Transit Number: ${directDeposit.transitNumber}\nInstitution Number: ${directDeposit.institutionNumber}\nAccount Number: ${directDeposit.accountNumber}`;
    navigator.clipboard.writeText(text);
    toast.success(t('directDeposit.copied'));
  };

  return (
    <Card className="shadow-sm border-border mb-8">
      <CardHeader className="bg-muted/30 border-b border-border pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Building className="w-5 h-5 text-primary" />
          {t('directDeposit.title')}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="dd-info-panel">
            <div className="text-sm text-muted-foreground mb-1">{t('directDeposit.transit')}</div>
            <div className="font-mono font-medium text-lg">{directDeposit.transitNumber}</div>
          </div>
          <div className="dd-info-panel">
            <div className="text-sm text-muted-foreground mb-1">{t('directDeposit.institution')}</div>
            <div className="font-mono font-medium text-lg">{directDeposit.institutionNumber}</div>
          </div>
          <div className="dd-info-panel">
            <div className="text-sm text-muted-foreground mb-1">{t('directDeposit.account')}</div>
            <div className="font-mono font-medium text-lg">{directDeposit.accountNumber}</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => handleCopy(directDeposit.accountNumber, t('directDeposit.account'))}
          >
            <Copy className="w-4 h-4 mr-2" />
            {t('directDeposit.copyAccount')}
          </Button>
          <Button 
            className="flex-1"
            onClick={handleCopyAll}
          >
            <CheckCircle2 className="w-4 h-4 mr-2" />
            {t('directDeposit.copyAll')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default DirectDepositCard;