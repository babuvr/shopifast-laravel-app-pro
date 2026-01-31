import { Card, BlockStack, Link, Text, Box } from '@shopify/polaris';
import { Accordion } from '../ui/accordion';

export function FAQs({ faqs }) {
  return (
    <div style={{ height: '200px' }}>
      <Card sectioned>
        <BlockStack gap="100">
          <Text as="p" variant="headingMd" fontWeight="bold">
            Frequently asked questions about the Shopifast Shop platform.
          </Text>
          <Text as="p" variant="bodyMd" fontWeight="semibold">
            Don't see your question here?{' '}
            <Link url="https://www.shopifast.com/docs/admin/pricing">
              Visit our documentation for more information.
            </Link>
          </Text>
        </BlockStack>
        <Box padding="200" />
        <BlockStack vertical>
          {faqs.map((faq, index) => (
            <Accordion key={index} header={faq.question} content={faq.answer} />
          ))}
        </BlockStack>
      </Card>
    </div>
  );
}
