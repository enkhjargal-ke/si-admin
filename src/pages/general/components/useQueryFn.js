import { useQuery } from '@tanstack/react-query';
import request from 'miscs/request';

export const useCheckPlan = ({ id }) => {
   const { data: checkPlan, isLoading: statusLoad, isError } = useQuery({
      enabled: !!id,
      queryKey: ['plan', id],
      queryFn: () => request({ mainUrl: window.urls.web, url: `plan?web_id=${id}` }),
      refetchOnWindowFocus: true,
   });
   return { checkPlan, statusLoad, isError };
};

export const getWeb = ({ storeid }) => {
   const { data: webData = {}, isLoading } = useQuery({
      queryKey: ['web', storeid],
      queryFn: () => request({ url: `web/${storeid}` }),
      enabled: !!storeid,
      refetchOnWindowFocus: true,
   });
   return { webData, isLoading };
};

export const getWebList = () => {
   const { isLoading, isSuccess, data = [] } = useQuery({ queryKey: ['web'], queryFn: () => request({ url: 'web' }), refetchOnWindowFocus: true });
   return { isLoading, isSuccess, data };
};
