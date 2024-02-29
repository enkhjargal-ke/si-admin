import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useParams } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { getWeb } from 'pages/general/components/useQueryFn';
import { GoogleSearch } from 'components/svgs/advanced';
import { useForm, Controller } from 'react-hook-form';
import { Button, Dialog, TextInput } from 'components/custom';
import MediaInp from 'pages/storefront/content/components/MediaInp';

const SEO = ({ product, setValue }) => {
   const [isOpen, setIsOpen] = useState(false);
   const { storeid } = useParams();
   const { data: webData } = getWeb({ storeid });

   return (
      <StyledSeo>
         <div className="google_preview">
            <div className="header_parent">
               <div className="icon_parent">
                  {/* <img src={webData?.renderData?.mainconfig?.thumbnail} /> */}
                  <FcGoogle />
               </div>
               <div className="text_parent">
                  <div className="title_big">Google - Хайлтын илэрц</div>
                  <div className="urls">https://{webData?.domain}.mn</div>
               </div>
            </div>
            <p className="item title">{product.metaTitle?.at(0) ? product.metaTitle : 'Бүтээгдэхүүний нэр'}</p>
            {/* <p className="item link">https://siro-shop.mn/products/{product.metaTitle ?? 'Бүтээгдэхүүний нэр'}</p> */}
            <p className="description">
               {product.metaDescription
                  ? // ? HtmlToText(product?.metaDescription.slice(0, 200))
                    product?.metaDescription.slice(0, 200)
                  : `Шинээр ирсэн бараа бүтээгдэхүүний мэдээллийг хүлээн авах, урьдчилсан захиалга хийх`}

               {product?.metaDescription?.length >= 200 ? `...` : ``}
            </p>
            <div className="actions_sector">
               {/* <Switch onChange={(event) => setMetaType(event ? `manual` : `auto`)} label="Гараар оруулах" /> */}
               {/* {metaType === 'manual' && ( */}
               <Button onClick={() => setIsOpen(true)} sizes="sm">
                  Мэдээлэл оруулах
               </Button>
               {/* )} */}
            </div>
         </div>
         <div className="icon">
            {/* <Button icon={<Design />} width="100%" variant="secondary">Засах</Button> */}
            <GoogleSearch className="custom_svg" />
         </div>
         <Dialog width={550} title={'Google SEO'} open={isOpen} drawer onCancel={() => setIsOpen(false)}>
            <SeoAction setIsOpen={setIsOpen} setValue={setValue} product={product} />
         </Dialog>
      </StyledSeo>
   );
};

export default SEO;

const StyledSeo = styled.div`
   display: grid;
   grid-template-columns: 70% 1fr;
   align-items: center;
   grid-gap: 30px;
   .icon {
      display: grid;
      place-items: center;
      grid-gap: 10px;
      .custom_svg {
         width: 100px;
         height: 100px;
      }
   }
   .google_preview {
      .header_parent {
         display: grid;
         grid-template-columns: auto 1fr;
         gap: 15px;
         margin-bottom: 14px;
         .text_parent {
            .title_big {
               color: ${(props) => props.theme.textColor};
               font-size: ${(props) => props.theme.fs2};
               font-weight: ${(props) => props.theme.fontSemiBold};
               margin-bottom: 5px;
            }
         }
         .icon_parent {
            width: 38px;
            height: 38px;
            background-color: ${(props) => props.theme.bgHover};
            border-radius: 50%;
            display: grid;
            place-items: center;
            overflow: hidden;
            padding: 4px;
            svg {
               font-size: 28px;
            }
         }
      }
      .item {
         margin-bottom: 4px;
      }
      .title {
         color:${(props) => props.theme.mainColor};
         font-size: ${(props) => props.theme.fs4};
         overflow-wrap: break-word;
         word-break: break-word;
         margin-bottom: 6px;
         font-weight: ${(props) => props.theme.fontSemiBold};
      }
      .link {
         color: #006621;
      }
      .actions_sector {
         display: flex;
         justify-content: space-between;
      }
      .description {
         word-wrap: break-word;
         color: ${(props) => props.theme.lightTextColor};
         line-height: 1.5rem;
         margin-bottom: 30px;
      }
   }
`;

const initial = { metaTitle: '', metaDescription: '', metaImage: '' };

const SeoAction = ({ setIsOpen, setValue, product }) => {
   const { handleSubmit, control, reset } = useForm({ mode: 'onChange', defaultValues: initial });

   useEffect(() => {
      reset({ metaTitle: product.metaTitle, metaDescription: product.metaDescription, metaImage: product.metaImage });
   }, []);

   const saveAction = (data) => {
      Object.keys(initial)?.forEach((item) => {
         setValue(item, data[item] ?? '');
      });
      setIsOpen(false);
   };

   return (
      <StyledAction
         onSubmit={(e) => {
            e.stopPropagation();
            handleSubmit((data) => saveAction(data))(e);
         }}
      >
         <TextInput rules={{ required: 'Гарчиг аа оруулна уу' }} name="metaTitle" control={control} placeholder="Гарчиг" label="Гарчиг" />

         <TextInput
            type="textarea"
            rules={{ required: false }}
            name="metaDescription"
            control={control}
            placeholder="Тайлбар"
            label="Тайлбар"
         />

         <Controller
            control={control}
            name="metaImage"
            render={({ field }) => {
               return (
                  <MediaInp
                     label="Үндсэн зураг"
                     width={'100%'}
                     aspectRatio="1.7 / 1"
                     value={{ url: field.value }}
                     onChange={(_, val) => field.onChange(val?.url ?? '')}
                  />
               );
            }}
         />

         <div className="button_par">
            <Button type="submit">Хадгалах</Button>
         </div>
      </StyledAction>
   );
};

const StyledAction = styled.form`
   padding: 25px 30px;
   .button_par {
      display: flex;
      justify-content: flex-end;
      gap: 15px;
      padding-top: 30px;
      button {
         display: flex;
         align-items: center;
      }
   }
`;
