import axios from "config/axiosbase"
import ServerError from "./serverError"

// import { useAuth } from 'hooks/useAuth'

export const getRequest = async (query_id, token) => {
    // const { user } = useAuth();
    // try{
        const res = await axios.get(query_id, { headers: { authorization:`Bearer ${token}` } })
        return res.data.data
    // }catch(err){
    //     ServerError(err)
    // }
}

export const postRequest = async (query_id, body, token) =>{
    let res = await axios.post(query_id,  body, { headers: { authorization:`Bearer ${token}` } })
}

// export default async ({method = 'post', url, base = '', body}) => {
//     const config = {   }
//     // return Promise((resolve, reject) => {
//     //     try{

//     //     } catch(e) {

//     //     }
//     // })
//     const res = await axios[method](base + url)
// }
// // https://user
// const result = await request({base: window.urls.web, url: '/createUser', body: {}})
