import { BlockStack, Box, Card, Text } from '@shopify/polaris';
import React from 'react';
import Rating from 'react-animated-rating';

export default function RatingCard({ title, description, url }) {
  const openLink = () => {
    setTimeout(() => {
      window.open(url, '_blank');
    }, 1000);
  };
  return (
    <Card padding="800">
      <BlockStack align="center" inlineAlign="center" gap="200">
        <Text as="p" alignment="center" variant="heading2xl">
          {title}
        </Text>
        <Text as="p" alignment="center" variant="headingMd">
          {description}
        </Text>
        <Box padding="100" />
        <Rating onChange={openLink} size="2.5em" count={5} />
      </BlockStack>
    </Card>
  );
}
