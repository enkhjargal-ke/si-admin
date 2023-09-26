import React, { useState } from 'react';
import Header from 'components/layouts/Header';
import ModalComp from 'components/library/Modal';
import Action from './Action';
import { StyleStatus } from '../CollectionType/components/Status';
import { useQuery } from '@tanstack/react-query';
import TableComponent from 'components/Table';
import request from 'miscs/request';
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

   return (
      <div>
         <Header onClick={() => handle(true, 'add', {})} title={props.name} />
         <TableComponent
            isLoading={isLoading}
            data={(data ?? []).map((item) => ({ ...item, ...(item?.rule ?? {}) }))}
            TableData={Items}
            handle={handle}
         />
         <ModalComp title={props.name} open={selectData.isOpen} footer={null} onCancel={() => setSelectData({ isOpen: false })}>
            <Action handle={handle} selected={selectData} />
         </ModalComp>
      </div>
   );
};

export default Index;

const Items = {
   columns: [
      {
         title: 'Мэдэгдэлийн нэр',
         dataIndex: 'name',
         key: 'name',
      },
      {
         title: 'Эхлэх огноо',
         dataIndex: 'startDate',
         key: 'startDate',
         render: (item) => item?.slice(0, 10),
      },
      {
         title: 'Дуусах огноо',
         dataIndex: 'endDate',
         key: 'endDate',
         render: (item) => item?.slice(0, 10),
      },
      {
         title: 'Төлөв',
         dataIndex: 'pages',
         key: 'pages',
         columnWidth:20,
         render: (item) => {
            if (!item) return;
            if (item?.some((item) => item === '*')) {
               return (
                  <StyleStatus font={Status['active'].fontColor} border={Status['active'].border} color={Status['active'].color}>
                     Бүх хуудас
                  </StyleStatus>
               );
            }
            return (
               <StyledRender>
                  <StyleStatus
                     className="one_line"
                     font={Status['inactive'].fontColor}
                     border={Status['inactive'].border}
                     color={Status['inactive'].color}
                  >
                     {item?.length > 2 ? item?.slice(0, 2).join(', ') : item?.join(', ')}
                  </StyleStatus>
                  {item?.length > 2 && (
                     <StyleStatus
                        className="count"
                        font={Status['inactive'].fontColor}
                        border={Status['inactive'].border}
                        color={Status['inactive'].color}
                     >
                        +{item.length - 2}...
                     </StyleStatus>
                  )}
               </StyledRender>
            );
         },
      },
      {
         title: 'Төлөв',
         dataIndex: 'status',
         key: 'status',
         render: (item) => StatusComponent({ item }),
      },
   ],
};

const StyledRender = styled.div`
   .count {
      margin-left: 10px;
   }
`;

const Status = {
   inactive: {
      title: 'Идэвхгүй',
      fontColor: '#0c75af',
      border: '#b8e1ff',
      color: '#eaf5ff',
   },
   active: {
      title: 'Идэвхтэй',
      fontColor: '#328048',
      border: '#c6f0c2',
      color: '#eafbe8',
   },
};

const StatusComponent = ({ item }) => {
   return (
      <StyleStatus font={Status[item].fontColor} border={Status[item].border} color={Status[item].color}>
         {Status?.[item]?.title ?? ''}
      </StyleStatus>
   );
};
