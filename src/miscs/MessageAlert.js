// import { notification } from 'antd';
import { toast } from 'react-hot-toast';

const messageAlert = (message, type) => {
    if(type){
        toast[type](message);
    }else{
        toast.success(message);
    }
  
  
};

export default messageAlert