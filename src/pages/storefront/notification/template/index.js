import React, { useState } from 'react'
import Header from 'components/layouts/Header'
import { Tabs, TooltipWithTrigger } from 'components/custom'
import EmailTemplate from './EmailTemplate'
import SMSTemplate from './SMSTemplate'
import { useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import messageAlert from 'utils/MessageAlert'
import styled from 'styled-components'
import { PiCopySimpleLight } from 'react-icons/pi'
import { items } from '../config'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'

const Notification = (props) => {
   const [current, setCurrent] = useState('email') //mainconfig
   const { data: eventList } = useQuery({ queryKey: ['events'], queryFn: () => request({ mainUrl: window.urls.notification, url: 'event' }) })

   return (
      <div>
         <Header headerAsset={props?.headerAsset} title={props.name} />
         <Tabs size="small" activeKey={current} items={items} onChange={(e) => setCurrent(e)} />
         <PermissionWrapper accessKey={permissionKey.notification_config} size="lg">
            {current === 'email' ? <EmailTemplate eventList={eventList} /> : <SMSTemplate eventList={eventList} />}
         </PermissionWrapper>
      </div>
   )
}

export default Notification

export function TagString({ selected }) {
   if (!selected) return null

   function copy(text) {
      navigator.clipboard.writeText(text)
      messageAlert('Амжилттай хуулагдлаа')
   }
   
   return (
      <StyledTagString>
         <div className="title">
            Утга дамжуулах жишээ{' '}
            <TooltipWithTrigger width="300px" content="Загварын агуулга оруулахдаа. Жнь: {{order_id}} гэсэн утга оруулахад энэ утагыг автомат аар авж хэрэглэгчид харуулна" />
         </div>
         {selected &&
            Object.keys(selected.params).map((p, index) => (
               <div key={index} className="tag_items">
                  <span className="label">{selected.params[p]}:</span>{' '}
                  <div onClick={() => copy(`{{${p}}}`)} className="tag_syntax">
                     {`{{ ${p} }}`}
                     <div className="svg_btn">
                        <PiCopySimpleLight />
                     </div>
                  </div>
               </div>
            ))}
      </StyledTagString>
   )
}

export const StyledTagString = styled.div`
   display: flex;
   flex-direction: column;
   gap: 1rem;
   margin-bottom: 2rem;
   .title {
      font-weight: ${(props) => props.theme.fontSemiBold};
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      padding-bottom: 10px;
   }
   .notify_v2 {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
   }
   .tag_items {
      display: flex;
      align-items: center;
      gap: 0.2rem;
      .label {
         color: ${(props) => props.theme.lightTextColor};
      }
      .tag_syntax {
         cursor: pointer;
         font-weight: ${(props) => props.theme.fontBold};
         color: ${(props) => props.theme.mainColor};
         position: relative;
         padding: 8px 10px;
         font-size: ${(props) => props.theme.fs2};
         .svg_btn {
            position: absolute;
            right: -10px;
            top: 0;
            transform: translate(0%, -40%);
            background-color: #fff;
            border-radius: 50%;
            width: 22px;
            height: 22px;
            display: grid;
            place-items: center;
            scale: 0;
            transition: all 0.2s ease;
            cursor: pointer;
            svg {
               color: ${(props) => props.theme.mainColor};
               font-size: 16px;
            }
         }
         &:hover {
            background-color: ${(props) => props.theme.bgHover};
            .svg_btn {
               scale: 1;
            }
         }
      }
   }
`
