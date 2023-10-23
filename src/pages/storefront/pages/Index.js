import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import request from 'utils/request';
import Header from 'components/layouts/Header';
import TableComponent from 'components/Table';
import ModalComp from 'components/library/Modal';
import PagesList from './PagesList';
import { BiDuplicate } from "react-icons/bi"

const initalModal = { isOpen: false, type: 'add', data: {} };

export const usePages = () =>{
   const { isLoading, data = [] } = useQuery({ queryKey: ['page'], queryFn: () => request({ url: `page` }) });
   return { isLoading, data }
}

const Index = (props) => {
   const [selectData, setSelectData] = useState(initalModal);
   const { isLoading, data = [] } = usePages()

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} });
   };

   return (
      <>
         <Header onClick={() => handle(true, 'add', {})} title={props.name} />
         <TableComponent isLoading={isLoading} data={data} TableData={Items} handle={handle} additionbtn={({data}) => <div onClick={() => handle(true, 'copy', data)} className='action'><BiDuplicate /></div>} />
         <ModalComp title={props.name} open={selectData.isOpen} footer={null} onCancel={() => setSelectData({ isOpen: false })}>
            <PagesList handle={handle} selected={selectData} />
         </ModalComp>
      </>
   );
};

export default Index;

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
