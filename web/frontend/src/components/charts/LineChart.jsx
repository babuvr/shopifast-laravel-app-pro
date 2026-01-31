import React from 'react';
import { LineChart as VizLineChart } from '@shopify/polaris-viz';
import ChartWrapper from './ChartWrapper';

export default function LineChart({ title, data }) {
  return (
    <ChartWrapper title={title}>
      <VizLineChart data={data} />
    </ChartWrapper>
  );
}
