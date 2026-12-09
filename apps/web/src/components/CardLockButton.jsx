
import React from 'react';
import { Button } from '@/components/ui/button';
import { Lock, Unlock } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation.js';
import { useCardStatus } from '@/hooks/useCardStatus.js';
import { toast } from 'sonner';

export default function CardLockButton({ cardId, initialStatus, onStatusChange }) {
  const { t } = useTranslation();
  const { getCardStatus, lockCard, unlockCard } = useCardStatus();
  
  const status = getCardStatus(cardId, initialStatus);
  const isLocked = status === 'Locked';

  const handleToggle = () => {
    if (isLocked) {
      unlockCard(cardId);
      toast.success(t('cards.messages.unlockedSuccess'));
      if (onStatusChange) onStatusChange('Active');
    } else {
      lockCard(cardId);
      toast.success(t('cards.messages.lockedSuccess'));
      if (onStatusChange) onStatusChange('Locked');
    }
  };

  return (
    <Button
      variant={isLocked ? "default" : "outline"}
      className={`w-full justify-start transition-all duration-200 active:scale-[0.98] ${isLocked ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90' : ''}`}
      onClick={handleToggle}
    >
      {isLocked ? <Unlock className="w-4 h-4 mr-2" /> : <Lock className="w-4 h-4 mr-2" />}
      {isLocked ? t('cards.actions.unlock') : t('cards.actions.lock')}
    </Button>
  );
}
