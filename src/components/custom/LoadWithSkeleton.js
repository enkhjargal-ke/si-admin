import React from 'react';
import styled from 'styled-components';
import Skeleton from './Skeleton';

// leftwithhome | content
const LoadWithSkeleton = ({ load, type }) => {
   if (!load) return;

   return (
      <StyledLoad>
         {type === 'content' ? <Content /> : null}
         {type === 'withtoptmenu' ? <WithMenu /> : null}
         {type === 'withlefttmenu' ? <TopLeftMenu /> : null}
         {type === 'middlecard' ? <Midcard /> : null}
      </StyledLoad>
   );
};

export default LoadWithSkeleton;

const StyledLoad = styled.div`
   width: 100%;
`;

const Midcard = ({ padding }) => {
   return (
      <StyledMidcard padding={padding}>
         <Skeleton width="470px" height="400px" />
      </StyledMidcard>
   );
};

const StyledMidcard = styled.div`
   padding: ${props=> props.padding??`25px 10px 50px 10px`};
   height: 100dvh;
   width:100dvw;
   display: grid;
   place-items:center;
`;

const Content = ({ padding }) => {
   return (
      <StyledContent padding={padding}>
         <div className="header">
            <Skeleton width="40%" height="100%" />
            <Skeleton width="20%" height="100%" />
         </div>
         <Skeleton width="100%" height="auto" />
      </StyledContent>
   );
};

const StyledContent = styled.div`
   padding: ${props=> props.padding??`25px 10px 50px 10px`};
   height: 100dvh;
   display: grid;
   grid-template-rows: 45px 1fr;
   grid-gap: 30px;
   width:100%;
   .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
   }
`;

const WithMenu = () => {
   return (
      <StyledHome>
         <Skeleton width="100%" height="auto" />;
         <Content padding="0px 130px" />
      </StyledHome>
   );
};
const StyledHome = styled.div`
   width: 100%;
   height: 100dvh;
   display: grid;
   grid-template-rows: 42px 1fr;
   grid-gap: 10px;
`;

const TopLeftMenu = () => {
   return (
      <StyledLeftMenu>
         <Skeleton width="auto" height="100dvh" />
         <Content />
      </StyledLeftMenu>
   );
};

const StyledLeftMenu = styled.div`
   width: 100%;
   height: 100dvh;
   display: grid;
   grid-template-columns: ${props=>props.theme.leftMenuWidth??`300`}px 1fr;
   grid-gap: 45px;
   padding-right:45px;
`
