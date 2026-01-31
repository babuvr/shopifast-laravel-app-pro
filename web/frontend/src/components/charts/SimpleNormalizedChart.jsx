import React from 'react';
import { SimpleNormalizedChart as VizSimpleNormalizedChart } from '@shopify/polaris-viz';
import ChartWrapper from './ChartWrapper';

export default function SimpleNormalizedChart({ title, data }) {
  return (
    <ChartWrapper title={title}>
      <VizSimpleNormalizedChart data={data} />
    </ChartWrapper>
  );
}
