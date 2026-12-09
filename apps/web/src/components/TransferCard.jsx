import React from 'react';
import { ArrowUpRight, ArrowDownLeft, Clock } from 'lucide-react';
import StatusBadge from './StatusBadge.jsx';

function TransferCard({ transfer, onClick }) {
  const isSent = transfer.type === 'Sent';
  const isRequest = transfer.type === 'Request' || transfer.type === 'Pending Request';
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-CA', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    }).format(date);
  };

  const getIcon = () => {
    if (isSent) return <ArrowUpRight className="w-5 h-5 text-blue-600" />;
    if (isRequest) return <Clock className="w-5 h-5 text-amber-600" />;
    return <ArrowDownLeft className="w-5 h-5 text-green-600" />;
  };

  return (
    <div 
      className="flex items-center justify-between p-4 border-b border-border last:border-b-0 ft-card-hover rounded-xl"
      onClick={onClick}
    >
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
          {getIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-medium text-foreground truncate">
            {transfer.recipientName}
          </div>
          <div className="text-sm text-muted-foreground truncate">
            {formatDate(transfer.date)}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-end gap-1 ml-4 flex-shrink-0">
        <div className={`font-semibold ${isSent ? 'text-foreground' : 'text-green-600'}`} style={{ fontVariantNumeric: 'tabular-nums' }}>
          {isSent ? '-' : '+'}{formatCurrency(transfer.amount)}
        </div>
        <StatusBadge status={transfer.status} className="text-[10px] px-1.5 py-0 h-5" />
      </div>
    </div>
  );
}

export default TransferCard;