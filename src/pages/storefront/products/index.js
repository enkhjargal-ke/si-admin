import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from 'components/layouts/Header';
import { useQuery, useMutation } from '@tanstack/react-query';
import EmptyState from 'components/EmptyState';
import { Table, Dialog } from 'components/custom';
import request from 'utils/request';
import { qKey } from 'utils/config/queryKeys';
import DeleteContent from 'components/DeleteContent';
import { CommaPrice } from 'utils/CellRenders';
import { ProductAdd } from 'components/svgs/advanced';
import { PiEyeLight, PiEyeSlashLight } from 'react-icons/pi';
import messageAlert from 'utils/MessageAlert';
import styled from 'styled-components';
// import UseBardAi from 'components/UseBardAi';

const defaultpag = { pageSize: 8, pageIndex: 0 };

export const prodFetchBody = {
   fullResponse: true,
   mainUrl: window.urls.product,
   url: 'product/search',
};

// const formatter = Intl.DateTimeFormat('mn')

const Products = ({ name }) => {
   const [confirm, setConfirm] = useState({ isOpen: false, id: '' });
   const [pagination, setPagination] = useState(defaultpag);
   const [search, setSearch] = useState('');

   const { data, isLoading, refetch } = useQuery({
      queryKey: [qKey.product, JSON.stringify([pagination.pageSize, pagination.pageIndex, search])], //JSON.stringify(pagination)
      queryFn: () =>
         request({
            ...prodFetchBody,
            searchParams: { size: pagination?.pageSize, page: pagination?.pageIndex + 1, search: search },
         }),
      onSuccess: (resdata) => {
         setPagination({ pageSize: resdata.meta?.size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.itemCount });
      },
   });

   const { mutate, isLoading: updateLoad } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: 'delete',
            url: `product/${body.id}`,
         }),
      onSuccess: () => {
         setConfirm({ isOpen: false, id: '' });
         messageAlert('Хүсэлт амжилттай');
         if (pagination.pageIndex > 0) {
            setPagination(defaultpag);
            return;
         }
         refetch();
      },
   });

   const navigate = useNavigate();

   const handle = (isOpen, type, data) => {
      if (type === 'delete') {
         setConfirm({ isOpen: isOpen, id: data.id });
         return;
      }
      navigate(`${data.id}`);
   };

   //*** PRODUCT DETAIL DEER VARIANT NEMEHDEE DELETE HIIJ CHADAHGUI BN
   return (
      <>
         <Header title={name} onClick={() => navigate('new')} btntext="Бүтээгдэхүүн оруулах" />
         {!search && data?.data?.hits?.hits?.length === 0 ? (
            <EmptyState
               icon={<ProductAdd />}
               action={() => navigate('new')}
               title="Анхны бүтээгдэхүүн үүсгэх"
               actionTitle={`Шинэ бүтээгдэхүүн`}
            />
         ) : (
            <Table
               // hideHead
               action={handle}
               loading={isLoading}
               columns={columnDef}
               data={data?.data?.hits?.hits?.map((item) => ({ id: item._id, ...item?._source })) ?? []}
               setSearch={(val) => (setSearch(val), setPagination((prev) => ({ ...prev, pageIndex: 0 })))}
               searchValue={search}
               manualPagination
               pagination={pagination}
               setPagination={setPagination}
            />
         )}
         <Dialog open={confirm.isOpen} onCancel={(e) => setConfirm((prev) => ({ ...prev, isOpen: e }))}>
            <DeleteContent
               handle={() => mutate({ id: confirm.id })}
               modal={(e) => setConfirm({ id: '', isOpen: e })}
               isLoading={updateLoad}
            />
         </Dialog>
      </>
   );
};

export default Products;

const columnDef = [
   {
      header: '',
      accessorKey: 'image',
      size: 50,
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
      header: 'Бүтээгдэхүүний нэр',
      accessorKey: 'name',
   },
   {
      header: 'Үндсэн үнэ',
      accessorKey: 'price',
      size: 100,
      cell: ({ getValue }) => {
         return (
            <StyledPrice>
              <span className="price">₮</span> {CommaPrice(getValue())} 
            </StyledPrice>
         );
      },
   },
   {
      header: 'Нэмэлт зурагнууд',
      accessorKey: 'images',
      size: 120,
      cell: ({ getValue }) => {
         return (
            <StyledImages>
               {getValue()?.length === 0 ? (
                  <img src={holder} alt="img" />
               ) : (
                  getValue()
                     ?.slice(0, 4)
                     ?.map((item, index) => {
                        return <img key={index} src={item} alt="img" />;
                     })
               )}
            </StyledImages>
         );
      },
   },
   {
      header: 'Төлөв',
      accessorKey: 'isPublished',
      size: 50,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         return <StyledStatus isAction={row.original?.rowAction}>{getValue() ? <PiEyeLight /> : <PiEyeSlashLight />}</StyledStatus>;
      },
   },
];

export const StyledPrice = styled.div`
   display: flex;
   align-items:flex-end;
   // justify-content: flex-end;
   gap: 10px;
   font-weight: ${(props) => props.theme.fontSemiBold};
   font-size: ${(props) => props.theme.fs2};
   .price {
      font-weight: 300;
      color: ${(props) => props.theme.lightTextColor};
      font-size: ${(props) => props.theme.fs3};
      opacity: 0.8;
   }
`;

const StyledImages = styled.div`
   display: flex;
   align-items: center;
   gap: 5px;
   img {
      border-radius: 50%;
      width: 30px;
      height: 30px;
      overflow: hidden;
      object-fit: cover;
   }
`;
const StyledImage = styled.div`
   display: grid;
   place-items: center;
   img {
      border-radius: ${(props) => props.theme.halfBorderRadius};
      width: 35px;
      height: 35px;
      overflow: hidden;
      object-fit: cover;
   }
`;

export const holder = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='164' height='120' viewBox='0 0 164 120'%3E%3Cg fill='none'%3E%3Crect width='164' height='120' fill='%23DAEFFE'/%3E%3Cpath fill='%23B9E3FF' d='M-8.52651283e-14,120 L49.0917544,74.9616932 C52.151039,72.1550101 56.848961,72.1550101 59.9082456,74.9616932 L71.293,85.4057534 L96.9019846,59.8591624 C100.0299,56.7386931 105.095216,56.744729 108.215685,59.8726439 C108.284098,59.9412201 108.35126,60.0110332 108.417137,60.0820486 L164,120 L-8.52651283e-14,120 Z'/%3E%3Ccircle cx='67.5' cy='43.5' r='10.5' fill='%23F5FBFF'/%3E%3C/g%3E%3C/svg%3E%0A`;

const StyledStatus = styled.div`
   display: flex;
   justify-content: start;
   svg {
      color: ${(props) => props.theme.mainColor};
      font-size: 19px;
      cursor: pointer;
      &:hover {
         opacity: 0.8;
      }
   }
`;
