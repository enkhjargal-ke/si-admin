import React from 'react';
import Header from 'components/layouts/Header';
import UserList from './UserList';

const index = (props) => {
   return (
      <>
         <Header headerAsset={props?.headerAsset} title={props.name} />
         <UserList />
      </>
   );
};

export default index;