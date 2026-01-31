import React from 'react';
import { FunnelChart as VizFunnelChart } from '@shopify/polaris-viz';
import ChartWrapper from './ChartWrapper';

export default function FunnelChart({ title, data }) {
  return (
    <ChartWrapper title={title}>
      <VizFunnelChart data={data} />
    </ChartWrapper>
  );
}
