import React from 'react';
import styled from 'styled-components';
// import { getData } from 'utils/hooks/queriesWithTranlate';

const MenuList = () => {
   // const { data } = getData({ qKey:'pages', lang:'en' })
   // console.log(data, "00123123123")
   return (
      <Container>
         <div className="listitem active">lsit item</div>
         <div className="listitem">lsit item</div>
         <div className="listitem">lsit item</div>
         <div className="listitem">lsit item</div>
      </Container>
   );
};

export default MenuList;

const Container = styled.div`
   max-height: 100%;
   height: 100%;
   background-color: ${(props) => props.theme.boxBackground};
   padding: 20px 0px;
   .listitem {
      padding: 10px 16px;
      font-size: ${(props) => props.theme.fs3};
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
