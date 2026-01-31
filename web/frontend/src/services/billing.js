import { useCallback, useState } from 'react';
import { useFetch } from '../hooks';
import { useQuery } from 'react-query';

export const useBillingGet = () => {
  const { get } = useFetch();
  const { data, isLoading, ...rest } = useQuery({
    queryFn: () => get({ url: '/billing/active-plans' }),
    queryKey: ['/billing/active-plans'],
    refetchOnWindowFocus: false,
  });
  return {
    data: data?.data || null,
    isLoading,
    ...rest,
  };
};

export const useCouponVerify = () => {
  const { post } = useFetch();
  const [isLoading, setIsLoading] = useState(false);

  const verify = useCallback(
    async (body) => {
      setIsLoading(true);
      try {
        const response = await post({ url: '/coupons/verify', body });
        if (response.error) {
          throw new Error(response.error);
        }
        return response.data;
      } catch (error) {
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [post]
  );

  return {
    verify,
    isLoading,
  };
};

export const useBillingUpgrade = () => {
  const { post } = useFetch();
  const [isLoading, setIsLoading] = useState(false);

  const selectPlan = useCallback(
    async (body) => {
      setIsLoading(true);
      try {
        const response = await post({ url: '/billing', body });
        if (response.error) {
          throw new Error(response.error);
        }
        return response.data;
      } catch (error) {
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [post]
  );

  return {
    selectPlan,
    isLoading,
  };
};

export const useGetPlans = () => {
  const { get } = useFetch();
  const { data, isLoading, ...rest } = useQuery({
    queryFn: () => get({ url: '/plans' }),
    queryKey: ['/plans'],
    refetchOnWindowFocus: false,
  });

  return {
    data: data?.data || null,
    isLoading,
    ...rest,
  };
};
