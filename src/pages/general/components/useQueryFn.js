import { useQuery } from '@tanstack/react-query';
import request from 'miscs/request';

export const useCheckPlan = ({ id }) => {
   const { data: checkPlan, isLoading: statusLoad } = useQuery({
      enabled: !!id,
      queryKey: ['plan', id],
      queryFn: () => request({ mainUrl: window.urls.plan, url: `plan?web_id=${id}` }),
      refetchOnWindowFocus:true
   });
   return { checkPlan, statusLoad };
};