import { useQuery } from '@tanstack/react-query';
import { Table, TagActive } from 'components/custom';
import React, { useState } from 'react';
import styled from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import moment from 'moment';
import request from 'utils/request';
import { useNavigate } from 'react-router-dom';
import Header from 'components/layouts/Header';
import Filters from '../calendar/components/Filters';
import { MdEdit } from 'react-icons/md';
moment.locale('mn');

const defaultpag = { pageSize: 10, pageIndex: 0 };

const index = (props) => {
   const [pagination, setPagination] = useState(defaultpag);
   const navigate = useNavigate();
   const [filter, setFilter] = useState({});
   const { data = [], isLoading } = useQuery({
      enabled: !!filter?.service_id && !!filter?.branch_id && !!filter?.room_id,
      queryKey: [`${qKey.appointment}/list`, { ...filter, ...pagination }],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'appointment/list',
            method: 'post',
            body: {
               filter: [
                  {
                     field: 'service_id',
                     operator: 'eq',
                     value: filter?.service_id[0],
                  },
                  {
                     field: 'service_branch',
                     operator: 'eq',
                     value: filter?.branch_id,
                  },
                  {
                     field: 'service_room',
                     operator: 'eq',
                     value: filter?.room_id,
                  },
               ],
               pagination: {
                  page_size: pagination?.pageSize,
                  page: pagination?.pageIndex + 1,
               },
            },
            fullResponse: true,
         }),
      onSuccess: (resdata) => {
         setPagination({ pageSize: resdata.meta?.page_size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.total });
      },
   });

   const handle = (data) => {
      navigate(`${data.app_number}`);
   };

   return (
      <StyledContainer>
         <Header headerAsset={props?.headerAsset} title={props.name} />
         <div className="wrapper">
            <div className="left_side">
               <Table
                  loading={isLoading}
                  columns={columnDef}
                  isScroll
                  manualPagination
                  pagination={pagination}
                  setPagination={setPagination}
                  data={data?.data?.map((item) => ({
                     ...item,
                     action: handle,
                     // select: rowSelection?.find((it) => it.id === item?._id) ? true : false,
                  }))}
               />
            </div>
            <div className="right_side">
               <Filters setFilter={setFilter} filter={filter} />
            </div>
         </div>

         {/* <Dialog drawer title="Захиалгийн мэдээлэл" open={selectData.isOpen} onCancel={(e) => setSelectData({ isOpen: e })}>
            <Action {...{ setSelectData, selectData }} />
         </Dialog> */}
      </StyledContainer>
   );
};

export default index;
const StyledContainer = styled.div`
   .wrapper {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: ${(props) => props.theme.cardsGap}px;
      .left_side {
         grid-column: span 8 / auto;
      }
      .right_side {
         grid-column: span 4 / auto;
      }
      .actions {
         display: flex;
         gap: 10px;
      }
   }
`;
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
      header: 'Үйлчилгээний нэр',
      accessorKey: 'service_name',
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
   {
      header: 'Захиалсан цаг',
      accessorKey: 'app_date_time',
      cell: ({ getValue }) => {
         return <>{moment(getValue()).locale('mn').format('MMM Do YY, HH:mm')} </>;
      },
   },
   {
      header: 'Үүсгэсэн огноо',
      accessorKey: 'created_at',
      cell: ({ getValue }) => {
         return <>{moment(getValue()).locale('mn').format('MMM Do YY, HH:mm')} </>;
      },
   },
   {
      header: '',
      accessorKey: 'action',
      size: 70,
      // maxSize: 130,
      cell: ({ row }) => (
         <Actionstyle>
            <div onClick={() => row.original?.action?.(row.original)} className="action">
               <MdEdit />
            </div>
         </Actionstyle>
      ),
   },
];
const Actionstyle = styled.div`
   display: flex;
   width: 100%;
   align-items: center;
   justify-content: center;
   gap: 6.5px;
   .action {
      cursor: pointer;
      svg {
         transition: all 0.2s ease;
         color: ${(props) => props.theme.lightTextColor};
         font-size: 16px;
      }
      &:hover {
         svg {
            transform: scale(1.4);
            color: ${(props) => props.theme.mainColor};
         }
      }
   }
`;
