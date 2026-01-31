import { BlockStack, Box } from '@shopify/polaris';
import React from 'react';
import { Footer } from '../app/Footer';
export default function DefaultLayout({ children }) {
  return (
    <BlockStack align="space-between">
      {children}
      <Footer />
    </BlockStack>
  );
}
