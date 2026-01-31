import {
  Badge,
  BlockStack,
  Box,
  Button,
  ButtonGroup,
  Card,
  InlineStack,
  Text,
} from '@shopify/polaris';
import { Icon } from '@shopify/polaris';
import { CheckCircleIcon } from '@shopify/polaris-icons';

import { useBillingUpgrade } from '../../services/billing';
import { useToast } from '../../providers';
import { DISCOUNT_RESPONSE } from '../../lib/config';

export const PricingCard = ({
  planId,
  name,
  description,
  features,
  isFeatured,
  isAnnual,
  isFree,
  currencySymbol,
  isCurrentPlan,
  isCurrentPlanAnnual,
  annualMonthlyPrice,
  monthlyPrice,
  annualPrice,
  trialDays,
}) => {
  const { selectPlan, isLoading } = useBillingUpgrade();
  const { show } = useToast();

  async function handleSelectPlan() {
    if ((isCurrentPlan && !isCurrentPlanAnnual && !isAnnual) || isFree) {
      return;
    }

    try {
      const data = await selectPlan({
        plan_id: planId,
        is_annual: isAnnual,
        ...(getCoupon() && { coupon: getCoupon() }),
      });

      if (data.confirmationUrl) {
        localStorage.removeItem(DISCOUNT_RESPONSE);
        window.open(data.confirmationUrl, '_top');
      } else {
        show({
          content: 'Failed to upgrade subscription',
          duration: 5000,
        });
      }
    } catch (error) {
      show({ content: error.message, duration: 5000 });
    }
  }

  function getButtonStatus() {
    if (isCurrentPlan && !isCurrentPlanAnnual && isAnnual && !isFree) {
      return 'Switch to Annual';
    }
    if (isCurrentPlan) {
      return 'Current Plan';
    }

    if (!isCurrentPlan && isFree) {
      return 'Downgrade to Free';
    }

    if (trialDays > 0) {
      return `${trialDays} days trials`;
    }
    return 'Upgrade';
  }

  function getCoupon() {
    const data = localStorage.getItem(DISCOUNT_RESPONSE);
    if (data) {
      const coupon = JSON.parse(data).code;
      return coupon;
    }

    return null;
  }

  return (
    <Box
      borderWidth={isFeatured ? '050' : '0'}
      borderColor={isFeatured ? 'input-border' : 'transparent'}
      borderRadius="300"
      position="relative"
      padding={'0'}
    >
      {isFeatured && (
        <div className="sf-feature-banner">
          <Box
            background="bg-fill-brand"
            color="text-brand-on-bg-fill"
            borderRadius="200"
            paddingInlineEnd={'200'}
            paddingInlineStart={'200'}
            paddingBlock={'100'}
          >
            <Text as="p" variant="bodyLg">
              {isFeatured && 'Best Value'}
            </Text>
          </Box>
        </div>
      )}

      <Card>
        <div className="sf-pricing-wrapper">
          <BlockStack gap="400">
            <InlineStack gap="200" align="space-between">
              <Text as="h3" variant="headingLg">
                {name}
              </Text>
              {isAnnual && !isFree ? (
                <Badge tone="success">
                  <Text as="div" fontWeight="semibold">
                    {`${currencySymbol}${annualPrice}/year`}
                  </Text>
                </Badge>
              ) : null}
            </InlineStack>
            <InlineStack blockAlign="center" gap="100" align="start">
              <InlineStack blockAlign="center" gap="100">
                <Text as="p" variant="headingXl" fontWeight="bold">
                  {currencySymbol}
                </Text>
                <Text as="h1" variant="heading3xl" fontWeight="bold">
                  {isAnnual ? annualMonthlyPrice : monthlyPrice}
                </Text>
              </InlineStack>
              <BlockStack>
                {!isFree && (
                  <Text
                    as="p"
                    variant="bodySm"
                    fontWeight="semibold"
                    tone="subdued"
                    textDecorationLine="line-through"
                  >
                    {isAnnual ? `${currencySymbol}${monthlyPrice}` : ''}
                  </Text>
                )}
                <Text as="p" fontWeight="semibold" variant="bodySm">
                  / month
                </Text>
              </BlockStack>
            </InlineStack>

            <BlockStack gap="200">
              {description ? (
                <Text as="p" variant="bodySm">
                  {description}
                </Text>
              ) : null}
            </BlockStack>

            <Box paddingBlockStart="200" paddingBlockEnd="200">
              <ButtonGroup fullWidth>
                <Button
                  size="large"
                  variant={isFeatured ? 'primary' : 'secondary'}
                  onClick={() => handleSelectPlan()}
                  loading={isLoading}
                  fullWidth={true}
                >
                  {getButtonStatus()}
                </Button>
              </ButtonGroup>
            </Box>

            <BlockStack gap="100">
              {features?.map((feature, id) => (
                <InlineStack
                  blockAlign="start"
                  align="start"
                  gap="100"
                  wrap={false}
                  direction="row"
                  key={id}
                >
                  <div>
                    <Icon source={CheckCircleIcon} tone="success" />
                  </div>
                  <Text as="p" variant="bodyMd">
                    {feature}
                  </Text>
                </InlineStack>
              ))}
            </BlockStack>
          </BlockStack>
        </div>
      </Card>
    </Box>
  );
};
