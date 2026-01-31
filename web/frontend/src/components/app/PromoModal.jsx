import React, { useEffect, useState, useCallback } from 'react';
import {
  BlockStack,
  Box,
  Button,
  InlineStack,
  Modal,
  Text,
  Select,
  TextField,
  InlineError,
  Icon,
} from '@shopify/polaris';
import { useToast } from '../../providers';
import { promoCode } from '../../assets';
import { ProductFilledIcon, XIcon } from '@shopify/polaris-icons';
import { useCouponVerify } from '../../services/billing';
import { DISCOUNT_RESPONSE } from '../../lib/config';

export function PromoModal({ plans }) {
  const [active, setActive] = useState(false);
  const [code, setCode] = useState('DISCOUNT10');
  const [plan, setPlan] = useState(plans[0].id);
  const [error, setError] = useState('');
  const { show } = useToast();

  const handleChange = useCallback(() => setActive(!active), [active]);

  const [badgeText, setBadgeText] = useState('');
  const [isValid, setIsValid] = useState(false);

  const { verify, isLoading } = useCouponVerify();

  const handleSubmit = async () => {
    if (!code || !plan) {
      setError('Please select a plan and enter a promo code.');
      return;
    }
    try {
      const data = await verify({ code, plan });
      setIsValid(true);
      setBadgeText(data.message);
      storeCoupon(data);
      handleChange();
      show({ content: 'Promo code applied successfully!', duration: 5000 });
    } catch (error) {
      setError(error.message || 'An unexpected error occurred.');
    }
  };

  const storeCoupon = (data) => {
    localStorage.setItem(DISCOUNT_RESPONSE, JSON.stringify(data));
  };

  useEffect(() => {
    const data = localStorage.getItem(DISCOUNT_RESPONSE);
    if (data) {
      setBadgeText(JSON.parse(data).message);
      setIsValid(true);
    }
  }, []);

  const removeCoupon = () => {
    localStorage.removeItem(DISCOUNT_RESPONSE);
    setIsValid(false);
  };

  const activator = (
    <div>
      {isValid ? (
        <Box padding="200" background="bg-fill-info" borderRadius="150">
          <InlineStack gap="100" align="center">
            <Icon source={ProductFilledIcon} />
            <Text as="p" variant="bodyLg" fontWeight="bold">
              {badgeText}
            </Text>
            <Button
              variant="plain"
              size="large"
              icon={XIcon}
              onClick={removeCoupon}
            />
          </InlineStack>
        </Box>
      ) : (
        <div onClick={handleChange} style={{ cursor: 'pointer' }}>
          <Text as="p" variant="bodyLg" tone="success" fontWeight="bold">
            Have a promo code?
          </Text>
        </div>
      )}
    </div>
  );

  const options = plans
    .filter((plan) => !plan.is_free)
    .map((plan) => ({
      label: `${plan.name} ($${plan.monthly_price}/month)`,
      value: plan.id,
    }));

  return (
    <Modal
      activator={activator}
      open={active}
      onClose={handleChange}
      title="Use a promo code"
      primaryAction={{
        content: 'Apply code',
        onAction: handleSubmit,
        loading: isLoading,
      }}
      secondaryActions={[{ content: 'Cancel', onAction: handleChange }]}
    >
      <Modal.Section>
        <InlineStack gap="400" align="center" wrap={false}>
          <Box padding="100">
            <BlockStack gap="200">
              <Text as="p" variant="headingMd">
                Please select a plan and enter your promo code below.
              </Text>
              <Text as="p" variant="bodySm" tone="subdued">
                Promo codes are case-sensitive.
              </Text>
              <Select
                label="Choose plan"
                options={options}
                value={plan}
                onChange={setPlan}
              />
              <TextField
                label="Promo code"
                autoComplete="off"
                value={code}
                onChange={setCode}
                error={!!error}
              />
              {error && <InlineError message={error} fieldID="code" />}
            </BlockStack>
          </Box>
          <Box padding="200">
            <img src={promoCode} alt="Promo code" />
          </Box>
        </InlineStack>
      </Modal.Section>
    </Modal>
  );
}
