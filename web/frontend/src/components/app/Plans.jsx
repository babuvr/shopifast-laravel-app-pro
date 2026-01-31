import React, { useState } from 'react';
import {
  Box,
  Button,
  InlineGrid,
  InlineStack,
  Page,
  Text,
  Grid,
} from '@shopify/polaris';
import { PricingCard } from '../app/PricingCard';
import { PromoModal } from '../app/PromoModal';
import { useBillingGet, useGetPlans } from '../../services/billing';
import { FAQs } from './FAQs';
import { faqsData } from '../../lib/data';
import { LoadingPage } from '../../components/loading/loading-page';

const PlansTab = () => {
  const { data: currentPlan } = useBillingGet();
  const { data: plans, isLoading } = useGetPlans();
  const [isAnnual, setIsAnnual] = useState(false);

  function isCurrentPlan(id) {
    return currentPlan?.planId === id;
  }
  function isCurrentPlanAnnual(id) {
    return currentPlan?.interval === 'ANNUAL' && currentPlan?.id === id;
  }

  if (isLoading) {
    return <LoadingPage />;
  }

  return (
    <Page>
      <InlineStack align="center">
        <InlineGrid gap="400" columns={1} alignItems="center">
          <Text variant="heading3xl" as="h1">
            Choose the plan that's right for you.
          </Text>
          <Text variant="headingMd" as="h2" alignment="center">
            Start your 14-day free trial today.
          </Text>
        </InlineGrid>
      </InlineStack>
      <Box padding="400"></Box>
      <InlineStack align="center" blockAlign="center" gap="400">
        <Box background="bg-fill-disabled" padding={'100'} borderRadius="200">
          <InlineStack gap="100">
            <Button
              onClick={() => setIsAnnual(false)}
              size="large"
              variant={isAnnual ? 'tertiary' : 'secondary'}
            >
              <Box as="div" padding="050">
                Pay Monthly
              </Box>
            </Button>
            <Button
              borderRadius="200"
              onClick={() => setIsAnnual(true)}
              size="large"
              variant={isAnnual ? 'secondary' : 'tertiary'}
            >
              <Box padding="050">
                <InlineStack align="center" gap="100">
                  <Text as="span">Pay Annual</Text>
                  <Text as="span" tone="success">
                    (Save 20%)
                  </Text>
                </InlineStack>
              </Box>
            </Button>
          </InlineStack>
        </Box>
        <PromoModal plans={plans} />
      </InlineStack>
      <Box padding="400"></Box>
      <Grid columns={{ xs: 1, sm: 1, md: 3, lg: 3, xl: 3 }} gap={{ xs: '400' }}>
        {plans &&
          plans.map((plan, index) => (
            <Grid.Cell key={index}>
              <PricingCard
                key={index}
                planId={plan.id}
                name={plan.name}
                description={plan.description}
                features={plan.features}
                pricing={plan.pricing}
                isFeatured={plan.is_featured}
                currencySymbol={plan.currency_symbol}
                isAnnual={isAnnual}
                isFree={plan.is_free}
                isCurrentPlan={isCurrentPlan(plan.id)}
                isCurrentPlanAnnual={isCurrentPlanAnnual(plan.id)}
                buttonText={plan.buttonText}
                annualMonthlyPrice={plan.annual_monthly_price}
                monthlyPrice={plan.monthly_price}
                annualPrice={plan.annual_price}
                trialDays={plan.trial_days}
              />
            </Grid.Cell>
          ))}
      </Grid>
      <Box padding="400"></Box>
      <FAQs faqs={faqsData} />
    </Page>
  );
};

export default PlansTab;
