import { Frame, Loading } from '@shopify/polaris';
import { NavMenu } from '@shopify/app-bridge-react';

import { SaveBarProvider, ToastProvider } from './src/providers';
import { useIsFetching } from 'react-query';
import { Link } from 'react-router-dom';

export const ApplicationNavigation = ({ children }) => {
  const isFetching = useIsFetching({
    predicate: (query) => query.state.isFetching,
  });

  const navigationLinks = [
    {
      destination: '/components',
      label: 'Components',
    },
    {
      destination: '/settings',
      label: 'Settings',
    },
    {
      destination: '/billing',
      label: 'Billing',
    },
    {
      destination: '/charts',
      label: 'Charts',
    },
    {
      destination: '/products',
      label: 'Products',
    },
  ];

  return (
    <>
      <NavMenu>
        <Link to="/" rel="home" />
        {navigationLinks.map((link, index) => (
          <Link key={index} to={link.destination}>
            {link.label}
          </Link>
        ))}
      </NavMenu>
      <Frame>
        {isFetching > 0 && <Loading />}
        <SaveBarProvider>
          <ToastProvider>{children}</ToastProvider>
        </SaveBarProvider>
      </Frame>
    </>
  );
};
