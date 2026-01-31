import { Collapsible, Text, Icon } from '@shopify/polaris';
import React, { useCallback, useState } from 'react';
import { MinusIcon, PlusIcon } from '@shopify/polaris-icons';

export function Accordion({ header, content }) {
  const [open, setOpen] = useState(false);
  const handleToggle = useCallback(() => setOpen((open) => !open), []);

  return (
    <div
      className={`sf-accordion ${open ? 'sf-accordion-active' : ''}`}
      onClick={handleToggle}
    >
      <div className="sf-accordion-wrapper">
        <Text as="p" variant="headingMd" fontWeight="bold">
          {header}
        </Text>
        <div>
          <Icon source={open ? MinusIcon : PlusIcon} />
        </div>
      </div>
      <Collapsible
        open={open}
        id="basic-collapsible"
        transition={{
          duration: '200ms',
          timingFunction: 'ease-in-out',
        }}
        expandOnPrint
      >
        <Text as="p" variant="headingMd" fontWeight="regular">
          {content}
        </Text>
      </Collapsible>
    </div>
  );
}
