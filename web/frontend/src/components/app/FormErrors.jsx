import { Banner } from '@shopify/polaris';
import React from 'react';

export const FormErrors = ({ errors }) => {
  if (errors && errors.length > 0) {
    return (
      <Banner tone="critical">
        <p>Error:</p>
        <ul>
          {errors.map(({ message }) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      </Banner>
    );
  }

  return <></>;
};
