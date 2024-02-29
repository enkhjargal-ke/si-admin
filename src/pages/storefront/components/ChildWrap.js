import React, { Suspense } from 'react';
import { LoadWithSkeleton } from 'components/custom';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import styled from 'styled-components';
import RouteHeader from 'components/RouteHeader';

const ChildWrap = ({ asset }) => {
   const loc = useLocation();
   const navigate = useNavigate();
   const { storeid } = useParams();
   const activeName = asset?.subMenu?.find((item) => loc.pathname.replace(`/webspaces/${storeid}/${asset.path}/`, '') === item.path)?.name;

   return (
      <ContainerContent>
         {asset?.chainHead && activeName && (
            <RouteHeader
               className="custom_header"
               height="auto"
               data={[
                  { title: asset?.name, onClick: () => navigate(`/webspaces/${storeid}/settings`) },
                  {
                     title: activeName,
                     isActive: true,
                  },
               ]}
            />
         )}
         <Suspense fallback={<LoadWithSkeleton type="content" load={true} />}>
            <Outlet />
         </Suspense>
      </ContainerContent>
   );
};

export default ChildWrap;

const ContainerContent = styled.div`
   position: relative;
   .custom_header {
      padding: 14px 0px 0px 0px;
      font-size: ${(props) => props.theme.fs};
   }
   // padding: 0px ${(props) => props.theme.mainPadding}px;
`;
