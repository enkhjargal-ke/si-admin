import React, { useState } from 'react'
import Header from 'components/layouts/Header'
import { Tabs } from 'components/custom'
import Email from './Email'
import SMS from './SMS'
import { useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import { items } from '../config'
import { WrapperBox } from 'utils/elements/Styles'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'

const TestNotif = (props) => {
   const [current, setCurrent] = useState('email') //mainconfig
   const { data: eventList } = useQuery({ queryKey: ['events'], queryFn: () => request({ mainUrl: window.urls.notification, url: 'event' }) })

   return (
      <div>
         <Header headerAsset={props?.headerAsset} title={props.name} />
         <Tabs size="small" activeKey={current} items={items} onChange={(e) => setCurrent(e)} />
         <PermissionWrapper accessKey={permissionKey.notification_config} size="lg">
            <WrapperBox padding="25px">{current === 'email' ? <Email eventList={eventList} /> : <SMS eventList={eventList} />}</WrapperBox>
         </PermissionWrapper>
      </div>
   )
}

export default TestNotif
