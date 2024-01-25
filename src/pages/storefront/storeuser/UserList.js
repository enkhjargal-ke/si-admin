import React from 'react';
// import { converts } from 'utils/hooks/queriesWithTranlate';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';
// import TableComponent from 'components/custom/Table';
import { qKey } from 'utils/config/queryKeys';
import { Table } from 'components/custom';

const UserList = () => {
   const { isLoading, data } = useQuery({
      queryKey: [qKey.storeuser],
      queryFn: () => request({ mainUrl: window.urls.userservice, url: `admin/users` }),
   });

   return (
      <div>
         <Table
            loading={isLoading}
            columns={columnDef}
            // action={handle}
            data={data?.users ?? []}
            // additionalBtn={({ data }) => (
            //    <div onClick={() => handle(true, 'copy', data)} className="action">
            //       <BiDuplicate />
            //    </div>
            // )}
            // headAction={<Button sizes='sm' onClick={() => handle(true, 'add')} fullradius icon={<IoAdd />} variant="primary">Нэмэх</Button>}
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
      cell: ({ getValue }) => getValue()?.slice(0, 16)?.replace("T", " / ")??'',
   },
];
