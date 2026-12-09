import { useCallback } from 'react';

export function useCardValidation() {
  const validateVISACard = useCallback((cardNumber) => {
    if (!cardNumber) return { isValid: false, error: 'Card number is required' };
    
    const clean = cardNumber.replace(/\D/g, '');
    
    if (!clean.startsWith('4')) {
      return { isValid: false, error: 'VISA cards must start with 4' };
    }
    
    if (![13, 16, 19].includes(clean.length)) {
      return { isValid: false, error: 'VISA cards must be 13, 16, or 19 digits long' };
    }
    
    let sum = 0;
    let isEven = false;
    
    for (let i = clean.length - 1; i >= 0; i--) {
      let digit = parseInt(clean.charAt(i), 10);
      
      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }
      
      sum += digit;
      isEven = !isEven;
    }
    
    if (sum % 10 === 0) {
      return { isValid: true, error: null };
    } else {
      return { isValid: false, error: 'Invalid card number' };
    }
  }, []);

  return { validateVISACard };
}