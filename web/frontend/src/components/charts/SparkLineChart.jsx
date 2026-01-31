import React from 'react';
import { SparkLineChart as VizSparkLineChart } from '@shopify/polaris-viz';
import ChartWrapper from './ChartWrapper';

export default function SparkLineChart({ title, data }) {
  return (
    <ChartWrapper title={title}>
      <VizSparkLineChart data={data} />
    </ChartWrapper>
  );
}
