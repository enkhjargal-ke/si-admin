import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TopMenu from './layout/TopMenu';
import { localRoutes } from '..';
import MainContent from './layout/MainContent';
import styled from 'styled-components';
import MenuList from './layout/MenuList';

const Detailpage = () => {
   const navigate = useNavigate();
   const { translateid } = useParams();

   if (!Object.keys(localRoutes).find((item) => item === translateid)) {
      setTimeout(() => navigate(-1), 2000);
      return <h1>Хуудас олдсонгүй</h1>;
   }
   return (
      <Container>
        <TopMenu localRoutes={localRoutes} />
         <div className="body_section">
            <MenuList />
            <MainContent />
         </div>
      </Container>
   );
};

export default Detailpage;

const Container = styled.div`
   .body_section {
      display: grid;
      grid-template-columns: ${(props) => props.theme.leftMenuWidth}px 1fr;
      height: calc(100dvh - 3.5rem);
      overflow-y: auto;
      poisition: relative;
      z-index: 1;
  }
`;
