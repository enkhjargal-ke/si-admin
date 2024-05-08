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
import { initialAction } from 'utils/config/enums';
import { permissionKey } from 'components/PermissionWrapper'


const defaultpag = { pageSize: 10, pageIndex: 0 };

const Brand = (props) => {
   const [pagination, setPagination] = useState(defaultpag);
   const [selectData, setSelectData] = useState(initialAction);
   const { isLoading, data, refetch } = useQuery({
      queryKey: [qKey.brand, JSON.stringify([pagination.pageSize, pagination.pageIndex])],
      queryFn: () =>
         request({
            url: `brand`,
            fullResponse: true,
            mainUrl: window.urls.product,
            searchParams: { size: pagination?.pageSize, page: pagination?.pageIndex + 1 },
         }),
      onSuccess: (resdata) => {
         setPagination({ pageSize: resdata.meta?.size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.itemCount });
      },
   });

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} });
   };

   function defaultFunc(){
      if(pagination.pageIndex > 0){
         setPagination(defaultpag)
         return
      }
      refetch()
   }

   return (
      <>
         <Header protectedKey={permissionKey.ecom_brand_create} headerAsset={props?.headerAsset} onClick={() => handle(true, 'add', {})} title={props.name} />
         {data?.length === 0 ? (
            <EmptyState icon={<Empty />} action={() => handle(true, 'add', {})} title="Анхны брэнд үүсгэх" actionTitle={`Шинэ брэнд`} />
         ) : (
            <Table
               hideHead
               action={handle}
               loading={isLoading}
               columns={columnDef}
               data={data?.data?.map((item) => ({ id: item._id, ...item?._source }))}
               manualPagination
               pagination={pagination}
               setPagination={setPagination}
            />
         )}

         <Dialog
            width={550}
            title={props.name}
            open={selectData.isOpen}
            drawer={selectData.type !=='delete'}
            onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}
         >
            <Action handle={handle} selected={selectData} refetch={defaultFunc} />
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
