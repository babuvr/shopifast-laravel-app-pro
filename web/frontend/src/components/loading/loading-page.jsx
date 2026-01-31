import { BlockStack, Frame, Loading, Spinner } from '@shopify/polaris';
import React, { memo } from 'react';

export const LoadingPage = memo(({ title }) => (
  <Frame>
    <Loading />
    <div
      style={{
        left: '50%',
        position: 'fixed',
        top: '50%',
        transform: 'translate(-50%, -50%)',
      }}
    >
      <BlockStack align="center" gap="100">
        <Spinner accessibilityLabel="Loading" hasFocusableParent={false} />
        {title}
      </BlockStack>
    </div>
  </Frame>
));
