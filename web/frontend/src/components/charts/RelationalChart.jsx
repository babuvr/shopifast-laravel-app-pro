import React from 'react';
import { LineChartRelational } from '@shopify/polaris-viz';
import ChartWrapper from './ChartWrapper';
import { LIGHT_THEME } from '@shopify/polaris-viz-core';

export default function RelationalChart({ title, data }) {
  return (
    <ChartWrapper title={title}>
      <LineChartRelational data={data} />
    </ChartWrapper>
  );
}
