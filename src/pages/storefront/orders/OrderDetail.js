import React from 'react'
import styled from 'styled-components'
import { useParams, useNavigate } from 'react-router-dom'
import RouteHeader from 'components/RouteHeader'
import Header from 'components/layouts/Header'
import { useMutation, useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import { CommaPrice } from 'utils/CellRenders'
import { WrapperBox } from 'utils/elements/Styles'
import { qKey } from 'utils/config/queryKeys'
import { Table, TagActive, SelectInput, Button } from 'components/custom'
import Label from '../products/component/Label'
//daraa ene 2 iig 1 gazraas avdag bolgo
import { StyledPrice } from '../products'
import { CardTitle } from '../products/ProductAction'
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
                        title: `Захиалгын задаргаа / ${data?.order?.order_number}`,
                        isActive: true,
                     },
                  ]}
               />
            }
         />
         <div className="parent">
            <div className="right_sectors">
               <WrapperBox padding="0px">
                  <CardTitle>Захиалгын задаргаа</CardTitle>
                  <div className="info_body">
                     <div className="info_parent">
                        <Label className="label_v2" title="Үндсэн төлөв:" />
                        <div className="info_sector one_line">
                           <TagActive>{StatusData.find((item) => item.status_key === data?.order?.status ?? 'Алдаатай!')?.status_name}</TagActive>
                        </div>
                     </div>
                     <div className="info_parent">
                        <Label className="label_v2" title="Захиалгын дугаар:" />
                        <div className="info_sector one_line">{data?.order?.order_number}</div>
                     </div>
                     <div className="info_parent">
                        <Label className="label_v2" title="Үүсгэсэн огноо:" />
                        <div className="info_sector one_line">{data?.order?.dt_created_at?.slice(0, 10)}</div>
                     </div>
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
               </WrapperBox>

               <WrapperBox padding="0px">
                  <CardTitle>Дүнгийн мэдээлэл</CardTitle>
                  <div className="info_body">
                     {Object.keys(mainDetail)?.map((item, index) => {
                        if (!data?.order?.pmnt_is_partial && (item === 'to_access_amount' || item === 'remain_amount')) {
                           return null
                        }
                        return (
                           <div key={index} className={`info_parent ${item === 'pmnt_total' ? `info_parent_active` : `info_parent_sub`}`}>
                              <Label className="label_v2" title={`${mainDetail[item]?.label}:`} />
                              <div className="info_sector one_line"><span className='tugrug_symbol'>₮</span> {mainDetail[item]?.cell(data?.order)}</div>
                           </div>
                        )
                     })}
                  </div>
               </WrapperBox>

               <WrapperBox padding="0px">
                  <CardTitle>Хүргэлтийн хаяг</CardTitle>
                  <div className="info_body">
                     <div className="info_parent">
                        <Label className="label_v2" title="Хот:" />
                        <div className="info_sector one_line">{data?.order?.addr_city}</div>
                     </div>
                     <div className="info_parent">
                        <Label className="label_v2" title="Дүүрэг:" />
                        <div className="info_sector one_line">{data?.order?.addr_district}</div>
                     </div>
                     <div className="info_parent">
                        <Label className="label_v2" title="Гудамж 1:" />
                        <div className="info_sector one_line">{data?.order?.addr_street_line_1}</div>
                     </div>
                     <div className="info_parent">
                        <Label className="label_v2" title="Гудамж 2:" />
                        <div className="info_sector one_line">{data?.order?.addr_street_line_2}</div>
                     </div>
                     <div className="info_parent">
                        <Label className="label_v2" title="Дэлгэрэнгүй хаяг" />
                        <div className="info_sector info_v2">{data?.order?.addr_details}</div>
                     </div>
                  </div>
               </WrapperBox>

               <WrapperBox padding="0px">
                  <CardTitle>Захиалагчийн мэдээлэл</CardTitle>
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
                        <div className="info_sector one_line">{data?.ebarimt_turul === 'baiguullaga' ? 'Байгууллага' : 'Хувь хүн'}</div>
                     </div>
                     {data?.order.ebarimt_turul === 'baiguullaga' && (
                        <div className="info_parent">
                           <Label className="label_v2" title="Е-мэйл хаяг:" />
                           <div className="info_sector one_line">{data?.order?.ebarimt_register}</div>
                        </div>
                     )}
                  </div>
               </WrapperBox>

               <WrapperBox padding="0px">
                  <CardTitle>Захиалагчийн төлөв өөрчлөх</CardTitle>
                  <div className="info_body">
                     <div className="info_parent">
                        <Label className="label_v2" title="Төлөлт шалгах" />
                        <div className="info_sector one_line">
                           <Button onClick={handleCheck}>Шалгах</Button>
                        </div>
                     </div>
                     <div className="info_parent">
                        <Label className="label_v2" title="Төлөв" />
                        <div className="info_sector one_line">
                           <SelectInput name="status" value={data?.order.status} options={paymentStatus} label="Сонгох" isClearable={false} onChange={(val) => mutate({ status: val })} />
                        </div>
                     </div>
                  </div>
               </WrapperBox>
            </div>
            <div className="main_sectors">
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
            </div>
         </div>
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
   .parent {
      width: 100%;
      display: grid;
      gap: ${(props) => props.theme.cardsGap}px;
      .main_sectors {
         display: flex;
         flex-direction: column;
         gap: ${(props) => props.theme.cardsGap}px;
      }
      .right_sectors {
         display: grid;
         grid-template-columns: 1fr 1fr;
         gap: ${(props) => props.theme.cardsGap}px;
         .info_body {
            padding: 25px;
            padding-bottom: 15px;
            .info_parent {
               display: grid;
               grid-template-columns: 50% 1fr;
               align-items: center;
               gap: 12px;
               font-size: ${(props) => props.theme.fs2};
               margin-bottom: 16px;
               .label_v2 {
                  color: ${(props) => props.theme.lightTextColor};
                  margin: 0px;
                  padding: 0px;
               }
               .info_sector {
                  font-weight: ${(props) => props.theme.fontSemiBold};
               }
               .info_v2 {
                  line-height: 22px;
               }
               .tugrug_symbol{
                  color: ${(props) => props.theme.lightTextColor};
                  margin-right:8px;
                  font-weight: 400;
               }
            }
            .info_parent_sub {
               .label_v2{
                  padding-left: 18px;
               }
            }
            .info_parent_active {
               font-size: ${(props) => props.theme.fs3};
               .label_v2 {
                  font-size: ${(props) => props.theme.fs3};
                  color: ${(props) => props.theme.textColor};
               }
               .info_sector{
                  color: ${(props) => props.theme.mainColor};
                  font-weight: ${(props) => props.theme.fontBold};
               }
            }
         }
      }
   }
`

const columnDef = [
   {
      header: 'Нэр',
      accessorKey: 'product_name',
   },
   {
      header: 'Тоо ширхэг',
      accessorKey: 'quantity',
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
      header: 'Хөнгөлөлтийн дүн',
      accessorKey: 'pmnt_discount_amount',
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
