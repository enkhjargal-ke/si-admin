import request from 'utils/request'
import { qKey } from 'utils/config/queryKeys'
import { useQuery, useMutation } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'

export const useSyncMutation = (mutationFn, options) => {
   const mutationResults = useMutation(mutationFn, options)

   return {
      ...mutationResults,
      mutate: (...params) => {
         if (!mutationResults.isLoading) {
            mutationResults.mutate(...params)
         }
      },
   }
}

export const useGetCT = ({ qId = null, options }) => {
   const {
      data = {},
      isLoading,
      isFetched,
      isSuccess,
   } = useQuery({
      enabled: !!qId,
      queryKey: [qKey.ct, qId],
      queryFn: () => request({ mainUrl: window.urls.mainservice, url: `/collection/ct/getCt`, method: 'post', body: { _id: qId } }),
      ...options,
   })

   return { data, isLoading, isFetched, isSuccess }
}

export const useGetFT = ({ qId = null, options }) => {
   const { isLoading, data } = useQuery({
      enabled: !!qId,
      queryKey: [qKey.ft, qId],
      queryFn: () => request({ mainUrl: window.urls.mainservice, url: `/form?id=${qId}` }),
      ...options,
   })

   //    if(data)
   // return { isLoading, data: data ? { ...data, _source: c[qKey.ft](data?._source) } : {} };
   return { isLoading, data: data }
}

export const CheckPermission = ({ accessKey, webid /* webid - ig zowhon wrapper deer credintial shalgahiin tuld ashiglaj baigaa */ }) => {
   const { storeid } = useParams()
   const {
      data: myPermissionList = [],
      isLoading: permissionLoading,
      isSuccess,
   } = useQuery({
      queryKey: [`my-permissions`,  storeid],
      enabled: !!storeid || !!webid,
      queryFn: () => request({ mainUrl: window.urls.auth, url: `permission/my-permissions`, webid: storeid }),
   })
   if (!storeid && !webid) {
      return { isSuccess: false }
   }

   return { isSuccess, permissionLoading, myPermissionList, isAccess: myPermissionList?.some((item) => item === accessKey) ?? false }
}

export const usePermissions = () => {
   return useQuery({
      // enabled:!disabled,
      queryKey: [qKey.permission],
      queryFn: () => request({ mainUrl: window.urls.auth, url: `permission?type=NORMAL` }),
   })
}
