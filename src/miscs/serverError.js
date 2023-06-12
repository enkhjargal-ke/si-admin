import { toast } from 'react-hot-toast';


const ServerError = ( err ) =>{
    if(err?.response){
        if(err?.response.status === 406){
            toast.error(err.response?.data?.message)
        }else{
            toast.error("Хүсэлт амжилтгүй")
        }
    }else{
        toast.error("Хүсэлт амжилтгүй")
    }
}

export default ServerError