import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from 'components/layouts/Header';
import { useQuery } from '@tanstack/react-query';
import EmptyState from 'components/EmptyState';
import { Accordion, Skeleton, ImageHolder } from 'components/custom';
import request from 'utils/request';
import { qKey } from 'utils/config/queryKeys';
import { ProductAdd } from 'components/svgs/advanced';
import styled from 'styled-components';
import Action from './Action';
// import UseBardAi from 'components/UseBardAi';

const defaultpag = { pageSize: 8, pageIndex: 0 };

const inventoryFetchBody = {
   fullResponse: true,
   mainUrl: window.urls.product,
   url: 'inventory',
};

// const formatter = Intl.DateTimeFormat('mn')

const Inventory = ({ name }) => {
   const { storeid } = useParams();
   const navigate = useNavigate();
   const [pagination, setPagination] = useState(defaultpag);
   //  const [search, setSearch] = useState('');

   const { data, isLoading } = useQuery({
      queryKey: [qKey.inventory, JSON.stringify([pagination.pageSize, pagination.pageIndex])], //JSON.stringify(pagination)
      queryFn: () =>
         request({
            ...inventoryFetchBody,
            searchParams: {
               size: pagination?.pageSize,
               page: pagination?.pageIndex + 1,
               sort: 'createdAt:DESC',
            },
         }),
      onSuccess: (resdata) => {
         setPagination({
            pageSize: resdata.meta?.size,
            pageIndex: resdata.meta?.page - 1,
            total: resdata.meta?.itemCount,
         });
      },
   });

   // const handle = (_, __, data) => {
   //    // navigate(`${data.id}`);
   // };


   //*** PRODUCT DETAIL DEER VARIANT NEMEHDEE DELETE HIIJ CHADAHGUI BN
   return (
      <>
         <Header title={name} />
         {isLoading ? (
            <Skeleton range={8} height="45px" styles="margin-bottom:4px;" />
         ) : data?.data?.length === 0 ? (
            <EmptyState icon={<ProductAdd />} action={() => navigate(`/webspaces/${storeid}/products/new`)} title="Анхны бүтээгдэхүүн үүсгэх" actionTitle={`Шинэ бүтээгдэхүүн`} />
         ) : (
            <Accordion
               opions={
                  data?.data?.map((item) => ({
                     id: item._id,
                     ...item._source,
                     title: (
                        <CustomTrigger>
                           <img src={item?._source?.image ?? ImageHolder} alt="img" /> {item?._source?.name}
                        </CustomTrigger>
                     ),
                     // content: <Variants data={item?._source?.variants??[]} />, {/* <Variants data={item?._source?.variants ?? []} /> */}
                     content: <Action data={item} />,
                  })) ?? []
               }
            />
         )}
      </>
   );
};

export default Inventory;

const CustomTrigger = styled.div`
   display: flex;
   align-items: center;
   gap: 25px;
   img {
      border-radius: ${(props) => props.theme.halfBorderRadius};
      width: 30px;
      height: 30px;
      overflow: hidden;
      object-fit: cover;
   }
`;
