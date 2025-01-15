// import { Auth } from 'aws-amplify';
import { queryClient } from 'index'
import messageAlert from './MessageAlert'
import Axios from 'axios'

export const getDefaultLang = () => {
   return document.cookie
      ?.split('; ')
      ?.find((row) => row.startsWith('defaultLang='))
      ?.split('=')[1]
}

export const getWebId = () => {
   return document.cookie
      ?.split('; ')
      ?.find((row) => row.startsWith('webid='))
      ?.split('=')[1]
}

export const getJwt = () => {
   return document.cookie
      ?.split('; ')
      ?.find((row) => row.startsWith('jwt='))
      ?.split('=')[1]
}

export default async ({
   mainUrl,
   method = 'get',
   base = '',
   url = '',
   body,
   searchParams = null,
   headerBody = {},
   responseType = 'json',
   lang = null,
   successAlert,
   fullResponse,
   webid = undefined,
}) => {
   // Auth.currentAuthenticatedUser().catch(()=>{ window.location.reload() })
   const token = {
      headers: {
         Authorization: `Bearer ${getJwt()}`,
         webid: webid ?? getWebId(),
         lang: lang ?? getDefaultLang(),
         preview: true,
         /*daraa av (zowhon category deer baigaa) */ language: lang ?? getDefaultLang(),
         ...headerBody,
      },
   }

   const fetch = async (resolve, reject) => {
      try {
         let urlPath = `${mainUrl || window.urls.web}${base}${url}`
         let res = null
         if (searchParams) {
            if (Object.keys(searchParams)?.length > 0) {
               urlPath = new URL(urlPath)
               Object.keys(searchParams)?.forEach((item) => {
                  urlPath.searchParams.set(item, searchParams[item])
               })
            }
         }

         if (mainUrl === window.urls.mainservice && method === 'delete') {
            // zowhon elastic iin delete method deer ingej ajillaj baigaa
            res = await Axios({ url: urlPath, method: 'delete', data: body ?? {}, headers: token.headers })
         } else {
            res = await Axios({
               url: urlPath,
               method: method,
               data: body ?? {},
               headers: token.headers,
               responseType,
               mode: 'no-cors',
            })
         }
         if (successAlert) {
            messageAlert('Хүсэлт амжилттай', 'success')
         }
         // if(fullResponse){
         //    return res?.data
         // }
         return resolve ? resolve(fullResponse ? res?.data : res?.data?.data) : fullResponse ? res?.data : res?.data?.data ?? res?.data
      } catch (e) {
         if(e.response?.data?.message === 'Unauthorized'){
            window.location.reload()
         }

         if (Array.isArray(e.response?.data?.message)) {
            messageAlert(e.response?.data?.message?.at(0)?.message, 'error')
         } else if (e.response?.data?.message) {
            messageAlert(e.response?.data?.message, 'error')
         } else {
            messageAlert(e.message, 'error')
         }

         if (!reject) {
            // throw e
            return // only get request
         }

         return reject(e.response?.data)
      }
   }

   if (method === 'get') return fetch()

   return new Promise((resolve, reject) => fetch(resolve, reject))
}

export const afterSuccess = (props) => {
   if (props.isOne) {
      queryClient.setQueryData([props.key, props.data?.id], props.data)
      return
   }

   if (props.type === 'add') {
      queryClient.setQueryData([props.id], (old) => [props.resdata, ...old])
      messageAlert('Амжилттай хадгалагдлаа')
   } else if (props.type === 'edit') {
      queryClient.setQueryData([props.id], (old) => [props.resdata, ...old.filter((item) => item.id !== props.resdata?.id)])
      messageAlert('Амжилттай хадгалагдлаа')
   } else if (props.type === 'delete') {
      queryClient.setQueryData([props.id], (old) => [...old.filter((item) => item.id !== props.dataid)])
      messageAlert('Амжилттай устгагдлаа')
   }
}

export const useReFetch = (querykey, spec) => {
   queryClient.refetchQueries({ queryKey: [querykey, spec ?? undefined] })
   // messageAlert('Хүсэлт амжилттай')
}

export const queryData = (key, id) => {
   if (id) {
      return queryClient.getQueryData([key, id ?? 'undefined'])
   } else {
      return queryClient.getQueryData([key], { exact: false })
   }
}
