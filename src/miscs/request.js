import { Auth } from 'aws-amplify';
import messageAlert from './MessageAlert';
import Axios from "axios"


export default async ({ mainUrl, method = 'get', base = '', url, body, headerBody={} }) => {
    const { signInUserSession: session } = await Auth.currentAuthenticatedUser()
    const token = { headers: { authorization:`Bearer ${session.accessToken.jwtToken}`, ...headerBody } }

    const fetch = async (resolve, reject) =>{
        try{
            const res = await Axios[method](`${mainUrl||window.urls.web}${base}${url}`, body&&method!=="delete"?body:token, body?token:null)
            if(res.data.success){
                return resolve?resolve(res.data.data):res.data.data
            }else{
                messageAlert(res.data.message, 'error')
                return reject?reject(res.data):res.data
            }
        }catch(e){
            messageAlert(e.message, 'error')
            return reject?reject(e.message):e.message
        }
    }
    
    if(method === "get") return fetch()
    
    return new Promise((resolve, reject) => fetch(resolve, reject))
}