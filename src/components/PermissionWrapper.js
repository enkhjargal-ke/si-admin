import React, { useState } from 'react'
import { Protect } from './svgs/advanced'
import styled from 'styled-components'
import { SlLock } from 'react-icons/sl'
import { TooltipComponent, Dialog, Skeleton } from './custom'
// import { BsExclamationLg } from 'react-icons/bs'
import { CiWifiOff } from 'react-icons/ci'
import { CheckPermission, usePermissions } from 'utils/hooks/useQueries'

// shalgagdsan permission key vvd
export const permissionKey = Object.freeze({
   builder_access: 'builder-access',
   delete_web: 'delete-web',
   edit_web: 'edit-web',
   ecom_product_update: 'ecom-product-update',
   ecom_product_delete: 'ecom-product-delete',
   ecom_product_create: 'ecom-product-create',

   ecom_brand_update: 'ecom-brand-update',
   ecom_brand_delete: 'ecom-brand-delete',
   ecom_brand_create: 'ecom-brand-create',
   
   ecom_category_update: 'ecom-category-update',
   ecom_category_delete: 'ecom-category-delete',
   ecom_category_create: 'ecom-category-create',

   ecom_collection_update: 'ecom-collection-update',
   ecom_collection_delete: 'ecom-collection-delete',
   ecom_collection_create: 'ecom-collection-create',

   ecom_discount_update: 'ecom-discount-update',
   ecom_discount_delete: 'ecom-discount-delete',
   ecom_discount_create: 'ecom-discount-create',

   read_user: 'read-user',
   invite_user: 'invite-user',
   update_user: 'update-user',
   remove_user: 'remove-user',

   read_role: 'read-role',
   create_role: 'create-role',
   delete_role: 'delete-role',
   update_role: 'update-role',
})


const PermissionWrapper = ({ children, fullradius, accessKey, beforeLoad, forceSkip = false, forceOpen = false, ...rest }) => {
   const [isOpen, setIsOpen] = useState(false)
   const { isAccess, permissionLoading, isSuccess } = CheckPermission({ accessKey })
   const { data: listPermission = [], isLoading } = usePermissions()

   // useEffect(()=>{
   //    if(forceOpen){
   //       setIsOpen(forceOpen)
   //    }
   // },[forceOpen])
   // shuud dialog oo ashiglana

   // if (!permissionKey[accessKey]) return children
   if (forceSkip) return children

   if (permissionLoading && isLoading) return beforeLoad ?? <Skeleton height="36px" width="160px" />

   if (isAccess) return children

   const selectedPermission = listPermission.find((item) => item.name === accessKey)

   // buh permission list dotor baihgui bol
   if (!selectedPermission) return children

   const alertprops = { permissionName: selectedPermission?.nameMon, isSuccess }

   if (forceOpen) return <AlertContent size="lg" {...alertprops} />

   return (
      <StyledLockedBtn fullradius={fullradius ?? ''} size={rest.size ?? ``}>
         <TooltipComponent width="380px" content={<AlertContent {...alertprops} />}>
            <div onClick={() => setIsOpen(true)} className="locked_parent">
               {isSuccess ? <SlLock /> : <CiWifiOff />}
            </div>
         </TooltipComponent>

         <Dialog open={isOpen} onCancel={setIsOpen}>
            <AlertContent size="lg" {...alertprops} />
         </Dialog>

         <div className="ghost" onClick={() => setIsOpen(true)} />
         {children}
      </StyledLockedBtn>
   )
}

export default PermissionWrapper

export const AlertContent = ({ size = 'md', permissionName = false, isSuccess }) => {
   return (
      <StyledContent size={size}>
         <Protect />
         <div className="text_parent">
            <div className="main_doc">
               <span className={`alert_text size_${size}`}>{isSuccess ? `Энэ үйлдлийг хийх эрхгүй байна` : `Эрхийг шалгахад алдаа гарлаа`}</span>
               <span className="alert_recommend">{isSuccess ? `Вэбийн эзэмшигч эрхтэй админд хандан эрхээ нэмүүлнэ үү!` : `Та интернэт холболтоо шалгана уу`}</span>
            </div>
            <div className="final_doc">
               {permissionName && isSuccess && (
                  <>
                     <span className="field">Эрхийн тайлбар: </span> <span className="one_line">{permissionName}</span>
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
         color: ${(props) => props.theme.mainColor};
         font-weight: ${(props) => props.theme.fontSemiBold};
         .field {
            font-weight: ${(props) => props.theme.fontSemiBold};
            color: ${(props) => props.theme.lightTextColor};
         }
      }
   }
   .alert_text {
      color: ${(props) => props.theme.warnColor};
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
   width: ${(props) => (props.size === 'lg' ? `100%` : `fit-content`)};
   .lg_content {
      position: absolute;
      z-index: 3;
      left: 50%;
      top: 3rem;
      transform: translateX(-50%);
      border: 1px solid ${(props) => props.theme.dangerColor};
   }
   .ghost {
      position: absolute;
      z-index: 2;
      background-color: ${(props) => props.theme.ghostBg};
      width: 100%;
      height: 100%;
      backdrop-filter: blur(${(props) => (props.size === 'lg' ? `0.5px` : `0px`)}); 
      border-radius: ${(props) => (props.fullradius ? `100px` : props.theme.halfBorderRadius)};
      cursor: pointer;
   }
   .locked_parent {
      position: absolute;
      top: ${(props) => (props.size === 'lg' ? `7rem` : `-12px`)};
      right: ${(props) => (props.size === 'lg' ? `50%` : `-10px`)};;
      transform:translateY(${props=>props.size === 'lg'?`-50%`:`0%`});
      z-index: 3;
      width: ${(props) => (props.size === 'lg' ? `48px` : `26px`)};
      height: ${(props) => (props.size === 'lg' ? `48px` : `26px`)};
      border-radius: 50%;
      background-color: #fff;
      display: grid;
      place-items: center;
      cursor: pointer;
      border: 1px solid ${(props) => props.theme.borderColor};
      svg {
         font-size: ${(props) => (props.size === 'lg' ? `22px` : `17px`)};
         color: ${(props) => props.theme.dangerColor};
         /* stroke-width: 1px; */
      }
   }
`
