import { useFetch } from '../hooks';
import { useQuery } from 'react-query';

export const billingActivity = () => {
  const { get } = useFetch();
  const { data, refetch, ...rest } = useQuery({
    queryFn: () => get({ url: '/activity/billing' }),
    queryKey: ['/activity/billing'],
    refetchOnWindowFocus: false,
  });
  return {
    data: data?.data || null,
    refetch,
    ...rest,
  };
};
