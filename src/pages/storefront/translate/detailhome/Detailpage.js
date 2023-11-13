import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TopMenu from './layout/TopMenu';
import { useQuery } from '@tanstack/react-query';
import request from 'utils/request';
import { localRoutes } from '..';
import MainContent from './layout/MainContent';
import styled from 'styled-components';
import MenuList from './layout/MenuList';
import { converts } from 'utils/hooks/queriesWithTranlate';
import { mKey } from 'utils/config/queryKeys';

const Detailpage = () => {
   const navigate = useNavigate();
   const { translateid, storeid } = useParams();

   if (!Object.keys(localRoutes).find((item) => item === translateid)) {
      setTimeout(() => navigate(-1), 2000);
      return <h1>Хуудас олдсонгүй</h1>;
   }

   const [menuData, setMenuData] = useState({});

   const { isLoading } = useQuery({
      queryKey: [translateid],
      queryFn: () => request({ url: `page` }),
      onSuccess: (resdata) => {
         setMenuData({ isLoading:isLoading, translateid:translateid, data: converts[mKey.pages](resdata) })
      },
   });
 
   return (
      <Container>
         <TopMenu localRoutes={localRoutes} {...{ translateid, storeid }} />
         <div className="body_section">
            <MenuList menuData={menuData} isLoading={isLoading} />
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
