import React from 'react';
import { Building2 } from 'lucide-react';

function MaskedAccountDisplay({ accountNumber, bankName }) {
  if (!accountNumber) return null;
  const clean = accountNumber.replace(/\D/g, '');
  const last4 = clean.length >= 4 ? clean.slice(-4) : clean;
  
  return (
    <div className="flex items-center gap-2 text-sm font-medium">
      <Building2 className="w-4 h-4 text-muted-foreground" />
      <span className="text-muted-foreground">{bankName || 'Account'} ending in</span>
      <span>{last4}</span>
    </div>
  );
}

export default MaskedAccountDisplay;