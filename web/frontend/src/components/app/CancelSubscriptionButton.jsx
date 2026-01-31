import { Button } from '@shopify/polaris';
import { useState } from 'react';
import { useToast } from '../../providers';
import { useFetch } from '../../hooks/useFetch';
import { Modal } from '../modal';
import { useAppBridge } from '@shopify/app-bridge-react';

export const CancelSubscriptionButton = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { show } = useToast();
  const { post } = useFetch();
  const app = useAppBridge();

  async function downgrade() {
    setIsLoading(true);
    try {
      const data = await post({ url: '/billing/downgrade' });

      if (!data.error) {
        setIsLoading(false);
        setIsModalOpen(false);
        show({ content: 'Subscription cancelled', error: false });
        const shopName = app.config.shop?.split('.')[0] || '';
        if (shopName) {
          window.top.location.href = `https://admin.shopify.com/store/${shopName}/apps/shopifast`;
        } else {
          window.top.location.href = `https://admin.shopify.com`;
        }
      }
    } catch (error) {
      setIsLoading(false);
      setIsModalOpen(false);
      show({ content: 'Error', error: true });
    }
  }

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Button
        variant="primary"
        tone="critical"
        onClick={handleOpenModal}
        loading={isLoading}
      >
        Cancel Subscription
      </Button>
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Cancel Subscription"
        secondaryActions={[
          {
            content: 'Cancel',
            onAction: handleCloseModal,
          },
        ]}
        destructiveAction={{
          content: 'Cancel Subscription',
          onAction: downgrade,
          loading: isLoading,
        }}
      >
        <p>
          Are you sure you want to cancel your subscription? You will lose
          access to all premium features.
        </p>
      </Modal>
    </>
  );
};
