import React from 'react';
import { SimpleBarChart as VizSimpleBarChart } from '@shopify/polaris-viz';
import ChartWrapper from './ChartWrapper';

export default function SimpleBarChart({
  title,
  labels = [],
  groups = [],
  data = [],
}) {
  function buildSeries(items, labels) {
    return labels.map((name, index) => {
      const data = groups.map((groupName, groupIndex) => {
        const item = items[groupIndex];
        const array = Array.isArray(item) ? item : [item];

        if (array[index] == null) {
          return false;
        }

        return {
          key: groupName,
          value: array[index],
        };
      });

      return {
        name,
        data: data.filter(Boolean),
        metadata: {
          trends: {
            0: {
              value: '10%',
            },
          },
        },
      };
    });
  }

  const seriesData = buildSeries(data, labels);

  return (
    <ChartWrapper title={title}>
      <VizSimpleBarChart data={seriesData} />
    </ChartWrapper>
  );
}
