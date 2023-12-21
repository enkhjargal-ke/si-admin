import React, { useState } from 'react';
// import { converts } from 'utils/hooks/queriesWithTranlate';
import Header from 'components/layouts/Header';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';
import { qKey } from 'utils/config/queryKeys';
import { Dialog, Table } from 'components/custom';
import Action from './Action';
import EmptyState from 'components/EmptyState';
import { Empty } from 'components/svgs/advanced';

const initalModal = { isOpen: false, type: 'add', data: {} };

const Brand = (props) => {
   const [selectData, setSelectData] = useState(initalModal);
   const { isLoading, data } = useQuery({
      queryKey: [qKey.brand],
      queryFn: () => request({ url: `brand`, mainUrl: window.urls.product })
   });

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} });
   };

   return (
      <>
         <Header onClick={() => handle(true, 'add', {})} title={props.name} />
         {data?.length === 0 ? (
            <EmptyState
               icon={<Empty />}
               action={() => handle(true, 'add', {})}
               title="Анхны брэнд үүсгэх"
               actionTitle={`Шинэ брэнд`}
            />
         ) : (
            <Table
               loading={isLoading}
               columns={columnDef}
               action={handle}
               data={data?.map((item) => ({ id: item?._id, ...item?._source }))}
            />
         )}

         <Dialog
            width={550}
            title={props.name}
            open={selectData.isOpen}
            drawer
            onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}
         >
            <Action handle={handle} selected={selectData} />
         </Dialog>
      </>
   );
};

export default Brand;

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
