// import { toast } from 'react-hot-toast';
import { toast } from 'sonner';
const messageAlert = (message, type) => {
    if(type){
        if('object' === typeof message){
            toast.error('Хүсэлт амжилтгүй type:{}')
        }else{
         toast[type](message);
        }
    }else{
        toast.success(message);
    }
};

export default messageAlert
