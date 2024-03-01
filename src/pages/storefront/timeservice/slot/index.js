import { useMutation, useQuery } from '@tanstack/react-query';
import { Button, Checkbox, Dialog, Table } from 'components/custom';
import DeleteContent from 'components/DeleteContent';
import Header from 'components/layouts/Header';
import { addMinutes, format } from 'date-fns';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { initialAction } from 'utils/config/enums';
import { qKey } from 'utils/config/queryKeys';
import request, { useReFetch } from 'utils/request';
import { getDayName } from '../workschedule';
import Filters from '../calendar/components/Filters';
import { WrapperBox } from 'utils/elements/Styles';
const defaultpag = { pageSize: 8, pageIndex: 0 };

const index = (props) => {
   const navigate = useNavigate();
   const [selectData, setSelectData] = useState(initialAction);
   const [rowSelection, setRowSelection] = useState({});
   const [bookingLimitType, setBookingLimitType] = useState();
   const [pagination, setPagination] = useState(defaultpag);
   const [filter, setFilter] = useState({});

   const { data: { data } = [], isLoading } = useQuery({
      queryKey: [`${qKey.slot}/${bookingLimitType}/list`, { ...filter, ...pagination }],
      enabled: bookingLimitType ? true : false,
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `slot/${bookingLimitType}/list`,
            method: 'post',
            body: { ...filter, service_id: filter?.service_id[0], pagination: { ...pagination, page: pagination?.pageIndex + 1 } },
            fullResponse: true,
         }),
      onSuccess: (resdata) => {
         setPagination({ pageSize: resdata.meta?.size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.itemCount });
      },
   });
   const { mutate, isLoading: updateLoad } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: body?.method,
            url: body?.url,
            body: body?.data,
         }),
      onSuccess: () => {
         useReFetch(`${qKey.slot}/${bookingLimitType}/list`);
         // useReFetch(`${qKey.slot}/unlimited/list`);
         // messageAlert('Хүсэлт амжилттай');
         setSelectData({ isOpen: false });
         // setPagination({ pageSize: resdata.meta?.page_size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.total });
         setRowSelection({});
      },
   });

   return (
      <StyledContainer>
         <Header headerAsset={props?.headerAsset} onClick={() => navigate('new')} title={props.name} btntext="Цагийн хуваарь үүсгэх" />

         <div className="body-wrapper">
            <WrapperBox padding="0px" className="wrapper">
               <div className="left_side">
                  <Filters className="filters" setFilter={setFilter} filter={filter} setBookingLimitType={setBookingLimitType} />
               </div>
               <div className="right_side">
                  <Table
                     loading={isLoading}
                     columns={columnDef}
                     manualPagination
                     pagination={pagination}
                     setPagination={setPagination}
                     isScroll
                     data={data?.map((item) => ({
                        id: item?._id,
                        ...item?._source,
                        // action: action,
                        // select: rowSelection?.find((it) => it.id === item?._id) ? true : false,
                     }))}
                     setRowSelection={setRowSelection}
                     rowSelection={rowSelection}
                     // getSelectedRows={setRowSelection}
                     headAction={
                        <div className="actions">
                           <Button
                              sizes="sm"
                              variant="secondary"
                              disabled={rowSelection?.length === 0}
                              // icon={<Storage />}
                              className="v2"
                              onClick={() => {
                                 mutate({
                                    method: 'post',
                                    url: 'slot/bulk/update',
                                    data: {
                                       slot_type: bookingLimitType,
                                       slot_ids: Object.keys(rowSelection).map((item) => data[item]?._id),
                                       action: 'block',
                                    },
                                 });
                              }}
                           >
                              Block
                           </Button>
                           <Button
                              sizes="sm"
                              variant="secondary"
                              // icon={<Storage />}
                              className="v2"
                              onClick={() => {
                                 mutate({
                                    method: 'post',
                                    url: 'slot/bulk/update',
                                    data: {
                                       slot_type: bookingLimitType,
                                       slot_ids: Object.keys(rowSelection).map((item) => data[item]?._id),
                                       action: 'unblock',
                                    },
                                 });
                              }}
                           >
                              Unblock
                           </Button>
                        </div>
                     }
                  />
                  {/* <Services onChange={setService} serviceId={service?.id} /> */}
               </div>
            </WrapperBox>
            {/* {data?.length === 0 ? (
               <EmptyState icon={<Empty />} action={() => navigate('new')} title="Slot байхгүй байна" actionTitle={`Slot үүсгэх`} />
            ) : ( */}
         </div>
         <Dialog open={selectData.isOpen} onCancel={(e) => setSelectData((prev) => ({ ...prev, isOpen: e }))}>
            <DeleteContent
               handle={() => mutate({ id: selectData?.data.id, type: selectData?.data?.service_data?.booking_limit_type ?? 'limited' })}
               modal={(e) => setSelectData((prev) => ({ ...prev, isOpen: e }))}
               isLoading={updateLoad}
            />
         </Dialog>
      </StyledContainer>
   );
};

export default index;
const columnDef = [
   {
      accessorKey: 'select',
      size: 80,
      header: ({ table }) => {
         return (
            <div onClick={table.getToggleAllRowsSelectedHandler()}>
               <Checkbox checked={table.getIsAllRowsSelected()} />
            </div>
         );
      },
      cell: ({ row }) => {
         return <Checkbox checked={row.getIsSelected()} disabled={!row.getCanSelect()} onChange={row.getToggleSelectedHandler()} />;
      },
   },
   {
      header: 'Үйлчилгээний нэр',
      accessorKey: 'service_data',
      // size: 50,
      cell: ({ getValue }) => {
         return <StyledCont>{getValue()?.name}</StyledCont>;
      },
   },
   {
      header: 'Салбар',
      accessorKey: 'branch',
      // size: 50,
      cell: ({ row }) => {
         return <StyledCont>{row.original?.branch_data?.name}</StyledCont>;
      },
   },
   {
      header: 'Өрөө',
      accessorKey: 'room',
      // size: 50,
      cell: ({ row }) => {
         return <StyledCont>{row.original?.room_data?.name}</StyledCont>;
      },
   },
   {
      header: 'Өдөр',
      accessorKey: 'week_day',
      size: 100,
      cell: ({ getValue }) => {
         return <>{getDayName(parseInt(getValue()))}</>;
      },
   },
   {
      header: 'Эхлэх хугацаа',
      accessorKey: 'date_with_time_zone',
      size: 200,
      cell: ({ getValue }) => {
         return (
            <StyledCont>
               {
                  <div className="dd">
                     <div className="box">{format(new Date(getValue()), 'yyyy-MM-dd')}</div>
                     <div className="box">{format(new Date(getValue()), 'HH:mm')}</div>
                  </div>
               }
            </StyledCont>
         );
      },
   },
   {
      header: 'Дуусах хугацаа',
      accessorKey: 'end_date',
      size: 200,
      cell: ({ row }) => {
         const startDate = row.original.date_with_time_zone;
         return (
            <StyledCont>
               {
                  <div className="dd">
                     <div className="box">{format(addMinutes(new Date(startDate), row.original?.interval_duration_minute ?? 0), 'yyyy-MM-dd')}</div>
                     <div className="box">{format(addMinutes(new Date(startDate), row.original?.interval_duration_minute ?? 0), 'HH:mm')}</div>
                  </div>
               }
            </StyledCont>
         );
      },
   },
   {
      header: 'Нийт захиалгийн тоо',
      accessorKey: 'total_slot',
      cell: ({ getValue }) => {
         return <>{getValue()} </>;
      },
   },
   // {
   //    header: 'Blocked_slot',
   //    accessorKey: 'blocked_slot',
   //    cell: ({ getValue }) => {
   //       return <>{getValue()} </>;
   //    },
   // },
   {
      header: 'Захиалсан захиалгийн тоо',
      accessorKey: 'booked_slot',
      cell: ({ getValue }) => {
         return <>{getValue()} </>;
      },
   },
   {
      header: 'Үлдсэн захиалгийн тоо',
      accessorKey: 'action',
      cell: ({ row }) => {
         return <>{row.original?.available_slot} </>;
      },
   },
   // {
   //    header: '',
   //    accessorKey: 'action',
   //    size: 70,
   //    // maxSize: 130,
   //    cell: ({ row }) => (
   //       <Actionstyle>
   //          <div onClick={() => row.original?.action?.(true, 'edit', row.original)} className="action">
   //             <MdEdit />
   //          </div>
   //          {/* <div onClick={() => row.original?.action?.(true, 'delete', row.original)} className="action">
   //             <MdDelete />
   //          </div> */}
   //       </Actionstyle>
   //    ),
   // },
];
const StyledContainer = styled.div`
   .body-wrapper {
      display: flex;
      flex-direction: column;
      gap: 30px;
      .wrapper {
         width: 100%;
         display: grid;
         grid-template-columns: repeat(12, 1fr);
         .left_side {
            grid-column: span 3 / auto;
            .filters {
               border-radius: 0;
               border-right: none;
               border-top: none;
               overflow-y: auto;
               margin-bottom: 0px;
            }
         }
         .right_side {
            grid-column: span 9 / auto;
         }
         .actions {
            display: flex;
            gap: 10px;
         }
      }
   }
`;
const StyledCont = styled.div`
   display: flex;
   flex-direction: column;
   gap: 10px;
   .dd {
      display: flex;
      gap: 10px;
   }
   .box {
      padding: 10px;
      background: #e7f0ff;
      border-radius: 4px;
   }
`;
