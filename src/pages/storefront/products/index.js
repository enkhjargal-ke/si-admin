import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from 'components/layouts/Header';
import { useQuery } from "@tanstack/react-query"
import EmptyState from 'components/EmptyState';
import request from 'utils/request';
import { qKey } from 'utils/config/queryKeys';
import { ProductAdd } from 'components/svgs/advanced';
// import styled from 'styled-components';

const Products = ({ name }) => {
   const { data } = useQuery({ queryKey:[qKey.product], queryFn:() => request({ mainUrl:window.urls.product, url:'/product' }) })
   const navigate = useNavigate()

   // const handle = (_, __, data) => {
   //    navigate(`${data.id}`)
   // }
   // console.log(data, "------->")
  
   return (
      <>
         <Header
            // initialLoad={!data?._source?.name && true}
            title={name}
            onClick={()=>navigate('new')}
            btntext="Бүтээгдэхүүн оруулах"
         />
         {/* <TableComponent
            // initialSort={initialSort}
            // setTableData={setTableData}
            isLoading={isLoading}
            handle={handle}
            data={data}
            columns={{ columns: columns }}
            cdtable
         /> */}
         {data?.length === 0 ? <EmptyState icon={<ProductAdd />} action={()=>navigate('new')} title="Анхны бүтээгдэхүүн үүсгэх" actionTitle={`Шинэ бүтээгдэхүүн`} />: null}
      </>
   );
};

export default Products;

// const columns = [
//    {
//       title: '',
//       dataIndex: 'image',
//       className:"no_padding",
//       width:70,
//       render: (item) => {
//          return <StyledImage><img src={item} alt='image' /></StyledImage> 
//       }
//    },
//    {
//       title: 'Нэр',
//       dataIndex: 'title',
//       ellipsis:true,
//       sort:true
//    },
//    {
//       title: 'Үнэ',
//       dataIndex: 'price',
//    },
//    {
//       title: 'Төрөл',
//       dataIndex: 'category',
//    },
// ]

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