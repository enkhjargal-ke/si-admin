import React, { useEffect, useState } from 'react';
import Tabs from 'components/custom/Tabs';
import { Outlet, useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';

const CollectionTabHeader = ({ data }) => {
   const { storeid, typeid, handle } = useParams();
   const navigate = useNavigate();
   const [current, setCurrent] = useState(data.path);

   useEffect(() => {
      setCurrent(data.path);
   }, [data.path]);

   const onChange = (event) => {
      navigate(`/webspaces/${storeid}/${event}/${typeid}`);
      setCurrent(event);
   };

   return (
      <Container>
         {typeid !== 'new' && !handle && <Tabs activeKey={current} items={data?.tabs} onChange={onChange} />}
         <Outlet />
      </Container>
   );
};

export default CollectionTabHeader;

const Container = styled.div`
   padding-top: 10px;
`;

// const items = [
//    {
//       label: 'Контент удирдах',
//       key: 'collectiontype',
//    },
//    {
//       label: 'Контент оруулах',
//       key: 'collectiondata',
//    },
// ];
