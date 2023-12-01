import React from 'react';
import { useForm } from 'react-hook-form';
// import { useParams } from 'react-router-dom';
import Header from 'components/layouts/Header';
// import TextInput from 'components/Inputs/TextInput';
import RichText from '../content/components/RichText';
// import { useQuery } from '@tanstack/react-query';
// import request from 'utils/request';
import SelectWithIcon from 'components/SelectWithIcon';
import { SelectCategory, AdditionalInfo, Collection, SEO, Tags, Variants } from './components';
import { columns } from '../form/components/SelectItems';
import { PiEyeLight, PiEyeSlashLight } from 'react-icons/pi';
import { SlArrowDown } from 'react-icons/sl';
import { TooltipWithTrigger, TextInput } from 'components/custom';
import MediaInp from '../content/components/MediaInp';
import { WrapperBox } from 'utils/elements/Styles';
import styled from 'styled-components';

// {
//    "name": "string",
//    "description": "string",
//    "sort": 0
// }

const initial = {
   name: '',
   description: '',
   additionalDescs: [],
   image: null,
   images: [],

   metaTitle: '',
   metaDescription: '',
   metaImage: "",
   // price: '',
   // discount: '',
   // vtype: 'publish',
   // category: '',
};

const ProductAction = () => {
   // const { typeid } = useParams();
   // const isNew = typeid === 'new';
   const { setValue, watch, control } = useForm({ mode: 'onChange', defaultValues: initial });

   // useQuery({
   //    enabled: !!typeid && !isNew,
   //    queryKey: ['products', typeid],
   //    queryFn: () => request({ mainUrl: `https://fakestoreapi.com/products/${typeid}` }),
   //    onSuccess: (resdata) => {
   //       reset({ ...resdata, image: { url: resdata.image }, vtype: 'publish' });
   //    },
   // });

   const product = watch();

   const Actions = () => {
      return null;
   };

   const onChange = (name, value) => {
      if(name === "description"){
         setValue(name, value)
         if(product.metaDescription === ''){
            // submit deer convert hii
            setValue('metaDescription', value)
         }
         return
      }
      setValue(name, value)
   };

   // console.log(product);

   return (
      <StyledAction>
         <Header
            // backAction={()=>Actions()}
            className="header_v2"
            title="Бүтээгдэхүүн үүсгэх"
            onClick={() => Actions()}
            btntext="Хадгалах"
         />
         <div className="parent">
            <div className="main_sectors">
               <WrapperBox padding="0px" className="wrap_box">
                  <div className="wrappers bottom_0">
                     <div className="row">
                        <TextInput
                           control={control}
                           onChange={(value) => setValue('metaTitle', value)}
                           name="name"
                           rules={{ required: 'Бүтээгдэхүүний нэр' }}
                           label="Бүтээгдэхүүний нэр"
                           placeholder="Нэр нэмэх"
                        />
                        {/* <TextInput
                           control={control}
                           name='ribbon'
                           rules={{ required: false }}
                           label="Туузан чимэглэл"
                           placeholder="Шинэ"
                           tooltip={
                              <div>
                                 {' '}
                                 <img src="/assets/images/ribbon.png" alt="place" />{' '}
                              </div>
                           }
                        /> */}
                     </div>
                     <RichText
                        width="200px"
                        value={product.description}
                        name="description"
                        setChange={onChange}
                        label="Бүтээгдэхүүний тайлбар"
                     />
                  </div>
                  <AdditionalInfo setValue={(items) => setValue('additionalDescs', items)} value={product.additionalDescs} />
               </WrapperBox>
               <WrapperBox padding="0px" className="wrap_box">
                  <CardTitle>Зураг</CardTitle>
                  <div className="wrappers" id="image_sector">
                     <MediaInp
                        width="100%"
                        onChange={(name, value) => onChange(name, value?.url)}
                        value={{ url: product.image }}
                        register={{ name: 'image' }}
                        className="main_image"
                        // label="Үндсэн зураг"
                        aspectRatio="1 / 1"
                     />
                     {product.images.map((item, ind) => {
                        return (
                           <MediaInp
                              key={ind}
                              width="100%"
                              secondary
                              aspectRatio="1 / 1"
                              register={{ name: item }}
                              onChange={(value, data) => {
                                 if (!data) {
                                    onChange('images', product.images.filter((el) => el !== value))
                                    return;
                                 }
                                 if(!product.images?.find(item=>item === data?.url)){
                                    onChange('images', product.images.map((el) => (el !== value ? el : data?.url)));
                                 }
                              }}
                              value={{ url: item }}
                           />
                        );
                     })}
                     <MediaInp
                        width="100%"
                        register={{ name: 'images' }}
                        onChange={(name, data) => {
                           if(!product.images?.find(item=>item === data?.url)){
                              onChange(name, [ ...product.images, data?.url ])
                           }
                        }}
                        value={null}
                        secondary
                        aspectRatio="1 / 1"
                     />
                  </div>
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
                  <Variants />
               </WrapperBox>

               <WrapperBox padding="0px" className="wrap_box">
                  <CardTitle>Хайлтын төлөв</CardTitle>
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
                        defaultValues={product.vtype}
                        value={product.vtype}
                        trigger={<VTypeButton type={product.vtype} />}
                        onValueChange={(value) => onChange('vtype', value)}
                        options={columns(vtype)}
                     />
                  </div>
               </WrapperBox>
               <WrapperBox padding="0px">
                  <CardTitle>Бүтээгдэхүүний бүрдэл</CardTitle>
                  <div className="wrappers">
                     <SelectCategory value={product.category} onChange={(name, value) => onChange(name, value.label)} />
                     <Collection value={product.category} onChange={onChange} />
                  </div>
               </WrapperBox>
               <WrapperBox padding="0px">
                  <CardTitle>Tags</CardTitle>
                  <div className="wrappers">
                     <Tags />
                  </div>
               </WrapperBox>
            </div>
         </div>
      </StyledAction>
   );
};

export default ProductAction;

const StyledAction = styled.div`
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
            #image_sector {
               display: grid;
               grid-template-columns: repeat(4, 1fr);
               grid-auto-rows: minmax(100px, auto);
               gap: 20px;
               .main_image{
                  grid-column: 1 / 3; 
                  grid-row: 1 / 3; 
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
            gap: 32px;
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
      <StyledTrigger>
         <span className="svgs">{vtype[type]?.icon}</span> <span className="text">{vtype[type]?.label}</span> <SlArrowDown />
      </StyledTrigger>
   );
};

export const StyledTrigger = styled.button`
   width: 100%;
   background-color: ${(props) => props.theme.boxBackground};
   border: 1px solid ${(props) => props.theme.borderColor};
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
      font-size: ${(props) => props.theme.fs};
      color: ${(props) => props.theme.textColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
`;
