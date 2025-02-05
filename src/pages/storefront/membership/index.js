import React from 'react'
import Header from 'components/layouts/Header'
import { useNavigate } from 'react-router-dom'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import styled from 'styled-components'
import { Skeleton } from 'components/custom'
import EmptyState from 'components/EmptyState'
import { RxDotsHorizontal } from 'react-icons/rx'
import { StyledCardWithBG, StyledCard } from 'pages/storefront/products/category'

export const useMembership = ({ disabled = false }) => {
   return useQuery({ enabled: !disabled, queryKey: [qKey.membership], queryFn: () => request({ mainUrl: window.urls.userservice, url: `${qKey.membership}/list` }) })
}

const Membership = (props) => {
   const navigate = useNavigate()
   const { isLoading, data = [] } = useMembership({ disabled: false })

   const handle = (_, type, data) => {
      if (type === 'add') return navigate('create')
      navigate(data?.id)
   }

   return (
      <StyledCards>
         <Header headerAsset={props?.headerAsset} onClick={() => handle(true, 'add', {})} title={props.name} />
         {/* <Table loading={isLoading} columns={columnDef} action={handle} data={data} hideActionType="delete" /> */}
         {data?.length === 0 ? (
            <EmptyState action={() => handle(true, 'add', {})} title="Анхны брэнд үүсгэх" actionTitle={`Шинэ брэнд`} />
         ) : (
            <div className="card_parent">
               {isLoading ? (
                  <Skeleton range={3} width="100%" height="214px" />
               ) : (
                  data
                     ?.sort((a, b) => new Date(b?.created_at) - new Date(a?.created_at))
                     ?.map((item, ind) => {
                        return (
                           <StyledCard bgImage={item?.icon ?? null} key={ind} className="cards">
                              <div className="headers">
                                 <div className={`active_tag `}>{item?.created_at?.slice(0, 10)}</div>
                                 <div onClick={() => handle(true, 'edit', item)} className="action">
                                    <RxDotsHorizontal />
                                 </div>
                              </div>
                              <div className="body_parent">
                                 <div onClick={() => handle(true, 'edit', item)} className="name_title">
                                    <span className="text one_line">{item?.name} </span>
                                    {/* <span className="count"> {item.children?.data?.length ?? 0} </span> */}
                                 </div>
                                 <StyledAddition className="one_line">
                                    <span className="text_value">
                                       {item?.description}
                                       {/* Тайлбар: <span className="text">{item?.description}</span>  */}
                                    </span>
                                 </StyledAddition>
                              </div>
                           </StyledCard>
                        )
                     })
               )}
            </div>
         )}
      </StyledCards>
   )
}

export default Membership

const StyledAddition = styled.div`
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
// const columnDef = [
//    {
//       header: 'Гишүүнчлэлийн нэр',
//       accessorKey: 'name',
//    },
//    {
//       header: 'Тайлбар',
//       accessorKey: 'description',
//    },
//    {
//       header: 'Зэрэглэл',
//       accessorKey: 'level',
//    },
//    {
//       header: 'Зураг',
//       accessorKey: 'icon',
//       size: 50,
//       cell: ({ getValue }) => {
//          return (
//             <StyledImage>
//                <img src={getValue() ? getValue() : ImageHolder} alt="img" />
//             </StyledImage>
//          )
//       },
//    },
// ]

// const StyledImage = styled.div`
//    display: grid;
//    place-items: center;
//    img {
//       border-radius: 50px;
//       width: 40px;
//       height: 40px;
//       overflow: hidden;
//       object-fit: cover;
//    }
// `
