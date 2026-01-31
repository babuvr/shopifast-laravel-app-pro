import { BlockStack, Spinner, Text } from '@shopify/polaris';
import React, { memo } from 'react';

export const LoadingModal = memo(({ title }) => {
  return (
    <>
      <div
        style={{
          backgroundColor: '#e9e9e9',
          bottom: '0px',
          left: '0px',
          opacity: '.6',
          position: 'fixed',
          right: '0px',
          top: '0px',
          zIndex: 5,
        }}
      />
      <div
        style={{
          left: '50%',
          position: 'fixed',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 6,
        }}
      >
        <BlockStack align="center" gap="100">
          <Spinner accessibilityLabel="Loading" hasFocusableParent={false} />
          <Text variant="bodySm" as="span">
            {title || 'Loading modal...'}
          </Text>
        </BlockStack>
      </div>
    </>
  );
});
