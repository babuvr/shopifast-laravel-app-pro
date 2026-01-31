import { InlineStack, Text } from '@shopify/polaris';
import React from 'react';
import { appConfig } from '../../lib/config';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        marginTop: '-2rem',
      }}
    >
      <InlineStack>
        <Text as="p" tone="text-inverse-secondary">
          &copy; {year} <b>{appConfig.name}</b> All rights reserved.
        </Text>
      </InlineStack>
    </div>
  );
}
