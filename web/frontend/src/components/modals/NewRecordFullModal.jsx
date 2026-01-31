import React, { useCallback, useEffect, useState } from 'react';
import {
  Badge,
  Button,
  ButtonGroup,
  FullscreenBar,
  Text,
} from '@shopify/polaris';
import { useNavigate } from 'react-router-dom';
import { useModal } from '../../providers/modal';

import { useAppBridge } from '@shopify/app-bridge-react';
import { Fullscreen } from '@shopify/app-bridge/actions';

export default function NewRecordFullModal() {
  const [isFullscreen, setFullscreen] = useState(true);

  const { setSecondaryActions } = useModal();
  const navigate = useNavigate();
  const app = useAppBridge();
  const fullscreen = Fullscreen.create(app);

  fullscreen.dispatch(Fullscreen.Action.ENTER);

  useEffect(() => {
    setSecondaryActions([
      {
        content: 'Exit',
        onAction: () => {
          navigate('../');
        },
      },
    ]);

    return () => {
      setSecondaryActions([]);
    };
  }, []);
  const unsubscribeEnter = fullscreen.subscribe(
    Fullscreen.Action.ENTER,
    () => {}
  );

  const unsubscribeExit = fullscreen.subscribe(Fullscreen.Action.EXIT, () => {
    navigate('/');
  });

  useEffect(() => {
    return () => {
      unsubscribeEnter();
      unsubscribeExit();
    };
  }, []);

  const handleActionClick = useCallback(() => {}, []);

  const fullscreenBarMarkup = (
    <FullscreenBar onAction={handleActionClick}>
      <div
        style={{
          display: 'flex',
          flexGrow: 1,
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingLeft: '1rem',
          paddingRight: '1rem',
        }}
      >
        <Badge tone="info">Draft</Badge>
        <div style={{ marginLeft: '1rem', flexGrow: 1 }}>
          <Text as="p" variant="headingLg" as="p">
            New Record
          </Text>
        </div>
        <ButtonGroup>
          <Button onClick={() => {}}>Save</Button>
          <Button variant="primary" onClick={() => {}}>
            Save
          </Button>
        </ButtonGroup>
      </div>
    </FullscreenBar>
  );
  return (
    <div style={{ height: '250px', width: '100%' }}>
      {fullscreenBarMarkup}
      <div style={{ padding: '1rem' }}>
        <Text as="p" variant="headingLg" as="p">
          Page content
        </Text>
      </div>
    </div>
  );
}
