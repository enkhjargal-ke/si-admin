import React from 'react';
import { useQuery } from '@tanstack/react-query';
import request from 'utils/request';
import EmptyState from 'components/EmptyState';
import { qKey } from 'utils/config/queryKeys';
import Header from 'components/layouts/Header';
import { Table, TagActive } from 'components/custom';

const OrderStatus = ({ name }) => {
   
   const { data: StatusData = [], isLoading } = useQuery({
      queryKey: [qKey.orderstatus], //JSON.stringify(pagination)
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'local-status',
         }),
   });

   return (
      <>
         <Header title={name} />
         {StatusData.length === 0 && !isLoading ? (
            <EmptyState title="Төлөв олдсонгүй" />
         ) : (
            <Table loading={isLoading} columns={columnDef} data={StatusData} />
         )}
      </>
   );
};

export default OrderStatus;

const columnDef = [
   {
      header: 'Код',
      accessorKey: 'status_key',
   },
   {
      header: 'Төлөвийн нэр',
      accessorKey: 'status_name',
   },
   {
      header: 'Тайлбар',
      accessorKey: 'description',
   },
   {
      header: 'E-мэйл',
      accessorKey: 'notify_email',
      size: 60,
      cell: ({ getValue }) => {
         return <TagActive isActive={getValue()}>{getValue() ? `Тийм` : `Үгүй`}</TagActive>;
      },
   },
   {
      header: 'Мессэж',
      accessorKey: 'notify_sms',
      size: 60,
      cell: ({ getValue }) => {
         return <TagActive isActive={getValue()}>{getValue() ? `Тийм` : `Үгүй`}</TagActive>;
      },
   },
   {
      header: 'Вэб мэдэгдэл',
      accessorKey: 'notify_web',
      size: 60,
      cell: ({ getValue }) => {
         return <TagActive isActive={getValue()}>{getValue() ? `Тийм` : `Үгүй`}</TagActive>;
      },
   },
];
