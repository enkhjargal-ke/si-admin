import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from 'components/layouts/Header';
import { useQuery } from '@tanstack/react-query';
import EmptyState from 'components/EmptyState';
import { Table } from 'components/custom';
import request from 'utils/request';
import { qKey } from 'utils/config/queryKeys';
import { ProductAdd } from 'components/svgs/advanced';
// import styled from 'styled-components';

const Products = ({ name }) => {
   const { data, isLoading } = useQuery({
      queryKey: [qKey.product],
      queryFn: () => request({ mainUrl: window.urls.product, url: 'product' }),
   });
   const navigate = useNavigate();

   const handle = (_, __, data) => {
      navigate(`${data.id}`);
   };

   return (
      <>
         <Header title={name} onClick={() => navigate('new')} btntext="Бүтээгдэхүүн оруулах" />
         <Table
            action={handle}
            isLoading={isLoading}
            columns={columnDef}
            data={data?.map((item) => ({ id: item._id, ...item?._source }))}
         />
         {data?.length === 0 ? (
            <EmptyState
               icon={<ProductAdd />}
               action={() => navigate('new')}
               title="Анхны бүтээгдэхүүн үүсгэх"
               actionTitle={`Шинэ бүтээгдэхүүн`}
            />
         ) : null}
      </>
   );
};

export default Products;

const columnDef = [
   {
      header: 'Бүтээгдэхүүний нэр',
      accessorKey: 'name',
   },
   {
      header: 'Холбоос (slug)',
      accessorKey: 'slug',
   },
];

// const StyledImage =  styled.div`
//    display:flex;
//    width:100%;
//    display:grid;
//    place-items:center;
//    img{
//       width:32px;
//       height:auto;
//       object-fir:contain;
//    }
// `
