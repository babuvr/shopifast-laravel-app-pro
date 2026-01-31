import React, { createContext, useCallback, useContext, useMemo } from 'react';

import { useAppBridge } from '@shopify/app-bridge-react';

// Create the ToastContext
export const ToastContext = createContext(undefined);

// Custom hook to use the ToastContext
export function useToast() {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

// ToastProvider component
export function ToastProvider({ children }) {
  const app = useAppBridge();

  // Function to show a toast message
  const show = useCallback(
    (message) => {
      app.toast.show(message);
    },
    [app]
  );

  // Memoize the context value to avoid unnecessary re-renders
  const value = useMemo(() => ({ show }), [show]);

  return (
    <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
  );
}
