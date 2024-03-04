import React, { useState } from 'react';
import Header from 'components/layouts/Header';
import { Tabs } from 'components/custom';
import EmailTemplate from './EmailTemplate';
import SMSTemplate from './SMSTemplate';
import { useQuery } from '@tanstack/react-query';
import request from 'utils/request';

const Notification = (props) => {
   const [current, setCurrent] = useState('email'); //mainconfig
   const { data: eventList } = useQuery({ queryKey: ['events'], queryFn: () => request({ mainUrl: window.urls.notification, url: 'event' }) });

   return (
      <div>
         <Header headerAsset={props?.headerAsset} title={props.name} />
         <Tabs size="small" activeKey={current} items={items} onChange={(e) => setCurrent(e)} />
         {current === 'email' ? <EmailTemplate eventList={eventList} /> : <SMSTemplate eventList={eventList} />}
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
