import { useQuery } from '@tanstack/react-query';
import { Dialog, Table, TagActive } from 'components/custom';
import React, { useState } from 'react';
import { styled } from 'styled-components';
import { initialAction } from 'utils/config/enums';
import { qKey } from 'utils/config/queryKeys';
import moment from 'moment';
import request from 'utils/request';
// import { MdEdit } from 'react-icons/md';
import { GrView } from 'react-icons/gr';
import { useNavigate } from 'react-router-dom';
import Action from './Action';
import Header from 'components/layouts/Header';
moment.locale('mn');

const index = ({ name }) => {
   const [selectData, setSelectData] = useState(initialAction);
   const navigate = useNavigate();

   const { data = [], isLoading } = useQuery({
      queryKey: [`${qKey.appointment}/list`],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'appointment/list',
            method: 'post',
            body: {
               pagination: {
                  page: 1,
                  pageSize: 10,
               },
            },
         }),
   });
   console.log(data);

   const handle = (isOpen, type, data) => {
      console.log(data);
      //   if (type === 'delete') {
      //      setSelectData({ isOpen: isOpen, id: data.id });
      //      return;
      //   }
      navigate(`${data.id}`);
      //   setSelectData({ isOpen: isOpen, data: data });
   };

   return (
      <StyledContainer>
         <Header title={name} onClick={() => navigate('new')} btntext={name + ' нэмэх'} />

         <Table
            loading={isLoading}
            columns={columnDef}
            isScroll
            // action={handle}
            // data={data?.map((item) => ({ id: item._id, ...item?._source }))}
            data={data?.map((item) => ({
               ...item,
               action: handle,
               // select: rowSelection?.find((it) => it.id === item?._id) ? true : false,
            }))}
         />
         {/* <Dialog drawer title="Захиалгийн мэдээлэл" open={selectData.isOpen} onCancel={(e) => setSelectData({ isOpen: e })}>
            <Action {...{ setSelectData, selectData }} />
         </Dialog> */}
      </StyledContainer>
   );
};

export default index;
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
const columnDef = [
   //    {
   //       header: '',
   //       accessorKey: 'image',
   //       size: 50,
   //       cell: ({ getValue }) => {
   //          return (
   //             <StyledImage>
   //                {' '}
   //                <img src={getValue() ? getValue() : holder} alt="img" />
   //             </StyledImage>
   //          );
   //       },
   //    },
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
            <div onClick={() => row.original?.action?.(true, 'view', row.original)} className="action">
               <GrView />
            </div>
            {/* <div onClick={() => row.original?.action?.(true, 'delete', row.original)} className="action">
             <MdDelete />
          </div> */}
         </Actionstyle>
      ),
   },
   //    {
   //       header: 'Үнэ',
   //       accessorKey: 'price',
   //       cell: ({ getValue }) => {
   //          return <>{getValue().price} MNT </>;
   //       },
   //    },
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
