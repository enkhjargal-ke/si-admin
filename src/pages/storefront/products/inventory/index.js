import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Header from 'components/layouts/Header'
import { useQuery } from '@tanstack/react-query'
import EmptyState from 'components/EmptyState'
import { Accordion, Skeleton, ImageHolder, Table } from 'components/custom'
import request from 'utils/request'
import { qKey } from 'utils/config/queryKeys'
import { ProductAdd } from 'components/svgs/advanced'
import styled from 'styled-components'
import Action from './Action'
import { permissionKey } from 'components/PermissionWrapper'
// import UseBardAi from 'components/UseBardAi';

const defaultpag = { pageSize: 10, pageIndex: 0 }

const inventoryFetchBody = {
   fullResponse: true,
   mainUrl: window.urls.product,
   url: 'inventory',
}

const Inventory = (props) => {
   const { storeid } = useParams()
   const navigate = useNavigate()
   const [accordion, setAccordion] = useState(``)
   const [pagination, setPagination] = useState(defaultpag)
   const [search, setSearch] = useState('')
   //  const [search, setSearch] = useState('');

   const { data, isLoading, refetch } = useQuery({
      queryKey: [qKey.inventory, { ...pagination, search }], //JSON.stringify(pagination)
      queryFn: () =>
         request({
            ...inventoryFetchBody,
            searchParams: {
               search: search,
               size: pagination?.pageSize,
               page: pagination?.pageIndex + 1,
               sort: 'createdAt:DESC',
            },
         }),
      onSuccess: (resdata) => {
         setAccordion(``)
         setPagination({
            pageSize: resdata.meta?.size,
            pageIndex: resdata.meta?.page - 1,
            total: resdata.meta?.itemCount,
         })
      },
   })

   //*** PRODUCT DETAIL DEER VARIANT NEMEHDEE DELETE HIIJ CHADAHGUI BN
   
   return (
      <>
         <Header headerAsset={props?.headerAsset} title={props.name} />
         {/* isLoading ? (
            <Skeleton range={8} height="45px" styles="margin-bottom:4px;" />
         ) : */}
         {!search && data?.data?.length === 0 ? (
            <EmptyState icon={<ProductAdd />} action={() => navigate(`/webspaces/${storeid}/products/new`)} title="Анхны бүтээгдэхүүн үүсгэх" actionTitle={`Шинэ бүтээгдэхүүн`} />
         ) : (
            <Table
               protectedKey={permissionKey.ecom_product_update}
               asTable={
                  isLoading ? (
                     <Skeleton range={8} height="45px" styles="margin-bottom:4px;" />
                  ) : (
                     <Accordion
                        padding="0px"
                        value={accordion}
                        onValueChange={setAccordion}
                        opions={
                           data?.data?.map((item) => ({
                              id: item._id,
                              ...item._source,
                              title: (
                                 <CustomTrigger>
                                    <div className="label_main">
                                       <img src={item?._source?.image ?? ImageHolder} alt="img" /> {item?._source?.name}
                                    </div>
                                    <div className="count">{item?._source.stock}</div>
                                 </CustomTrigger>
                              ),
                              // content: <Variants data={item?._source?.variants??[]} />, {/* <Variants data={item?._source?.variants ?? []} /> */}
                              content: <Action data={item} setAccordion={setAccordion} refetch={refetch} />,
                           })) ?? []
                        }
                     />
                  )
               }
               hideHead
               isLoading={isLoading}
               setSearch={(val) => (setSearch(val), setPagination((prev) => ({ ...prev, pageIndex: 0 })))}
               searchValue={search}
               hideTable
               manualPagination
               pagination={pagination}
               setPagination={setPagination}
            />
         )}
      </>
   )
}

export default Inventory

const CustomTrigger = styled.div`
   display: flex;
   align-items: center;
   justify-content: space-between;
   width: 100%;
   .count {
      color: ${(props) => props.theme.lightTextColor};
   }
   .label_main {
      display: flex;
      align-items: center;
      gap: 25px;
      img {
         border-radius: ${(props) => props.theme.halfBorderRadius};
         width: 30px;
         height: 30px;
         overflow: hidden;
         object-fit: cover;
         margin-left: 15px;
      }
   }
`
