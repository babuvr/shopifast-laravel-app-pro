import React from 'react';
import { BlockStack, Frame, InlineGrid, Page } from '@shopify/polaris';
import BarChart from '../components/charts/BarChart';
import DonutChat from '../components/charts/DonutChat';
import ComboChart from '../components/charts/ComboChart';
import FunnelChart from '../components/charts/FunnelChart';
import LineChart from '../components/charts/LineChart';
import LinePredictiveChart from '../components/charts/LinePredictiveChart';
import RelationalChart from '../components/charts/RelationalChart';
import SimpleBarChart from '../components/charts/SimpleBarChart';
import SimpleNormalizedChart from '../components/charts/SimpleNormalizedChart';
import StackedAreaChart from '../components/charts/StackedAreaChart';
import SparkLineChart from '../components/charts/SparkLineChart';
import SparkBarChart from '../components/charts/SparkBarChart';
import { LIGHT_THEME } from '@shopify/polaris-viz-core';

const BAR_CHART_DEMO_DATA = [
  {
    name: 'Breakfast',
    data: [
      { key: 'Monday', value: 3 },
      { key: 'Tuesday', value: -7 },
      { key: 'Wednesday', value: -7 },
      { key: 'Thursday', value: -8 },
      { key: 'Friday', value: 45 },
      { key: 'Saturday', value: 0 },
      { key: 'Sunday', value: 0.1 },
    ],
  },
  {
    name: 'Lunch',
    data: [
      { key: 'Monday', value: 4 },
      { key: 'Tuesday', value: 0 },
      { key: 'Wednesday', value: -10 },
      { key: 'Thursday', value: 15 },
      { key: 'Friday', value: 8 },
      { key: 'Saturday', value: 45 },
      { key: 'Sunday', value: 0.1 },
    ],
  },
  {
    name: 'Dinner',
    data: [
      { key: 'Monday', value: 7 },
      { key: 'Tuesday', value: 0 },
      { key: 'Wednesday', value: -15 },
      { key: 'Thursday', value: -12 },
      { key: 'Friday', value: 45 },
      { key: 'Saturday', value: 5 },
      { key: 'Sunday', value: 0.1 },
    ],
  },
];

const DONUT_CHART_DEMO_DATA = [
  {
    name: 'Shopify Payments',
    data: [{ key: 'april - march', value: 50000 }],
  },
  {
    name: 'Paypal',
    data: [{ key: 'april - march', value: 25000 }],
  },
  {
    name: 'Other',
    data: [{ key: 'april - march', value: 10000 }],
  },
  {
    name: 'Amazon Pay',
    data: [{ key: 'april - march', value: 4000 }],
  },
];

const COMBO_CHART_DEMO_DATA = [
  {
    shape: 'Bar',
    name: 'Total Sales',
    series: [
      {
        name: 'POS',
        data: [
          { value: 3, key: '2020-07-07T12:00:00' },
          { value: -7, key: '2020-07-08T12:00:00' },
          { value: -7, key: '2020-07-09T12:00:00' },
          { value: -8, key: '2020-07-10T12:00:00' },
          { value: 50, key: '2020-07-11T12:00:00' },
        ],
      },
      {
        name: 'Online',
        data: [
          { value: 4, key: '2020-07-07T12:00:00' },
          { value: 0, key: '2020-07-08T12:00:00' },
          { value: -10, key: '2020-07-09T12:00:00' },
          { value: 15, key: '2020-07-10T12:00:00' },
          { value: 8, key: '2020-07-11T12:00:00' },
        ],
        color: 'lime',
      },
      {
        name: 'Mobile',
        data: [
          { value: 7, key: '2020-07-07T12:00:00' },
          { value: 0, key: '2020-07-08T12:00:00' },
          { value: -15, key: '2020-07-09T12:00:00' },
          { value: 8, key: '2020-07-10T12:00:00' },
          { value: 50, key: '2020-07-11T12:00:00' },
        ],
      },
    ],
  },
  {
    shape: 'Line',
    name: 'Total Sessions',
    series: [
      {
        name: 'Sessions from Google ads',
        data: [
          { value: 333, key: '2020-07-07T12:00:00' },
          { value: 797, key: '2020-07-08T12:00:00' },
          { value: 234, key: '2020-07-09T12:00:00' },
          { value: 534, key: '2020-07-10T12:00:00' },
          { value: 132, key: '2020-07-11T12:00:00' },
        ],
      },
      {
        name: 'Sessions from Facebooks ads',
        data: [
          { value: 709, key: '2020-07-07T12:00:00' },
          { value: 238, key: '2020-07-08T12:00:00' },
          { value: 190, key: '2020-07-09T12:00:00' },
          { value: 90, key: '2020-07-10T12:00:00' },
          { value: 399, key: '2020-07-11T12:00:00' },
        ],
        isComparison: true,
      },
    ],
  },
];

const FUNNEL_CHART_DEMO_DATA = [
  {
    data: [
      {
        value: 126,
        key: 'Opens',
      },
      {
        value: 48,
        key: 'Visitors',
      },
      {
        value: 12,
        key: 'Added to carts',
      },
      {
        value: 0,
        key: 'Orders',
      },
    ],
    name: 'Conversion',
  },
];

const LINE_CHART_DEMO_DATA = [
  {
    name: 'Apr 1 – Apr 14, 2020',
    data: [
      { value: 333, key: '2020-04-01T12:00:00' },
      { value: 797, key: '2020-04-02T12:00:00' },
      { value: 234, key: '2020-04-03T12:00:00' },
      { value: 534, key: '2020-04-04T12:00:00' },
      { value: 132, key: '2020-04-05T12:00:00' },
      { value: 159, key: '2020-04-06T12:00:00' },
      { value: 239, key: '2020-04-07T12:00:00' },
      { value: 708, key: '2020-04-08T12:00:00' },
      { value: 234, key: '2020-04-09T12:00:00' },
      { value: 645, key: '2020-04-10T12:00:00' },
      { value: 543, key: '2020-04-11T12:00:00' },
      { value: 89, key: '2020-04-12T12:00:00' },
      { value: 849, key: '2020-04-13T12:00:00' },
      { value: 129, key: '2020-04-14T12:00:00' },
    ],
  },
  {
    name: 'Previous month',
    data: [
      { value: 709, key: '2020-03-02T12:00:00' },
      { value: 238, key: '2020-03-01T12:00:00' },
      { value: 190, key: '2020-03-03T12:00:00' },
      { value: 90, key: '2020-03-04T12:00:00' },
      { value: 237, key: '2020-03-05T12:00:00' },
      { value: 580, key: '2020-03-07T12:00:00' },
      { value: 172, key: '2020-03-06T12:00:00' },
      { value: 12, key: '2020-03-08T12:00:00' },
      { value: 390, key: '2020-03-09T12:00:00' },
      { value: 43, key: '2020-03-10T12:00:00' },
      { value: 710, key: '2020-03-11T12:00:00' },
      { value: 791, key: '2020-03-12T12:00:00' },
      { value: 623, key: '2020-03-13T12:00:00' },
      { value: 21, key: '2020-03-14T12:00:00' },
    ],
    color: 'red',
    isComparison: true,
  },
];

const LINE_PREDICTIVE_CHART_DEMO_DATA = [
  {
    name: 'One',
    data: [
      { value: 88, key: '2020-03-01T12:00:00' },
      { value: 559, key: '2020-03-02T12:00:00' },
      { value: 40, key: '2020-03-03T12:00:00' },
      { value: 0, key: '2020-03-04T12:00:00' },
      { value: 87, key: '2020-03-05T12:00:00' },
      { value: 22, key: '2020-03-06T12:00:00' },
      { value: null, key: '2020-03-07T12:00:00' },
      { value: null, key: '2020-03-08T12:00:00' },
      { value: null, key: '2020-03-09T12:00:00' },
      { value: null, key: '2020-03-10T12:00:00' },
      { value: null, key: '2020-03-11T12:00:00' },
      { value: null, key: '2020-03-12T12:00:00' },
    ],
    styleOverride: {
      line: {
        hasArea: false,
      },
    },
  },
  {
    name: 'Predictive',
    data: [
      { value: null, key: '2020-03-01T12:00:00' },
      { value: null, key: '2020-03-02T12:00:00' },
      { value: null, key: '2020-03-03T12:00:00' },
      { value: null, key: '2020-03-04T12:00:00' },
      { value: null, key: '2020-03-05T12:00:00' },
      { value: 22, key: '2020-03-06T12:00:00' },
      { value: 430, key: '2020-03-07T12:00:00' },
      { value: 0, key: '2020-03-08T12:00:00' },
      { value: 240, key: '2020-03-09T12:00:00' },
      { value: 0, key: '2020-03-10T12:00:00' },
      { value: 540, key: '2020-03-11T12:00:00' },
      { value: 641, key: '2020-03-12T12:00:00' },
    ],
    metadata: {
      relatedIndex: 0,
      isPredictive: true,
      startKey: '2020-03-06T12:00:00',
    },
    styleOverride: {
      line: {
        strokeDasharray: '1 10 1',
        hasArea: false,
      },
    },
  },
  {
    name: 'Two',
    data: [
      { value: 23, key: '2020-03-01T12:00:00' },
      { value: 12, key: '2020-03-02T12:00:00' },
      { value: 234, key: '2020-03-03T12:00:00' },
      { value: 29, key: '2020-03-04T12:00:00' },
      { value: null, key: '2020-03-05T12:00:00' },
      { value: null, key: '2020-03-06T12:00:00' },
      { value: null, key: '2020-03-07T12:00:00' },
      { value: null, key: '2020-03-08T12:00:00' },
      { value: null, key: '2020-03-09T12:00:00' },
      { value: null, key: '2020-03-10T12:00:00' },
      { value: null, key: '2020-03-11T12:00:00' },
      { value: null, key: '2020-03-12T12:00:00' },
    ],
    styleOverride: {
      line: {
        hasArea: false,
      },
    },
  },
  {
    name: 'Two Predictive',
    data: [
      { value: null, key: '2020-03-01T12:00:00' },
      { value: null, key: '2020-03-02T12:00:00' },
      { value: null, key: '2020-03-03T12:00:00' },
      { value: 29, key: '2020-03-04T12:00:00' },
      { value: 23, key: '2020-03-05T12:00:00' },
      { value: 57, key: '2020-03-06T12:00:00' },
      { value: 43, key: '2020-03-07T12:00:00' },
      { value: 12, key: '2020-03-08T12:00:00' },
      { value: 23, key: '2020-03-09T12:00:00' },
      { value: 152, key: '2020-03-10T12:00:00' },
      { value: 300, key: '2020-03-11T12:00:00' },
      { value: 500, key: '2020-03-12T12:00:00' },
    ],
    metadata: {
      relatedIndex: 2,
      isPredictive: true,
      startKey: '2020-03-04T12:00:00',
    },
    styleOverride: {
      line: {
        strokeDasharray: '1 10 1',
        hasArea: false,
      },
    },
  },
  {
    name: 'Comparison',
    data: [
      { value: 458, key: '2020-03-01T12:00:00' },
      { value: 311, key: '2020-03-02T12:00:00' },
      { value: 245, key: '2020-03-03T12:00:00' },
      { value: 74, key: '2020-03-04T12:00:00' },
      { value: 228, key: '2020-03-05T12:00:00' },
      { value: 497, key: '2020-03-06T12:00:00' },
      { value: 46, key: '2020-03-07T12:00:00' },
      { value: 165, key: '2020-03-08T12:00:00' },
      { value: 200, key: '2020-03-09T12:00:00' },
      { value: 483, key: '2020-03-10T12:00:00' },
      { value: 255, key: '2020-03-11T12:00:00' },
      { value: 395, key: '2020-03-12T12:00:00' },
    ],
    isComparison: true,
    styleOverride: {
      line: {
        hasArea: false,
      },
    },
  },
];

const RELATIONAL_CHART_DEMO_DATA = [
  {
    name: 'Average',
    data: [
      { value: 333, key: '2020-03-01T12:00:00' },
      { value: 797, key: '2020-03-02T12:00:00' },
      { value: 234, key: '2020-03-03T12:00:00' },
      { value: 534, key: '2020-03-04T12:00:00' },
      { value: 132, key: '2020-03-05T12:00:00' },
      { value: 159, key: '2020-03-06T12:00:00' },
      { value: 239, key: '2020-03-07T12:00:00' },
      { value: 708, key: '2020-03-08T12:00:00' },
      { value: 234, key: '2020-03-09T12:00:00' },
      { value: 645, key: '2020-03-10T12:00:00' },
      { value: 543, key: '2020-03-11T12:00:00' },
      { value: 89, key: '2020-03-12T12:00:00' },
      { value: 849, key: '2020-03-13T12:00:00' },
      { value: 129, key: '2020-03-14T12:00:00' },
    ],
    color: LIGHT_THEME.seriesColors.upToEight[0],
  },
  {
    name: '75th Percentile',
    data: [
      { value: 388, key: '2020-03-01T12:00:00' },
      { value: 859, key: '2020-03-02T12:00:00' },
      { value: 340, key: '2020-03-03T12:00:00' },
      { value: 240, key: '2020-03-04T12:00:00' },
      { value: 387, key: '2020-03-05T12:00:00' },
      { value: 122, key: '2020-03-06T12:00:00' },
      { value: 760, key: '2020-03-07T12:00:00' },
      { value: 162, key: '2020-03-08T12:00:00' },
      { value: 540, key: '2020-03-09T12:00:00' },
      { value: 193, key: '2020-03-10T12:00:00' },
      { value: 860, key: '2020-03-11T12:00:00' },
      { value: 941, key: '2020-03-12T12:00:00' },
      { value: 773, key: '2020-03-13T12:00:00' },
      { value: 171, key: '2020-03-14T12:00:00' },
    ],
    color: 'rgba(218, 182, 242, 1)',
    metadata: {
      relatedIndex: 2,
      areaColor: 'rgba(218, 182, 242, 0.2)',
      legendLabel: '75th - 25th percentile',
    },
    styleOverride: {
      tooltip: {
        shape: 'Bar',
      },
    },
  },
  {
    name: 'Median',
    data: [
      { value: 238, key: '2020-03-01T12:00:00' },
      { value: 759, key: '2020-03-02T12:00:00' },
      { value: 190, key: '2020-03-03T12:00:00' },
      { value: 90, key: '2020-03-04T12:00:00' },
      { value: 237, key: '2020-03-05T12:00:00' },
      { value: 172, key: '2020-03-06T12:00:00' },
      { value: 580, key: '2020-03-07T12:00:00' },
      { value: 12, key: '2020-03-08T12:00:00' },
      { value: 390, key: '2020-03-09T12:00:00' },
      { value: 43, key: '2020-03-10T12:00:00' },
      { value: 710, key: '2020-03-11T12:00:00' },
      { value: 791, key: '2020-03-12T12:00:00' },
      { value: 623, key: '2020-03-13T12:00:00' },
      { value: 21, key: '2020-03-14T12:00:00' },
    ],
    color: LIGHT_THEME.seriesColors.upToEight[5],
    styleOverride: {
      line: {
        hasArea: false,
        strokeDasharray: '3 6',
      },
    },
  },
  {
    name: '25th percentile',
    data: [
      { value: 88, key: '2020-03-01T12:00:00' },
      { value: 559, key: '2020-03-02T12:00:00' },
      { value: 40, key: '2020-03-03T12:00:00' },
      { value: 0, key: '2020-03-04T12:00:00' },
      { value: 87, key: '2020-03-05T12:00:00' },
      { value: 22, key: '2020-03-06T12:00:00' },
      { value: 430, key: '2020-03-07T12:00:00' },
      { value: 0, key: '2020-03-08T12:00:00' },
      { value: 240, key: '2020-03-09T12:00:00' },
      { value: 0, key: '2020-03-10T12:00:00' },
      { value: 540, key: '2020-03-11T12:00:00' },
      { value: 641, key: '2020-03-12T12:00:00' },
      { value: 473, key: '2020-03-13T12:00:00' },
      { value: 0, key: '2020-03-14T12:00:00' },
    ],
    color: 'rgba(218, 182, 242, 1)',
    metadata: {
      relatedIndex: 2,
      areaColor: 'rgba(218, 182, 242, 0.2)',
      legendLabel: '75th - 25th percentile',
    },
    styleOverride: {
      tooltip: {
        shape: 'Bar',
      },
    },
  },
];

const SIMPLE_BAR_CHART_LABELS = ['BCFM 2019', 'BCFM 2020', 'BCFM 2021'];

const SIMPLE_BAR_CHART_GROUPS = [
  'Womens Leggings',
  'Mens Bottoms',
  'Mens Shorts',
  'Socks',
  'Hats',
  'Ties',
];

const SIMPLE_BAR_CHART_DEMO_DATA = [[3], [0], [4], [8], [48], [1]];

const SIMPLE_NORMALIZED_CHART_DEMO_DATA = [
  {
    name: 'This is an extremely long label that gets truncated at the fith row and shows some dots',
    data: [
      {
        key: 'April 2022',
        value: 200,
      },
    ],
  },
  {
    name: 'Facebook',
    data: [
      {
        key: 'April 2022',
        value: 100,
      },
    ],
  },
  {
    name: 'This is an extremely long label which does not get truncated here',
    data: [
      {
        key: 'April 2022',
        value: 100,
      },
    ],
  },
  {
    name: 'Google',
    data: [
      {
        key: 'April 2022',
        value: 20,
      },
    ],
  },
];

const SPARK_BAR_CHART_DEMO_DATA = [
  {
    data: [
      { key: 0, value: 100 },
      { key: 1, value: 200 },
      { key: 2, value: 300 },
      { key: 3, value: 400 },
      { key: 4, value: 400 },
      { key: 5, value: 100 },
      { key: 6, value: 2000 },
      { key: 7, value: 800 },
      { key: 8, value: 900 },
      { key: 9, value: 200 },
      { key: 10, value: 400 },
    ],
  },
];

const SPARK_LINE_CHART_DEMO_DATA = [
  {
    data: [
      { key: 0, value: 100 },
      { key: 1, value: 200 },
      { key: 2, value: 300 },
      { key: 3, value: 400 },
      { key: 4, value: 400 },
      { key: 5, value: 1000 },
      { key: 6, value: 200 },
      { key: 7, value: 800 },
      { key: 8, value: 900 },
      { key: 9, value: 200 },
      { key: 10, value: 400 },
    ],
  },
  {
    isComparison: true,
    data: [
      { key: 0, value: 200 },
      { key: 1, value: 200 },
      { key: 2, value: 200 },
      { key: 3, value: 200 },
      { key: 4, value: 200 },
      { key: 5, value: 200 },
      { key: 6, value: 200 },
      { key: 7, value: 200 },
      { key: 8, value: 200 },
      { key: 9, value: 200 },
      { key: 10, value: 200 },
    ],
  },
];

const STACKED_AREA_CHART_DEMO_DATA = [
  {
    name: 'First-time',
    data: [
      { key: 'January', value: 4237 },
      { key: 'February', value: 5024 },
      { key: 'March', value: 5730 },
      { key: 'April', value: 5587 },
      { key: 'May', value: 5303 },
      { key: 'June', value: 5634 },
      { key: 'July', value: 3238 },
    ],
  },
  {
    name: 'Returning',
    data: [
      { key: 'January', value: 5663 },
      { key: 'February', value: 7349 },
      { key: 'March', value: 9795 },
      { key: 'April', value: 7396 },
      { key: 'May', value: 22000 },
      { key: 'June', value: 12484 },
      { key: 'July', value: 4878 },
    ],
  },
];

export default function Charts() {
  return (
    <Frame>
      <Page
        backAction={{ content: 'Insights', url: '/' }}
        title="Charts"
        fullWidth
      >
        <BlockStack gap="200">
          <InlineGrid
            columns={{
              xs: 1,
              sm: 1,
              md: 3,
            }}
            gap="200"
          >
            <BarChart title={'Bar Chart'} data={BAR_CHART_DEMO_DATA} />
            <DonutChat title={'Donut Chat'} data={DONUT_CHART_DEMO_DATA} />
            <ComboChart title={'Combo Chart'} data={COMBO_CHART_DEMO_DATA} />
          </InlineGrid>
          <InlineGrid
            columns={{
              xs: 1,
              sm: 1,
              md: 3,
            }}
            gap="200"
          >
            <FunnelChart title={'Funnel Chart'} data={FUNNEL_CHART_DEMO_DATA} />
            <LineChart title={'Line Chart'} data={LINE_CHART_DEMO_DATA} />
            <LinePredictiveChart
              title={'Line Predictive Chart'}
              data={LINE_PREDICTIVE_CHART_DEMO_DATA}
            />
          </InlineGrid>
          <InlineGrid
            columns={{
              xs: 1,
              sm: 1,
              md: 3,
            }}
            gap="200"
          >
            <RelationalChart
              title={'Relational Chart'}
              data={RELATIONAL_CHART_DEMO_DATA}
            />
            <SimpleBarChart
              title={'Simple Bar Chart'}
              labels={SIMPLE_BAR_CHART_LABELS}
              groups={SIMPLE_BAR_CHART_GROUPS}
              data={SIMPLE_BAR_CHART_DEMO_DATA}
            />
            <SimpleNormalizedChart
              title={'Simple Normalized Chart'}
              data={SIMPLE_NORMALIZED_CHART_DEMO_DATA}
            />
          </InlineGrid>

          <InlineGrid
            columns={{
              xs: 1,
              sm: 1,
              md: 3,
            }}
            gap="200"
          >
            <SparkBarChart
              title={'Spark Bar Chart'}
              data={SPARK_BAR_CHART_DEMO_DATA}
            />
            <SparkLineChart
              title={'Spark Line Chart'}
              data={SPARK_LINE_CHART_DEMO_DATA}
            />
            <StackedAreaChart
              title={'Stacked Area Chart'}
              data={STACKED_AREA_CHART_DEMO_DATA}
            />
          </InlineGrid>
        </BlockStack>
      </Page>
    </Frame>
  );
}
