import {
  Badge,
  Card,
  ChoiceList,
  EmptySearchResult,
  Frame,
  IndexFilters,
  IndexTable,
  Page,
  useIndexResourceState,
  useSetIndexFiltersMode,
} from '@shopify/polaris';
import { useCallback, useState } from 'react';

const Products = () => {
  const [showModal, setShowModal] = useState(false);
  const [itemStrings, setItemStrings] = useState([
    'All',
    'Active',
    'Draft',
    'Archived',
  ]);
  const [selected, setSelected] = useState(0);
  const [sortSelected, setSortSelected] = useState(['product asc']);
  const { mode, setMode } = useSetIndexFiltersMode();
  const [tone, setStatus] = useState(undefined);
  const [type, setType] = useState(undefined);
  const [queryValue, setQueryValue] = useState('');

  const products = [
    {
      id: '1020',
      price: '$200',
      product: '1ZPRESSO | J-MAX Manual Coffee Grinder',
      tone: <Badge tone="success">Active</Badge>,
      inventory: '20 in stock',
      type: 'Brew Gear',
      vendor: 'Espresso Shot Coffee',
    },
    {
      id: '1018',
      price: '$200',
      product: 'Acaia Pearl Set',
      tone: <Badge tone="success">Active</Badge>,
      inventory: '2 in stock for 50 variants',
      type: 'Brew Gear',
      vendor: 'Espresso Shot Coffee',
    },
    {
      id: '1016',
      price: '$200',
      product: 'AeroPress Go Brewer',
      tone: <Badge tone="info">Draft</Badge>,
      inventory: '3 in stock for 50 variants',
      type: 'Brew Gear',
      vendor: 'Espresso Shot Coffee',
    },
    {
      id: '1015',
      price: '$200',
      product: 'Canadiano Brewer',
      tone: <Badge tone="success">Active</Badge>,
      inventory: '890 in stock for 50 variants',
      type: 'Brew Merch',
      vendor: 'Espresso Shot Coffee',
    },
    {
      id: '1014',
      price: '200',
      product: 'Canadiano Brewer White Ash',
      tone: <Badge tone="success">Active</Badge>,
      inventory: '890 in stock for 50 variants',
      type: 'Brew Gear',
      vendor: 'Espresso Shot Coffee',
    },
    {
      id: '1013',
      price: '$200',
      product: 'Canadiano Brewer White Ash',
      tone: <Badge tone="success">Active</Badge>,
      inventory: '890 in stock for 50 variants',
      type: 'Brew Gear',
      vendor: 'Espresso Shot Coffee',
    },
    {
      id: '1012',
      price: '$200',
      product: 'Canadiano Brewer White Ash',
      tone: <Badge tone="success">Active</Badge>,
      inventory: '890 in stock for 50 variants',
      type: 'Brew Gear',
      vendor: 'Espresso Shot Coffee',
    },
    {
      id: '1011',
      price: '$200',
      product: 'Canadiano Brewer White Ash',
      tone: <Badge tone="success">Active</Badge>,
      inventory: '890 in stock for 50 variants',
      type: 'Brew Gear',
      vendor: 'Espresso Shot Coffee',
    },
    {
      id: '1010',
      price: '$200',
      product: 'Canadiano Brewer White Ash',
      tone: <Badge tone="success">Active</Badge>,
      inventory: '890 in stock for 50 variants',
      type: 'Brew Gear',
      vendor: 'Espresso Shot Coffee',
    },
    {
      id: '1009',
      price: '$200',
      product: 'Canadiano Brewer White Ash',
      tone: <Badge tone="success">Active</Badge>,
      inventory: '890 in stock for 50 variants',
      type: 'Brew Gear',
      vendor: 'Espresso Shot Coffee',
    },
    {
      id: '1008',
      price: '$200',
      product: 'Canadiano Brewer White Ash',
      tone: <Badge tone="success">Active</Badge>,
      inventory: '890 in stock for 50 variants',
      type: 'Brew Gear',
      vendor: 'Espresso Shot Coffee',
    },
    {
      id: '1007',
      price: '$200',
      product: 'Canadiano Brewer White Ash',
      tone: <Badge tone="success">Active</Badge>,
      inventory: '890 in stock for 50 variants',
      type: 'Brew Gear',
      vendor: 'Espresso Shot Coffee',
    },
  ];

  const resourceName = {
    singular: 'product',
    plural: 'products',
  };

  const { selectedResources, allResourcesSelected, handleSelectionChange } =
    useIndexResourceState(products);

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const disambiguateLabel = (key, value) => {
    switch (key) {
      case 'type':
        return value.map((val) => `type: ${val}`).join(', ');
      case 'tone':
        return value.map((val) => `tone: ${val}`).join(', ');
      default:
        return value;
    }
  };

  const isEmpty = (value) => {
    if (Array.isArray(value)) {
      return value.length === 0;
    } else {
      return value === '' || value == null;
    }
  };

  const deleteView = (index) => {
    const newItemStrings = [...itemStrings];
    newItemStrings.splice(index, 1);
    setItemStrings(newItemStrings);
    setSelected(0);
  };

  const duplicateView = async (name) => {
    setItemStrings([...itemStrings, name]);
    setSelected(itemStrings.length);
    await sleep(1);
    return true;
  };

  const onCreateNewView = async (value) => {
    await sleep(500);
    setItemStrings([...itemStrings, value]);
    setSelected(itemStrings.length);
    return true;
  };

  const handleStatusChange = useCallback((value) => setStatus(value), []);
  const handleTypeChange = useCallback((value) => setType(value), []);
  const handleFiltersQueryChange = useCallback(
    (value) => setQueryValue(value),
    []
  );
  const handleStatusRemove = useCallback(() => setStatus(undefined), []);
  const handleTypeRemove = useCallback(() => setType(undefined), []);
  const handleQueryValueRemove = useCallback(() => setQueryValue(''), []);
  const handleFiltersClearAll = useCallback(() => {
    handleStatusRemove();
    handleTypeRemove();
    handleQueryValueRemove();
  }, [handleStatusRemove, handleQueryValueRemove, handleTypeRemove]);

  const appliedFilters = [];
  if (tone && !isEmpty(tone)) {
    const key = 'tone';
    appliedFilters.push({
      key,
      label: disambiguateLabel(key, tone),
      onRemove: handleStatusRemove,
    });
  }
  if (type && !isEmpty(type)) {
    const key = 'type';
    appliedFilters.push({
      key,
      label: disambiguateLabel(key, type),
      onRemove: handleTypeRemove,
    });
  }

  const rowMarkup = products.map(
    ({ id, product, price, tone, inventory, type, vendor }, index) => (
      <IndexTable.Row
        id={id}
        key={id}
        selected={selectedResources.includes(id)}
        position={index}
      >
        <IndexTable.Cell>
          <img
            src={'https://picsum.photos/50?random=' + String(index)}
            alt={'product thumbnail' + product}
          />
        </IndexTable.Cell>
        <IndexTable.Cell>{product}</IndexTable.Cell>
        <IndexTable.Cell>{price}</IndexTable.Cell>
        <IndexTable.Cell>{tone}</IndexTable.Cell>
        <IndexTable.Cell>{inventory}</IndexTable.Cell>
        <IndexTable.Cell>{type}</IndexTable.Cell>
        <IndexTable.Cell>{vendor}</IndexTable.Cell>
      </IndexTable.Row>
    )
  );

  const emptyStateMarkup = (
    <EmptySearchResult
      title={'No customers yet'}
      description={'Try changing the filters or search term'}
      withIllustration
    />
  );

  const primaryAction =
    selected === 0
      ? {
          type: 'save-as',
          onAction: onCreateNewView,
          disabled: false,
          loading: false,
        }
      : {
          type: 'save',
          onAction: async () => {
            await sleep(1);
            return true;
          },
          disabled: false,
          loading: false,
        };

  return (
    <Frame>
      <Page
        title={'Products'}
        primaryAction={{
          content: 'Add product',
          onAction: () => {
            setShowModal(true);
          },
        }}
        secondaryActions={[
          {
            content: 'Export',
            accessibilityLabel: 'Export product list',
            onAction: () => alert('Export action'),
          },
          {
            content: 'Import',
            accessibilityLabel: 'Import product list',
            onAction: () => alert('Import action'),
          },
        ]}
        fullWidth
      >
        <Card padding="0">
          <IndexFilters
            sortOptions={[
              {
                label: 'Product',
                value: 'product asc',
                directionLabel: 'Ascending',
              },
              {
                label: 'Product',
                value: 'product desc',
                directionLabel: 'Descending',
              },
              { label: 'Status', value: 'tone asc', directionLabel: 'A-Z' },
              { label: 'Status', value: 'tone desc', directionLabel: 'Z-A' },
              { label: 'Type', value: 'type asc', directionLabel: 'A-Z' },
              { label: 'Type', value: 'type desc', directionLabel: 'Z-A' },
              {
                label: 'Vendor',
                value: 'vendor asc',
                directionLabel: 'Ascending',
              },
              {
                label: 'Vendor',
                value: 'vendor desc',
                directionLabel: 'Descending',
              },
            ]}
            sortSelected={sortSelected}
            queryValue={queryValue}
            queryPlaceholder="Searching in all"
            onQueryChange={handleFiltersQueryChange}
            onQueryClear={() => {}}
            onSort={setSortSelected}
            primaryAction={primaryAction}
            cancelAction={{
              onAction: () => {},
              disabled: false,
              loading: false,
            }}
            tabs={itemStrings.map((item, index) => ({
              content: item,
              index,
              onAction: () => {},
              id: `${item}-${index}`,
              isLocked: index === 0,
              actions:
                index === 0
                  ? []
                  : [
                      {
                        type: 'rename',
                        onAction: () => {},
                        onPrimaryAction: async (value) => {
                          const newItemsStrings = itemStrings.map(
                            (item, idx) => {
                              if (idx === index) {
                                return value;
                              }
                              return item;
                            }
                          );
                          await sleep(1);
                          setItemStrings(newItemsStrings);
                          return true;
                        },
                      },
                      {
                        type: 'duplicate',
                        onPrimaryAction: async (name) => {
                          await sleep(1);
                          duplicateView(name);
                          return true;
                        },
                      },
                      {
                        type: 'edit',
                      },
                      {
                        type: 'delete',
                        onPrimaryAction: async () => {
                          await sleep(1);
                          deleteView(index);
                          return true;
                        },
                      },
                    ],
            }))}
            selected={selected}
            onSelect={setSelected}
            canCreateNewView
            onCreateNewView={onCreateNewView}
            filters={[
              {
                key: 'tone',
                label: 'Status',
                filter: (
                  <ChoiceList
                    title="tone"
                    titleHidden
                    choices={[
                      { label: 'Active', value: 'active' },
                      { label: 'Draft', value: 'draft' },
                      { label: 'Archived', value: 'archived' },
                    ]}
                    selected={tone || []}
                    onChange={handleStatusChange}
                    allowMultiple
                  />
                ),
                shortcut: true,
              },
              {
                key: 'type',
                label: 'Type',
                filter: (
                  <ChoiceList
                    title="Type"
                    titleHidden
                    choices={[
                      { label: 'Brew Gear', value: 'brew-gear' },
                      { label: 'Brew Merch', value: 'brew-merch' },
                    ]}
                    selected={type || []}
                    onChange={handleTypeChange}
                    allowMultiple
                  />
                ),
                shortcut: true,
              },
            ]}
            appliedFilters={appliedFilters}
            onClearAll={handleFiltersClearAll}
            mode={mode}
            setMode={setMode}
          />
          <IndexTable
            resourceName={resourceName}
            itemCount={products.length}
            selectedItemsCount={
              allResourcesSelected ? 'All' : selectedResources.length
            }
            onSelectionChange={handleSelectionChange}
            sortable={[false, true, true, true, true, true, true]}
            headings={[
              { title: '' },
              { title: 'Product' },
              { title: 'Price', alignment: 'end' },
              { title: 'Status' },
              { title: 'Inventory' },
              { title: 'Type' },
              { title: 'Vendor' },
            ]}
            emptyState={emptyStateMarkup}
            pagination={{
              hasNext: true,
              onNext: () => {},
            }}
          >
            {rowMarkup}
          </IndexTable>
        </Card>
        {showModal && <NewRecordFullModal />}
      </Page>
    </Frame>
  );
};

export default Products;
