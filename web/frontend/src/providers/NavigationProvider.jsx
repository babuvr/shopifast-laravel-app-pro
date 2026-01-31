import React from 'react';

export const NavigationContext = React.createContext({
  navigateTo: (path) => {},
  navigateToExternal: (url, newTab = false) => {},
});

export const NavigationProvider = ({ children }) => {
  const navigateTo = (path, options = {}) => {
    try {
      shopify.protocol.send('Navigation.redirect.app', {
        path,
        external: options.external || false,
        newTab: options.newTab || false,
      });
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };

  const navigateToExternal = (url, newTab = false) => {
    try {
      shopify.protocol.send('Navigation.redirect.external', {
        url,
        newTab,
      });
    } catch (error) {
      console.error('External navigation error:', error);
    }
  };

  return (
    <NavigationContext.Provider value={{ navigateTo, navigateToExternal }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = React.useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};
