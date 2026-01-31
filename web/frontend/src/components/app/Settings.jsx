import {
  Layout,
  Card,
  Avatar,
  Text,
  Box,
  InlineStack,
  Button,
  BlockStack,
  Icon,
  Link,
  ActionList,
  Grid,
  Form,
} from '@shopify/polaris';
import { useState } from 'react';
import { PersonIcon } from '@shopify/polaris-icons';
import { EmailIcon } from '@shopify/polaris-icons';
import { DomainLandingPageIcon } from '@shopify/polaris-icons';
import { OutgoingIcon } from '@shopify/polaris-icons';
import { HomeFilledIcon } from '@shopify/polaris-icons';
import { ReceiptDollarIcon } from '@shopify/polaris-icons';
import { useField } from '@shopify/react-form';
import { FormErrors } from './FormErrors';
import { useForm } from '../../hooks/useForm';
import { useToast } from '../../providers';
import { useSetting, useSettingUpdate } from '../../services/settings';
import { LoadingSpinner } from '../loading/loading-spinner';
import { CancelSubscriptionButton } from './CancelSubscriptionButton';
import { useBillingGet } from '../../services/billing';
import { BillingActivity } from './BillingActivity';
import { LoadingPage } from '../loading/loading-page';

const GeneralTab = ({ data, currentPlan }) => {
  const { update } = useSettingUpdate();
  const { show } = useToast();

  const { fields, submit, submitErrors } = useForm({
    fields: {
      general_settings: {
        language: useField({
          value: data?.general_settings.language || 'en-US',
        }),
        timezone: useField({
          value: data?.general_settings.timezone,
        }),
      },
    },
    onSubmit: async (fieldValues) => {
      await update(fieldValues);
      show({ content: 'Settings updated successfully' });
      return { status: 'success' };
    },
  });

  if (!data) {
    return <LoadingSpinner />;
  }
  return (
    <Form onSubmit={submit}>
      <Layout sectioned>
        <FormErrors errors={submitErrors} />
        <BlockStack gap={'400'}>
          <Card sectioned>
            <BlockStack gap="300">
              <InlineStack align="space-between" blockAlign="center">
                <Text as="p" variant="bodyMd" fontWeight="semibold">
                  Profile
                </Text>
              </InlineStack>
              <InlineStack gap="300">
                <Box
                  borderRadius="full"
                  background="bg-surface-secondary"
                  padding="200"
                >
                  <Icon source={PersonIcon} />
                </Box>
                <BlockStack>
                  <Text as="p" variant="bodyMd">
                    Name
                  </Text>
                  <Text as="p" fontWeight="bold" variant="bodyMd">
                    {data.user_info.display_name}
                  </Text>
                </BlockStack>
              </InlineStack>
              <InlineStack gap="300">
                <Box
                  borderRadius="full"
                  background="bg-surface-secondary"
                  padding="200"
                >
                  <Icon source={EmailIcon} />
                </Box>
                <BlockStack>
                  <Text as="p" variant="bodyMd">
                    Email
                  </Text>
                  <Text as="p" fontWeight="bold" variant="bodyMd">
                    {data.user_info.email}
                  </Text>
                </BlockStack>
              </InlineStack>
            </BlockStack>
          </Card>
          <Card sectioned>
            <BlockStack gap="300">
              <Text as="p" variant="bodyMd" fontWeight="semibold">
                Membership Plan
              </Text>
              <Text as="p">
                Current Plan: <b>{currentPlan?.name}</b>
              </Text>
              <Box>
                <Link url={'/billing'}>
                  <Button variant="primary">Manage Plan</Button>
                </Link>
              </Box>
            </BlockStack>
          </Card>
          <Card sectioned>
            <BlockStack gap="300">
              <InlineStack align="space-between" blockAlign="center">
                <Text as="p" variant="bodyMd" fontWeight="semibold">
                  Store
                </Text>
              </InlineStack>
              <InlineStack gap="300">
                <Box
                  borderRadius="full"
                  background="bg-surface-secondary"
                  padding="200"
                >
                  <Icon source={DomainLandingPageIcon} />
                </Box>
                <BlockStack>
                  <Text as="p" variant="bodyMd">
                    Domain
                  </Text>
                  <InlineStack gap="200">
                    <Text as="p" fontWeight="bold" variant="bodyMd">
                      {data.user_info.website}
                    </Text>
                    <Link url="https://darkbouka.myshopify.com" target="_blank">
                      <Icon source={OutgoingIcon} tone="base" />
                    </Link>
                  </InlineStack>
                </BlockStack>
              </InlineStack>
            </BlockStack>
          </Card>
        </BlockStack>
      </Layout>
    </Form>
  );
};

const BillingTab = ({ currentPlan, credits }) => {
  const getPlanDetails = () => {
    const interval =
      currentPlan?.interval === 'EVERY_30_DAYS' ? 'Monthly' : 'Annually';
    const timeUnit =
      currentPlan?.interval === 'EVERY_30_DAYS' ? 'month' : 'year';
    return (
      <>
        {interval} for{' '}
        <Text as="span" fontWeight="bold">
          {currentPlan?.price}
        </Text>
        /{timeUnit}
      </>
    );
  };
  return (
    <BlockStack gap={'400'}>
      <Card sectioned>
        <BlockStack gap="500">
          <BlockStack gap="100">
            <Text as="p" variant="bodyMd" fontWeight="semibold">
              Your plan
            </Text>
            <Text as="p" variant="bodyMd">
              <span>You are currently subscribed to the</span>
              <b> {currentPlan?.name} </b>
              <span>plan.</span>
            </Text>
          </BlockStack>

          <BlockStack gap="100">
            <Text as="p" variant="bodyMd" fontWeight="semibold">
              Billing cycle
            </Text>
            <Text as="p" variant="bodyMd">
              {getPlanDetails()}
            </Text>
          </BlockStack>
          <BlockStack gap="100">
            <Text as="p" variant="bodyMd" fontWeight="semibold">
              Credits
            </Text>
            <Text as="p" variant="bodyMd">
              {credits}
            </Text>
          </BlockStack>
          <Box
            paddingBlock="0"
            borderColor="border"
            borderBlockStartWidth="0165"
          ></Box>
          <InlineStack align="end" blockAlign="end" gap="300">
            {currentPlan?.isPaid && <CancelSubscriptionButton />}
            <Link url={'/billing'}>
              <Button variant="primary">
                {currentPlan?.isPaid ? 'Change plan' : 'Upgrade'}
              </Button>
            </Link>
          </InlineStack>
        </BlockStack>
      </Card>
      <BillingActivity />
    </BlockStack>
  );
};

export default function Settings() {
  const { data: currentPlan, isLoading } = useBillingGet();
  const [current, setCurrent] = useState('application');
  const { data } = useSetting();

  if (isLoading) {
    return <LoadingPage />;
  }

  return (
    <Grid>
      <Grid.Cell columnSpan={{ lg: 4, sm: 6 }}>
        <Card>
          <Box background="bg-surface-secondary">
            <InlineStack gap="200">
              <Avatar
                size="xl"
                initials={data?.user_info.display_name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              />
              <BlockStack>
                <Text as="p" variant="bodyMd" fontWeight="bold">
                  {data?.user_info.display_name}
                </Text>
                <Text as="p" tone="subdued">
                  {data?.user_info.email}
                </Text>
              </BlockStack>
            </InlineStack>
          </Box>
          <Box paddingBlockStart={'400'}>
            <ActionList
              sections={[
                {
                  items: [
                    {
                      active: current === 'application',
                      content: 'General',
                      icon: HomeFilledIcon,
                      onAction: () => setCurrent('application'),
                    },
                    {
                      active: current === 'billing',
                      content: 'Billing',
                      icon: ReceiptDollarIcon,
                      onAction: () => setCurrent('billing'),
                    },
                  ],
                },
              ]}
            />
          </Box>
        </Card>
      </Grid.Cell>
      <Grid.Cell columnSpan={{ lg: 8, sm: 6 }}>
        {current === 'application' ? (
          <GeneralTab data={data} currentPlan={currentPlan} />
        ) : (
          <BillingTab currentPlan={currentPlan} credits={data?.credits} />
        )}
      </Grid.Cell>
    </Grid>
  );
}
