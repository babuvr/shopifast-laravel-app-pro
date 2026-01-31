import React from 'react';
import { BarChart as VizBarChart } from '@shopify/polaris-viz';
import ChartWrapper from './ChartWrapper';

export default function BarChart({ title, data }) {
  const defaultProps = {
    data,
    xAxisOptions: {},
    skipLinkText: 'Skip Chart Content',
  };

  return (
    <ChartWrapper title={title}>
      <VizBarChart {...defaultProps} showLegend />
    </ChartWrapper>
  );
}
