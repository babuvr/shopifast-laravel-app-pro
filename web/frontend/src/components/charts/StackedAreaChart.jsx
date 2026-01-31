import React from 'react';
import { StackedAreaChart as VizStackedAreaChart } from '@shopify/polaris-viz';
import ChartWrapper from './ChartWrapper';

export default function StackedAreaChart({ title, data }) {
  return (
    <ChartWrapper title={title}>
      <VizStackedAreaChart data={data} />
    </ChartWrapper>
  );
}
