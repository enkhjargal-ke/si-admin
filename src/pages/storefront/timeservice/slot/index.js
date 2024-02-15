import { useMutation, useQuery } from '@tanstack/react-query';
import { Button, Checkbox, Dialog, Table } from 'components/custom';
import DeleteContent from 'components/DeleteContent';
import EmptyState from 'components/EmptyState';
import Header from 'components/layouts/Header';
import { Empty } from 'components/svgs/advanced';
import { addMinutes, format } from 'date-fns';
import { holder } from 'pages/storefront/products';
import React, { useState } from 'react';
import { MdDelete, MdEdit } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { styled } from 'styled-components';
import { initialAction } from 'utils/config/enums';
import { qKey } from 'utils/config/queryKeys';
import { WrapperBox } from 'utils/elements/Styles';
import request, { useReFetch } from 'utils/request';
import Services from '../calendar/components/Services';
import { getDayName } from '../workschedule';
import Action from './Action';

const index = (props) => {
   const navigate = useNavigate();
   const [selectData, setSelectData] = useState(initialAction);
   const [rowSelection, setRowSelection] = useState({});
   const [service, setService] = useState({});
   const { data = [], isLoading } = useQuery({
      queryKey: [`${qKey.slot}/${service?.booking_limit_type}/list`],
      enabled: service?.id ? true : false,
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `slot/${service?.booking_limit_type}/list`,
            method: 'post',
            body: {
               service_id: service?.id,
            },
         }),
   });
   // const { data: dataUnlimited, isUnlimitedLoading } = useQuery({
   //    queryKey: [`${qKey.slot}/unlimited/list`],
   //    queryFn: () =>
   //       request({
   //          mainUrl: window.urls.product,
   //          url: 'slot/unlimited/list',
   //          method: 'post',
   //          body: {
   //             page: 1,
   //             pageSize: 10,
   //          },
   //       }),
   // });

   const { mutate, isLoading: updateLoad } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: body?.method,
            url: body?.url,
            body: body?.data,
         }),
      onSuccess: () => {
         useReFetch(`${qKey.slot}/${service?.booking_limit_type}/list`);
         // useReFetch(`${qKey.slot}/unlimited/list`);
         // messageAlert('Хүсэлт амжилттай');
         setSelectData({ isOpen: false });
         setRowSelection({});
      },
   });

   const action = (isOpen, type, data) => {
      // if (type === 'delete') {
      //    setSelectData({ isOpen, type, data });
      //    return;
      // }
      // navigate(`${data.id}`);
      console.log(rowSelection);
      // if (type === 'select') {
      //    rowSelection.find((item) => item.id === data.id)
      //       ? setRowSelection((prev) => prev.filter((item) => item.id !== data.id))
      //       : setRowSelection((prev) => [...prev, data]);
      //    // data?.select
      //    //    ? setRowSelection((prev) => prev.filter((item) => item.id !== data.id))
      //    //    : setRowSelection((prev) => [...prev.filter((item) => item.id !== data.id), { ...data, select: !data?.select }]);
      // }
   };

   return (
      <StyledContainer>
         <Header onClick={() => navigate('new')} title={props.name} />
         <div className="body-wrapper">
            <Services onChange={setService} serviceId={service?.id} />

            {data?.length === 0 ? (
               <EmptyState icon={<Empty />} action={() => navigate('new')} title="Slot байхгүй байна" actionTitle={`Slot үүсгэх`} />
            ) : (
               <div className="wrapper">
                  {/* <span className="header">Limited</span> */}
                  <Table
                     loading={isLoading}
                     columns={columnDef}
                     isScroll
                     data={data?.map((item) => ({
                        id: item?._id,
                        ...item?._source,
                        action: action,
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
                                       slot_type: service?.booking_limit_type,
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
                                       slot_type: service?.booking_limit_type,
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
               </div>
            )}
            {/* {dataUnlimited?.length === 0 ? (
               <EmptyState
                  icon={<Empty />}
                  action={() => navigate('new')}
                  title="Unlimited slot байхгүй байна"
                  actionTitle={`Slot үүсгэх`}
               />
            ) : (
               <div className="wrapper">
                  <span className="header">Unlimited</span> */}
            {/* <Table
                     isScroll
                     loading={isUnlimitedLoading}
                     columns={[
                        {
                           header: () => (
                              <Actionstyle>
                                 <div
                                    onClick={() =>
                                       rowSelection?.length === 0
                                          ? setRowSelection(data.map((item) => ({ id: item?._id, ...item?.source })))
                                          : setRowSelection([])
                                    }
                                    className="action"
                                 >
                                    <MdEdit />
                                 </div>
                              </Actionstyle>
                           ),
                           accessorKey: 'select_item',
                           size: 100,
                           cell: ({ row, getValue }) => {
                              return (
                                 <Checkbox
                                    checked={row.original?.select}
                                    onChange={() => row.original?.action?.(true, 'select', row.original)}
                                 />
                              );
                           },
                        },
                        ...columnDef,
                     ]}
                     data={dataUnlimited?.map((item) => ({ id: item?._id, ...item?._source, action: action }))}
                  /> */}
            {/* </div>
            )} */}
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
            <div className="dd" onClick={table.getToggleAllRowsSelectedHandler()}>
               <Checkbox checked={table.getIsAllRowsSelected()} />
            </div>
         );
      },
      cell: ({ row }) => {
         return <Checkbox checked={row.getIsSelected()} disabled={!row.getCanSelect()} onChange={row.getToggleSelectedHandler()} />;
      },
   },
   {
      header: 'Service name',
      accessorKey: 'service_data',
      // size: 50,
      cell: ({ row, getValue }) => {
         return <StyledCont>{getValue()?.name}</StyledCont>;
      },
   },
   {
      header: 'Өдөр',
      accessorKey: 'week_day',
      size: 100,
      cell: ({ row, getValue }) => {
         return <>{getDayName(parseInt(getValue()))}</>;
      },
   },
   {
      header: 'Эхлэх хугацаа',
      accessorKey: 'date_with_time_zone',
      size: 200,
      cell: ({ row, getValue }) => {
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
      cell: ({ row, getValue }) => {
         const startDate = row.original.date_with_time_zone;
         return (
            <StyledCont>
               {
                  <div className="dd">
                     <div className="box">
                        {format(addMinutes(new Date(startDate), row.original?.interval_duration_minute ?? 0), 'yyyy-MM-dd')}
                     </div>
                     <div className="box">
                        {format(addMinutes(new Date(startDate), row.original?.interval_duration_minute ?? 0), 'HH:mm')}
                     </div>
                  </div>
               }
            </StyledCont>
         );
      },
   },
   {
      header: 'Interval_type',
      accessorKey: 'interval_type',
      cell: ({ getValue }) => {
         return <>{getValue()} </>;
      },
   },
   {
      header: 'Available_slot',
      accessorKey: 'available_slot',
      cell: ({ getValue }) => {
         return <>{getValue()} </>;
      },
   },
   {
      header: 'Blocked_slot',
      accessorKey: 'blocked_slot',
      cell: ({ getValue }) => {
         return <>{getValue()} </>;
      },
   },
   {
      header: 'Booked_slot',
      accessorKey: 'booked_slot',
      cell: ({ getValue }) => {
         return <>{getValue()} </>;
      },
   },
   {
      header: 'Total_slot',
      accessorKey: 'total_slot',
      cell: ({ getValue }) => {
         return <>{getValue()} </>;
      },
   },
   {
      header: '',
      accessorKey: 'action',
      size: 70,
      // maxSize: 130,
      cell: ({ row }) => (
         <Actionstyle>
            <div onClick={() => row.original?.action?.(true, 'edit', row.original)} className="action">
               <MdEdit />
            </div>
            {/* <div onClick={() => row.original?.action?.(true, 'delete', row.original)} className="action">
               <MdDelete />
            </div> */}
         </Actionstyle>
      ),
   },
];
const StyledImage = styled.div`
   display: grid;
   place-items: center;
   img {
      border-radius: ${(props) => props.theme.halfBorderRadius};
      width: 38px;
      height: 38px;
      overflow: hidden;
      object-fit: cover;
   }
`;
const StyledContainer = styled.div`
   .body-wrapper {
      display: flex;
      flex-direction: column;
      gap: 30px;
      .wrapper {
         display: flex;
         flex-direction: column;
         gap: 20px;
         .header {
            font-size: ${(props) => props.theme.fs4};
            font-weight: 500;
         }
         .actions {
            display: flex;
            gap: 10px;
         }
      }
   }
`;
const Container = styled.div``;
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
