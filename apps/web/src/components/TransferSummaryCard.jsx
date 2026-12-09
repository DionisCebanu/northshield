import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import StatusBadge from './StatusBadge.jsx';
import { ArrowUpRight, Globe } from 'lucide-react';

function TransferSummaryCard({ transfer, onClick }) {
  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: currency || 'CAD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-CA', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  return (
    <Card className="ft-card-hover overflow-hidden" onClick={onClick}>
      <CardContent className="p-0">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0">
              <Globe className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-foreground truncate flex items-center gap-2">
                {transfer.recipientName}
                <span className="text-lg leading-none" title={transfer.destinationCountry}>{transfer.destinationCountryCode}</span>
              </div>
              <div className="text-sm text-muted-foreground truncate">
                {formatDate(transfer.dateCreated)} • {transfer.transferMethod === 'visaDirect' ? 'VISA Direct' : 'Bank Account'}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1 ml-4 flex-shrink-0">
            <div className="font-semibold text-foreground" style={{ fontVariantNumeric: 'tabular-nums' }}>
              -{formatCurrency(transfer.amount, transfer.currency)}
            </div>
            <StatusBadge status={transfer.status} className="text-[10px] px-1.5 py-0 h-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default TransferSummaryCard;