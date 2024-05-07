import React from 'react';
import styled from 'styled-components';
import useCustomSearchParams from 'utils/hooks/CustomSearchParams';
import { Skeleton } from 'components/custom';

const MenuList = ({ menuData, isLoading }) => {
   const [ search, setSearch ] = useCustomSearchParams()

   const navAction = (id) =>{
      setSearch({...search, id:id })
   }

   return (
      <Container>
         {isLoading ? (
            <div className="listitem">
               <Skeleton range={7} styles="margin-bottom:12px;" />
            </div>
         ) : (
            menuData?.data?.map((item, ind) => {
               return (
                  <div onClick={()=>navAction(item.id)} key={ind} className={`listitem one_line ${search.id===item.id?`active`:``}`}>
                     {item.name}
                  </div>
               );
            })
         )}
         {/* <div className="listitem active">lsit item</div> */}
      </Container>
   );
};

export default MenuList;

const Container = styled.div`
   max-height: 100%;
   height: 100%;
   overflow-y:auto;
   background-color: ${(props) => props.theme.boxBackground};
   padding: 20px 0px;
   .listitem {
      padding: 10px 16px;
      font-size: ${(props) => props.theme.fs2};
      font-weight: ${(props) => props.theme.fontSemiBold};
      cursor: pointer;
      margin-bottom: 7px;
      border-left: 3px solid transparent;
      &:hover {
         background-color: ${(props) => props.theme.inputBackground};
      }
   }
   .active {
      background-color: ${(props) => props.theme.lightMainColor};
      color: ${(props) => props.theme.mainColor};
      border-left: 3px solid ${(props) => props.theme.mainColor};
   }
`;
