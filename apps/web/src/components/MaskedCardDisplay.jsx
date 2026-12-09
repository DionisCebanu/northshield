import React from 'react';
import { CreditCard } from 'lucide-react';

function MaskedCardDisplay({ cardNumber }) {
  if (!cardNumber) return null;
  const clean = cardNumber.replace(/\D/g, '');
  const last4 = clean.slice(-4);
  
  return (
    <div className="flex items-center gap-2 text-sm font-medium">
      <CreditCard className="w-4 h-4 text-muted-foreground" />
      <span className="tracking-widest text-muted-foreground">•••• •••• ••••</span>
      <span>{last4}</span>
    </div>
  );
}

export default MaskedCardDisplay;