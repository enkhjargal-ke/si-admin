import React, { Suspense, useEffect } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import { setDate, useTheme, useWarning, useOrderNotify } from 'utils/hooks/useZustand'
import { useCookies } from 'react-cookie'
import messageAlert from 'utils/MessageAlert'
import { useCheckPlan } from 'pages/general/components/useQueryFn'
const TopNav = React.lazy(() => import('./TopNav'))
const LeftMenu = React.lazy(() => import('components/layouts/LeftMenu'))
import { LoadWithSkeleton } from 'components/custom'
import styled from 'styled-components'
import { useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import NotificiationContent from 'components/NotificiationContent'
import { qKey } from 'utils/config/queryKeys'
import { CheckPermission } from 'utils/hooks/useQueries'
import { permissionKey } from 'components/PermissionWrapper'
import { useOrderSocket } from 'utils/hooks/SocketHooks'

const Wrapper = ({ withStore }) => { //data
   const { setWarnAssets } = useWarning()
   const { setOrder } = useOrderNotify()
   // const { isFrame } = useFrame();
   const { storeid, translateid } = useParams()

   useOrderSocket({ enabled: !withStore })

   const { menuOpen, setMainPadding, mainPadding } = useTheme()
   const [cookie, setCookie, removeCookie] = useCookies(['webid', 'defaultLang'])
   const { checkPlan, statusLoad, isError } = useCheckPlan({ id: storeid })

   const { isAccess } = CheckPermission({ accessKey: permissionKey.payment_credential, webid: cookie.webid })

   useQuery({
      queryKey: [qKey.credential, cookie.webid],
      enabled: 'undefined' !== typeof cookie.webid && isAccess,
      queryFn: () => request({ url: `credential`, mainUrl: window.urls.payment }),
      onSuccess: (resdata) => {
         if (resdata.length > 0) {
            setWarnAssets({ key: 'payment', isActive: false })
            return
         }
         setWarnAssets({ key: 'payment', isActive: true })
      },
   })

   const { isAccess: isOrderConfigCreateAccess } = CheckPermission({ accessKey: permissionKey.order_config, webid: cookie.webid })

   useQuery({
      queryKey: [qKey.orderconfig, cookie.webid],
      enabled: 'undefined' !== typeof cookie.webid && isOrderConfigCreateAccess,
      queryFn: () => request({ mainUrl: window.urls.order, url: `config/${cookie.webid}`, fullResponse: true }),
      onSuccess: (resdata) => {
         if (resdata?.data) {
            setWarnAssets({ key: qKey.orderconfig, isActive: false })
            return
         }
         //end data ireegui bol warning ogj baigaa
         setWarnAssets({ key: qKey.orderconfig, isActive: true })
      },
   })

   useEffect(() => {
      if (translateid) {
         setMainPadding(false)
      } else {
         if (!storeid) {
            setMainPadding(false)
            return
         }
         setMainPadding(true)
      }
   }, [translateid, storeid])

   useEffect(() => {
      if (storeid) {
         setCookie('webid', storeid, {
            path: '/',
            expires: setDate(),
            domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN,
            sameSite: 'lax',
         })
      } else {
         removeCookie('webid', { path: '/', domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN, sameSite: 'Lax' })
         removeCookie('defaultLang', { path: '/', domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN, sameSite: 'Lax' })

         // clear zustand state
         setWarnAssets({ key: qKey.orderconfig, isActive: false })
         setOrder({ orderInfo: [], activeUserCount: 1 })
      }
   }, [storeid])

   if (statusLoad && storeid) return <LoadWithSkeleton type="withlefttmenu" load={true} />

   if (!checkPlan?.id && !!storeid && !isError) {
      messageAlert('Ашиглах хугацаа дууссан байна, Харгалзах багцыг сонгоно уу', 'error')
      return <Navigate replace={true} to={`/plan?webid=${storeid}&type=redirect`} />
   }

   return (
      <AppWrapperStyle storeid={storeid ? 'true' : ''} mainPadding={mainPadding ? 'true' : ``} menuOpen={menuOpen ? 'true' : ``}>
         <div className="container_main">
            <Suspense fallback={<LoadWithSkeleton type="withtoptmenu" load={true} />}>
               {!storeid && <TopNav />}
               <div className="main_parent">
                  <Suspense fallback={<LoadWithSkeleton type="withlefttmenu" load={true} />}>
                     {storeid && <LeftMenu  />} 
                     {/* menuData={data} */}
                     <div className={`main_sector`}>
                        <NotificiationContent />
                        <div className="content_body__main">
                           <Suspense fallback={<LoadWithSkeleton type="content" load={true} />}>
                              {/* <Outlet context={{  setHideMenu: setFullpage }} /> */}
                              <Outlet />
                           </Suspense>
                        </div>
                     </div>
                  </Suspense>
               </div>
            </Suspense>
         </div>
      </AppWrapperStyle>
   )
}

export default Wrapper

const AppWrapperStyle = styled.div`
   display: flex;
   justify-content: center;
   .container_main {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      .main_parent {
         display: flex;
         // height: calc(100dvh - ${(props) => (props.mainPadding ? 0 : props.theme.topNavHeight)}px);
         height: 100dvh;
         .main_sector {
            position: relative;
            width: ${(props) => (props.storeid ? `calc(100dvw - ${props.menuOpen ? props.theme.leftMenuWidth : props.theme.menuHideWidth}px)` : `100%`)};
            max-height: 100%;
            height: 100%;
            overflow-y: auto;
            overflow-x: auto;
            // @media max-width(760px){
            //    overflow-x: auto;
            // }
            #section2 {
               scroll-margin-top: 150px;
            }
            #section1 {
               scroll-margin-top: 100px;
            }
            .content_body__main {
               padding: 0px ${(props) => (props.mainPadding ? props.theme.mainPadding : 15)}px;
               // max-width: ${(props) => (props.storeid && props.mainPadding ? `1248px` : `100%`)};
               min-width: 1048px;
               margin: 0 auto;
            }
         }
         .main_embed {
            width: 100%;
         }
      }
   }
`
