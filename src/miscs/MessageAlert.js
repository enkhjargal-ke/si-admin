import { notification } from 'antd';

// notification.success(config)
// notification.error(config)
// notification.info(config)
// notification.warning(config)

const messageAlert = (message, type) => {
    if(type){
        notification[type]({
            message: message,
            duration: 10,
            // description: 'This is contnet',
            // onClick: () => {
            //   console.log('Notification Clicked!');
            // },
        });
    }else{
        notification.info({ 
            message: message,
            duration: 3,
        });
    }
  
  
};

export default messageAlert