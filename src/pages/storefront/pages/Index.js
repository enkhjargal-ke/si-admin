import React, { useState } from 'react';
import styled from 'styled-components';
import { useQuery } from '@tanstack/react-query';
import request from 'miscs/request';
import Header from 'components/layouts/Header';
import TableComponent from 'components/Table';
import ModalComp from 'components/library/Modal';
import PagesList from './PagesList';

const initalModal = { isOpen: false, type: 'add', data: {} };

const Index = (props) => {
   const [selectData, setSelectData] = useState(initalModal);
   const { isLoading, data = [] } = useQuery({
      queryKey: ['page'],
      queryFn: () => request({ url: `page` }),
   });

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} });
   };

   return (
      <Container>
         <Header onClick={() => handle(true, 'add', {})} title={props.name} />
         <TableComponent isLoading={isLoading} data={data} TableData={Items} handle={handle} additionbtn />
         <ModalComp title={props.name} open={selectData.isOpen} footer={null} onCancel={() => setSelectData({ isOpen: false })}>
            <PagesList handle={handle} selected={selectData} />
         </ModalComp>
      </Container>
   );
};

export default Index;

const Container = styled.div``;

const Items = {
   columns: [
      {
         title: 'Хуудасны нэр',
         dataIndex: 'name',
         key: 'name',
      },
      {
         title: 'Холбоос (slug)',
         dataIndex: 'slug',
         key: 'slug',
      },
   ],
};
