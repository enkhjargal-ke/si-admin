import React, { useState } from 'react';
import Header from 'components/layouts/Header';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';
import { qKey } from 'utils/config/queryKeys';
import { Dialog, Table } from 'components/custom';
import Action from './Action';
import { CommaPrice } from 'utils/CellRenders';
import { initialAction } from 'utils/config/enums';
import { StyledPrice } from '..';
import { permissionKey } from 'components/PermissionWrapper'

const Discount = (props) => {
   const [selectData, setSelectData] = useState(initialAction);
   const { isLoading, data = [] } = useQuery({
      queryKey: [qKey.discount],
      queryFn: () => request({ url: `discount?number=100`, mainUrl: window.urls.product }),
   });
   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} });
   };
   return (
      <>
         <Header protectedKey={permissionKey.ecom_discount_create} headerAsset={props?.headerAsset} onClick={() => handle(true, 'add', {})} title={props.name} />
         <Table loading={isLoading} columns={columnDef} action={handle} data={data?.map((item) => ({ id: item?._id, ...item?._source }))} />
         <Dialog padding={`${selectData?.type === 'delete'?`25px`:`0px`} 25px`} width={600} title={props.name} open={selectData.isOpen} onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}>
            <Action handle={handle} selected={selectData} />
         </Dialog>
      </>
   );
};

export default Discount;

const columnDef = [
   {
      header: 'Хуудасны нэр',
      accessorKey: 'name',
   },
   {
      header: 'Тайлбар',
      accessorKey: 'description',
   },
   {
      header: 'Хөнгөлөлтийн дүн',
      accessorKey: 'amount',
      cell: ({ getValue }) => {
         return (
            <StyledPrice>
               {CommaPrice(getValue())} <span className="price">₮</span>
            </StyledPrice>
         );
      },
   },
   {
      header: 'Эхлэх огноо',
      accessorKey: 'startAt',
      cell: ({ getValue }) => {
         return getValue()?.slice(0, 10) ?? '';
      },
   },
   {
      header: 'Дуусах огноо',
      accessorKey: 'endAt',
      cell: ({ getValue }) => {
         return getValue()?.slice(0, 10) ?? '';
      },
   },
];
