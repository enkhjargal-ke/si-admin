import React, { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import Header from 'components/layouts/Header';
import { useMutation, useQuery } from '@tanstack/react-query';
import request from 'utils/request';
import messageAlert from 'utils/MessageAlert';
import Brands from './container/Brands';
import SelectWithIcon from 'components/SelectWithIcon';
import {
   SelectCategory,
   AdditionalInfo,
   SEO,
   // Tags,
   VariantOptions,
   Variants,
   Properties,
   MainDescription,
} from './container';
import { columns } from '../form/components/SelectItems';
import { PiEyeLight, PiEyeSlashLight } from 'react-icons/pi';
import { SlArrowDown } from 'react-icons/sl';
import { TooltipWithTrigger, TextInput } from 'components/custom';
import { WrapperBox } from 'utils/elements/Styles';
import styled from 'styled-components';
import ImagesAction from './container/ImagesAction';
import { qKey } from 'utils/config/queryKeys';
import HeadAction from './container/HeadAction';

const initial = {
   name: '',
   sku: '',
   additionalDescs: [],
   image: null,
   images: [],
   isPublished: true,
   variants: [],
   categoryId: '',
   brandId: '',
   properties:{},
   description: '', // required - iig avah
   taglist: ['new'], // required - iig avah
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

   useQuery({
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
         messageAlert('Хүсэлт амжилттай')
      },
   });

   const onChange = (name, value) => {
      clearErrors();
      if (name === 'description') {
         setValue(name, value);
         if (product.metaDescription === '') {
            // submit deer convert hii
            setValue('metaDescription', value);
         }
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
      mutate(data);
   };

   return (
      <StyledAction
         onSubmit={(e) => {
            e.stopPropagation();
            handleSubmit(onSubmit)(e);
         }}
      >
         <Header
            // backAction={()=>Actions()}
            isLoading={isLoading}
            className="header_v2"
            htmlType="submit"
            title="Бүтээгдэхүүн үүсгэх"
            btntext="Хадгалах"
            headAction={isUpdate ? <HeadAction {...{ mutate, isLoading }} /> : null}
         />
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
                           rules={{ required: 'SKU - Оруулна уу' }}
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
               {/* <WrapperBox padding="0px" className="wrap_box">
                  <CardTitle>Үнийн мэдээлэл</CardTitle>
                  <div className="wrappers">
                     <div className="rows">
                        <TextInput
                           control={control}
                           name='price'
                           rules={{ required: 'Үндсэн үнэ оруулна уу', valueAsNumber: true }}
                           type="number"
                           label="Үндсэн үнэ"
                           placeholder="0.00"
                           addonBefore="₮"
                        />
                     </div>
                     <ShowUnit price={product.price} />
                  </div>
               </WrapperBox> */}
               <WrapperBox padding="0px" className="wrap_box">
                  <Properties {...{ setValue, product }}  />
               </WrapperBox>

               <WrapperBox padding="0px" className="wrap_box">
                  <VariantOptions {...{ setValue, product }} variantData={VariantsWithOption} />
               </WrapperBox>

               {VariantsWithOption?.length > 0 && (
                  <WrapperBox padding="0px" className="wrap_box">
                     <Variants setValue={setValue} data={VariantsWithOption} />
                  </WrapperBox>
               )}

               <WrapperBox padding="0px" className="wrap_box">
                  <div className="wrappers">
                     <SEO product={product} />
                  </div>
               </WrapperBox>
            </div>

            <div className="right_sector">
               <WrapperBox padding="0px">
                  <CardTitle>
                     Бүтээгдэхүүний харагдац <TooltipWithTrigger content="Хаалттай үед бүтээгдэхүүн дэлгүүр дээр харагдахгүй" />
                  </CardTitle>
                  <div className="wrappers">
                     <SelectWithIcon
                        value={product.isPublished ? `publish` : `draft`}
                        trigger={<VTypeButton type={product.isPublished ? `publish` : `draft`} />}
                        onValueChange={(value) => setValue('isPublished', value === 'publish')}
                        options={columns(vtype)}
                     />
                  </div>
               </WrapperBox>

               <WrapperBox padding="0px">
                  <CardTitle>Бүтээгдэхүүний бүрдэл</CardTitle>
                  <div className="wrappers">
                     <SelectCategory control={control} name="categoryId" isUpdate={isUpdate} />
                     {/* <Collection value={product.category} onChange={onChange} /> */}
                     <Brands {...{ setValue, product }} />
                  </div>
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

// export const rotate = keyframes`
//   from {
//     transform: rotate(0deg);
//   }

//   to {
//     transform: rotate(360deg);
//   }
// `;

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
         .wrap_box {
            margin-bottom: 0px;
            .wrappers {
               padding: 25px;
               .rows {
                  display: grid;
                  grid-template-columns: repeat(2, 1fr);
                  gap: 25px;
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

const vtype = {
   publish: {
      label: 'Нээлттэй',
      icon: <PiEyeLight />,
   },
   draft: {
      icon: <PiEyeSlashLight />,
      label: 'Хаалттай',
   },
};

const VTypeButton = ({ type }) => {
   return (
      <StyledTrigger type="button">
         <span className="svgs">{vtype[type]?.icon}</span> <span className="text">{vtype[type]?.label}</span> <SlArrowDown />
      </StyledTrigger>
   );
};

export const StyledTrigger = styled.button`
   width: 100%;
   background-color: ${(props) => props.theme.boxBackground};
   border: 1px solid ${(props) => (props.withError ? props.theme.dangerColor : props.theme.borderColor)};
   display: flex;
   align-items: center;
   justify-content: space-between;
   gap: 10px;
   padding: 10px 14px;
   .svgs {
      display: flex;
      svg {
         font-size: 17px;
      }
   }
   svg {
      color: ${(props) => props.theme.mainColor};
      font-size: 9px;
   }
   .text {
      margin-right: auto;
      font-size: ${(props) => props.theme.fs2};
      color: ${(props) => (props.withError ? props.theme.dangerColor : props.theme.textColor)};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .holder {
      color: ${(props) => (props.withError ? props.theme.dangerColor : props.theme.lightTextColor)};
      opacity: 0.7;
   }
`;
