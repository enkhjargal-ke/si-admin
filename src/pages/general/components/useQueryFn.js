import { useQuery, useMutation } from '@tanstack/react-query';
import messageAlert from 'utils/MessageAlert';
import { useCookies } from 'react-cookie';
import { setDate } from 'utils/hooks/useZustand';
import request from 'utils/request';
import { qKey } from 'utils/config/queryKeys';

export const useCheckPlan = ({ id }) => {
   const {
      data: checkPlan,
      isLoading: statusLoad,
      isError,
   } = useQuery({
      enabled: !!id,
      queryKey: ['plan', id],
      queryFn: () => request({ mainUrl: window.urls.web, url: `plan?web_id=${id}` }),
      // refetchOnWindowFocus: true,
   });
   return { checkPlan, statusLoad, isError };
};

export const getWeb = ({ storeid }) => {
   const [, setCookie] = useCookies(['defaultLang']);

   return useQuery({
      queryKey: [qKey.web, storeid],
      enabled: !!storeid,
      queryFn: () => request({ url: `web/${storeid}` }),
      onSuccess: (resdata) => {
         setCookie('defaultLang', resdata.defaultLang, {
            path: '/',
            expires: setDate(),
            domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN,
            sameSite: 'lax',
         });
      },
      // onError:() => removeCookie('defaultLang'),
      // refetchOnWindowFocus: true,
   });
};

export const webAction = ({ storeid, onSuccess }) => {
   return useMutation({
      mutationFn: (body) => {
         const newrender = body.renderData.mainconfig;
         delete newrender.pages;
         const newbody = { ...body, renderData: { ...body.renderData, mainconfig: newrender } };
         return request({ url: `web/${storeid}`, method: 'put', body: newbody });
      },
      onSuccess: (data) => {
         messageAlert('Хүсэлт амжилттай');
         onSuccess(data);
      },
   });
};

export const getWebList = () => {
   const { isLoading, isSuccess, data = [] } = useQuery({ queryKey: ['web'], queryFn: () => request({ url: 'web' }) });
   return { isLoading, isSuccess, data };
};
