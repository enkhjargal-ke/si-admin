import React, { useEffect, useState } from 'react';
import { Tabs } from 'antd';
import { MailOutlined } from '@ant-design/icons';
import { Outlet, useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';

const CollectionTabHeader = () => {
    const { storeid, typeid } = useParams()
   const navigate = useNavigate();
   const [current, setCurrent] = useState('collectiontype');

   useEffect(()=>{
    setCurrent('collectiontype')
   },[typeid])

   const onChange = (event) => {
      navigate(`/webspaces/${storeid}/${event}/${typeid}`)
      setCurrent(event)
   };

   return (
      <Container>
         {typeid !== "new" &&  <Tabs size="small" defaultActiveKey={current} items={items} onChange={onChange} />}
         <Outlet />
      </Container>
   );
};

export default CollectionTabHeader;

const Container = styled.div`
   padding-top:10px;
`

const items = [
   {
      label: 'Контент удирдах',
      key: 'collectiontype',
      icon: <MailOutlined />,
   },
   {
      label: 'Контент бэлдэх',
      key: 'collectiondata',
      icon: <MailOutlined />,
   },
];
