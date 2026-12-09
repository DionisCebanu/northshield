
import { useLocalStorage } from './useLocalStorage.js';

export function useCardStatus() {
  const [cardStatuses, setCardStatuses] = useLocalStorage('northshield_cards', {});

  const getCardStatus = (cardId, defaultStatus = 'Active') => {
    return cardStatuses[cardId] || defaultStatus;
  };

  const lockCard = (cardId) => {
    setCardStatuses(prev => ({
      ...prev,
      [cardId]: 'Locked'
    }));
  };

  const unlockCard = (cardId) => {
    setCardStatuses(prev => ({
      ...prev,
      [cardId]: 'Active'
    }));
  };

  return {
    getCardStatus,
    lockCard,
    unlockCard
  };
}
