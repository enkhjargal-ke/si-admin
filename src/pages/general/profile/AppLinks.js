import React, { useState } from 'react'
import styled from 'styled-components'
import { Dialog, TagActive } from 'components/custom'
import { FaGoogle } from 'react-icons/fa'
import { IoKeySharp } from 'react-icons/io5'
import { TfiMicrosoftAlt } from 'react-icons/tfi'
import { QRCodeCanvas } from 'qrcode.react'

const app_items = [
   {
      name: 'Google Authenticator',
      icon: <FaGoogle />,
      app_url: 'https://apps.apple.com/mn/app/google-authenticator/id388497605',
   },
   {
      name: 'Microsoft Authenticator',
      icon: <TfiMicrosoftAlt />,
      app_url: 'https://apps.apple.com/mn/app/microsoft-authenticator/id983156458',
   },
   {
      name: 'Authenticator',
      icon: <IoKeySharp />,
      app_url: 'https://apps.apple.com/mn/app/authenticator/id6451332579',
   },
]

const AppLinks = () => {
   const [appLink, setAppLink] = useState({ data: {}, isOpen: false })
   return (
      <STtyledTags className="tags">
         {app_items?.map((item, index) => {
            return (
               <TagActive className="tag_v2" onClick={() => setAppLink({ data: item, isOpen: true })} key={index} icon={item.icon} fullRadius>
                  {item.name}
               </TagActive>
            )
         })}
         {/* <TagActive fullRadius>...</TagActive> */}
         <Dialog depth={2} title={`${appLink?.data?.name} - Апп татах линк`} open={appLink.isOpen} onCancel={() => setAppLink((prev) => ({ ...prev, isOpen: false }))}>
            <STtyledQR>
               <QRCodeCanvas size={300} value={appLink?.data?.app_url} />
            </STtyledQR>
         </Dialog>
      </STtyledTags>
   )
}

export default AppLinks

const STtyledQR = styled.div`
   display: flex;
   align-items:center;
   justify-content:center;
`
const STtyledTags = styled.div`
   display: flex;
   flex-wrap:wrap;
   gap: 12px;
   .tag_v2 {
      cursor: pointer;
      font-size:12px;
      gap:7px;
      padding:3px 12px;
      svg{
         font-size:13px;
      }
      &:hover {
         opacity: 0.7;
      }
   }
`
