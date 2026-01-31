import {
  Card,
  DataTable,
  Box,
  EmptyState,
  Text,
  Spinner,
  InlineStack,
  Button,
} from '@shopify/polaris';
import React, { useState, useCallback, useEffect } from 'react';
import { billingActivity } from '../../services/user-activity';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { RefreshIcon } from '@shopify/polaris-icons';
dayjs.extend(relativeTime);

export function BillingActivity() {
  const { data, isLoading, refetch } = billingActivity();
  const [sortedRows, setSortedRows] = useState(null);

  useEffect(() => {
    if (data) {
      const initialRows = data.map((activity) => [
        activity.title,
        dayjs(activity.created_at).fromNow(),
      ]);
      setSortedRows(initialRows);
    }
  }, [data]);

  const rows = sortedRows || [];

  function sortDate(rows, index, direction) {
    return [...rows].sort((rowA, rowB) => {
      const dateA = new Date(rowA[index]);
      const dateB = new Date(rowB[index]);
      return direction === 'descending' ? dateB - dateA : dateA - dateB;
    });
  }

  const handleSort = useCallback(
    (index, direction) => setSortedRows(sortDate(rows, index, direction)),
    [rows]
  );

  return (
    <Card sectioned>
      <InlineStack gap="200" align="space-between">
        <Text as="p" variant="headingMd">
          Latest Activity
        </Text>
        <Button
          icon={RefreshIcon}
          size="micro"
          variant="plain"
          loading={isLoading}
          onClick={() => refetch()}
        />
      </InlineStack>
      <Box paddingBlock="200" />
      <Card padding="0">
        {isLoading ? (
          <Spinner accessibilityLabel="Loading activity" size="large" />
        ) : rows.length > 0 ? (
          <DataTable
            columnContentTypes={['text', 'text']}
            headings={['Activity', 'Date']}
            rows={rows}
            pagination={{
              hasNext: false,
              onNext: () => {},
            }}
            defaultSortDirection="descending"
            sortable={[false, true]}
            onSort={handleSort}
          />
        ) : (
          <EmptyState
            heading="No activity yet"
            image="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png"
          >
            <p>There is no activity to display yet.</p>
          </EmptyState>
        )}
      </Card>
    </Card>
  );
}
