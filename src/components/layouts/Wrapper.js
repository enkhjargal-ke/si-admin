import React, { Suspense, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import { setDate } from 'hooks/useAuth';
import { useCookies } from 'react-cookie';
import messageAlert from 'miscs/MessageAlert';
import { useCheckPlan } from 'pages/general/components/useQueryFn';
import TopNav from './TopNav';
// import { getWeb } from 'pages/general/components/useQueryFn';
import Loading from 'miscs/Loading';
import LeftMenu from 'components/layouts/LeftMenu';
import styled from 'styled-components';
// import { AppWrapperStyle } from 'miscs/elements/Styles'

const Wrapper = ({ leftmenu, data, store }) => {
   const { storeid } = useParams();
   const [, setCookie, removeCookie] = useCookies(['webid']);
   // const { webData, isLoading:statusLoad } = getWeb({ storeid })
   const { checkPlan, statusLoad, isError } = useCheckPlan({ id: storeid });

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
      }
   }, [storeid]);

   // if(!webData?.plan?.id && !!storeid && !statusLoad){
   //     messageAlert('Ашиглах хугацаа дууссан байна, Харгалзах багцыг сонгоно уу', 'error')
   //     return <Navigate to={`/plan?webid=${storeid}&type=redirect`} />
   // }

   if (statusLoad && store) return <Loading load={true} inside={true} />;

   if (!checkPlan?.id && !!store && !isError) {
      messageAlert('Ашиглах хугацаа дууссан байна, Харгалзах багцыг сонгоно уу', 'error');
      return <Navigate replace={true} to={`/plan?webid=${storeid}&type=redirect`} />;
   }

   return (
      <AppWrapperStyle leftmenu={leftmenu}>
         <div className="container_main">
            <TopNav />
            <div className="main_parent">
               {leftmenu && <LeftMenu menuData={data} store={store} />}
               <div className={`main_sector ${leftmenu?``:``}`}>
                  <Suspense fallback={<Loading load={true} inside={true} />}>
                     <Outlet />
                  </Suspense>
               </div>
            </div>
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
      height: 100dvh;
      display: flex;
      flex-direction: column;

      .main_parent {
        
         display: flex;
         height: calc(100dvh - ${(props) => props.theme.topNavHeight}px);
         .main_sector {
            position: relative;
            width: ${(props) => (props.leftmenu ? `calc(100% - ${props.theme.leftMenuWidth}px)` : `100%`)};
            height: calc(100dvh - ${(props) => props.theme.topNavHeight}px);
            overflow-y: scroll;
            #section2 {
               scroll-margin-top: 150px;
            }
            #section1 {
               scroll-margin-top: 100px;
            }
         }
      }
   }
`;
