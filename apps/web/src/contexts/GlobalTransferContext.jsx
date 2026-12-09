import React, { createContext, useContext, useState, useCallback } from 'react';
import { useGlobalTransfers } from '@/hooks/useGlobalTransfers.js';

const GlobalTransferContext = createContext(null);

export function GlobalTransferProvider({ children }) {
  const globalTransfersHook = useGlobalTransfers();
  
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedTransferMethod, setSelectedTransferMethod] = useState(null);
  const [transferFormData, setTransferFormData] = useState(null);
  const [currentTransferId, setCurrentTransferId] = useState(null);

  const clearGlobalTransferState = useCallback(() => {
    setSelectedCountry(null);
    setSelectedTransferMethod(null);
    setTransferFormData(null);
    setCurrentTransferId(null);
  }, []);

  const getCurrentTransfer = useCallback(() => {
    return {
      country: selectedCountry,
      method: selectedTransferMethod,
      formData: transferFormData
    };
  }, [selectedCountry, selectedTransferMethod, transferFormData]);

  const value = {
    ...globalTransfersHook,
    selectedCountry,
    setSelectedCountry,
    selectedTransferMethod,
    setSelectedTransferMethod,
    transferFormData,
    setTransferFormData,
    currentTransferId,
    setCurrentTransferId,
    getCurrentTransfer,
    clearGlobalTransferState
  };

  return (
    <GlobalTransferContext.Provider value={value}>
      {children}
    </GlobalTransferContext.Provider>
  );
}

export function useGlobalTransfer() {
  const context = useContext(GlobalTransferContext);
  if (!context) {
    throw new Error('useGlobalTransfer must be used within a GlobalTransferProvider');
  }
  return context;
}