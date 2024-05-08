import React, { useState } from 'react';
// import { converts } from 'utils/hooks/queriesWithTranlate';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';
// import TableComponent from 'components/custom/Table';
import { qKey } from 'utils/config/queryKeys';
import { Table } from 'components/custom';

const defaultpag = { pageSize: 10, pageIndex: 0 };
const UserList = () => {
   const [pagination, setPagination] = useState(defaultpag);

   const { isLoading, data } = useQuery({
      queryKey: [qKey.storeuser, JSON.stringify([pagination.pageSize, pagination.pageIndex])],
      queryFn: () =>
         request({
            mainUrl: window.urls.userservice,
            url: `admin/users`,
            searchParams: { pageSize: pagination?.pageSize, page: pagination?.pageIndex + 1 },
         }),
      onSuccess: (resdata) => {
         setPagination({
            pageSize: parseInt(resdata.pagination?.pageSize),
            pageIndex: parseInt(resdata.pagination?.page) - 1,
            total: resdata.pagination?.total,
         });
      },
   });

   return (
      <div>
         <Table
            loading={isLoading}
            columns={columnDef}
            data={data?.users ?? []}
            // action={handle}
            // additionalBtn={({ data }) => (
            //    <div onClick={() => handle(true, 'copy', data)} className="action">
            //       <BiDuplicate />
            //    </div>
            // )}
            // headAction={<Button sizes='sm' onClick={() => handle(true, 'add')} fullradius icon={<IoAdd />} variant="primary">Нэмэх</Button>}
            hideHead
            manualPagination
            pagination={pagination}
            setPagination={setPagination}
         />
      </div>
   );
};

export default UserList;

const columnDef = [
   {
      header: 'Нэр',
      accessorKey: 'firstName',
   },
   {
      header: 'Утасны дугаар',
      accessorKey: 'phoneNumber',
   },
   {
      header: 'Е-mail',
      accessorKey: 'email',
   },
   {
      header: 'Бүртгүүлсэн огноо',
      accessorKey: 'createdAt',
      cell: ({ getValue }) => getValue()?.slice(0, 16)?.replace('T', ' / ') ?? '',
   },
];
