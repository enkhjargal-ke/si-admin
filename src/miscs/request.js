// import { Auth } from 'aws-amplify';
import { queryClient } from "index"
import messageAlert from './MessageAlert';
import Axios from "axios"
// import { useCookies } from 'react-cookie';

//aldaa garahad 4 udaa ajillaj bn
const getWebId = () =>{
    return document.cookie?.split('; ')?.find(row => row.startsWith('webid='))?.split('=')[1]
}

export const getJwt = () =>{
    return document.cookie?.split('; ')?.find(row => row.startsWith('jwt='))?.split('=')[1]
}

export default async ({ mainUrl, method = 'get', base = '', url, body, headerBody={}, restype }) => {
    // const User = await Auth.currentAuthenticatedUser()
    // console.log(User)
    const token = { headers: { Authorization:`Bearer ${getJwt()}`, webid:getWebId(), ...headerBody } }

    const fetch = async (resolve, reject) =>{
        try{
            const urlPath = `${mainUrl||window.urls.web}${base}${url}`
            let res = null
            
            if(restype==="elastic" && method==="delete"){
                // zowhon elastic iin delete method deer ingej ajillaj baigaa
                res = await Axios({ url:urlPath, method:'delete', data:body??{}, headers: token.headers })
            }else{
                // res = await Axios[method](urlPath, body&&method!=="delete"?body:token, body?token:null)
                res = await Axios({ url:urlPath, method:method, data:body??{}, headers: token.headers })
            }

            // tur darsan
            // if(restype === "elastic"){
            //     if(res.data.statusCode === 200){
            //         return resolve?resolve(res.data?.data):res.data?.data
            //     }else{
            //         messageAlert(res.message, 'error')
            //         return reject?reject(res):res.data
            //     }
            // }else{
            //     return resolve?resolve(res.data.data):res.data.data
            // }

            return resolve?resolve(res.data.data):res.data.data

        }catch(e){
            if(!Array.isArray(e.response?.data?.message)){
                messageAlert(e.response?.data?.message, 'error')
            }
            if(restype === "elastic"){
                messageAlert(e.message, 'error')
                return reject?reject(e.response?.data):e
            }
            return reject?reject(e.response?.data):e
        }
    }
    
    if(method === "get") return fetch()
    
    return new Promise((resolve, reject) => fetch(resolve, reject))
}

export const afterSuccess = (props) =>{
    if(props.isOne){
        queryClient.setQueryData([props.key, props.data?.id], props.data)
        return
    }

    if (props.type === 'add') {
        queryClient.setQueryData([props.id], old => [props.resdata , ...old])
        messageAlert("Амжилттай хадгалагдлаа");
    } else if (props.type === 'edit') {
        queryClient.setQueryData([props.id], old => [props.resdata, ...old.filter(item => item.id !== props.resdata?.id)])
        messageAlert("Амжилттай хадгалагдлаа");
    } else if (props.type === "delete") {
        queryClient.setQueryData([props.id], old => [ ...old.filter(item => item.id !== props.dataid)])
        messageAlert("Амжилттай устгагдлаа");
    }
}

export const useReFetch = (querykey, spec) =>{
    queryClient.refetchQueries({ queryKey: [querykey, spec??undefined] },)
    // messageAlert('Хүсэлт амжилттай')
}

export const queryData =(key, id) =>{
    return queryClient.getQueryData([key, id??undefined])
} 