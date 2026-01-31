import {
  Page,
  Layout,
  BlockStack,
  Text,
  Frame,
  InlineStack,
  Button,
  InlineGrid,
} from '@shopify/polaris';
import { ShopiFastLogo } from '../assets';
import { DateRangePicker } from '../components/ui/date-range-picker';
import { ChartVerticalFilledIcon } from '@shopify/polaris-icons';
import { Link } from 'react-router-dom';
import { FAQs } from '../components/app/FAQs';
import Carousel from '../components/app/Carousel';
import { StatsdCard } from '../components/stats-card';
import { Activity } from '../components/activity';
import { StatsTable } from '../components/stats-table';
import RatingCard from '../components/app/RatingCard';
import { Bg1, Bg2, Bg3, Bg4 } from '../assets';
import { faqsData } from '../lib/data';
import { Advertisement } from '../components/advertisement';
import { useState } from 'react';

const slides = [
  {
    title: 'Streamlined Inventory Management',
    description:
      'Keep track of your stock levels in real-time and avoid overselling.',
    image: Bg1,
    link: {
      url: '/features/inventory-management',
      text: 'Get started',
    },
    externalLink: {
      url: 'https://externalapp.com/inventory',
      text: 'Learn more',
    },
  },
  {
    title: 'Advanced Analytics',
    description:
      'Gain insights into your sales performance and customer behavior with our advanced analytics tools.',
    image: Bg2,
    link: {
      url: '/features/analytics',
      text: 'Get started',
    },
    externalLink: {
      url: 'https://externalapp.com/analytics',
      text: 'Learn more',
    },
  },
  {
    title: 'Seamless Integration with Third-Party Apps',
    description:
      'Easily connect your store with popular apps to enhance functionality.',
    image: Bg3,
    link: {
      url: '/features/integrations',
      text: 'Get started',
    },
    externalLink: {
      url: 'https://externalapp.com/integration',
      text: 'Learn more',
    },
  },
  {
    title: 'Automated Marketing Campaigns',
    description:
      'Automate your email marketing campaigns and boost your sales effortlessly.',
    image: Bg4,
    link: {
      url: '/features/marketing',
      text: 'Get started',
    },
    externalLink: {
      url: 'https://externalapp.com/marketing',
      text: 'Learn more',
    },
  },
];

const activities = [
  {
    id: 1,
    activity: "Product 'Winter Jacket' was updated.",
    date: '2024-05-25',
  },
  {
    id: 2,
    activity: "New product 'Summer Hat' was added.",
    date: '2024-05-24',
  },
  {
    id: 3,
    activity: "Product 'Running Shoes' was deleted.",
    date: '2024-05-23',
  },
  {
    id: 4,
    activity: "Product 'Winter Jacket' was updated.",
    date: '2024-05-22',
  },
  {
    id: 5,
    activity: "New product 'Summer Hat' was added.",
    date: '2024-05-21',
  },
];

const products = [
  {
    name: 'Emerald Silk Gown',
    url: 'https://www.example.com',
    sku: 124689,
    quantity: 140,
    sales: '$122,500.00',
  },
  {
    name: 'Mauve Cashmere Scarf',
    url: 'https://www.example.com',
    sku: 124533,
    quantity: 83,
    sales: '$19,090.00',
  },
  {
    name: 'Navy Merino Wool Blazer with khaki chinos and yellow belt',
    url: 'https://www.example.com',
    sku: 124518,
    quantity: 32,
    sales: '$14,240.00',
  },
  {
    name: 'Black Cashmere Sweater',
    url: 'https://www.example.com',
    sku: 124509,
    quantity: 12,
    sales: '$12,500.00',
  },
];

export default function ComponentsPage() {
  const [showAd, setShowAd] = useState(true);
  return (
    <Frame>
      <Page>
        <Layout>
          <Layout.Section>
            {showAd && (
              <Advertisement
                title="Build your shopify app faster!"
                description="Get your app up and running in no time with our easy-to-use platform. Start your free trial today."
                image={ShopiFastLogo}
                buttonText="Get it Now"
                url="https://shopifast.dev"
                onClose={() => setShowAd(false)}
              />
            )}
          </Layout.Section>
          <Layout.Section>
            <BlockStack gap="400">
              <InlineStack
                gap="400"
                direction="row"
                blockAlign="center"
                align="space-between"
              >
                <Text as="p" variant="headingLg">
                  Your Insights
                </Text>
                <InlineStack gap="400" direction="row" blockAlign="center">
                  <DateRangePicker />
                  <Link to="/reports/product">
                    <Button icon={ChartVerticalFilledIcon} size="large">
                      View reports
                    </Button>
                  </Link>
                </InlineStack>
              </InlineStack>
              <InlineGrid
                gap="400"
                columns={{
                  sm: 1,
                  md: 3,
                }}
              >
                <StatsdCard
                  title="Review request sent"
                  description="You have sent a review request to the customer."
                  count={12}
                  percentageChange={+2.4}
                  tooltipContent="This order has shipping labels."
                />
                <StatsdCard
                  title="New Orders"
                  description="New orders placed in the last 24 hours."
                  count={35}
                  percentageChange={+5.0}
                  tooltipContent="These are new orders."
                />
                <StatsdCard
                  title="Pending Shipments"
                  description="Orders that need to be shipped."
                  count={8}
                  percentageChange={-1.2}
                  tooltipContent="These orders are awaiting shipment."
                />
              </InlineGrid>
            </BlockStack>
          </Layout.Section>
          <Layout.Section>
            <InlineGrid
              gap="400"
              columns={{
                sm: 1,
                md: 2,
              }}
            >
              <StatsTable title="Top Products" items={products} />
              <Activity title="Recent activity" activities={activities} />
            </InlineGrid>
          </Layout.Section>
          <Layout.Section>
            <Carousel slides={slides} />
          </Layout.Section>
          <Layout.Section>
            <RatingCard
              title="Write a review"
              description={'Share your experience with other customers.'}
              url="https://shopifast.dev"
            />
          </Layout.Section>
          <Layout.Section>
            <FAQs faqs={faqsData} />
          </Layout.Section>
        </Layout>
      </Page>
    </Frame>
  );
}
