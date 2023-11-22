import React, { useState } from 'react';
import Header from 'components/layouts/Header';
import Action from './Action';
// import { StyleStatus } from '../content/components/Status';
import { useQuery } from '@tanstack/react-query';
import { Table, Tag, Dialog } from 'components/custom';
import request from 'utils/request';
import styled from 'styled-components';

const initalModal = { isOpen: false, type: 'add', data: {} };

const Index = (props) => {
   const [selectData, setSelectData] = useState(initalModal);
   const { data, isLoading } = useQuery({
      queryKey: ['inapp'],
      queryFn: () => request({ mainUrl: window.urls.notification, url: 'inapp' }),
   });

   function handle(isOpen, type, data) {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} });
   }
   // do here
   return (
      <div>
         <Header onClick={() => handle(true, 'add', {})} title={props.name} />
         <Table
            loading={isLoading}
            data={(data ?? []).map((item) => ({ ...item, ...(item?.rule ?? {}) }))}
            columns={Items}
            action={handle}
         />
         <Dialog
            title={props.name}
            open={selectData.isOpen}
            onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}
         >
            <Action handle={handle} selected={selectData} />
         </Dialog>
      </div>
   );
};

export default Index;

const Items = [
   {
      header: 'Мэдэгдэлийн нэр',
      accessorKey: 'name',
   },
   {
      header: 'Эхлэх огноо',
      accessorKey: 'startDate',
      cell: ({ getValue }) => getValue()?.slice(0, 10),
   },
   {
      header: 'Дуусах огноо',
      accessorKey: 'endDate',
      cell: ({ getValue }) => getValue()?.slice(0, 10),
   },
   {
      header: 'Төлөв',
      accessorKey: 'pages',
      size: 120,
      cell: ({ getValue }) => {
         if (!getValue()) return;
         if (getValue()?.some((item) => item === '*')) {
            return (
               <Tag isActive className="one_line">Бүх хуудас</Tag>
            );
         }
         return (
            <StyledRender>
               <Tag className="one_line">{getValue()?.length > 2 ? getValue()?.slice(0, 2).join(', ') : getValue()?.join(', ')}</Tag>
               {getValue()?.length > 2 && (
                  <Tag className="count">+{getValue().length - 2}...</Tag>
               )}
            </StyledRender>
         );
      },
   },
   {
      header: 'Төлөв',
      accessorKey: 'status',
      size: 120,
      cell: ({ getValue }) => StatusComponent({ item: getValue() }),
   },
];

const StyledRender = styled.div`
   .count {
      margin-left: 10px;
   }
`;

const StatusComponent = ({ item }) => {
   return (
      <Tag isActive={item === "active"}>{item === "active"?`Идэвхтэй`:`Идэвхгүй`}</Tag>
   );
};
