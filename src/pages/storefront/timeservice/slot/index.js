import { useQuery } from '@tanstack/react-query';
import { Dialog, Table } from 'components/custom';
import EmptyState from 'components/EmptyState';
import Header from 'components/layouts/Header';
import { Empty } from 'components/svgs/advanced';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { qKey } from 'utils/config/queryKeys';
import { WrapperBox } from 'utils/elements/Styles';
import request from 'utils/request';
import Action from './Action';
const initalModal = { isOpen: false, type: 'add', data: {} };

const index = (props) => {
   const navigate = useNavigate();

   const { data = [], isLoading } = useQuery({
      queryKey: [qKey.slot],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `slot/list`,
            method: 'post',
            body: {
               //    service_id: serviceid,
            },
         }),
   });

   return (
      <>
         <Header onClick={() => navigate('new')} title={props.name} />
         {data?.length === 0 ? (
            <EmptyState icon={<Empty />} action={() => navigate('new')} title="Анхны slot үүсгэх" actionTitle={`Slot үүсгэх`} />
         ) : (
            <>
               <Table
                  loading={isLoading}
                  columns={columnDef}
                  action={(item) => {
                     console.log(item);
                  }}
                  data={data?.map((item) => ({ id: item?._id, ...item?._source }))}
               />
            </>
         )}

         {/* <Dialog
            width={550}
            title={'Slot'}
            open={selectData.isOpen}
            drawer
            onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}
         >
            <Action handle={handle} selected={selectData} />
         </Dialog> */}
      </>
   );
};

export default index;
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
