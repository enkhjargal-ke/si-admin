import { notification } from 'antd';

const ServerError = ( err ) =>{
    const config = { message: "'Хүсэлт амжилтгүй'", duration: 3,}
    if(err?.response){
        if(err?.response.status === 406){
            notification.warning(err.response?.data?.message, 3)
        }else{
            notification.warning(config)
        }
    }else{
        notification.warning(config)
    }
}

export default ServerError