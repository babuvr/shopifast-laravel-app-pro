import { BrowserRouter } from 'react-router-dom';
import Routes from './Routes';

import { ApplicationNavigation } from './Navigation';
import DefaultLayout from './src/components/layouts/DefaultLayout';

import { PolarisVizProvider } from '@shopify/polaris-viz';

import { QueryProvider, PolarisProvider } from './src/providers';
import './index.css';
import { NavigationProvider } from './src/providers/NavigationProvider';
import '@shopify/polaris-viz/build/esm/styles.css';

export const NavigationLayoutProvider = () => {
  const pages = import.meta.glob('./src/pages/**/!(*.test.[jt]sx)*.([jt]sx)', {
    eager: true,
  });

  return (
    <PolarisProvider>
      <ApplicationNavigation>
        <NavigationProvider>
          <DefaultLayout>
            <Routes pages={pages} />
          </DefaultLayout>
        </NavigationProvider>
      </ApplicationNavigation>
    </PolarisProvider>
  );
};

export default function App() {
  return (
    <PolarisVizProvider>
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <QueryProvider>
          <NavigationLayoutProvider />
        </QueryProvider>
      </BrowserRouter>
    </PolarisVizProvider>
  );
}
