import React from 'react';
import { LineChartPredictive } from '@shopify/polaris-viz';
import ChartWrapper from './ChartWrapper';

export default function LinePredictiveChart({ title, data = [] }) {
  return (
    <ChartWrapper title={title}>
      <LineChartPredictive data={data} />
    </ChartWrapper>
  );
}
