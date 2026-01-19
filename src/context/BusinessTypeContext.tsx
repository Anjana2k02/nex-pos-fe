import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type BusinessType = 'restaurant' | 'restaurant-bar' | 'grocery' | null;

interface BusinessTypeContextValue {
  businessType: BusinessType;
  setBusinessType: (type: BusinessType) => void;
  hasKitchen: boolean;
  hasBar: boolean;
}

const BusinessTypeContext = createContext<BusinessTypeContextValue | undefined>(undefined);

const STORAGE_KEY = 'pos-business-type';

export const BusinessTypeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [businessType, setBusinessTypeState] = useState<BusinessType>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return (stored as BusinessType) || null;
  });

  const setBusinessType = (type: BusinessType) => {
    setBusinessTypeState(type);
    if (type) {
      localStorage.setItem(STORAGE_KEY, type);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const hasKitchen = businessType === 'restaurant' || businessType === 'restaurant-bar';
  const hasBar = businessType === 'restaurant-bar';

  return (
    <BusinessTypeContext.Provider
      value={{
        businessType,
        setBusinessType,
        hasKitchen,
        hasBar,
      }}
    >
      {children}
    </BusinessTypeContext.Provider>
  );
};

export const useBusinessType = () => {
  const context = useContext(BusinessTypeContext);
  if (context === undefined) {
    throw new Error('useBusinessType must be used within a BusinessTypeProvider');
  }
  return context;
};
