import React from 'react';
import { ComboChart as VizComboChart } from '@shopify/polaris-viz';
import ChartWrapper from './ChartWrapper';

export default function ComboChart({ title, data }) {
  return (
    <ChartWrapper title={title}>
      <VizComboChart data={data} />
    </ChartWrapper>
  );
}
