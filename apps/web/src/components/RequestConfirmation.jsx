import React from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

function RequestConfirmation({ details, recipient, onConfirm, onEdit }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div className="text-center py-6 bg-muted/30 rounded-2xl">
        <div className="text-sm text-muted-foreground mb-2">Amount to request</div>
        <div className="text-4xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {formatCurrency(details.amount)}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-start">
          <span className="text-muted-foreground">From</span>
          <div className="text-right">
            <div className="font-medium">{recipient.nickname || recipient.fullName}</div>
            <div className="text-sm text-muted-foreground">{recipient.email || recipient.phone}</div>
          </div>
        </div>
        
        <Separator />
        
        <div className="flex justify-between items-start">
          <span className="text-muted-foreground">Deposit to</span>
          <div className="text-right">
            <div className="font-medium">{details.account.accountType}</div>
            <div className="text-sm text-muted-foreground">{details.account.accountNumber}</div>
          </div>
        </div>

        {details.message && (
          <>
            <Separator />
            <div className="flex justify-between items-start">
              <span className="text-muted-foreground">Message</span>
              <div className="text-right font-medium max-w-[60%] text-balance">
                "{details.message}"
              </div>
            </div>
          </>
        )}
      </div>

      <div className="flex gap-3 pt-6">
        <Button type="button" variant="outline" className="flex-1" onClick={onEdit}>
          Edit
        </Button>
        <Button type="button" className="flex-1" onClick={onConfirm}>
          Send Request
        </Button>
      </div>
    </div>
  );
}

export default RequestConfirmation;