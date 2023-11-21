import React, { useState } from 'react';
import { converts } from 'utils/hooks/queriesWithTranlate';
import Header from 'components/layouts/Header';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';
// import TableComponent from 'components/Table';
import TableComponent from 'components/custom/Table';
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
            loading={isLoading}
            columns={columnDef}
            action={handle}
            data={converts[qKey.pages](data)}
            additionalBtn={({ data }) => (
               <div onClick={() => handle(true, 'copy', data)} className="action">
                  <BiDuplicate />
               </div>
            )}
            // headAction={<Button sizes='sm' onClick={() => handle(true, 'add')} fullradius icon={<IoAdd />} variant="primary">Нэмэх</Button>}
         />
         <ModalComp title={props.name} open={selectData.isOpen} onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}>
            <PageActions handle={handle} selected={selectData} />
         </ModalComp>
      </>
   );
};

export default Index;

const columnDef = [
   {
      header: 'Хуудасны нэр',
      accessorKey: 'name',
   },
   {
      header: 'Холбоос (slug)',
      accessorKey: 'slug',
   },
];
