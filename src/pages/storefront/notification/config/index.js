import React, { useState } from 'react';
import Header from 'components/layouts/Header';
import { Tabs } from 'components/custom';
import EmailConfig from './EmailConfig';
import MessageConfig from './MessageConfig';

const Notification = (props) => {
   const [current, setCurrent] = useState('email'); //mainconfig

   return (
      <div>
         <Header headerAsset={props?.headerAsset} title={props.name} />
         <Tabs size="small" activeKey={current} items={items} onChange={(e) => setCurrent(e)} />
         {current === 'email' ? <EmailConfig /> : <MessageConfig />}
      </div>
   );
};

export default Notification;

const items = [
   {
      label: 'E-мэйл',
      key: 'email',
   },
   {
      label: 'Мессеж',
      key: 'message',
   },
];
