import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TopMenu from './layout/TopMenu';
import { useQuery } from '@tanstack/react-query';
import request from 'utils/request';
import EmptyState from 'components/EmptyState';
import { Empty } from 'components/svgs/advanced';
import { localRoutes, fetchLanguages } from '..';
import useCustomSearchParams from 'utils/hooks/CustomSearchParams';
// import MainContent from './layout/MainContent';
import styled from 'styled-components';
import MenuList from './layout/MenuList';
// import { qKey } from 'utils/config/queryKeys';

const Detailpage = () => {
   const [menuData, setMenuData] = useState({});
   const [search, setSearch] = useCustomSearchParams();
   const navigate = useNavigate();
   const { translateid, storeid } = useParams();

   if (!Object.keys(localRoutes).find((item) => item === translateid)) {
      setTimeout(() => navigate(-1), 2000);
      return <h1>Хуудас олдсонгүй</h1>;
   }


   function settle(resdata, formatteddata) {
      const addition = { isLoading: isLoading, translateid: translateid };
      if (resdata?.at(0) && !search.id) {
         setSearch({ ...search, id: formatteddata?.at(0)?.id });
      }
      setMenuData({ ...addition, data: formatteddata });
   }

   const { isLoading } = useQuery({
      queryKey: [translateid],
      queryFn: () => request(localRoutes[translateid]?.fetchBody),
      onSuccess: (resdata) => {
         localRoutes[translateid]?.afterSuccess(resdata, settle)
      },
   });

   const Component = localRoutes[translateid]?.Component;

   return (
      <Container>
         <TopMenu {...{ localRoutes, translateid, storeid }} />
         {(!isLoading && !menuData?.data) || menuData?.data?.length === 0 ? (
            <EmptyState margin="25px" icon={<Empty />} title={`Орчуулах контент байхгүй байна`} />
         ) : (
            <div className="body_section">
               <MenuList {...{ menuData, isLoading }} />
               <Component {...{ translateid, }} assets={localRoutes[translateid]?.assets??undefined} values={localRoutes[translateid]?.values??undefined} />
            </div>
         )}
      </Container>
   );
};

export default Detailpage;

const Container = styled.div`
   .body_section {
      display: grid;
      grid-template-columns: ${(props) => props.theme.leftMenuWidth - 20}px 1fr;
      height: calc(100dvh - 3.5rem);
      overflow-y: auto;
      position: relative;
      z-index: 1;
   }

   // background: radial-gradient( circle at 64% 42%,  #17262f 0, #18171c 57%, #141414 100%);
`;

export const TableHeader = ({ blank }) => {
   const [search] = useCustomSearchParams();
   const { storeid } = useParams();
   // const langlist = queryData('storelangs', storeid);
   const { data: langlist } = fetchLanguages({ storeid: storeid });
   const found = langlist?.languages?.find((item) => item.key === search.secLang);

   return (
      <>
         <colgroup>
            <col width="200px" />
            <col />
            <col />
            <col width="110px" />
         </colgroup>
         <StyledTableHead blank={blank ? blank.toString() : ``}>
            <tr>
               <th></th>
               <th>
                  {!blank && (
                     <StyledHead>
                        <img src={`https://static-storage.siro.mn/country-flags/mn.svg`} alt="" />
                        Монгол
                     </StyledHead>
                  )}
               </th>
               <th>
                  {!blank && (
                     <StyledHead>
                        <img src={found?.img ?? `https://static-storage.siro.mn/country-flags/mn.svg`} alt={found?.name ?? `image`} />
                        {found?.name}
                     </StyledHead>
                  )}
               </th>
               <th></th>
            </tr>
         </StyledTableHead>
      </>
   );
};

const StyledTableHead = styled.thead`
   background-color: ${(props) => props.theme.bgHover};
   th {
      ${(props) => (props.blank ? `padding:0px !important; border:none !important;` : ``)}
   }
`;

const StyledHead = styled.div`
   border-radius: ${(props) => props.theme.halfBorderRadius};
   cursor: pointer;
   display: flex;
   align-items: center;
   gap: 2px;
   font-size: ${(props) => props.theme.fs};
   font-weight: ${(props) => props.theme.fontSemiBold};
   color: ${(props) => props.theme.lightTextColor};
   background-color: ${(props) => props.theme.bgHover};
   img {
      margin-right: 8px;
      width: 17px;
      height: 17px;
      object-fit: contain;
   }
   svg {
      color: ${(props) => props.theme.lightTextColor};
      font-size: 18px;
   }
`;
