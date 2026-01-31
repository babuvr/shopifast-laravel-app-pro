import { BlockStack, Box, Card, Text, Tooltip } from '@shopify/polaris';
import React from 'react';

export default function ChartWrapper({ title, width, height, children }) {
  return (
    <div
      style={{
        width: width || '100%',
        height: height || '100%',
      }}
    >
      <Card>
        <BlockStack gap="400">
          <Box>
            <Tooltip content="This order has shipping labels." hasUnderline>
              <Text fontWeight="bold" variant="headingMd" as="h1">
                {title}
              </Text>
            </Tooltip>
          </Box>
          {children}
        </BlockStack>
      </Card>
    </div>
  );
}
