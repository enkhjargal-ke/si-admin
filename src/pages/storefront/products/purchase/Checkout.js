import React, { useEffect, useRef, useState } from 'react'
import { addToCart } from 'utils/hooks/useZustand'
import { useNavigate, useParams } from 'react-router-dom'
import RouteHeader from 'components/RouteHeader'
import { useQuery, useQueries, useMutation } from '@tanstack/react-query'
import request from 'utils/request'
import styled from 'styled-components'
import { WrapperBox } from 'utils/elements/Styles'
import { Button, SelectInput, Skeleton, TagActive, TextInput } from 'components/custom'
import { AiOutlineDelete } from 'react-icons/ai'
import { QuantityActions } from './ProductDetail'
import messageAlert from 'utils/MessageAlert'
import { CardTitle } from '../ProductAction'
import { CommaPrice } from 'utils/CellRenders'
import { qKey } from 'utils/config/queryKeys'
import { useForm } from 'react-hook-form'
import AddressAsset from './AddressAsset'
import { useStorageProducts } from './CartButton'
import { validEmail, validPhoneNum } from 'utils/setErroToInput'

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
      navigate(`/webspaces/${storeid}/products`)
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
            productItem = { price: foundVar?.price * item.quantity, sellingPrice: foundVar.sellingPrice * item.quantity }
         }
         return productItem
      })

      setTotalPrice({
         price: totalItem?.map((item) => item.price).reduce((a, b) => a + b, 0),
         sellingPrice: totalItem?.map((item) => item.sellingPrice)?.reduce((a, b) => a + b, 0),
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
   // console.log(results, "=========>results")

   return (
      <>
         <RouteHeader
            data={[
               { title: 'Бүтээгдэхүүн', onClick: () => navigate(`/webspaces/${storeid}/products`) },
               {
                  title: 'Таны сагс',
                  isActive: true,
               },
               //  {
               //     title: 'Захиалгын мэдээлэл',
               //  },
            ]}
         />
         <StyledCheckout onSubmit={handleSubmit(onSubmitHandle)}>
            <div className="products_section">
               <div className="title_section">
                  <span className="title">Миний сагс</span>
                  <Button onClick={() => resetCart()} sizes="sm" variant="secondary">
                     <AiOutlineDelete /> Сагс хоослох
                  </Button>
               </div>
               <WrapperBox padding="25px 0px" className="product_item">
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

                     return (
                        <div key={index} className="items">
                           <img src={productItem?.images?.[0] ?? foundProduct?.data?._source?.image} alt="image" />
                           <div className="main_info">
                              <div className="title">{productItem?.name}</div>
                              {havVariant && (
                                 <TagActive>
                                    {Object.keys(productItem.options ?? {})
                                       ?.map((item) => productItem.options?.[item])
                                       .join(' | ')}
                                 </TagActive>
                              )}
                              <div className="quantity">
                                 Үлдэгдэл: {productItem?.stock} {productItem?.canSupply && <span>(Үлдэгдэл хамаарахгүй)</span>}{' '}
                              </div>
                           </div>
                           <div className="item_action">
                              <QuantityActions
                                 quantityHandle={(type) => quantityHandle({ ...item, quantity: type === 'increase' ? item.quantity + 1 : item.quantity - 1 })}
                                 quantity={item?.quantity}
                                 mainInfo={productItem}
                                 smSize
                              />{' '}
                              <div className="prices">
                                 <div className="sell_price">{productItem?.sellingPrice * item?.quantity} ₮</div>
                                 <div className="prod_price">{productItem?.price * item?.quantity} ₮</div>
                              </div>
                              <Button
                                 onClick={() => {
                                    if (havVariant) {
                                       setMassProducts(products?.filter((item) => item.variant_id !== item?.variant_id))
                                    } else {
                                       setMassProducts(products?.filter((item) => item.product_id !== item?.product_id))
                                    }
                                 }}
                                 className="delete_btn"
                                 sizes="sm"
                              >
                                 <AiOutlineDelete />
                              </Button>
                           </div>
                        </div>
                     )
                  })}
               </WrapperBox>
               <div className="title_section title_sm">
                  <span className="title">Захиалгын хаяг</span>
               </div>

               <WrapperBox padding="25px" margin="0 0 20px 0">
                  <div className="row">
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
                  </div>
                  <TextInput
                     rules={{ required: 'Хаягийн дэлгэрэнгүй оруулна уу' }}
                     control={control}
                     name="addr_details"
                     label="Хаягийн дэлгэрэнгүй"
                     placeholder="Хороо/Баг, байр/гудамж, орц/хашаа, хаалгыг дэлгэрэнгүй оруулах"
                     type="textarea"
                  />
               </WrapperBox>

               <WrapperBox padding="25px">
                  <div className="row">
                     <SelectInput
                        rules={{ required: 'Төрөлөө сонгоно уу' }}
                        onlyInp={watch('user_type') !== 'manual'}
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
                  </div>

                  {watch('user_type') === 'manual' && (
                     <>
                        <div className="row">
                           <TextInput control={control} name="user.firstName" label="Хэрэглэгчийн нэр" rules={{ required: 'Хэрэглэгчийн нэр оруулна уу' }} placeholder="Нэр оруулах" />
                           <TextInput control={control} name="user.lastName" label="Хэрэглэгчийн овог" rules={{ required: 'Хэрэглэгчийн овог оруулна уу' }} placeholder="Овог оруулах" />
                        </div>

                        <div className="row">
                           <TextInput control={control} name="user.email" label="Е-мэйл" rules={{ required: 'Хэрэглэгчийн Е-мэйл оруулна уу', ...validEmail }} placeholder="Е-мэйл оруулах" />
                           <TextInput
                              control={control}
                              name="user.phoneNumber"
                              label="Утасны дугаар"
                              rules={{ required: 'Хэрэглэгчийн Утасны дугаар оруулна уу', ...validPhoneNum }}
                              placeholder="Утасны дугаар оруулах"
                              type="number"
                           />
                        </div>
                     </>
                  )}
               </WrapperBox>
            </div>
            <div className="price_section">
               <div className="title_section">
                  <span className="title">Төлбөрийн мэдээлэл</span>
               </div>
               <WrapperBox padding="0px" margin="0px 0px 25px 0px">
                  <CardTitle className="custom_titile">Нийт</CardTitle>
                  <div className="prices">
                     <div className="total_price">
                        <div className="field">Бүтээгдэхүүний үнэ</div>
                        <div className="value">{CommaPrice(totalPrice?.price ?? 0)} ₮</div>
                     </div>
                     <div className="total_price">
                        <div className="field field_bigger">Нийт төлөх дүн</div>
                        <div className="value value_bigger">{CommaPrice(totalPrice?.sellingPrice ?? 0)} ₮</div>
                     </div>
                  </div>
               </WrapperBox>
               <Button loading={isPending} type="submit" width="100%" sizes="lg">
                  Захиалга үүсгэх
               </Button>
            </div>
         </StyledCheckout>
      </>
   )
}

export default Checkout

const StyledCheckout = styled.form`
   display: grid;
   grid-template-columns: 1fr 33%;
   gap: 30px;
   padding-top: 18px;
   padding-bottom: 80px;
   .title_section {
      display: flex;
      justify-content: space-between;
      height: 27px;
      margin-bottom: 20px;
      .title {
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
      .row {
         display: grid;
         grid-template-columns: 1fr 1fr;
         gap: 25px;
      }
      .product_item {
         margin-bottom: 20px;
         .items {
            display: grid;
            grid-template-columns: auto 1fr 1fr;
            align-items: center;
            gap: 20px;
            margin-bottom: 16px;
            padding: 0px 25px;
            padding-bottom: 16px;
            border-bottom: 1px dashed ${(props) => props.theme.sectionBorderColor};
            &:last-child {
               border-bottom: none;
               margin-bottom: 0px;
               padding-bottom: 0px;
            }
            img {
               width: 45px;
               height: 45px;
               border-radius: 8px;
               object-fit: cover;
            }
            .item_action {
               display: grid;
               grid-template-columns: 1fr 1fr auto;
               align-items: center;
               gap: 12px;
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
            .title {
               font-size: ${(props) => props.theme.fs3};
               font-weight: ${(props) => props.theme.fontBold};
            }
            .main_info {
               display: flex;
               flex-direction: column;
               justify-content: space-between;
               gap: 10px;
               .quantity {
                  color: ${(props) => props.theme.lightTextColor};
                  font-weight: ${(props) => props.theme.fontSemiBold};
                  padding-bottom: 6px;
               }
            }
         }
      }
   }
   .price_section {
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
