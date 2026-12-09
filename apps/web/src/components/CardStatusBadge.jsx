
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Lock, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation.js';

export default function CardStatusBadge({ status }) {
  const { t } = useTranslation();
  const isLocked = status === 'Locked';

  return (
    <Badge 
      variant={isLocked ? 'secondary' : 'default'}
      style={{
        backgroundColor: isLocked ? 'hsl(var(--badge-locked-bg) / 0.1)' : 'hsl(var(--badge-active-bg) / 0.1)',
        color: isLocked ? 'hsl(var(--badge-locked-text))' : 'hsl(var(--badge-active-text))',
        borderColor: isLocked ? 'hsl(var(--badge-locked-text) / 0.2)' : 'hsl(var(--badge-active-text) / 0.2)'
      }}
      className="border"
    >
      {isLocked ? <Lock className="w-3 h-3 mr-1" /> : <CheckCircle2 className="w-3 h-3 mr-1" />}
      {isLocked ? t('cards.status.locked') : t('cards.status.active')}
    </Badge>
  );
}
