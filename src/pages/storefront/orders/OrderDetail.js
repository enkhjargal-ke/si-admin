import React from 'react'
import styled from 'styled-components'
import { useParams, useNavigate } from 'react-router-dom'
import RouteHeader from 'components/RouteHeader'
import ContentImage from 'components/ImageContent'
import Header from 'components/layouts/Header'
import { useMutation, useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import { CommaPrice } from 'utils/CellRenders'
import { PiUserCirclePlusLight } from 'react-icons/pi'
import { PaymentIcon, Shipping, MarkChat } from 'components/svgs/menu' // Monitoring
import { WrapperBox } from 'utils/elements/Styles'
import { qKey } from 'utils/config/queryKeys'
import { Table, TagActive, SelectInput, Button, TooltipComponent, ImageHolder } from 'components/custom'
import Label from '../products/component/Label'
//daraa ene 2 iig 1 gazraas avdag bolgo
import { StyledPrice } from '../products'
import messageAlert from 'utils/MessageAlert'

const paymentStatus = [
   {
      label: 'Төлбөр хүлээгдэж байна',
      value: 'payment_pending',
   },
   {
      label: 'Төлбөр төлөгдсөн',
      value: 'payment_success',
   },
   {
      label: 'Цуцлагдсан',
      value: 'canceled',
   },
   {
      label: 'Хүргэлтэнд гарсан',
      value: 'out_for_delivery',
   },
]

const mainDetail = {
   // pmnt_method: {
   //    label: 'Төлбөрийн төрөл',
   //    cell: (data) => data?.pmnt_method,
   // },
   pmnt_total: {
      label: 'Нийт төлөх дүн',
      cell: (data) => CommaPrice(data?.pmnt_full_amount),
   },
   to_access_amount: {
      label: 'Баталгаажуулах дүн',
      cell: (data) => CommaPrice(data?.pmnt_total),
   },
   remain_amount: {
      label: 'Төлөх үлдэгдэл дүн',
      cell: (data) => CommaPrice(data?.pmnt_full_amount - data?.pmnt_total),
   },

   discount_amount: {
      label: 'Хөнгөлөлтийн дүн',
      cell: (data) => CommaPrice(data?.discount_amount),
   },
   delivery_price: {
      label: 'Хүргэлтийн дүн',
      cell: (data) => CommaPrice(data?.delivery_price),
   },
   // ebarimt_turul: {
   //    label: 'Е-Баримт төрөл',
   //    cell: (data) => (data?.ebarimt_turul === 'baiguullaga' ? 'Байгууллага' : 'Хувь хүн'),
   // },
   // ebarimt_register: {
   //    label: 'Б / регистр',
   //    cell: (data) => data?.ebarimt_register ?? '',
   // },
}

const OrderDetail = () => {
   const { typeid, storeid } = useParams()
   const navigate = useNavigate()
   const { data: StatusData = [] } = useQuery({
      queryKey: [qKey.orderstatus],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'local-status',
         }),
   })
   const { data, isLoading } = useQuery({
      queryKey: [qKey.order, typeid],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: `order/${typeid}`,
         }),
      onError: () => {
         messageAlert('Энэхүү захиалга олдсонгүй', 'error')
         navigate(`/webspaces/${storeid}/order`)
      },
   })

   const { mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            url: `order/${typeid}`,
            body: { ...body },
            method: 'PUT',
         }),
      onSuccess: () => {
         messageAlert('Захиалгын төлөв амжилттай солигдлоо.')
         setTimeout(() => window.location.reload(), 1000)
      },
   })

   const { mutate: check } = useMutation({
      mutationFn: (number) =>
         request({
            mainUrl: window.urls.order,
            url: `order/check/payment?order_number=${number}`,
            method: 'GET',
         }),
      onSuccess: (data) => {
         messageAlert(`${data.order_number} дугаартай захиалгын төлбөр ${data.is_paid ? 'амжилттай төлөгдсөн байна.' : 'төлөгдөөгүй байна.'}`, `${data.is_paid ? 'success' : 'warning'}`)
      },
   })

   const handleCheck = () => {
      const orderNumber = data?.order?.order_number // Make sure to provide the correct order number
      if (orderNumber) {
         check(orderNumber)
      }
   }

   return (
      <StyledOrderDetail>
         <Header
            // backAction={()=>Actions()}
            initialLoad={isLoading}
            className="header_v2"
            title={
               <RouteHeader
                  height="auto"
                  data={[
                     { title: 'Захиалга', onClick: () => navigate(-1) },
                     {
                        title: `Захиалгын задаргаа`,
                        isActive: true,
                     },
                  ]}
               />
            }
         />
         <WrapperBox padding="25px" className="wrapper_body">
            <div className="section_header">
               <div className="main_info">
                  <div className="items order_num">
                     Захиалгын дугаар: <span className="value"># {data?.order?.order_number}</span>
                  </div>
                  <div className="items">
                     Үүсгэсэн огноо: <span className="value">{data?.order?.dt_created_at?.slice(0, 10)}</span>
                  </div>
                  <TagActive>{StatusData.find((item) => item.status_key === data?.order?.status ?? 'Алдаатай!')?.status_name}</TagActive>
               </div>
               <div className="info_body">
                  <Button variant="secondary" onClick={handleCheck}>
                     Төлөлт шалгах
                  </Button>
                  <SelectInput
                     width="190px"
                     onlyInp
                     placeholder="Төлөв солих"
                     name="status"
                     value={data?.order.status}
                     options={paymentStatus}
                     isClearable={false}
                     onChange={(val) => mutate({ status: val })}
                  />
               </div>
            </div>
            <div className="section_body">
               <div className="card_items">
                  <div className="custom_svg">
                     <PiUserCirclePlusLight />
                  </div>
                  <div className="content">
                     <div className="title">Захиалагчийн мэдээлэл</div>
                     <div className="info_body">
                        <div className="info_parent">
                           <Label className="label_v2" title="Нэр:" />
                           <div className="info_sector one_line">{data?.order?.user_name}</div>
                        </div>
                        <div className="info_parent">
                           <Label className="label_v2" title="Утасны дугаар:" />
                           <div className="info_sector one_line">{data?.order?.user_phone}</div>
                        </div>
                        <div className="info_parent">
                           <Label className="label_v2" title="Е-мэйл хаяг:" />
                           <div className="info_sector one_line">{data?.order?.user_email}</div>
                        </div>

                        <div className="info_parent">
                           <Label className="label_v2" title="Төлбөрийн төрөл:" />
                           <div className="info_sector one_line">{data?.order.pmnt_method}</div>
                        </div>

                        <div className="info_parent">
                           <Label className="label_v2" title="Е-Баримт төрөл:" />
                           <div className="info_sector one_line">{data?.order?.ebarimt_turul === 'baiguullaga' ? 'Байгууллага' : 'Хувь хүн'}</div>
                        </div>
                        {data?.order.ebarimt_turul === 'baiguullaga' && (
                           <div className="info_parent">
                              <Label className="label_v2" title="Е-мэйл хаяг:" />
                              <div className="info_sector one_line">{data?.order?.ebarimt_register}</div>
                           </div>
                        )}
                     </div>
                  </div>
               </div>
               <div className="card_items">
                  <div className="custom_svg">
                     <PaymentIcon />
                  </div>
                  <div className="content">
                     <div className="title">Дүнгийн мэдээлэл</div>
                     <div className="info_body">
                        {Object.keys(mainDetail)?.map((item, index) => {
                           if (!data?.order?.pmnt_is_partial && (item === 'to_access_amount' || item === 'remain_amount')) {
                              return null
                           }
                           return (
                              <div key={index} className={`info_parent ${item === 'pmnt_total' ? `info_parent_active` : ``}`}>
                                 <Label className="label_v2" title={`${mainDetail[item]?.label}:`} />
                                 <div className="info_sector one_line">
                                    <span className="tugrug_symbol">₮</span> {mainDetail[item]?.cell(data?.order)}
                                 </div>
                              </div>
                           )
                        })}
                     </div>
                  </div>
               </div>

               <div className="card_items">
                  <div className="custom_svg">
                     <Shipping />
                  </div>
                  <div className="content">
                     <div className="title">Хүргэлтийн хаяг</div>
                     <div className="info_body">
                        <div className="info_parent">
                           <Label className="label_v2" title="Хот:" />
                           <div className="info_sector one_line">{data?.order?.addr_city}</div>
                        </div>
                        <div className="info_parent">
                           <Label className="label_v2" title="Дүүрэг:" />
                           <div className="info_sector one_line">{data?.order?.addr_district}</div>
                        </div>
                        {data?.order?.addr_street_line_1 && (
                           <div className="info_parent">
                              <Label className="label_v2" title="Гудамж 1:" />
                              <div className="info_sector one_line">{data?.order?.addr_street_line_1}</div>
                           </div>
                        )}
                        {data?.order?.addr_street_line_2 && (
                           <div className="info_parent">
                              <Label className="label_v2" title="Гудамж 2:" />
                              <div className="info_sector one_line">{data?.order?.addr_street_line_2}</div>
                           </div>
                        )}
                        <div className="info_parent">
                           <Label className="label_v2" title="Дэлгэрэнгүй хаяг:" />
                           <div className="info_sector info_v2">{data?.order?.addr_details}</div>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="card_items">
                  <div className="custom_svg">
                     <MarkChat />
                  </div>
                  <div className="content">
                     <div className="title">Нэмэлт мэдээлэл</div>
                     <div className="info_body">
                        <div className="info_parent">
                           <Label className="label_v2" title="Төлбөр төлсөн эсэх:" />
                           <div className="info_sector one_line">
                              <TagActive isActive={data?.order?.is_paid}>{data?.order?.is_paid ? `Тийм` : `Үгүй`}</TagActive>{' '}
                           </div>
                        </div>
                        <div className="info_parent">
                           <Label className="label_v2" title="VIP картын дугаар:" />
                           <div className="info_sector one_line">
                              <div className="info_sector one_line">{data?.order?.membership_card_id}</div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </WrapperBox>

         <Table
            loading={isLoading}
            columns={columnDef}
            data={data?.order_items ?? []}
            headAction={
               <StyledHeader className="one_line">
                  Бүтээгдэхүүний жагсаалт
                  <div className="count">
                     <div className="line">/</div> {data?.order_items?.length ?? 0}
                  </div>
               </StyledHeader>
            }
         />
      </StyledOrderDetail>
   )
}

export default OrderDetail

const StyledHeader = styled.div`
   font-size: ${(props) => props.theme.fs2};
   font-weight: ${(props) => props.theme.fontSemiBold};
   display: flex;
   align-items: end;
   gap: 10px;
   .count {
      color: ${(props) => props.theme.lightTextColor};
      font-weight: ${(props) => props.theme.fontBold};
      font-size: ${(props) => props.theme.fs3};
      opacity: 0.7;
      display: flex;
      gap: 8px;
      .line {
         font-weight: normal;
      }
   }
`

const StyledOrderDetail = styled.div`
   padding-bottom: 30px;
   .wrapper_body {
      margin-bottom: 30px;
      .section_header {
         display: flex;
         align-items: start;
         justify-content: space-between;
         margin-bottom: 50px;
         .info_body {
            display: flex;
            align-items: center;
            gap: 12px;
         }
         .main_info {
            .items {
               margin-bottom: 12px;
               color: ${(props) => props.theme.lightTextColor};
               .value {
                  color: ${(props) => props.theme.textColor};
                  font-weight: ${(props) => props.theme.fontSemiBold};
               }
            }
            .order_num {
               color: ${(props) => props.theme.textColor};
               font-weight: ${(props) => props.theme.fontSemiBold};
               font-size: ${(props) => props.theme.fs3};
            }
         }
      }
      .section_body {
         display: grid;
         grid-template-columns: 1fr 1fr;
         gap: 5px;
         row-gap: 35px;
         .card_items {
            display: flex;
            gap: 16px;
            .content {
               .title {
                  color: ${(props) => props.theme.textColor};
                  font-weight: ${(props) => props.theme.fontBold};
                  font-size: ${(props) => props.theme.fs4};
                  margin-bottom: 14px;
               }
               .info_body {
                  .info_parent {
                     display: flex;
                     align-items: center;
                     gap: 12px;
                     font-size: ${(props) => props.theme.fs};
                     margin-bottom: 9px;
                     .label_v2 {
                        font-weight: ${(props) => props.theme.fontLight};
                        color: ${(props) => props.theme.lightTextColor};
                        opacity: 0.9;
                        margin: 0px;
                        padding: 0px;
                        white-space: nowrap;
                     }
                     .info_sector {
                        font-weight: ${(props) => props.theme.fontSemiBold};
                     }
                     .info_v2 {
                        line-height: 22px;
                     }
                     .tugrug_symbol {
                        color: ${(props) => props.theme.lightTextColor};
                        margin-right: 8px;
                        font-weight: 400;
                     }
                  }
                  .info_parent_active {
                     font-size: ${(props) => props.theme.fs3};
                     .label_v2 {
                        font-size: ${(props) => props.theme.fs3};
                        color: ${(props) => props.theme.textColor};
                     }
                     .info_sector {
                        color: ${(props) => props.theme.mainColor};
                        font-weight: ${(props) => props.theme.fontBold};
                     }
                  }
               }
            }
            .custom_svg {
               height: fit-content;
               position: relative;
               background-color: ${(props) => props.theme.bgHover};
               border-radius: 50%;
               padding: 10px;
               display: flex;
               align-items: center;
               justify-content: center;
               svg {
                  font-size: 23px;
                  width: 24px;
                  height: 24px;
                  color: ${(props) => props.theme.textColor};
                  fill: ${(props) => props.theme.textColor};
               }
            }
         }
      }
   }
`
const columnDef = [
   {
      header: '',
      accessorKey: 'product_image',
      size: 70,
      cell: ({ getValue }) => {
         return (
            <TooltipComponent padding="0px" borderRadius="50%" side="top" sideOffset={10} width="200px" content={<ContentImage value={getValue()} />}>
               <StyledImage>
                  <img src={getValue() ? getValue() : ImageHolder} alt="img" />
               </StyledImage>
            </TooltipComponent>
         )
      },
      enableHiding: false,
   },
   {
      header: 'Нэр',
      accessorKey: 'product_name',
   },
   {
      header: 'Тоо ширхэг',
      accessorKey: 'quantity',
      size: 80,
   },
   {
      header: 'Нийт үнэ',
      accessorKey: 'pmnt_total_amount',
      cell: ({ getValue }) => {
         return (
            <StyledPrice>
               <span className="price">₮</span> {CommaPrice(getValue())}
            </StyledPrice>
         )
      },
   },
   {
      header: 'Хөнгөлөлт',
      accessorKey: 'pmnt_discount_amount',
      size: 80,
      cell: ({ getValue }) => {
         return (
            <StyledPrice>
               <span className="price">₮</span> {CommaPrice(getValue())}
            </StyledPrice>
         )
      },
   },

   {
      header: 'Сонгогдсон төрөлүүд',
      accessorKey: 'pmnt_discount_amount1',
      cell: ({ row }) => {
         return (
            <StyledPrice>
               {Array.from({ length: 5 })?.map((_, index) => {
                  if (!row.original?.[`variant_option_${index + 1}_value`]) return
                  return <TagActive key={index}>{row.original?.[`variant_option_${index + 1}_value`]}</TagActive>
               })}
            </StyledPrice>
         )
      },
   },
   {
      header: 'Код',
      accessorKey: 'product_sku',
      // cell: ({ row }) => {
      //    return (
      //       <StyledPrice>
      //          {Array.from({ length: 5 })?.map((_, index) => {
      //             if (!row.original?.[`variant_option_${index + 1}_value`]) return
      //             return <TagActive key={index}>{row.original?.[`variant_option_${index + 1}_value`]}</TagActive>
      //          })}
      //       </StyledPrice>
      //    )
      // },
   },
]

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
`
