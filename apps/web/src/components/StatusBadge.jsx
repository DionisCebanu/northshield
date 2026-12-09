import React from 'react';
import { Badge } from '@/components/ui/badge';

function StatusBadge({ status, className = '' }) {
  const getStatusStyles = () => {
    switch (status) {
      case 'Sent':
      case 'Completed':
        return 'bg-green-500/10 text-green-700 border-green-200 hover:bg-green-500/20';
      case 'Pending':
      case 'Pending Request':
        return 'bg-amber-500/10 text-amber-700 border-amber-200 hover:bg-amber-500/20';
      case 'Cancelled':
      case 'Failed':
        return 'bg-red-500/10 text-red-700 border-red-200 hover:bg-red-500/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <Badge variant="outline" className={`${getStatusStyles()} ${className}`}>
      {status}
    </Badge>
  );
}

export default StatusBadge;