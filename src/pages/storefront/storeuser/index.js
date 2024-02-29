import React from 'react';
import { HeadTitle } from 'utils/elements/Styles';
import styled from 'styled-components';
import UserList from './UserList';

const index = (props) => {
   return (
      <Container>
         <HeadTitle className="v2">
            <div className="text">{props.name}</div>
         </HeadTitle>
         <UserList />
      </Container>
   );
};

export default index;

const Container = styled.div`
   .section {
   }
   .v2 {
      padding: 20px 0px;
      .text {
         font-size: ${(props) => props.theme.fs5};
      }
   }
`;