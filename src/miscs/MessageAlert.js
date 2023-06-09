import { notification } from 'antd';

// notification.success(config)
// notification.error(config)
// notification.info(config)
// notification.warning(config)


const messageAlert = (message, type) => {
const config = { message: message, duration: 3,}

    if(type){
        notification[type]({
            ...config
            // description: 'This is contnet',
            // onClick: () => {
            //   console.log('Notification Clicked!');
            // },
        });
    }else{
        notification.info(config);
    }
  
  
};

export default messageAlert