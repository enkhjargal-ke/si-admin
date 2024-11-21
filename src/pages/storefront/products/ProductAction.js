import React, { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useParams, useNavigate } from 'react-router-dom'
import Header from 'components/layouts/Header'
// import RouteHeader from 'components/RouteHeader'
import { useMutation, useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import messageAlert from 'utils/MessageAlert'
import SetErrorToInput from 'utils/setErroToInput'
import { CommaToPrice, CommaPrice } from 'utils/CellRenders'
import Brands from './container/Brands'
import { slugify, SlugOnContent, onlySlug } from 'utils/Slugify'
import Sticky from 'components/custom/utils/Sticky'
import { TfiCheck } from 'react-icons/tfi'
import Checkout from './purchase/Checkout'
import {
   SelectCategory,
   AdditionalInfo,
   SEO,
   // Tags, // delete hii
   TagList,
   VariantOptions,
   Variants,
   // ShowUnit,
   Properties,
   MainDescription,
} from './container'
// import SelectProduct from './component/SelectProduct' // tur avsan
import { TextInput, Button, Switch, Tabs } from 'components/custom'
import { WrapperBox } from 'utils/elements/Styles'
import styled from 'styled-components'
import ImagesAction from './container/ImagesAction'
import { qKey } from 'utils/config/queryKeys'
import HeadAction from './container/HeadAction'
import SelectProduct from './component/SelectProduct'
import { GoArrowLeft } from 'react-icons/go'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'
import ProductDetail from './purchase/ProductDetail'
import CartButton from './purchase/CartButton'

const initial = {
   name: '',
   sku: '',
   additionalDescs: [],
   price: '',
   image: null,
   images: [],
   isPublished: true,
   hasVariants: false,
   variants: [],
   stock: 0,
   canSupply: false,
   categoryId: '',
   brandId: '',
   properties: {},
   description: '', // required - iig avah
   taglist: [], // required - iig avah
   metaTitle: '',
   metaDescription: '',
   metaImage: '',
   slug: '',
   suggestedProducts: [],
   toggleSortOrder: false,
   order: 0,
}

const ProductAction = () => {
   const { typeid } = useParams() //storeid
   const isUpdate = typeid !== 'new'
   const isCheckout = typeid === 'checkout'
   const navigate = useNavigate()
   const [currentTab, setCurrentTab] = useState('edit')
   const {
      setValue,
      watch,
      control,
      handleSubmit,
      setError,
      clearErrors,
      reset,
      formState: { errors },
   } = useForm({ mode: 'onChange', defaultValues: initial })

   const product = watch()

   const { isFetching } = useQuery({
      enabled: isUpdate && !isCheckout,
      queryKey: [qKey.product, typeid],
      queryFn: () => request({ mainUrl: window.urls.product, url: `product/${typeid}` }),
      onSuccess: (resdata) => {
         reset({ ...resdata._source, id: resdata?._id })
      },
   })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            body: body,
            method: body?.method === 'delete' ? body?.method : isUpdate ? 'put' : 'post',
            url: `product${isUpdate ? `/${typeid}` : ``}`,
         }),
      onError: (err) => SetErrorToInput(err, setError),
      onSuccess: () => {
         navigate(-1)
         messageAlert('Хүсэлт амжилттай')
      },
   })

   const onChange = (name, value) => {
      clearErrors()
      // if (name === 'description') {
      //    setValue(name, value);
      //    setValue('metaDescription', value);
      //    return;
      // }
      setValue(name, value)
   }

   const VariantsWithOption = useMemo(() => {
      return product.variants?.filter((item) => Boolean(item.options))
   }, [product.variants])

   const onSubmit = (data) => {
      if (!data.image) {
         setError('image', { message: 'Үндсэн зурагаа оруулна уу' })
         return
      }

      if (data.hasVariants) {
         if (data.variants?.length === 0 || !data.variants) {
            messageAlert('Бүтээгдэхүүн сонголттой гэсэн сонголт хийсэн байна. Сонголтоо оруулна уу', 'error')
            return
         }
         mutate({
            ...data,
            price: CommaToPrice(data.price),
            variants: data.variants?.map((item) => ({ ...item, price: CommaToPrice(item.price) })),
         })
         return
      }
      // delete data.variants;
      mutate({ ...data, price: CommaToPrice(data.price) })
   }

   if (isCheckout) {
      return <Checkout />
   }

   return (
      <StyledAction
         onSubmit={(e) => {
            e.stopPropagation()
            handleSubmit(onSubmit)(e)
         }}
      >
         <CartButton />
         <Sticky stuckClasses="inscroll_header" unstuckClasses="normal_header">
            <Header
               // backAction={()=>Actions()}
               initialLoad={isFetching}
               isLoading={isLoading}
               className="header_v2 "
               htmlType={currentTab === 'purchase' ? null : 'submit'}
               Icon={isUpdate ? TfiCheck : null}
               protectedKey={isUpdate ? permissionKey.ecom_product_update : permissionKey.ecom_product_create}
               // title={
               //    <RouteHeader
               //       height="auto"
               //       data={[
               //          { title: 'Бүтээгдэхүүн', onClick: () => navigate(-1) },
               //          {
               //             title: isUpdate ? product?.name ?? '...' : 'Бүтээгдэхүүн үүсгэх',
               //             isActive: true,
               //          },
               //       ]}
               //    />
               // }
               backAction={
                  <StyledHeadActions>
                     <Tabs className="head_tab" activeKey={currentTab} items={items} onChange={setCurrentTab} />
                  </StyledHeadActions>
               }
               btntext="Хадгалах"
               headAction={
                  <HeadAction
                     {...{ mutate, isLoading, isUpdate: currentTab === 'purchase' ? null : isUpdate }}
                     addition={
                        <Button icon={<GoArrowLeft />} onClick={() => navigate(-1)} variant="secondary">
                           Болих
                        </Button>
                     }
                  />
               }
            />
         </Sticky>

         {currentTab === 'purchase' ? (
            <ProductDetail product={product} currentTab={currentTab} setCurrentTab={setCurrentTab} isFetching={isFetching} />
         ) : (
            <PermissionWrapper size="lg" accessKey={isUpdate ? permissionKey.ecom_product_update : permissionKey.ecom_product_create}>
               <div className="parent">
                  <div className="main_sectors">
                     <WrapperBox padding="0px" className="wrap_box">
                        <div className="wrappers ">
                           <div className="row">
                              <TextInput
                                 control={control}
                                 onChange={(value) => {
                                    // setValue('metaTitle', value);
                                    setValue('slug', slugify(value))
                                    clearErrors('slug')
                                    // if (!isUpdate) {
                                    //    setValue('slug', slugify(value))
                                    // }
                                 }}
                                 name="name"
                                 rules={{ required: 'Бүтээгдэхүүний нэр' }}
                                 label="Бүтээгдэхүүний нэр"
                                 placeholder="Нэр нэмэх"
                              />

                              <TextInput
                                 control={control}
                                 // disabled={isUpdate}
                                 name="slug"
                                 // rules={{ required: 'Slug - оруулна уу' }}
                                 rules={{ required: 'Slug - оруулна уу', ...onlySlug }}
                                 label="Slug"
                                 placeholder="Slug"
                                 tooltipStyle="max-width:100%; padding:0px; overflow:hidden;"
                                 tooltip={<SlugOnContent route="product" slug={product.slug} />}
                              />
                           </div>
                           <MainDescription value={product?.description} onChange={onChange} isLoading={isFetching} />
                        </div>
                        <AdditionalInfo setValue={(items) => setValue('additionalDescs', items)} value={product.additionalDescs} />
                     </WrapperBox>

                     <WrapperBox padding="0px" className="wrap_box">
                        <CardTitle>Зураг</CardTitle>
                        <ImagesAction state={product} {...{ setValue, onChange, errors }} />
                     </WrapperBox>

                     <WrapperBox padding="0px" className="wrap_box">
                        <CardTitle>Үнийн мэдээлэл</CardTitle>
                        <div className="wrappers">
                           <div className="rowv2">
                              <TextInput
                                 control={control}
                                 name="price"
                                 rules={{
                                    required: 'Үндсэн үнэ оруулна уу',
                                    valueAsNumber: true,
                                    // validate: (val) => {
                                    //    return parseFloat(val) <= 0 ? 'Бүтээгдэхүүнээ үнэгүй зарах гээд байна' : null
                                    // },
                                 }}
                                 isNumeric
                                 // style={{ textAlign: 'right' }}
                                 label="Үндсэн үнэ"
                                 placeholder="0.00"
                                 addonAfter="₮"
                                 tooltip="Бүтээгдэхүүн сонголттой үед, Үндсэн үнэ сонголтын үнээс хамаарна"
                              />
                           </div>
                           <div className="rowv2">
                              <TextInput
                                 control={control}
                                 name="stock"
                                 disabled={product.hasVariants}
                                 rules={{
                                    required: 'Үлдэгдлийн тоо',
                                    valueAsNumber: true,
                                 }}
                                 type="number"
                                 label="Үлдэгдлийн тоо ширхэг"
                                 placeholder="0"
                              />

                              <Switch
                                 checked={product.canSupply}
                                 disabled={product.hasVariants}
                                 label="Үлдэгдэлээс үл хамааран захиалга авах"
                                 onChange={(e) => setValue('canSupply', e)}
                                 tooltip="Үлдэгдэл дууссан байсан ч захиалга авах боломжтой болно"
                              />
                           </div>
                           {/* <ShowUnit price={product.price} /> */}
                        </div>
                     </WrapperBox>

                     <WrapperBox padding="0px" className="wrap_box">
                        {/* <CardTitle>Бүтээгдэхүүн сонголт</CardTitle> */}
                        <div className="wrappers">
                           <Switch
                              checked={product.hasVariants}
                              label="Бүтээгдэхүүн сонголттой эсэх"
                              onChange={(e) => setValue('hasVariants', e)}
                              tooltip={product.hasVariants ? 'Доод тал нь нэг сонголттой байх' : null}
                           />
                        </div>

                        {product.hasVariants ? <VariantOptions {...{ setValue, product, setError }} variantData={VariantsWithOption} /> : null}
                     </WrapperBox>

                     {VariantsWithOption?.length > 0 && product.hasVariants && (
                        <WrapperBox padding="0px" className="wrap_box">
                           <Variants setValue={setValue} data={VariantsWithOption} />
                        </WrapperBox>
                     )}

                     <WrapperBox padding="0px" className="wrap_box">
                        <Properties {...{ setValue, product }} />
                     </WrapperBox>

                     <WrapperBox padding="0px" className="wrap_box">
                        <div className="wrappers">
                           <SEO product={product} setValue={setValue} />
                        </div>
                     </WrapperBox>
                  </div>

                  <div className="right_sector">
                     {(product.discountPerc > 0 || product.discountAmnt > 0) && (
                        <WrapperBox padding="25px">
                           <div className="discount_info">
                              Хямдрал: <span className="count">{product.discountPerc > 0 ? `${product.discountPerc} %` : `${CommaPrice(product.discountAmnt)} ₮`} </span>
                           </div>
                        </WrapperBox>
                     )}

                     <WrapperBox padding="25px">
                        {/* <div className='discount_info'>Хямдрал: <span className='count'>20,000</span></div> */}

                        <TextInput control={control} name="sku" rules={{ required: 'SKU - код оруулна уу' }} label="SKU" placeholder="SKU" />

                        <Switch
                           onChange={(e) => setValue('isPublished', e)}
                           checked={product.isPublished}
                           label="Дэлгүүр дээр харагдана"
                           tooltip={product.isPublished ? null : 'Хаалттай үед бүтээгдэхүүн дэлгүүр дээр харагдахгүй'}
                           padding="0px 0px 30px 0px"
                        />
                     </WrapperBox>

                     <SelectCategory control={control} name="categoryId" isUpdate={isUpdate} />

                     <WrapperBox padding="0px">
                        <Brands {...{ setValue, product }} />
                        {/* <TagList control={control} /> */}
                     </WrapperBox>
                     {/* )} */}

                     <WrapperBox padding="25px">
                        {/* <div className='discount_info'>Хямдрал: <span className='count'>20,000</span></div> */}

                        <TextInput control={control} name="sku" rules={{ required: 'SKU - код оруулна уу' }} label="SKU" placeholder="SKU" />

                        <Switch
                           onChange={(e) => setValue('isPublished', e)}
                           checked={product.isPublished}
                           label="Дэлгүүр дээр харагдана"
                           tooltip={product.isPublished ? null : 'Хаалттай үед бүтээгдэхүүн дэлгүүр дээр харагдахгүй'}
                           padding="0px 0px 30px 0px"
                        />
                     </WrapperBox>
                     <WrapperBox padding="25px">
                        {product.toggleSortOrder && (
                           <TextInput control={control} type="number" step="0.1" name="order" rules={{ required: 'Эрэмбэ' }} label="Эрэмбэ" placeholder="Эрэмбэ оруулах" />
                        )}
                        <Switch onChange={(e) => setValue('toggleSortOrder', e)} checked={product.toggleSortOrder} label="Эрэмбэ оруулах эсэх" padding="0px 0px 30px 0px" />
                     </WrapperBox>

                     <SelectCategory control={control} name="categoryId" isUpdate={isUpdate} />

                     <WrapperBox padding="0px">
                        <Brands {...{ setValue, product }} />
                        {/* <TagList control={control} /> */}
                     </WrapperBox>
                     <WrapperBox padding="0px">
                        {/* <Brands {...{ setValue, product }} /> */}
                        <TagList control={control} />
                     </WrapperBox>

                     {/* <WrapperBox padding="0px">
                  <CardTitle>Tags</CardTitle>
                  <div className="wrappers">
                     <Tags />
                  </div>
               </WrapperBox> */}
                  </div>
               </div>

               <WrapperBox margin="30px 0px 0px 0px" padding="0px 0px 25px 0px" className="wrap_box">
                  <CardTitle className="title">Санал болгох бүтээгдэхүүн</CardTitle>
                  <SelectProduct isRow padding="10px 30px 0px 30px" name="suggestedProducts" control={control} selfId={typeid} />
               </WrapperBox>
            </PermissionWrapper>
         )}
      </StyledAction>
   )
}

export default ProductAction

const StyledAction = styled.form`
   margin-bottom: 50px;
   .header_v2 {
      padding-top: 15px;
   }
   .parent {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: ${(props) => props.theme.cardsGap}px;
      .main_sectors {
         grid-column: span 8 / auto;
         display: flex;
         flex-direction: column;
         gap: ${(props) => props.theme.cardsGap}px;
         .row {
            display: grid;
            grid-template-columns: 60% 1fr;
            grid-gap: 25px;
         }
         .rowv2 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            grid-gap: 40px;
         }
         .wrap_box {
            margin-bottom: 0px;
            .wrappers {
               padding: 25px;
               .rows {
                  display: grid;
                  grid-template-columns: repeat(2, 1fr);
                  gap: 30px;
               }
            }
            .bottom_0 {
               padding-bottom: 0px;
            }
         }
      }
      .right_sector {
         grid-column: span 4 / auto;
         display: flex;
         flex-direction: column;
         gap: 25px;
         .discount_info {
            display: flex;
            justify-content: space-between;
            // margin-bottom:12px;
            font-size: ${(props) => props.theme.fs2};
            .count {
               font-size: ${(props) => props.theme.fs3};
               font-weight: ${(props) => props.theme.fontBold};
            }
         }
         .wrappers {
            padding: 25px;
            display: flex;
            flex-direction: column;
            gap: 18px;
         }
      }
   }
`

export const CardTitle = styled.div`
   padding: 15px 25px;
   display: flex;
   align-items: center;
   gap: 10px;
   font-size: ${(props) => props.theme.fs2};
   font-weight: ${(props) => props.theme.fontSemiBold};
   border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
`

const StyledHeadActions = styled.div`
   .head_tab {
      margin-bottom: 0px;
      height: 40px;
      .tab_item {
         line-height: 36px;
      }
      .active_tab {
         background: ${(props) => props.theme.boxBackground};
      }
   }
`

// const vtype = {
//    publish: {
//       label: 'Нээлттэй',
//       icon: <PiEyeLight />,
//    },
//    draft: {
//       icon: <PiEyeSlashLight />,
//       label: 'Хаалттай',
//    },
// };

// const VTypeButton = ({ type }) => {
//    return (
//       <StyledTrigger type="button">
//          <span className="svgs">{vtype[type]?.icon}</span> <span className="text">{vtype[type]?.label}</span> <SlArrowDown />
//       </StyledTrigger>
//    );
// };

const items = [
   {
      label: 'Засах',
      key: 'edit',
   },
   {
      label: 'Худалдан авалт хийх',
      key: 'purchase',
      // disabled: true,
   },
]

// icon nem
