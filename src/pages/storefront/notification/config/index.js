import React, { useState } from 'react'
import Header from 'components/layouts/Header'
import { Tabs } from 'components/custom'
import EmailConfig from './EmailConfig'
import MessageConfig from './MessageConfig'
import { TiMessages } from 'react-icons/ti'
import { VscMail } from 'react-icons/vsc'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'

const Notification = (props) => {
   const [current, setCurrent] = useState('email') //mainconfig

   // if(notification_config)

   return (
      <div>
         <Header headerAsset={props?.headerAsset} title={props.name} />
         <Tabs size="small" activeKey={current} items={items} onChange={(e) => setCurrent(e)} />
         <PermissionWrapper accessKey={permissionKey.notification_config} size="lg">
            {current === 'email' ? <EmailConfig /> : <MessageConfig />}
         </PermissionWrapper>
      </div>
   )
}

export default Notification

export const items = [
   {
      label: 'E-мэйл',
      key: 'email',
      icon: <VscMail />,
   },
   {
      label: 'Мессеж',
      key: 'message',
      icon: <TiMessages />,
   },
]
