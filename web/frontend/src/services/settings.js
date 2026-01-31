import { useFetch } from '../hooks';
import { useCallback } from 'react';
import { useQuery } from 'react-query';

export const useSetting = () => {
  const { get } = useFetch();
  const { data, ...rest } = useQuery({
    queryFn: () => get({ url: '/settings' }),
    queryKey: ['settings'],
    refetchOnWindowFocus: false,
  });

  return {
    data: data?.data || null,
    ...rest,
  };
};

export const useSettingUpdate = () => {
  const { put, mutate } = useFetch();

  const update = useCallback(
    async (body) => {
      const response = await put({
        body,
        url: `/settings`,
      });
      await mutate(['settings']);
      return response;
    },
    [put, mutate]
  );

  return {
    update,
  };
};
