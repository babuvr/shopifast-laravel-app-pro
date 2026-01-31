import { Frame, Page } from '@shopify/polaris';
import Settings from '../components/app/Settings';

export default function SettingsPage() {
  return (
    <Frame>
      <Page title="Settings">
        <Settings />
      </Page>
    </Frame>
  );
}
