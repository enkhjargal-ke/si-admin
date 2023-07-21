import { Auth } from 'aws-amplify';
import { queryClient } from "index"
import messageAlert from './MessageAlert';
import Axios from "axios"


//aldaa garahad 4 udaa ajillaj bn
export default async ({ mainUrl, method = 'get', base = '', url, body, headerBody={}, restype }) => {
    console.log("why 4444")
    const { signInUserSession: session } = await Auth.currentAuthenticatedUser()
    const token = { headers: { Authorization:`Bearer ${session.accessToken.jwtToken}`, ...headerBody } }

    const fetch = async (resolve, reject) =>{
        try{
            const urlPath = `${mainUrl||window.urls.web}${base}${url}`
            let res = null
            
            if(restype==="elastic" && method==="delete"){
                // zowhon elastic iin delete method deer ingej ajillaj baigaa
                res = await Axios({url:urlPath, method:'delete', data:body, headers: token.headers})
            }else{
                res = await Axios[method](urlPath, body&&method!=="delete"?body:token, body?token:null)
            }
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
            if(restype === "elastic"){
                messageAlert(e.response.data.message, 'error')
                return reject?reject(e.response.data):e.response.data
            }else{
                messageAlert(e.message, 'error')
                return reject?reject(e.message):e.message
            }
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
    queryClient.refetchQueries({ queryKey: [querykey, spec??undefined] })
    messageAlert('Хүсэлт амжилттай')
}

export const queryData =(key) =>{
    return queryClient.getQueryData([key])
} 