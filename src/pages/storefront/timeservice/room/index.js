import { useQuery } from '@tanstack/react-query';
import { Button, Checkbox, Dialog, Table, Label } from 'components/custom';
import { holder } from 'pages/storefront/products';
import { CardTitle } from 'pages/storefront/products/ProductAction';
import React, { useState } from 'react';
import { styled } from 'styled-components';
import { initialAction } from 'utils/config/enums';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';
import RoomAction from './Action';

const defPag = { page: 1, pageSize: 10 };
const Room = ({ branchid }) => {
   console.log(branchid);
   const [select, setSelect] = useState(initialAction);
   const [pagination, setPagination] = useState(defPag);
   const { data = [], isLoading } = useQuery({
      queryKey: [`${qKey.room}/search`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `room/search`,
            method: 'post',
            // body: branchid ? { ...pagination, ...{ branch: branchid } } : pagination,
            body: { ...pagination, branch: branchid },
         }),
      //   onSuccess: (resdata) => {
      //      reset({ ...resdata?._source, id: resdata?._id });
      //   },
      //   onError: () => navigate(`/webspaces/${storeid}/branch`),
   });
   const rowClick = (data) => {
      setSelect((prev) => {
         return { ...prev, isOpen: true, type: 'edit', data };
      });
   };
   return (
      <StyledVariants>
         <div className="variant_header">
            <CardTitle className="title"> Өрөө </CardTitle>
            <Button onClick={() => setSelect({ ...initialAction, isOpen: true })} variant="secondary" sizes="sm">
               Нэмэх
            </Button>
         </div>
         <Table
            hideHead
            hidePagination
            rowClick={rowClick}
            data={data?.map((el) => ({
               id: el._id,
               ...el._source,
            }))}
            columns={columnDef}
         />

         <Dialog drawer title="Өрөө" open={select.isOpen} onCancel={(e) => setSelect({ isOpen: e })}>
            <RoomAction {...{ setSelect, select, branch: branchid }} />
         </Dialog>
      </StyledVariants>
   );
};

export default Room;

const columnDef = [
   {
      header: '',
      accessorKey: 'image',
      size: 80,
      cell: ({ getValue }) => {
         return (
            <StyledImage>
               {' '}
               <img src={getValue() ? getValue() : holder} alt="img" />
            </StyledImage>
         );
      },
   },
   {
      header: 'Нэр',
      accessorKey: 'name',
      enableSorting: true,
      size: 80,
   },
   {
      header: 'Салбар',
      accessorKey: 'branch',
      size: 80,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         return row.original?.branchData?.name;
      },
   },
];

const StyledVariants = styled.div`
   display: flex;
   flex-direction: column;
   gap: 20px;
   .variant_header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      .title {
         padding: 0;
         border: none;
      }
   }
`;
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
