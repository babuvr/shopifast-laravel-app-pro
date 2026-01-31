import React from 'react';
import { SparkBarChart as VizSparkBarChart } from '@shopify/polaris-viz';
import ChartWrapper from './ChartWrapper';

export default function SparkBarChart({ title, data }) {
  return (
    <ChartWrapper title={title}>
      <VizSparkBarChart data={data} />
    </ChartWrapper>
  );
}
