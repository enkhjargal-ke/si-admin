import React, { useEffect, useMemo, useState } from 'react';
import { Variant } from 'components/svgs/advanced';
// import { v4 as uuidv4 } from 'uuid';
import { CardTitle } from '../ProductAction';
import { StyledAction } from '../component/Styles';
import { MdOutlineInvertColors } from 'react-icons/md';
import { GoTrash } from 'react-icons/go';
// import { AddTextButton } from './AdditionalInfo';
import AddTextButton from '../component/AddTextButton';
import { BsCardList, BsPencil } from 'react-icons/bs';
import { useForm, useFieldArray, useWatch, Controller } from 'react-hook-form';
import { IoCloseOutline, IoAdd } from 'react-icons/io5';
import styled, { keyframes } from 'styled-components';
import { VscListSelection } from 'react-icons/vsc';
import DeleteContent from 'components/DeleteContent';
import { Dialog, TooltipWithTrigger, Ripple, TextInput, Button, Popover } from 'components/custom';
import { useMutation, useQuery } from '@tanstack/react-query';
import request from 'utils/request';
import Default from '../component/Default';
import { SlArrowDown } from 'react-icons/sl';
// import { initialAction } from 'utils/config/enums';
import { qKey } from 'utils/config/queryKeys';

const tabTypes = {
   list: <BsCardList />,
   color: <MdOutlineInvertColors />,
};

function othersComb(usedOptions, selfKey) {
   delete usedOptions[selfKey];
   let combs = [];
   const keys = Object.keys(usedOptions);
   while (keys.length > 0) {
      const tmpKey = keys.pop();
      if (!combs.length) {
         usedOptions[tmpKey]?.forEach((val) => {
            combs.push({ [tmpKey]: val });
         });
      } else {
         const values = [...usedOptions[tmpKey]];
         const tmpCombs = [...combs];
         combs = [];
         while (values.length > 0) {
            const val = values.pop();
            tmpCombs?.forEach((comb) => {
               combs.push({ ...comb, [tmpKey]: val });
            });
         }
      }
   }
   return combs;
}

function convertTo(variantData) {
   let newobj = {};
   variantData?.forEach((item) => {
      Object.keys(item.options).map((el) => {
         newobj[el] = [...new Set([...(Array.isArray(newobj[el]) ? newobj[el] : []), item.options[el]])];
      });
   });
   return newobj;
}

const defualtValues = { stock: 0, isPublished: true, sku: '' };

const Variants = ({ setValue, variantData, product, setError }) => {
   const usedOptions = convertTo(variantData);
   const [variants, setVariants] = useState([]);
   const [action, setAction] = useState({ isOpen: false, type: 'add', data: {} });

   const { data: variantList, refetch } = useQuery({
      queryKey: [qKey.variantoption],
      queryFn: () => request({ mainUrl: window.urls.product, url: 'variant-option' }),
      onSuccess: (resdata) => {
         if (variantData?.length > 0) {
            setVariants(
               resdata
                  ?.filter((item) => Object.keys(usedOptions)?.includes(item?._source?.key))
                  ?.map((item) => ({
                     id: item._id,
                     ...item?._source,
                     values: usedOptions[item?._source?.key],
                  })) ?? []
            );
            return;
         }
         setVariants([]);
      },
   });

   useEffect(() => {
      refetch();
   }, [variantData?.length]);

   const deleteAction = () => {
      const others = othersComb(usedOptions, action.data.key);
      setValue(
         'variants',
         others.map((item) => ({ defualtValues, price: product.price, options: item }))
      );
      refetch();
      setAction({ isOpen: false, type: 'add' });
   };

   // SelectInput - eeer soliod barag bugdiin bolgochihmoor ym bishu

   return (
      <StyledVariant>
         {!variants?.at(0) ? (
            <Default
               icon={<Variant />}
               title="Бүтээгдэхүүний сонголт"
               description="Хэрэв таны бүтээгдэхүүн өөр өөр төрөлийн хэмжээ, өнгө болон материалтай бол энд дарж нэмнэ үү"
               btntext="Сонголт нэмэх"
               onClick={() => {
                  if (!product?.price) {
                     setError('price', { type: 'focus', message: 'Үндсэн үнэ оруулна уу' }, { shouldFocus: true });
                     return;
                  }
                  setAction({ isOpen: true, type: 'add' });
               }}
            />
         ) : (
            <div className="exist_parent">
               <CardTitle>
                  <span>Бүтээгдэхүүний сонголт</span>
               </CardTitle>
               {variants.map((el, ind) => {
                  return (
                     <div key={ind} className="item">
                        <div onClick={() => setAction({ isOpen: true, type: 'edit', data: el })} className="item_name one_line">
                           {el.label}
                        </div>

                        <div onClick={() => setAction({ isOpen: true, type: 'edit', data: el })} className="choices one_line">
                           {el.values?.map((item, ind) => (
                              <div key={ind} className="choice_item">
                                 {el.type === 'color' && <Color colorcodes={el.colorCodes[item] ? `#${el.colorCodes[item]}` : `#FFF`} />}
                                 {item}
                                 {el.values.length - 1 === ind ? `` : `,`}
                              </div>
                           ))}
                        </div>

                        <div className="action_buttons">
                           <div onClick={() => setAction({ isOpen: true, type: 'edit', data: el })} className="btn">
                              <BsPencil />
                           </div>
                           <div onClick={() => setAction({ isOpen: true, type: 'delete', data: el })} className="btn">
                              <GoTrash />
                           </div>
                        </div>
                     </div>
                  );
               })}
               <AddTextButton
                  padding="14px 25px"
                  text="Бүтээгдэхүүний сонголт нэмэх"
                  onClick={() => setAction({ isOpen: true, type: 'add' })}
               />

               {/* <div className="action_show">
                  <Switch label="Бүтээгдэхүүний сонголтын дэлгэрэнгүй" />
               </div> */}
            </div>
         )}
         {/* {action.isOpen <DeleteContent modal={e=>setAction({isOpen:e})} handle={deleteAction} /> */}
         <Dialog title="Бүтээгдэхүүний сонголт" open={action.isOpen} onCancel={(e) => setAction({ isOpen: e })} width={600}>
            {action.type === 'delete' ? (
               <DeleteContent modal={(e) => setAction({ isOpen: e })} handle={deleteAction} />
            ) : (
               <VariantAction
                  {...{ product, refetch, setAction, variantData, variantList, usedOptions }}
                  setProductVariant={setValue}
                  selected={action}
               />
            )}
         </Dialog>
      </StyledVariant>
   );
};

export default Variants;

const initialValues = { name: '', colorCodes: '#000000', locked: false };
const initial = { id: null, label: '', key: '', values: [initialValues], type: 'list' };
const initialtype = 'add'; //| 'add';

const VariantAction = ({ setProductVariant, variantList = [], product, refetch, selected, setAction, variantData, usedOptions }) => {
   // const [select, setSelect] = useState(initialAction);
   const isNew = selected.type === 'add';
   const [isOpen, setIsOpen] = useState(false);
   const [actionType, setActionType] = useState(initialtype);
   const { control, handleSubmit, register, setValue, watch, reset, clearErrors } = useForm({ mode: 'onChange', defaultValues: initial });

   const variant = watch();

   function finish(finalarr) {
      if (finalarr.some((item) => item.isDefault)) {
         setProductVariant('variants', [...product.variants.filter((item) => !item.options), ...finalarr]);
      } else {
         setProductVariant('variants', [
            ...product.variants.filter((item) => !item.options),
            ...finalarr.map((item, index) => (index === 0 ? { ...item, isDefault: true } : item)),
         ]);
      }
      refetch();
      setAction({ isOpen: false, type: 'add' });
      reset(initial);
   }

   const { mutate, isLoading } = useMutation({
      mutationFn: ({ method, data }) =>
         request({
            mainUrl: window.urls.product,
            url: `variant-option${method === 'put' ? `/${data.id}` : ``}`,
            method: method,
            body: data,
         }),
      onSuccess: () => {
         let finalarr = [];
         // sku zowhon create product deer l uilchilne
         variant?.values?.forEach((element) => {
            // daraa auto bolgo
            // const variantSKU = slugify(`${product.sku}-${`${element.name}`}`)
            if (variantData?.length <= 0) {
               // hamgiin anhnii variant generate - option ni 1 baigaa
               finalarr.push({ ...defualtValues, price: product.price, options: { [variant.key]: element.name } });
               finish(finalarr);
               return;
            }

            if (usedOptions[variant.key]?.includes(element.name)) {
               // oorchlolt orohgui huuchnaaraa uldene ( used variants)
               const oldone = variantData.filter((item) => item.options[variant.key] === element.name);
               finalarr.push(...oldone);
            } else {
               // oorchlolt hiine ( zowhon - nemne, hasna ) - variant -iig
               if (Object.keys(usedOptions)?.filter((item) => item !== variant.key)?.length === 0) {
                  finalarr.push({ ...defualtValues, price: product.price, options: { [variant.key]: element.name } });
                  return;
               }

               const others = othersComb(usedOptions, variant.key);
               finalarr.push(
                  ...others.map((item) => ({ ...defualtValues, price: product.price, options: { ...item, [variant.key]: element.name } }))
               );
            }
         });

         finish(finalarr);
      },
   });

   const unusedList = useMemo(() => {
      const filtered =
         variantList?.filter(
            (item) => !Object.keys(usedOptions)?.includes(item?._source?.key) && item._source?.key !== selected?.data?.key
         ) ?? [];
      if (filtered.length > 0) {
         setActionType('select');
      }
      return filtered;
   }, [selected.isOpen]);

   useEffect(() => {
      if (!isNew) {
         reset({
            ...selected.data,
            values: selected?.data?.values.map((item) => ({
               name: item,
               colorCodes: `#${selected?.data?.colorCodes?.[item]}`,
               locked: true,
            })),
         });
         setActionType('select');
      }
   }, [selected.isOpen]);

   const onSubmit = (data) => {
      if (actionType === 'add') {
         mutate({
            method: 'post',
            data: {
               ...data,
               // type: variant.type,
               // key: data?.label.toLowerCase().replaceAll(' ', '-'),
               values: data.values.map((item) => (variant.type === 'color' ? item.name + item.colorCodes : item.name)),
            },
         });
         return;
      }

      mutate({
         method: 'put',
         data: {
            id: data?.id,
            type: variant.type,
            values: data.values.map((item) => (variant.type === 'color' ? item.name + item.colorCodes ?? `#000` : item.name)),
         },
      });
   };

   // console.log(actionType)
   // console.log(isNew, "-->")

   return (
      <StyledVariantAction
         onSubmit={(e) => {
            e.stopPropagation();
            handleSubmit(onSubmit)(e);
         }}
      >
         <div className={`row ${isNew ? `` : `disabledheader`} `}>
            <div className="ghost" />
            <div className="name_sector">
               {actionType === 'add' ? (
                  <TextInput
                     control={control}
                     name="label"
                     onChange={(value) => setValue('key', value.toLowerCase().replaceAll(' ', '-'))}
                     autoComplete="off"
                     rules={{
                        required: 'Утга оруулна уу',
                        maxLength: {
                           value: 15,
                           message: 'Үсэгний урт 15-аас ихгүй байх',
                        },
                        minLength: {
                           value: 3,
                           message: 'Үсэгний урт 3-аас багагүй байх',
                        },
                        pattern: {
                           value: /^[a-zA-Z0-9а-яА-ЯЁёҮүӨө -]+$/,
                           message: 'Тэмдэгт ашиглах боломжгүй ( - боломжтой )',
                        },
                     }}
                     sizes="lg"
                     onlyInp
                     // autoFocus={!variant?.label}
                     label="Төрөл нэмэх"
                     placeholder="Жин, Хэмжээ.., гэх мэт"
                     tooltip="Бүтээгдэхүүний төрөлөө нэрлэнэ, Жин, Хэмжээ.., гэх мэт"
                  />
               ) : (
                  <Controller
                     control={control}
                     name="label"
                     rules={{
                        required: 'Утга оруулна уу',
                     }}
                     render={({ fieldState }) => {
                        return (
                           <div className="select_parent">
                              <Popover
                                 triggerWidth
                                 onOpenChange={(e) => setIsOpen(e)}
                                 open={isOpen}
                                 content={
                                    <StyledList>
                                       {unusedList?.map((item, index) => {
                                          return (
                                             <div
                                                onClick={() => {
                                                   setValue('label', item._source?.label);
                                                   setValue('key', item._source?.key);
                                                   setValue('id', item._id);
                                                   setValue('type', item._source?.type);
                                                   setValue(
                                                      'values',
                                                      item?._source?.values.map((element) => ({
                                                         name: element,
                                                         locked: true,
                                                         colorCodes: item._source?.colorCodes[element]
                                                            ? `#${item._source?.colorCodes[element]}`
                                                            : '#000000',
                                                      }))
                                                   );
                                                   clearErrors();
                                                   setIsOpen(false);
                                                }}
                                                key={index}
                                                className={`item ${variant.key === item._source?.key ? `active_item` : ``}`}
                                             >
                                                {tabTypes[item._source?.type ?? 'list']} {item._source?.label}
                                             </div>
                                          );
                                       })}
                                    </StyledList>
                                 }
                              >
                                 <StyledTrig
                                    className={`select_inp ${fieldState?.error ? `error_inp` : ``}  ${variant.label ? `active_inp` : ``}`}
                                    type="button"
                                 >
                                    {variant.label ? variant.label : `Сонго...`} <SlArrowDown />
                                 </StyledTrig>
                              </Popover>
                              {fieldState?.error ? <div className="error">{fieldState?.error?.message}</div> : null}
                           </div>
                        );
                     }}
                  />
               )}

               {unusedList.length > 0 && (
                  <div onClick={() => (setActionType((prev) => (prev === 'add' ? `select` : `add`)), reset(initial))} className="add_btn">
                     {actionType === 'add' ? <VscListSelection /> : <IoAdd />}
                  </div>
               )}
            </div>

            {/* <Tabs variant={variant} setValue={setValue} /> */}
            <Tabs disabled={actionType !== 'add'} variant={variant} setValue={setValue} />
         </div>
         <Fields
            {...{ control, variant, register, actionType }}
            selected={variantList?.find((item) => item?._source.key === variant.key)}
         />
         <div>{/* hehe {variantList?} */}</div>
         <div className="button_par">
            <Button loading={isLoading} type="submit">
               Хадгалах
            </Button>
         </div>
      </StyledVariantAction>
   );
};

const Tabs = ({ variant, setValue, disabled }) => {
   return (
      <StyledTab disabled={disabled}>
         {Object.keys(tabTypes).map((item, ind) => {
            return (
               <div
                  key={ind}
                  onClick={() => (disabled ? false : setValue?.('type', item))}
                  className={`tab ${variant.type === item ? `active_tab` : ``}`}
               >
                  {tabTypes[item]} {item === 'color' ? `Өнгө` : `Жагсаалт`} {disabled ? null : <Ripple />}
               </div>
            );
         })}
      </StyledTab>
   );
};

const Color = styled.div`
   width: 17px;
   height: 17px;
   border-radius: 50%;
   background-color: ${(props) => props.colorcodes};
   border: 1px solid ${(props) => props.theme.sectionBorderColor};
`;

const contentShow = keyframes`
    0% { opacity: 0; transform: translateY(-25px); }
    100% { opacity: 1; transform: translateY(0px); }
`;

export const StyledVariant = styled.div`
   animation: ${contentShow} 0.7s ease-out;
   .exist_parent {
      .action_show {
         border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
         padding: 25px 25px;
      }
      .item {
         position: relative;
         padding: 0px 25px;
         height: 55px;
         display: grid;
         align-items: center;
         grid-template-columns: 25% 1fr;
         color: ${(props) => props.theme.lightTextColor};
         font-size: ${(props) => props.theme.fs2};
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         cursor: pointer;
         &:hover {
            background-color: ${(props) => props.theme.bgHover};
            .action_buttons {
               display: flex;
            }
         }
         .action_buttons {
            display: none;
            align-items: center;
            position: absolute;
            right: 25px;
            top: 50%;
            transform: translate(0%, -50%);
            z-index: 2;
            gap: 12px;
            .btn {
               height: 30px;
               width: 30px;
               background-color: ${(props) => props.theme.boxBackground};
               display: grid;
               place-items: center;
               border-radius: 50px;
               border: 1px solid ${(props) => props.theme.borderColor};
               svg {
                  font-size: 13px;
                  color: ${(props) => props.theme.mainColor};
               }
               &:hover {
                  background-color: ${(props) => props.theme.inputBackground};
               }
            }
         }
         .item_name {
            color: ${(props) => props.theme.textColor};
         }
         .choices {
            height: 100%;
            display: flex;
            gap: 11px;
            .choice_item {
               display: flex;
               align-items: center;
               gap: 3px;
            }
         }
      }
   }
`;

const StyledTab = styled.div`
   display: grid;
   grid-template-columns: 50% 50%;
   border-radius: ${(props) => props.theme.halfBorderRadius};
   border: 1px solid ${(props) => props.theme.borderColor};
   height: 40px;
   margin-top: auto;
   opacity: ${(props) => (props.disabled ? `0.6` : `1`)};
   .tab {
      position: relative;
      overflow: hidden;
      cursor: ${(props) => (props.disabled ? `not-allowed` : `pointer`)};
      border-radius: ${(props) => props.theme.halfBorderRadius};
      padding: 5px 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      color: ${(props) => props.theme.lightTextColor};
      svg {
         font-size: 19px;
      }
   }
   .active_tab {
      border: 1px solid ${(props) => props.theme.mainColor};
      svg {
         color: ${(props) => props.theme.mainColor};
      }
   }
`;

const Fields = ({ control, variant, register, selected, actionType }) => {
   const { fields, append, remove } = useFieldArray({ control, name: 'values' });
   const valueState = useWatch({ name: 'values', control });

   const filtered = useMemo(() => {
      if (actionType === 'add') {
         return undefined;
      }
      return {
         ...selected?._source,
         values: selected?._source?.values?.filter((item) => !variant.values?.map((item) => item.name).includes(item)),
      };
   }, [selected, variant.key, variant.values, actionType]);

   function additionList() {
      return actionType !== 'add' ? filtered?.values?.map((item) => ({ name: item })) ?? [] : [];
   }

   return (
      <StyledFields className="addition">
         <div className="label">
            Бүтээгдэхүүний төрөлд сонголтууд нэмэх
            <TooltipWithTrigger content="Бүтээгдэхүүний төрөлийн сонголтуудаа оруулна Жнь: Улаан, Цагаан, Ногоон... гэх мэт" />
         </div>

         {fields.map((item, index) => {
            return (
               <div key={item.id} className="item">
                  <span className="index">{index + 1}.</span>
                  <div className="value_parent">
                     {variant.type === 'color' && (
                        <input
                           className="color_inp"
                           pattern="#[a-f0-9]{6}"
                           {...register(`values[${index}].colorCodes`, { required: false })}
                           type="color"
                        />
                     )}
                     <TextInput
                        control={control}
                        name={`values[${index}].name`}
                        disabled={item.locked}
                        rules={{
                           required: 'Сонголтоо оруулна уу',
                           maxLength: {
                              value: 15,
                              message: 'Үсэгний урт 15-аас ихгүй байх',
                           },
                           pattern: {
                              value: /^[a-zA-Z0-9а-яА-ЯЁёҮүӨө ]+$/,
                              message: 'Тэмдэгт ашиглаж болохгүй',
                           },
                           validate: (val) => {
                              return [...valueState, ...additionList()]
                                 .filter((_, ind) => actionType === 'add' && ind !== index)
                                 .find((el) => el.name?.toLowerCase() === val?.toLowerCase())
                                 ? 'Гарчиг давхцаж байна'
                                 : null;
                           },
                        }}
                        onlyInp
                        placeholder="грамм, кг, мг.., гэх мэт"
                        className="values"
                        sizes="sm"
                     />
                  </div>

                  <StyledAction className="styled_btn">
                     <button type="button" disabled={fields.length < 2} onClick={() => remove(index)} className="actions v2">
                        <IoCloseOutline /> <Ripple />
                     </button>
                  </StyledAction>
               </div>
            );
         })}
         <AddTextButton sm={true} onClick={() => append(initialValues)}>
            <IoAdd />
            Сонголт нэмэх
         </AddTextButton>
         {actionType !== 'add' && filtered?.values?.length > 0 && (
            <div className="item_parent">
               {filtered?.values?.map((item, ind) => {
                  return (
                     <div
                        onClick={() =>
                           append({
                              name: item,
                              locked: true,
                              colorCodes: filtered.colorCodes[item] ? `#${filtered.colorCodes[item]}` : '#000',
                           })
                        }
                        className="items"
                        key={ind}
                     >
                        {filtered.type === 'color' ? (
                           <Color colorcodes={filtered.colorCodes[item] ? `#${filtered.colorCodes[item]}` : `#FFF`} />
                        ) : (
                           ``
                        )}{' '}
                        {item}{' '}
                     </div>
                  );
               })}
            </div>
         )}
      </StyledFields>
   );
};

export const StyledVariantAction = styled.form`
   .trigger {
      position: relative;
      overflow: hidden;
      cursor: pointer;
      border-radius: 8px;
      padding: 5px 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
   }
   .button_par {
      display: flex;
      justify-content: flex-end;
   }

   .row {
      display: grid;
      grid-template-columns: 1fr 230px;
      grid-gap: 25px;
      margin-bottom: 40px;
      .ghost {
         display: none;
      }
   }

   .disabledheader {
      position: relative;
      .ghost {
         display: block;
         position: absolute;
         top: 0;
         left: 0;
         background-color: ${(props) => props.theme.bgHover};
         border-radius: ${(props) => props.theme.halfBorderRadius};
         opacity: 0.4;
         z-index: 2;
         width: 100%;
         height: 100%;
         cursor: not-allowed;
      }
   }
   .name_sector {
      display: grid;
      grid-template-columns: 1fr auto;
      grid-gap: 20px;
      align-items: center;
      .select_parent {
         position: relative;
         .select_inp {
            color: ${(props) => props.theme.lightTextColor};
         }
         .error_inp {
            border: 1px solid ${(props) => props.theme.dangerColor};
         }
         .active_inp {
            font-weight: ${(props) => props.theme.fontSemiBold};
            color: ${(props) => props.theme.textColor};
         }
         .error {
            position: absolute;
            top: 110%;
            right: 0;
            color: ${(props) => props.theme.dangerColor};
            font-size: 11px;
         }
      }
      .add_btn {
         border: 1px solid ${(props) => props.theme.borderColor};
         width: 38px;
         aspect-ratio: 1 / 1;
         border-radius: 50%;
         display: grid;
         place-items: center;
         margin-top: auto;
         svg {
            color: ${(props) => props.theme.mainColor};
            font-size: 20px;
         }
         cursor: pointer;
         &:hover {
            border: 1px solid ${(props) => props.theme.mainColor};
            background-color: ${(props) => props.theme.bgHover};
         }
      }
   }
`;

export const StyledFields = styled.div`
   margin-bottom: 35px;
   .item_parent{
      display:flex;
      flex-wrap:wrap;
      gap:15px;
      margin-top:15px;
      .items{
         border-radius:50px;
         border:1px solid ${(props) => props.theme.borderColor};
         font-weight ${(props) => props.theme.fontSemiBold};
         color:${(props) => props.theme.mainColor};
         padding:3px 10px;
         cursor:pointer;
         display:flex;
         gap:7px;
         opacity:0.6;
         &:hover{
            background-color:${(props) => props.theme.bgHover};
            opacity:1;
         }
      }
   }
   
   .label {
      font-size: ${(props) => props.theme.fs2};
      color: ${(props) => props.theme.lightTextColor};
      margin-bottom: 10px;
      display:flex;
      align-items:center;
      gap 10px;
   }
   .item {
      display: flex;
      align-items: center;
      gap: 22px;
      padding:10px 0px;
      .value_parent {
         flex-grow: 1;
         display:flex;
         align-items: center;
         gap:14px;
         .values{
            flex-grow:1;
         }
         .color_inp {
            cursor: pointer;
            height: 20px;
            width: 20px;
            border: none;
            outline: none;
            padding: 0;
            -webkit-appearance: none;
            background-color:transparent;
         }
         .color_inp::-webkit-color-swatch-wrapper {
            padding: 0;
         }
         .color_inp::-webkit-color-swatch {
            border: none;
            border-radius: 50%;
         }
      }
      .withtext{
         font-size: ${(props) => props.theme.fs3};
      }
      .index {
         width:18px;
         font-size: ${(props) => props.theme.fs4};
         font-weight: ${(props) => props.theme.fontSemiBold};
         color: ${(props) => props.theme.lightTextColor};
         opacity: 0.6;
      }
      .styled_btn {
         display: flex;
         gap: 14px;
      }
   }
`;

const StyledTrig = styled.button`
   width: 100%;
   background-color: ${(props) => props.theme.boxBackground};
   border: 1px solid ${(props) => props.theme.borderColor};
   display: flex;
   align-items: center;
   justify-content: space-between;
   gap: 10px;
   padding: 12px 14px;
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

export const StyledList = styled.div`
   padding: 10px 0px;
   max-height: 300px;
   overflow-y: auto;
   .item {
      font-size: ${(props) => props.theme.fs2};
      color: ${(props) => props.theme.LightTextColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
      padding: 12px 20px;
      cursor: pointer;
      display: flex;
      algin-items: center;
      gap: 15px;
      svg {
         font-size: 15px;
         color: ${(props) => props.theme.mainColor};
      }
      &:hover {
         background-color: ${(props) => props.theme.lightMainColor};
      }
   }
`;
