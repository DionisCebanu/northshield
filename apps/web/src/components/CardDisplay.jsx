
import React from 'react';
import { Card } from '@/components/ui/card';
import { CreditCard } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation.js';
import { useCardStatus } from '@/hooks/useCardStatus.js';
import CardStatusBadge from '@/components/CardStatusBadge.jsx';

function CardDisplay({ card, type = 'debit', onClick }) {
  const { t } = useTranslation();
  const { getCardStatus } = useCardStatus();
  
  const status = getCardStatus(card.id, card.status);
  const isLocked = status === 'Locked';
  const isDebit = type === 'debit';
  
  const gradientClass = isDebit 
    ? 'bg-gradient-to-br from-blue-600 to-blue-800' 
    : 'bg-gradient-to-br from-teal-600 to-teal-800';

  return (
    <Card 
      className={`${gradientClass} text-white p-6 rounded-2xl shadow-lg cursor-pointer transition-all duration-200 hover:shadow-xl hover:-translate-y-1 active:scale-[0.98] ${isLocked ? 'opacity-75 grayscale-[0.2]' : ''}`}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-8">
        <div className="flex items-center gap-2">
          <CreditCard className="w-8 h-8" />
          <span className="text-sm font-medium opacity-90">{card.cardType}</span>
        </div>
        <CardStatusBadge status={status} />
      </div>

      <div className="mb-6">
        <div className="text-2xl font-bold tracking-wider" style={{ fontVariantNumeric: 'tabular-nums' }}>
          •••• •••• •••• {card.lastFourDigits}
        </div>
      </div>

      <div className="flex justify-between items-end">
        <div>
          <div className="text-xs opacity-70 mb-1">{t('cards.cardholder')}</div>
          <div className="text-sm font-medium">{card.cardholderName}</div>
        </div>
        <div className="text-right">
          <div className="text-xs opacity-70 mb-1">{t('cards.expiryDate')}</div>
          <div className="text-sm font-medium" style={{ fontVariantNumeric: 'tabular-nums' }}>{card.expiryDate}</div>
        </div>
      </div>
    </Card>
  );
}

export default CardDisplay;
