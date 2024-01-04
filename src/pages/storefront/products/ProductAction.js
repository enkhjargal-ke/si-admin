import React, { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import Header from 'components/layouts/Header';
import { useMutation, useQuery } from '@tanstack/react-query';
import request from 'utils/request';
import messageAlert from 'utils/MessageAlert';
import { CommaToPrice } from 'utils/CellRenders';
import Brands from './container/Brands';
import Sticky from 'components/custom/utils/Sticky';
import { TfiCheck } from 'react-icons/tfi';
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
} from './container';
import { TextInput, Checkbox, Button, Switch } from 'components/custom';
import { WrapperBox } from 'utils/elements/Styles';
import styled from 'styled-components';
import ImagesAction from './container/ImagesAction';
import { qKey } from 'utils/config/queryKeys';
import HeadAction from './container/HeadAction';
import RouteHeader from 'components/RouteHeader';
import { GoArrowLeft } from 'react-icons/go';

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
};

const ProductAction = () => {
   const { typeid, storeid } = useParams();
   const isUpdate = typeid !== 'new';
   const navigate = useNavigate();
   const {
      setValue,
      watch,
      control,
      handleSubmit,
      setError,
      clearErrors,
      reset,
      formState: { errors },
   } = useForm({ mode: 'onChange', defaultValues: initial });

   const product = watch();

   const { isFetching } = useQuery({
      enabled: isUpdate,
      queryKey: [qKey.product, typeid],
      queryFn: () => request({ mainUrl: window.urls.product, url: `product/${typeid}` }),
      onSuccess: (resdata) => {
         reset({ ...resdata._source, id: resdata?._id });
      },
   });

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            body: body,
            method: body?.method === 'delete' ? body?.method : isUpdate ? 'put' : 'post',
            url: `product${isUpdate ? `/${typeid}` : ``}`,
         }),
      onSuccess: () => {
         navigate(`/webspaces/${storeid}/products`);
         messageAlert('Хүсэлт амжилттай');
      },
   });

   const onChange = (name, value) => {
      clearErrors();
      if (name === 'description') {
         setValue(name, value);
         setValue('metaDescription', value);
         return;
      }
      setValue(name, value);
   };

   const VariantsWithOption = useMemo(() => {
      return product.variants?.filter((item) => Boolean(item.options));
   }, [product.variants]);

   const onSubmit = (data) => {
      if (!data.image) {
         setError('image', { message: 'Үндсэн зурагаа оруулна уу' });
         return;
      }
      if (data.hasVariants) {
         // delete data.variants;
      } else {
         delete data.variants;
      }
      mutate({ ...data, price: CommaToPrice(data.price) });
   };

   return (
      <StyledAction
         onSubmit={(e) => {
            e.stopPropagation();
            handleSubmit(onSubmit)(e);
         }}
      >
         <Sticky stuckClasses="inscroll_header">
            <Header
               // backAction={()=>Actions()}
               initialLoad={isFetching}
               isLoading={isLoading}
               className="header_v2"
               htmlType="submit"
               Icon={isUpdate ? TfiCheck : null}
               title={
                  <RouteHeader
                     height="auto"
                     data={[
                        { title: 'Бүтээгдэхүүн', onClick: () => navigate(`/webspaces/${storeid}/products`) },
                        {
                           title: isUpdate ? product?.name ?? '...' : 'Бүтээгдэхүүн үүсгэх',
                           isActive: true,
                        },
                     ]}
                  />
               }
               btntext="Хадгалах"
               headAction={
                  <HeadAction
                     {...{ mutate, isLoading, isUpdate }}
                     addition={
                        <Button icon={<GoArrowLeft />} onClick={() => navigate(`/webspaces/${storeid}/products`)} variant="secondary">
                           Болих
                        </Button>
                     }
                  />
               }
            />
         </Sticky>

         <div className="parent">
            <div className="main_sectors">
               <WrapperBox padding="0px" className="wrap_box">
                  <div className="wrappers ">
                     <div className="row">
                        <TextInput
                           control={control}
                           onChange={(value) => setValue('metaTitle', value)}
                           name="name"
                           rules={{ required: 'Бүтээгдэхүүний нэр' }}
                           label="Бүтээгдэхүүний нэр"
                           placeholder="Нэр нэмэх"
                        />

                        <TextInput
                           control={control}
                           name="sku"
                           rules={{ required: false }}
                           label="SKU"
                           placeholder="SKU"
                           // tooltip={
                           //    <div>
                           //       {' '}
                           //       <img src="/assets/images/ribbon.png" alt="place" />{' '}
                           //    </div>
                           // }
                        />
                     </div>
                     <MainDescription value={product?.description} onChange={onChange} />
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
                              validate: (val) => {
                                 return parseFloat(val) <= 0 ? 'Бүтээгдэхүүнээ үнэгүй зарах гээд байна' : null;
                              },
                           }}
                           // isPrice
                           isNumeric
                           // style={{ textAlign: 'right' }}
                           // type="number"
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
                           rules={{
                              required: 'Үлдэгдэлийн тоо',
                              valueAsNumber: true,
                           }}
                           type="number"
                           label="Үлдэгдэлийн тоо ширхэг"
                           placeholder="0"
                           // isPrice
                           // isNumeric
                           // style={{ textAlign: 'right' }}
                           // addonAfter="₮"
                        />

                        <Switch
                           checked={product.canSupply}
                           label="Үлдэгдэлээс үл хамааран захиалга авах"
                           onChange={(e) => setValue('canSupply', e)}
                           tooltip="Үлдэгдэл дууссан байсан ч захиалга авах боломжтой болно"
                        />
                     </div>

                     {/* <Switch
                        checked={product.hasVariants}
                        label="Бүтээгдэхүүн сонголттой эсэх"
                        onChange={(e) => setValue('hasVariants', e)}
                        tooltip="Бүтээгдэхүүн сонголттой үед, Үндсэн үнэ сонголтын үнээс хамаарна"
                     /> */}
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

               {/* {product.hasVariants ? (
                  <>
                     <WrapperBox padding="0px" className="wrap_box">
                        <CardTitle>Үнийн мэдээлэл</CardTitle>
                        <div className="wrappers">
                           <Switch
                              checked={product.hasVariants}
                              label="Бүтээгдэхүүн сонголттой эсэх"
                              onChange={(e) => setValue('hasVariants', e)}
                              tooltip="Бүтээгдэхүүн сонголттой үед, Үндсэн үнэ сонголтын үнээс хамаарна"
                           />
                        </div>

                        <VariantOptions {...{ setValue, product, setError }} variantData={VariantsWithOption} />
                     </WrapperBox>

                     {VariantsWithOption?.length > 0 && (
                        <WrapperBox padding="0px" className="wrap_box">
                           <Variants setValue={setValue} data={VariantsWithOption} />
                        </WrapperBox>
                     )}
                  </>
               ) : null} */}

               <WrapperBox padding="0px" className="wrap_box">
                  <Properties {...{ setValue, product }} />
               </WrapperBox>

               <WrapperBox padding="0px" className="wrap_box">
                  <div className="wrappers">
                     <SEO product={product} />
                  </div>
               </WrapperBox>
            </div>

            <div className="right_sector">
               <WrapperBox padding="25px">
                  <Checkbox
                     onChange={(e) => setValue('isPublished', e)}
                     checked={product.isPublished}
                     label="Дэлгүүр дээр харагдана"
                     tooltip={product.isPublished ? null : 'Хаалттай үед бүтээгдэхүүн дэлгүүр дээр харагдахгүй'}
                  />
               </WrapperBox>

               <WrapperBox padding="0px">
                  <CardTitle>Бүтээгдэхүүний бүрдэл</CardTitle>
                  <SelectCategory control={control} name="categoryId" isUpdate={isUpdate} />
                  <Brands {...{ setValue, product }} />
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
      </StyledAction>
   );
};

export default ProductAction;

const StyledAction = styled.form`
   margin-bottom: 50px;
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
            grid-template-columns: 65% 1fr;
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

         .wrappers {
            padding: 25px;
            display: flex;
            flex-direction: column;
            gap: 18px;
         }
      }
   }
`;

export const CardTitle = styled.div`
   padding: 18px 25px;
   display: flex;
   align-items: center;
   gap: 10px;
   font-size: ${(props) => props.theme.fs3};
   font-weight: ${(props) => props.theme.fontSemiBold};
   border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
`;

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
