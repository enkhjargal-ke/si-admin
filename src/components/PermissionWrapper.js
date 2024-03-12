import React, { useState } from 'react'
import { Protect } from './svgs/advanced'
import styled from 'styled-components'
import { SlLock } from 'react-icons/sl'
import { TooltipComponent, Dialog, Skeleton } from './custom'
import { CheckPermission, usePermissions } from 'utils/hooks/useQueries'


// shalgagdsan permission key vvd
export const permissionKey = Object.freeze({
   builder_access: 'builder-access',
   delete_web: 'delete-web',
   edit_web: 'edit-web',
})

const PermissionWrapper = ({ children, fullradius, accessKey, beforeLoad }) => {
   const [isOpen, setIsOpen] = useState(false)
   const { isAccess, permissionLoading } = CheckPermission({ accessKey })
   const { data: listPermission = [] } = usePermissions()

   // if (!permissionKey[accessKey]) return children

   if (permissionLoading) return beforeLoad ?? <Skeleton height="36px" width="160px" />

   if (isAccess) return children
   
   const permissionName = listPermission.find((item) => item.name === accessKey)?.nameMon

   return (
      <StyledLockedBtn fullradius={fullradius ?? ''}>
         <TooltipComponent width="380px" content={<AlertContent permissionName={permissionName} />}>
            <div onClick={() => setIsOpen(true)} className="locked_parent">
               <SlLock />
            </div>
         </TooltipComponent>
         <Dialog open={isOpen} onCancel={setIsOpen}>
            <AlertContent size="lg" permissionName={permissionName} />
         </Dialog>
         <div className="ghost" onClick={() => setIsOpen(true)} />
         {children}
      </StyledLockedBtn>
   )
}

export default PermissionWrapper

const AlertContent = ({ size = 'md', permissionName = false }) => {
   return (
      <StyledContent size={size}>
         <Protect />
         <div className="text_parent">
            <div className="main_doc">
               <span className={`alert_text size_${size}`}>Энэ үйлдлийг хийх эрхгүй байна</span>
               <span className="alert_recommend">Вэбийн эзэмшигч эрхтэй админд хандан эрхээ нэмүүлнэ үү!</span>
            </div>
            <div className="final_doc">
               {permissionName && (
                  <>
                     <span className="field">Эрхийн нэр: </span> <span className="one_line">{permissionName}</span>
                  </>
               )}
            </div>
         </div>
      </StyledContent>
   )
}

const StyledContent = styled.div`
   display: grid;
   grid-template-columns: auto 1fr;
   gap: 30px;
   padding: 5px 0px;
   svg {
      min-width: min-content;
   }
   .text_parent {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      .main_doc {
         display: flex;
         flex-direction: column;
         gap: 12px;
      }
      .final_doc {
         display: grid;
         grid-template-columns: auto 1fr;
         align-items: center;
         gap: 12px;
         .field {
            font-weight: ${(props) => props.theme.fontSemiBold};
            color: ${(props) => props.theme.lightTextColor};
         }
      }
   }
   .alert_text {
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .size_md {
      font-size: ${(props) => props.theme.fs2};
   }
   .size_lg {
      font-size: ${(props) => props.theme.fs5};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .alert_recommend {
      font-size: 12px;
      /* text-align: center; */
      color: ${(props) => props.theme.lightTextColor};
      font-style: italic;
   }
`

const StyledLockedBtn = styled.div`
   position: relative;
   width: fit-content;
   .ghost {
      position: absolute;
      z-index: 2;
      background-color: ${(props) => props.theme.ghostBg};
      width: 100%;
      height: 100%;
      border-radius: ${(props) => (props.fullradius ? `100px` : props.theme.halfBorderRadius)};
      cursor: pointer;
   }
   .locked_parent {
      position: absolute;
      top: -12px;
      right: -10px;
      z-index: 3;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background-color: #fff;
      display: grid;
      place-items: center;
      cursor: pointer;
      border: 1px solid ${(props) => props.theme.borderColor};
      svg {
         font-size: 15px;
         color: ${(props) => props.theme.dangerColor};
         stroke-width: 20px;
      }
   }
`
