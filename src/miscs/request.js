import { Auth } from 'aws-amplify';
import { queryClient } from "index"
import messageAlert from './MessageAlert';
import Axios from "axios"

export default async ({ mainUrl, method = 'get', base = '', url, body, headerBody={}, restype="" }) => {
    const { signInUserSession: session } = await Auth.currentAuthenticatedUser()
    const token = { headers: { authorization:`Bearer ${session.accessToken.jwtToken}`, ...headerBody } }

    const fetch = async (resolve, reject) =>{
        try{
            const res = await Axios[method](`${mainUrl||window.urls.web}${base}${url}`, body&&method!=="delete"?body:token, body?token:null)
            if(restype === "elastic"){
                if(res.data.statusCode === 200){
                    return resolve?resolve(res.data.data):res.data.data
                }else{
                    messageAlert(res.message, 'error')
                    return reject?reject(res):res.data
                }
            }else{
                if(res.data.success){
                    return resolve?resolve(res.data.data):res.data.data
                }else{
                    messageAlert(res.data.message, 'error')
                    return reject?reject(res.data):res.data
                }
            }

            
        }catch(e){
            messageAlert(e.message, 'error')
            return reject?reject(e.message):e.message
        }
    }
    
    if(method === "get") return fetch()
    
    return new Promise((resolve, reject) => fetch(resolve, reject))
}


export const afterSuccess = (props) =>{
    if (props.type === 'add') {
        queryClient.setQueryData([props.id], old => [...old, props.resdata])
        messageAlert("Амжилттай хадгалагдлаа");
    } else if (props.type === 'edit') {
        queryClient.setQueryData([props.id], old => [...old.filter(item => item.id !== props.resdata?.id), props.resdata])
        messageAlert("Амжилттай хадгалагдлаа");
    } else if (props.type === "delete") {
        queryClient.setQueryData([props.id], old => [...old.filter(item => item.id !== props.dataid)])
        messageAlert("Амжилттай устгагдлаа");
    }
}

export const useReFetch = (querykey, spec) =>{
    queryClient.refetchQueries({ queryKey: [querykey, spec??''] })
    messageAlert('Хүсэлт амжилттай')
}

