import { useCallback } from 'react';
import { useQueryClient } from 'react-query';
import { useUrl } from './useUrl';

export const useFetch = () => {
  const queryClient = useQueryClient();
  const { createURL } = useUrl('/api');

  const get = useCallback(
    (options) =>
      fetch(createURL(options), {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      })
        .then((r) => r.text())
        .then((text) => JSON.parse(text)),
    [createURL, fetch]
  );

  const post = useCallback(
    (options) =>
      fetch(createURL(options), {
        method: 'POST',
        ...(options.body ? { body: JSON.stringify(options.body) } : null),
        headers: { 'Content-Type': 'application/json' },
      }).then((r) => r.json()),
    [createURL, fetch]
  );

  const put = useCallback(
    (options) =>
      fetch(createURL(options), {
        method: 'PUT',
        ...(options.body ? { body: JSON.stringify(options.body) } : null),
        headers: { 'Content-Type': 'application/json' },
      }).then((r) => r.json()),
    [createURL, fetch]
  );

  const destroy = useCallback(
    (options) =>
      fetch(createURL(options), {
        headers: { 'Content-Type': 'application/json' },
        method: 'DELETE',
      }).then((r) => r.json()),
    [createURL, fetch]
  );

  return {
    get,
    post,
    destroy,
    mutate: (key) => queryClient.invalidateQueries(key),
    put,
  };
};
