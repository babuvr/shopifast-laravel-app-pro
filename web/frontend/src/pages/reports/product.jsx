import {
  BlockStack,
  Box,
  Frame,
  InlineGrid,
  InlineStack,
  Page,
  Text,
} from '@shopify/polaris';
import BarChart from '../../components/charts/BarChart';
import DonutChat from '../../components/charts/DonutChat';
import SimpleBarChart from '../../components/charts/SimpleBarChart';
import SimpleNormalizedChart from '../../components/charts/SimpleNormalizedChart';
import { DateRangePicker } from '../../components/ui/date-range-picker';
import { ExportIcon } from '@shopify/polaris-icons';
import { useNavigation } from '../../providers/NavigationProvider';

export default function ProductPage() {
  const { navigateTo } = useNavigation();

  return (
    <Frame>
      <Page
        backAction={{
          content: 'Home',
          onAction: () => {
            navigateTo('/');
          },
        }}
        title="Products Reports"
        secondaryActions={[
          {
            content: 'Export report',
            url: '/export',
            icon: ExportIcon,
          },
        ]}
      >
        <Box padding="200" />
        <BlockStack gap="800">
          <BlockStack gap="400">
            <InlineStack align="space-between" blockAlign="center">
              <Text as="p" variant="headingLg">
                Generated Product
              </Text>
              <DateRangePicker />
            </InlineStack>
            <InlineGrid
              columns={{
                xs: 1,
                sm: 1,
                md: 2,
              }}
              gap="400"
            >
              <BarChart />
              <SimpleBarChart />
            </InlineGrid>
          </BlockStack>

          <BlockStack gap="400">
            <InlineStack align="space-between" blockAlign="center">
              <Text as="p" variant="headingLg">
                Generated Product
              </Text>
              <DateRangePicker />
            </InlineStack>
            <InlineGrid
              columns={{
                xs: 1,
                sm: 1,
                md: 2,
              }}
              gap="400"
            >
              <SimpleNormalizedChart />
              <DonutChat />
            </InlineGrid>
          </BlockStack>
        </BlockStack>
      </Page>
    </Frame>
  );
}
