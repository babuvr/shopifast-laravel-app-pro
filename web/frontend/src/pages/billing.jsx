import { Frame, Page } from '@shopify/polaris';
import Plans from '../components/app/Plans';

export default function BillingPage() {
  return (
    <Frame>
      <Page fullWidth title="Billing">
        <Plans />
      </Page>
    </Frame>
  );
}
