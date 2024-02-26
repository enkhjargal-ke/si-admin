import { useQuery } from '@tanstack/react-query';
import { Table, TagActive } from 'components/custom';
import React from 'react';
import styled from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';

const SlotOrders = ({ id }) => {
   const { data = [], isLoading } = useQuery({
      queryKey: [`${qKey.appointment}/list`],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'appointment/list',
            method: 'post',
            body: {
               filter: [
                  {
                     field: 'app_slot_id',
                     operator: 'eq',
                     value: id,
                  },
               ],
            },
         }),
   });
   return (
      <StyledOrders>
         <Table
            loading={isLoading}
            columns={columnDef}
            isScroll
            hideHead
            data={data?.map((item) => ({
               ...item,
            }))}
         />
      </StyledOrders>
   );
};

export default SlotOrders;
const StyledOrders = styled.div``;
const columnDef = [
   {
      header: 'Захиалгийн дугаар',
      accessorKey: 'app_number',
   },
   {
      header: 'Төлөв',
      accessorKey: 'app_status',
      cell: ({ getValue }) => <TagActive isActive>{getValue()}</TagActive>,
   },
   {
      header: 'И-мэйл',
      accessorKey: 'user_email',
   },
   {
      header: 'Утасны дугаар',
      accessorKey: 'user_phone',
   },
   {
      header: 'Үнэ',
      accessorKey: 'price_total',
   },
];
