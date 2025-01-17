import React, { useState } from 'react'
// import { converts } from 'utils/hooks/queriesWithTranlate';
import Header from 'components/layouts/Header'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import { Dialog, Skeleton, TagActive } from 'components/custom'
import Action, { StyledSlugify } from './Action'
import EmptyState from 'components/EmptyState'
import { Empty } from 'components/svgs/advanced'
import { initialAction } from 'utils/config/enums'
import { permissionKey } from 'components/PermissionWrapper'
import { StyledCardWithBG, StyledCard } from 'pages/storefront/products/category'
import styled from 'styled-components'
import { GoTrash } from 'react-icons/go'

const defaultpag = { pageSize: 10, pageIndex: 0 }

const Brand = (props) => {
   const [pagination, setPagination] = useState(defaultpag)
   const [selectData, setSelectData] = useState(initialAction)
   // JSON.stringify([pagination.pageSize, pagination.pageIndex])
   const { isLoading, data, refetch } = useQuery({
      queryKey: [qKey.brand],
      queryFn: () =>
         request({
            url: `brand`,
            fullResponse: true,
            mainUrl: window.urls.product,
            searchParams: { size: 100 },
         }),
      // onSuccess: (resdata) => {
      //    setPagination({ pageSize: resdata.meta?.size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.itemCount })
      // },
   })

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   }

   function defaultFunc() {
      if (pagination.pageIndex > 0) {
         setPagination(defaultpag)
         return
      }
      refetch()
   }

   return (
      <StyledCards>
         <Header protectedKey={permissionKey.ecom_brand_create} headerAsset={props?.headerAsset} onClick={() => handle(true, 'add', {})} title={props.name} />
         {data?.length === 0 ? (
            <EmptyState icon={<Empty />} action={() => handle(true, 'add', {})} title="Анхны брэнд үүсгэх" actionTitle={`Шинэ брэнд`} />
         ) : (
            <div className="card_parent">
               {isLoading ? (
                  <Skeleton range={3} width="100%" height="214px" />
               ) : (
                  data?.data
                     ?.sort((a, b) => new Date(b._source?.createdAt) - new Date(a._source?.createdAt))
                     ?.map((item, ind) => {
                        return (
                           <StyledCard bgImage={item._source?.image ?? null} key={ind} className="cards">
                              <div className="headers">
                                 <div className={`active_tag publish_true`}>Нээлттэй</div>
                                 <div onClick={() => handle(true, 'delete', { ...item?._source, id: item?._id })} className="action">
                                    <GoTrash />
                                 </div>
                              </div>
                              <div className="body_parent">
                                 <div onClick={() => handle(true, 'edit', { ...item?._source, id: item?._id })} className="name_title">
                                    <span className="text one_line">{item._source?.name} </span>
                                    {/* <span className="count"> {item._source.children?.data?.length ?? 0} </span> */}
                                 </div>
                                 <StyledSlug>
                                    <span className="text_value">
                                       Холбоос (slug): <TagActive className="custom">{item._source?.slug}</TagActive>
                                    </span>
                                 </StyledSlug>
                              </div>
                           </StyledCard>
                        )
                     })
               )}
            </div>
         )}

         <Dialog width={550} title={props.name} open={selectData.isOpen} drawer={selectData.type !== 'delete'} onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}>
            <Action handle={handle} selected={selectData} refetch={defaultFunc} />
         </Dialog>
      </StyledCards>
   )
}

export default Brand

const StyledSlug = styled(StyledSlugify)`
   padding: 0 15px;
   padding-bottom: 0;
   padding-top: 20px;
`

const StyledCards = styled(StyledCardWithBG)`
   .card_parent {
      .cards {
         position: relative;
         aspect-ratio: 2 / 0.9;
      }
   }
`
