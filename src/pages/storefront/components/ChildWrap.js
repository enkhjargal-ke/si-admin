import React, { Suspense } from 'react';
import { LoadWithSkeleton } from 'components/custom';
import { Outlet } from 'react-router-dom';
import styled from 'styled-components';

const ChildWrap = () => {
   return (
      <ContainerContent>
         <Suspense fallback={<LoadWithSkeleton type="content" load={true} />}>
            <Outlet />
         </Suspense>
      </ContainerContent>
   );
};

export default ChildWrap;

const ContainerContent = styled.div`
   position: relative;
   // .custom_header {
   //    padding: 14px 0px 0px 0px;
   //    font-size: ${(props) => props.theme.fs};
   // }
   // padding: 0px ${(props) => props.theme.mainPadding}px;
`;
