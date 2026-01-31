import React from 'react';
import { DonutChart } from '@shopify/polaris-viz';
import ChartWrapper from './ChartWrapper';

export default function DonutChat({ title, data }) {
  return (
    <ChartWrapper title={title}>
      <DonutChart data={data} showLegend />
    </ChartWrapper>
  );
}
