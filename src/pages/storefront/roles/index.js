import React, { useState } from 'react';
import Header from 'components/layouts/Header';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';
import { Table, TagActive, Dialog } from 'components/custom';
import RolesHandle from './Action';
import { qKey } from 'utils/config/queryKeys';

const initalModal = { isOpen: false, type: 'add', data: {} };

const RolesPage = (props) => {
   const [selectData, setSelectData] = useState(initalModal);
   const { isLoading, data = [] } = useQuery({ queryKey: [qKey.role], queryFn: () => request({ mainUrl: window.urls.auth, url: `role` }) });

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} });
   };

   return (
      <>
         <Header headerAsset={props?.headerAsset} onClick={() => handle(true, 'add', {})} title={props.name} />
         <Table loading={isLoading} action={handle} data={data} columns={ColumnDef} />
         <Dialog title="Хэрэглэгч эрх" width={selectData.type==="delete"?500:800} open={selectData.isOpen} onCancel={() => setSelectData({ isOpen: false })}>
            <RolesHandle handle={handle} selected={selectData} />
         </Dialog>
      </>
   );
};

export default RolesPage;

const ColumnDef = [
   {
      header: 'Хэрэглэгчийн эрх',
      accessorKey: 'name',
   },
   {
      header: 'Тайлбар',
      accessorKey: 'description',
   },
   {
      header: 'Хэрэглэгчид',
      accessorKey: 'permissions',
      cell: ({ getValue }) => (
         <TagActive isActive>{getValue()?.length}</TagActive>
      ),
   },
];
// permissions
