import React, { Suspense, useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import { setDate } from 'utils/hooks/useZustand';
import { useCookies } from 'react-cookie';
import messageAlert from 'utils/MessageAlert';
import { useCheckPlan } from 'pages/general/components/useQueryFn';
// import TopNav from './TopNav';
const TopNav = React.lazy(() => import('./TopNav'));
const LeftMenu = React.lazy(() => import('components/layouts/LeftMenu'));
// import { getWeb } from 'pages/general/components/useQueryFn';
import { LoadWithSkeleton } from 'components/custom';
import styled from 'styled-components';
// import { AppWrapperStyle } from 'miscs/elements/Styles'

const Wrapper = ({ data, mainPath }) => {
   const [fullpage, setFullpage] = useState({ menuHide: false, sectorFull: false });
   const isMain = mainPath === 'webspaces';
   const { storeid, translateid } = useParams();
   const [, setCookie, removeCookie] = useCookies(['webid', 'defaultLang']);
   // const { webData, isLoading:statusLoad } = getWeb({ storeid })
   const { checkPlan, statusLoad, isError } = useCheckPlan({ id: storeid });

   useEffect(() => {
      if (translateid) {
         setFullpage({ menuHide: true, sectorFull: true });
      } else {
         setFullpage({ menuHide: false, sectorFull: false });
      }
   }, [translateid]);

   useEffect(() => {
      if (storeid) {
         setCookie('webid', storeid, {
            path: '/',
            expires: setDate(),
            domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN,
            sameSite: 'Lax',
         });
      } else {
         removeCookie('webid', { path: '/', domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN, sameSite: 'Lax' });
         removeCookie('defaultLang', { path: '/', domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN, sameSite: 'Lax' });
      }
   }, [storeid]);

   // if(!webData?.plan?.id && !!storeid && !statusLoad){
   //     messageAlert('Ашиглах хугацаа дууссан байна, Харгалзах багцыг сонгоно уу', 'error')
   //     return <Navigate to={`/plan?webid=${storeid}&type=redirect`} />
   // }

   if (statusLoad && storeid) return <LoadWithSkeleton type="withlefttmenu" load={true} />;

   if (!checkPlan?.id && !!storeid && !isError) {
      messageAlert('Ашиглах хугацаа дууссан байна, Харгалзах багцыг сонгоно уу', 'error');
      return <Navigate replace={true} to={`/plan?webid=${storeid}&type=redirect`} />;
   }

   const temp = storeid && !fullpage.sectorFull;

   // main path ntr iig zasaad zustand aar hii
   return (
      <AppWrapperStyle storeid={temp ? temp?.toString() : ``} main={isMain ? isMain.toString() : ''}>
         <div className="container_main">
            <Suspense fallback={<LoadWithSkeleton type="withtoptmenu" load={true} />}>
               {!storeid && <TopNav />}
               <div className="main_parent">
                  {/* <LoadWithSkeleton type="withlefttmenu" load={true} /> */}
                  <Suspense fallback={<LoadWithSkeleton type="withlefttmenu" load={true} />}>
                     {storeid && isMain && <LeftMenu menuData={data} hideMenu={fullpage.menuHide} />}
                     <div className={`main_sector`}>
                        <Suspense fallback={<LoadWithSkeleton type="content" load={true} />}>
                           <Outlet context={{ mainPath: mainPath, setHideMenu: setFullpage }} />
                           {/* <Outlet context={[mainPath]} /> */}
                        </Suspense>
                     </div>
                  </Suspense>
               </div>
            </Suspense>
         </div>
      </AppWrapperStyle>
   );
};

export default Wrapper;

const AppWrapperStyle = styled.div`
   display: flex;
   justify-content: center;
   .container_main {
      width: 100%;
      height: ${(props) => (props.main ? `100dvh` : `100%`)};
      display: flex;
      flex-direction: column;
      .main_parent {
         display: flex;
         // height: calc(100dvh - ${(props) => (props.storeid ? 0 : props.theme.topNavHeight)}px);
         height: 100dvh;
         .main_sector {
            position: relative;
            width: ${(props) => (props.storeid && props.main ? `calc(100dvw - ${props.theme.leftMenuWidth}px)` : `100%`)};
            padding: 0px ${(props) => (props.storeid ? props.theme.mainPadding : 0)}px;
            max-height: 100%;
            height: 100%;
            overflow-y: auto;
            #section2 {
               scroll-margin-top: 150px;
            }
            #section1 {
               scroll-margin-top: 100px;
            }
         }
         .main_embed {
            width: 100%;
         }
      }
   }
`;

// {
//    name : "asd defname"
//    trans: {
//       "mn": {
//          "name": "asd defname"
//       },
//       "en": {
//          "name": "en_name"
//       }
//    }
// }
