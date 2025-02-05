import React, { useEffect, useRef, useState } from 'react'
import { addToCart } from 'utils/hooks/useZustand'
import { useNavigate, useParams } from 'react-router-dom'
// import RouteHeader from 'components/RouteHeader'
import { useQuery, useQueries, useMutation } from '@tanstack/react-query'
import request from 'utils/request'
import styled from 'styled-components'
import { WrapperBox } from 'utils/elements/Styles'
import { Button, SelectInput, Skeleton, TooltipComponent, TextInput } from 'components/custom'
import { AiOutlineDelete } from 'react-icons/ai'
import { QuantityActions } from './ProductDetail'
import messageAlert from 'utils/MessageAlert'
// import { CardTitle } from '../ProductAction'
import { CommaPrice } from 'utils/CellRenders'
import { qKey } from 'utils/config/queryKeys'
import { useForm } from 'react-hook-form'
import AddressAsset from './AddressAsset'
import { useStorageProducts } from './CartButton'
import { validEmail, validPhoneNum } from 'utils/setErroToInput'
import { EmptySm } from 'components/EmptyState'

const initial = {
   pmnt_method: 'qpay',
   delivery_type: 'ondemand',
   ebarimt_turul: 'huvi', // nemj design hii
   addr_city: '',
   addr_district: '',
   addr_details: '',
   user_type: '',
   user_id: '',
   user: {
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      // id: 'string',
      // roles: ['string'],
   },
   //  addr_street_line_1: 'string', //ashiglahgui
   //  addr_street_line_2: 'string', ashiglahgui
   // coupon_code: '',
   //  items: [],
   //  ebarimt_register: 'string',
   //  membership_card_id: 'string',
   //  pmnt_phone_number: 'string',
}

const Checkout = () => {
   useStorageProducts()
   const { storeid } = useParams()
   const navigate = useNavigate()
   const { control, watch, setValue, handleSubmit } = useForm({ defaultValues: initial })
   const [totalPrice, setTotalPrice] = useState({ price: 0, sellingPrice: 0 })
   const { products, setMassProducts } = addToCart() //setProducts
   const selectRef = useRef()

   const resetCart = () => {
      setMassProducts([])
      // navigate(`/webspaces/${storeid}/products`)
   }

   const results = useQueries({
      queries: products?.map((prod) => ({
         queryKey: ['product', prod?.product_id],
         queryFn: () => request({ mainUrl: window.urls.product, url: `product/${prod?.product_id}` }),
         staleTime: Infinity,
      })),
      combine: (results) => {
         return {
            data: results.map((result) => result.data),
            pending: results.some((result) => result.isPending),
         }
      },
   })

   const queryLoading = results.some((item) => item.status === 'loading')

   const { isLoading, data } = useQuery({
      queryKey: [qKey.storeuser],
      queryFn: () =>
         request({
            mainUrl: window.urls.userservice,
            url: `admin/users`,
            searchParams: { pageSize: 10000 },
         }),
   })

   const { mutate, isPending } = useMutation({
      mutationFn: (body) => request({ mainUrl: window.urls.order, url: `order/admin`, body: body, method: 'post' }),
      onSuccess: () => {
         resetCart()
         messageAlert('Амжилттай захиалга үүслээ')
      },
   })

   useEffect(() => {
      const items = JSON.parse(localStorage.getItem('products_order'))

      if (items?.length < 1) {
         navigate(`/webspaces/${storeid}/products`)
      }
   }, [])

   const quantityHandle = (item) => {
      setMassProducts(
         products?.map((el) => {
            if (item?.variant_id && el.variant_id === item.variant_id) {
               return { ...el, quantity: item.quantity }
            }
            if (!item?.variant_id && el.product_id === item.product_id) {
               return { ...el, quantity: item.quantity }
            }
            return el
         })
      )
   }

   const calcTotalPrice = () => {
      const totalItem = products?.map((item) => {
         const foundProduct = results?.find((el) => el?.data?._id === item?.product_id)
         let productItem = { price: foundProduct?.data?._source?.price * item.quantity, sellingPrice: foundProduct?.data?._source?.sellingPrice * item.quantity }
         if (foundProduct?.data?._source?.hasVariants) {
            const foundVar = foundProduct?.data?._source?.variants?.find((variant) => variant?.id === item?.variant_id)
            productItem = { price: foundVar?.price * item.quantity, sellingPrice: foundVar?.sellingPrice * item.quantity }
         }
         return productItem
      })

      setTotalPrice({
         price: totalItem?.map((item) => item.price).reduce((a, b) => a + b, 0),
         sellingPrice: totalItem?.map((item) => item?.sellingPrice)?.reduce((a, b) => a + b, 0),
      })
   }

   useEffect(() => {
      if (!queryLoading) {
         calcTotalPrice()
      }
   }, [queryLoading, products])

   const onSubmitHandle = (data) => {
      if (products?.length > 0) {
         delete data.user_id
         delete data.user_type
         mutate({ ...data, items: products })
      }
   }

   return (
      <>
         {/* {!quickAction && (
            <RouteHeader
               data={[
                  { title: 'Бүтээгдэхүүн', onClick: () => navigate(`/webspaces/${storeid}/products`) },
                  {
                     title: 'Таны сагс',
                     isActive: true,
                  },
               ]}
            />
         )} */}
         <StyledCheckout onSubmit={handleSubmit(onSubmitHandle)}>
            {products?.length > 0 ? (
               <div className="products_section">
                  <WrapperBox margin="0px" padding="25px 0px" className="product_item">
                     {products?.map((item, index) => {
                        const foundProduct = results?.find((el) => el?.data?._id === item?.product_id)
                        let productItem = { ...foundProduct?.data?._source, id: foundProduct?.data?.id }
                        const havVariant = foundProduct?.data?._source?.hasVariants

                        if (havVariant) {
                           const foundVar = foundProduct?.data?._source?.variants?.find((variant) => variant?.id === item?.variant_id)
                           productItem = { ...productItem, ...foundVar, id: productItem?.id, variant_id: foundVar?.id }
                        }

                        if (foundProduct?.status === 'loading') {
                           return <Skeleton key={index} height="70px" width="100%" />
                        }
                        const variantName = Object.keys(productItem.options ?? {})
                           ?.map((item) => productItem.options?.[item])
                           .join(' | ')

                        return (
                           <div key={index} className="items">
                              <div className="img_section">
                                 {!productItem?.images?.[0] && !foundProduct?.data?._source?.image ? (
                                    <Skeleton width="100%" height="60px" />
                                 ) : (
                                    <img src={productItem?.images?.[0] ?? foundProduct?.data?._source?.image} alt="image" />
                                 )}

                                 {havVariant && (
                                    <TooltipComponent content={variantName}>
                                       <div className="tag_active one_line">{variantName}</div>
                                    </TooltipComponent>
                                 )}
                              </div>

                              <div className="main_info">
                                 <div className="title">{productItem?.name}</div>

                                 <div className="info_footer">
                                    <QuantityActions
                                       quantityHandle={(type) => quantityHandle({ ...item, quantity: type === 'increase' ? item.quantity + 1 : item.quantity - 1 })}
                                       quantity={item?.quantity}
                                       addition={
                                          <div className="quantity_action">
                                             <span className="selected">{item?.quantity}</span> /{productItem?.stock}
                                          </div>
                                       }
                                       mainInfo={productItem}
                                       smSize
                                    />
                                    <div className="prices">
                                       <div className="sell_price">{CommaPrice(productItem?.sellingPrice * item?.quantity)}₮</div>
                                    </div>
                                 </div>
                                 <div className="item_action">
                                    <Button
                                       onClick={() => {
                                          if (havVariant) {
                                             setMassProducts(products?.filter((el) => el.variant_id !== item?.variant_id))
                                          } else {
                                             setMassProducts(products?.filter((el) => el.product_id !== item?.product_id))
                                          }
                                       }}
                                       className="delete_btn"
                                       sizes="sm"
                                    >
                                       <AiOutlineDelete />
                                    </Button>
                                 </div>
                              </div>
                           </div>
                        )
                     })}
                  </WrapperBox>
                  <div className="title_section">
                     <div className="button">
                        <Button width="100%" onClick={() => resetCart()} sizes="sm" variant="secondary">
                           <AiOutlineDelete /> Сагс хоослох
                        </Button>
                     </div>
                  </div>

                  <div className="title_section title_sm">
                     <span className="title">Захиалгын хаяг</span>
                  </div>

                  <WrapperBox padding="25px" margin="0 0 20px 0">
                     <SelectInput
                        control={control}
                        name="addr_city"
                        label="Хот / Аймаг"
                        placeholder="Хот / Аймаг сонгох"
                        rules={{ required: 'Хот / Аймаг сонгогүй байна' }}
                        onChange={() => {
                           setValue('addr_district', '')
                        }}
                        options={Object.keys(AddressAsset)?.map((item) => ({ value: item, label: item }))}
                     />
                     <SelectInput
                        control={control}
                        name="addr_district"
                        label="Дүүрэг / Сум"
                        rules={{ required: 'Дүүрэг / Сум сонгогүй байна' }}
                        placeholder="Дүүрэг / Сум сонгох"
                        ref={selectRef}
                        options={AddressAsset[watch('addr_city')]?.map((item) => ({ value: item, label: item }))}
                     />
                     <TextInput
                        rules={{ required: 'Хаягийн дэлгэрэнгүй оруулна уу' }}
                        control={control}
                        name="addr_details"
                        label="Хаягийн дэлгэрэнгүй"
                        placeholder="Хороо/Баг, байр/гудамж, орц/хашаа, хаалгыг дэлгэрэнгүй оруулах"
                        type="textarea"
                     />
                  </WrapperBox>

                  <div className="title_section title_sm">
                     <span className="title">Хэрэглэгчийн мэдээлэл</span>
                  </div>
                  <WrapperBox padding="25px">
                     <SelectInput
                        rules={{ required: 'Төрөлөө сонгоно уу' }}
                        // onlyInp={watch('user_type') !== 'manual'}
                        control={control}
                        name="user_type"
                        onChange={() => {
                           setValue('user', {})
                           setValue('user_id', '')
                        }}
                        label="Хэрэглэгч сонгох ба оруулах"
                        options={[
                           { label: 'Хэрэглэгч сонгох', value: 'choose' },
                           { label: 'Гараар оруулах', value: 'manual' },
                        ]}
                     />

                     {watch('user_type') === 'choose' && (
                        <SelectInput
                           name="user_id"
                           isLoading={isLoading}
                           options={data?.users?.map((item) => ({ ...item, fullName: `${item.firstName} ${item.lastName}` })) ?? []}
                           selectValue="id"
                           selectLabel="fullName"
                           onChange={(value) => {
                              setValue('user', value)
                           }}
                           rules={{ required: 'Хэрэглэгч сонгогүй байна' }}
                           onlyInp
                           control={control}
                           label="Хэрэглэгч"
                        />
                     )}
                     {/* <TextInput onlyInp control={control} name="coupon_code" label="Купон" placeholder="Купон код оруулах" /> */}

                     {watch('user_type') === 'manual' && (
                        <>
                           <TextInput control={control} name="user.firstName" label="Хэрэглэгчийн нэр" rules={{ required: 'Хэрэглэгчийн нэр оруулна уу' }} placeholder="Нэр оруулах" />
                           <TextInput control={control} name="user.lastName" label="Хэрэглэгчийн овог" rules={{ required: 'Хэрэглэгчийн овог оруулна уу' }} placeholder="Овог оруулах" />
                           <TextInput control={control} name="user.email" label="Е-мэйл" rules={{ required: 'Хэрэглэгчийн Е-мэйл оруулна уу', ...validEmail }} placeholder="Е-мэйл оруулах" />
                           <TextInput
                              control={control}
                              name="user.phoneNumber"
                              label="Утасны дугаар"
                              rules={{ required: 'Хэрэглэгчийн Утасны дугаар оруулна уу', ...validPhoneNum }}
                              placeholder="Утасны дугаар оруулах"
                              type="number"
                           />
                        </>
                     )}
                  </WrapperBox>
               </div>
            ) : (
               <EmptySm className="empty" text="Захиалга хоосон" />
            )}

            <div className="price_section">
               {/* <div className="title_section">
                  <span className="title">Төлбөрийн мэдээлэл</span>
               </div> */}
               {/* <WrapperBox padding="0px" margin="0px 0px 25px 0px">
                  <CardTitle className="custom_titile">Нийт</CardTitle>
               </WrapperBox> */}

               <div className="prices">
                  <div className="total_price">
                     <div className="field">Бүтээгдэхүүний үнэ</div>
                     <div className="value">{CommaPrice(totalPrice?.price ?? 0)} ₮</div>
                  </div>
                  <div className={'total_price'}>
                     <div className="field field_bigger">Нийт</div>
                     <div className="value value_bigger">{CommaPrice(totalPrice?.sellingPrice ?? 0)} ₮</div>
                  </div>
               </div>
               <Button disabled={!products?.length > 0} loading={isPending} type="submit" width="100%" sizes="lg">
                  Захиалга үүсгэх
               </Button>
            </div>
         </StyledCheckout>
      </>
   )
}

export default Checkout

const StyledCheckout = styled.form`
   position: relative;
   max-height: 83dvh;
   overflow-y: auto;
   .title_section {
      display: flex;
      justify-content: space-between;
      // height: 27px;
      .button {
         width: 100%;
         margin: 14px 0px;
         padding: 0px 14px;
      }
      .title {
         padding: 0px 20px;
         font-size: ${(props) => props.theme.fs5};
         font-weight: ${(props) => props.theme.fontBold};
      }
   }
   .title_sm {
      height: auto;
      margin-bottom: 16px;
      .title {
         font-size: ${(props) => props.theme.fs3};
      }
   }
   .products_section {
      padding-bottom: 40px;
      // padding-bottom: 40px;
      .row {
         display: grid;
         grid-template-columns: 1fr 1fr;
         gap: 25px;
      }
      .product_item {
         .items {
            display: grid;
            grid-template-columns: 23% 1fr;
            gap: 12px;
            margin-bottom: 16px;
            padding: 0px 14px;
            padding-bottom: 16px;
            border-bottom: 1px dashed ${(props) => props.theme.sectionBorderColor};
            position: relative;
            &:last-child {
               border-bottom: none;
               margin-bottom: 0px;
               padding-bottom: 0px;
            }
            .img_section {
               img {
                  width: 100%;
                  height: auto;
                  // height: 45px;
                  border-radius: 8px;
                  object-fit: cover;
               }
               .tag_active {
                  margin-top: 6px;
                  font-size: 9px;
                  background-color: ${(props) => props.theme.boxBackground};
                  border-radius: 4px;
                  max-width: 100%;
                  padding: 0px 3px;
                  line-height: 18px;
                  // border: 1px solid ${(props) => props.theme.sectionBorderColor};
                  font-weight: ${(props) => props.theme.fontSemiBold};
                  color: ${(props) => props.theme.mainColor};
               }
            }
            .item_action {
               position: absolute;
               top: -14px;
               right: 2px;
               display: none;
               .delete_btn {
                  padding: 0px;
                  width: 26px;
                  height: 26px;
                  justify-self: end;
                  background-color: rgb(242, 242, 242);
                  border: 1px solid ${(props) => props.theme.sectionBorderColor};
                  svg {
                     fill: ${(props) => props.theme.lightTextColor} !important;
                  }
               }
            }
            &:hover {
               .item_action {
                  display: block;
               }
            }
            .title {
               font-weight: ${(props) => props.theme.fontBold};
            }
            .main_info {
               display: flex;
               flex-direction: column;
               justify-content: space-between;
               gap: 10px;
               .info_footer {
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  gap: 8px;
                  .quantity_action {
                     display: flex;
                     align-items: center;
                     gap: 3px;
                     color: ${(props) => props.theme.lightTextColor};
                     font-size: ${(props) => props.theme.fs};
                     font-weight: ${(props) => props.theme.fontSemiBold};
                     .selected {
                        color: ${(props) => props.theme.textColor};
                        font-weight: ${(props) => props.theme.fontBold};
                        font-size: ${(props) => props.theme.fs4};
                     }
                  }
                  .prices {
                     display: flex;
                     flex-direction: column;
                     gap: 6px;
                     .sell_price {
                        font-size: ${(props) => props.theme.fs3};
                        font-weight: ${(props) => props.theme.fontBold};
                     }
                     .prod_price {
                        color: ${(props) => props.theme.lightTextColor};
                        opacity: 0.6;
                        text-decoration: line-through;
                     }
                  }
               }
            }
         }
      }
   }
   .empty {
      padding: 70px 0px;
   }
   .price_section {
      position: sticky;
      bottom: 0;
      left: 0;
      background-color: ${(props) => props.theme.boxBackground};
      box-shadow: 0 -6px 10px ${(props) => props.theme.sectionBorderColor};
      .custom_titile {
         font-weight: ${(props) => props.theme.fontBold};
      }
      .prices {
         padding: 25px;
         display: flex;
         flex-direction: column;
         gap: 20px;
         .total_price {
            display: flex;
            justify-content: space-between;
            .field {
               color: ${(props) => props.theme.lightTextColor};
               font-weight: ${(props) => props.theme.fontSemiBold};
            }
            .value {
               color: ${(props) => props.theme.lightTextColor};
               font-weight: ${(props) => props.theme.fontBold};
               font-size: ${(props) => props.theme.fs3};
            }
            .field_bigger {
               font-weight: 600;
               font-size: ${(props) => props.theme.fs4};
               color: ${(props) => props.theme.textColor};
            }
            .value_bigger {
               font-size: ${(props) => props.theme.fs5};
               font-weight: 700;
               color: ${(props) => props.theme.textColor};
            }
         }
      }
   }
`
