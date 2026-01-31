import { Card, EmptyState, Page } from '@shopify/polaris';
import { notFoundImage } from '../assets';

export default function NotFound() {
  return (
    <Page>
      <Card>
        <EmptyState heading={'Page not found'} image={notFoundImage}>
          <p>Check the URL and try again.</p>
        </EmptyState>
      </Card>
    </Page>
  );
}
