import React, { useState } from 'react'
import Header from 'components/layouts/Header'
import styled from 'styled-components'
import { Dialog, Skeleton } from 'components/custom'
import { BiDotsHorizontalRounded } from 'react-icons/bi'
import { Empty as EmptySVG } from 'components/svgs/advanced'
// import { Empty } from 'component/custom/assets/svgs';
import { Empty } from 'components/custom/assets/svgs'
import EmptyState from 'components/EmptyState'
import { initialAction } from 'utils/config/enums'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import CategoryAction from './CategoryAction'
import { PiEyeLight, PiEyeSlashLight } from 'react-icons/pi'
import { permissionKey } from 'components/PermissionWrapper'

const Category = (props) => {
   const [select, setSelect] = useState(initialAction)
   const { data, isLoading } = useQuery({
      queryKey: [`${qKey.category}/search`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'category/search',
            method: 'post',
            body: {
               parentId: '0',
               sort: {
                  field: 'createdAt',
                  order: 'desc',
               },
            },
         }),
   })

   return (
      <StyledCardWithBG>
         <Header
            headerAsset={props.headerAsset}
            title={`${props.name}  ${data?.itemCount ? ` / ${data?.itemCount} ` : ``}`}
            onClick={() => setSelect({ isOpen: true, type: 'add' })}
            btntext="Ангилал нэмэх"
            protectedKey={permissionKey.ecom_category_create}
         />

         {!isLoading && data.data.length === 0 ? (
            <EmptyState icon={<EmptySVG />} action={() => setSelect({ isOpen: true, type: 'add' })} title="Ангилал байхгүй байна" actionTitle={`Шинэ ангилал`} />
         ) : (
            <div className="card_parent">
               {isLoading ? (
                  <Skeleton range={3} width="100%" height="214px" />
               ) : (
                  data?.data
                     ?.sort((a, b) => a._source?.order - b._source?.order)
                     ?.map((item, ind) => {
                        return (
                           <StyledCard bgImage={item._source?.image ?? null} key={ind} className="cards">
                              <div className="headers">
                                 <div className={`active_tag ${item._source.published ? `publish_true` : ``}`}>{item._source.published ? `Нээлттэй` : `Хаалттай`}</div>
                                 <div onClick={() => setSelect({ isOpen: true, type: 'edit', data: { id: item._id } })} className="action">
                                    <BiDotsHorizontalRounded />
                                 </div>
                              </div>
                              <div className="body_parent">
                                 <div onClick={() => setSelect({ isOpen: true, type: 'edit', data: { id: item._id } })} className="name_title">
                                    <span className="text one_line">{item._source?.name} </span>
                                    <span className="count"> {item._source.children?.data?.length ?? 0} </span>
                                 </div>
                                 {item._source.children?.data?.length > 0 ? (
                                    <div className="child_body">
                                       {item._source.children?.data
                                          ?.sort((a, b) => a._source?.order - b._source?.order)
                                          ?.map((el, ind) => {
                                             return (
                                                <div key={ind} className="child_names">
                                                   {' '}
                                                   {el._source?.name} {el._source?.published ? <PiEyeLight /> : <PiEyeSlashLight />}
                                                </div>
                                             )
                                          })}
                                    </div>
                                 ) : (
                                    <div className="empty">
                                       <Empty /> Хоосон байна
                                    </div>
                                 )}
                              </div>
                           </StyledCard>
                        )
                     })
               )}
            </div>
         )}

         <Dialog drawer title="Ангилал" open={select.isOpen} onCancel={(e) => setSelect({ isOpen: e })}>
            <CategoryAction {...{ setSelect, select }} />
         </Dialog>
      </StyledCardWithBG>
   )
}

export default Category

export const StyledCard = styled.div`
   ${(props) =>
      props.bgImage
         ? `
         background-image:linear-gradient(rgba(0, 0, 0, .55), rgba(0, 0, 0, .55)), url(${props.bgImage});
         background-position: center;
         background-size: cover;
         `
         : `
         background:rgba(22, 45, 61, 0.5) linear-gradient(233deg, #ebdce1, #aae0eb 71%);
         background-blend-mode: multiply;
`}
`

export const StyledCardWithBG = styled.div`
   .card_parent {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      @media (min-width: 1500px) {
         grid-template-columns: repeat(4, 1fr);
      }
      grid-gap: 30px;
      margin-bottom: 40px;
      .cards {
         position: relative;
         aspect-ratio: 2 / 1.1;
         // background-image: linear-gradient(233deg, #ebdce1, #aae0eb 71%, #ece1d8);
         // background: rgba(22, 45, 61, 0.4) linear-gradient(233deg, #ebdce1, #aae0eb 71%, #ece1d8);
         border-radius: ${(props) => props.theme.halfBorderRadius};
         // overflow: hidden;
         transition: box-shadow 0.3s ease;
         display: grid;
         grid-template-rows: auto 1fr;
         .body_parent {
            height: 100%;
            overflow: hidden;
            .empty {
               display: flex;
               justify-content: center;
               align-items: center;
               flex-direction: column;
               gap: 5px;
               color: rgba(255, 255, 255, 0.5) !important;
               height: calc(100% - 48px);
               svg {
                  width: 50px;
                  path {
                     fill: rgba(255, 255, 255, 0.2) !important;
                  }
                  ellipse {
                     fill: rgba(255, 255, 255, 0.2) !important;
                  }
               }
            }
            .name_title {
               color: #fff;
               font-weight: ${(props) => props.theme.fontSemiBold};
               font-size: 15px;
               border-bottom: 1px solid rgba(255, 255, 255, 0.2);
               letter-spacing: 0.3px;
               padding: 0px 15px;
               height: 40px;
               cursor: pointer;
               display: flex;
               align-items: center;
               justify-content: space-between;
               gap: 8px;
               transition: all 0.3s ease;
               .count {
                  color: rgba(255, 255, 255, 0.7);
                  font-size: ${(props) => props.theme.fs3};
               }
               &:hover {
                  border-bottom: 1px solid #fff;
               }
            }
            .child_body {
               padding: 8px 0px;
               height: calc(100% - 48px);
               overflow-y: auto;
               .child_names {
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  gap: 12px;
                  padding: 6px 15px;
                  color: rgba(255, 255, 255, 0.7);
                  cursor: pointer;
                  // border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                  svg {
                     font-size: 16px;
                  }
                  &:hover {
                     color: #fff;
                  }
               }
            }
         }
         .headers {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0px 15px;
            height: 42px;
            .active_tag {
               position: relative;
               z-index: 1;
               background-color: #7a92a5;
               color: #fff;
               height: 20px;
               padding: 0px 10px;
               display: grid;
               place-items: center;
               border-radius: ${(props) => props.theme.halfBorderRadius};
               font-weight: ${(props) => props.theme.fontSemiBold};
               font-size: 10px;
               letter-spacing: 0.4px;
            }
            .publish_true {
               background-color: #43cc36;
            }
            .action {
               position: relative;
               z-index: 1;
               cursor: pointer;
               border-radius: 50%;
               height: 26px;
               width: 26px;
               display: flex;
               color: #fff;
               align-items: center;
               justify-content: center;
               svg {
                  color: #fff;
                  font-size: 18px;
               }
               &:hover {
                  background-color: ${(props) => props.theme.boxBackground};
                  svg {
                     color: ${(props) => props.theme.mainColor};
                  }
               }
            }
         }
         // .background {
         //    position: absolute;
         //    top: 0;
         //    bottom: 0;
         //    right: 0;
         //    left: 0;
         //    z-index:1;
         //    // background: rgba(22, 45, 61, 0.2) linear-gradient(180deg, rgba(22, 44, 60, 0), rgba(22, 44, 60, 0.6));
         //    background-blend-mode: multiply;
         // }
      }
   }
`
