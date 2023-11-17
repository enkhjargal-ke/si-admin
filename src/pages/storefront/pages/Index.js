import React, { useState } from 'react';
import { converts } from 'utils/hooks/queriesWithTranlate';
import Header from 'components/layouts/Header';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';
import TableComponent from 'components/Table';
import { qKey } from 'utils/config/queryKeys';
import ModalComp from 'components/library/Modal';
import PageActions from './PageActions';
import { BiDuplicate } from 'react-icons/bi';

const initalModal = { isOpen: false, type: 'add', data: {} };

const Index = (props) => {
   const [selectData, setSelectData] = useState(initalModal);
   const { isLoading, data = [] } = useQuery({ queryKey: [qKey.pages], queryFn: () => request({ url: `page` }) });

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} });
   };

   return (
      <>
         <Header onClick={() => handle(true, 'add', {})} title={props.name} />
         <TableComponent
            isLoading={isLoading}
            data={converts[qKey.pages](data)}
            TableData={Items}
            handle={handle}
            additionbtn={({ data }) => (
               <div onClick={() => handle(true, 'copy', data)} className="action">
                  <BiDuplicate />
               </div>
            )}
         />
         <ModalComp title={props.name} open={selectData.isOpen} onCancel={() => setSelectData({ isOpen: false })}>
            <PageActions handle={handle} selected={selectData} />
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
