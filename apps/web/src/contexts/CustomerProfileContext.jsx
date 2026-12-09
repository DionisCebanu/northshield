import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage.js';

const CustomerProfileContext = createContext(null);

const defaultProfile = {
  fullName: 'Dionis Prifti',
  memberId: '458921003',
  address: '847 Maple Ridge Drive, Vancouver, BC V6B 1A1',
  phone: '(555) 123-4567',
  email: 'dionis.prifti@example.com',
  preferences: {
    language: 'en',
    twoStepAuth: {
      enabled: true,
      triggers: ['login_new_device', 'high_risk_tx']
    }
  }
};

export function CustomerProfileProvider({ children }) {
  const [profile, setProfile] = useLocalStorage('northshield_profile', defaultProfile);

  const updateProfileField = (field, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updatePreference = (key, value) => {
    setProfile(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [key]: value
      }
    }));
  };

  const updateTwoStepAuth = (updates) => {
    setProfile(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        twoStepAuth: {
          ...prev.preferences.twoStepAuth,
          ...updates
        }
      }
    }));
  };

  const value = {
    profile,
    updateProfileField,
    updatePreference,
    updateTwoStepAuth
  };

  return (
    <CustomerProfileContext.Provider value={value}>
      {children}
    </CustomerProfileContext.Provider>
  );
}

export function useCustomerProfile() {
  const context = useContext(CustomerProfileContext);
  if (!context) {
    throw new Error('useCustomerProfile must be used within a CustomerProfileProvider');
  }
  return context;
}