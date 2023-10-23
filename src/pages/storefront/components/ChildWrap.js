import React, { Suspense } from 'react';
import Loading from 'components/custom/Loading';
import { Outlet } from 'react-router-dom';
import styled from 'styled-components';

const ChildWrap = () => {
   return  (
      <ContainerContent>
         <Suspense fallback={<Loading load={true} inside={true} />}>
            <Outlet />
         </Suspense>
      </ContainerContent>
   );
};

export default ChildWrap;

const ContainerContent = styled.div`
   position: relative;
   // padding: 0px ${(props) => props.theme.mainPadding}px;
`;