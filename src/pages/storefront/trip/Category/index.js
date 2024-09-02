import React, { useState } from 'react'
import Header from 'components/layouts/Header'
import { Dialog, Skeleton } from 'components/custom'
import { BiDotsHorizontalRounded } from 'react-icons/bi'
import { Empty as EmptySVG } from 'components/svgs/advanced'
import EmptyState from 'components/EmptyState'
import { initialAction } from 'utils/config/enums'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import Action from './Action'
import { StyledCard, StyledCategory } from 'pages/storefront/timeservice/category'

function index(props) {
   const [select, setSelect] = useState(initialAction)
   const { data, isLoading, refetch } = useQuery({
      queryKey: [`${qKey.trip}-category`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.trip}-category`,
            method: 'get',
         }),
   })
   return (
      <StyledCategory>
         <Header
            headerAsset={props?.headerAsset}
            title={`${props.name}  ${data?.itemCount ? ` / ${data?.itemCount} ` : ``}`}
            onClick={() => setSelect({ isOpen: true, type: 'add' })}
            btntext="Ангилал нэмэх"
         />

         {!isLoading && data.length === 0 ? (
            <EmptyState icon={<EmptySVG />} action={() => setSelect({ isOpen: true, type: 'add' })} title="Ангилал байхгүй байна" actionTitle={`Шинэ ангилал`} />
         ) : (
            <div className="card_parent">
               {isLoading ? (
                  <Skeleton range={3} width="100%" height="214px" />
               ) : (
                  data?.map((item, ind) => {
                     return (
                        <StyledCard bgImage={item._source?.image ?? null} key={ind} className="cards">
                           <div className="headers">
                              <div onClick={() => setSelect({ isOpen: true, type: 'edit', data: { id: item._id } })} className="action">
                                 <BiDotsHorizontalRounded />
                              </div>
                           </div>
                           <div className="body_parent">
                              <div onClick={() => setSelect({ isOpen: true, type: 'edit', data: { id: item._id } })} className="name_title">
                                 <span className="text one_line">{item._source?.name} </span>
                              </div>
                           </div>
                        </StyledCard>
                     )
                  })
               )}
            </div>
         )}

         <Dialog drawer title="Ангилал" open={select.isOpen} onCancel={(e) => setSelect({ isOpen: e })}>
            <Action refetch={refetch} {...{ setSelect, select }} />
         </Dialog>
      </StyledCategory>
   )
}

export default index
