import React, { useState, useEffect, useMemo } from 'react';
import styled from 'styled-components';
import { Button, Dialog, TextInput, Popover } from 'components/custom';
import { useForm, Controller, useController } from 'react-hook-form';
import { CardTitle } from '../ProductAction';
// import { StyledAdditional } from './AdditionalInfo';
import { StyledVariant, StyledList, StyledFields, StyledVariantAction } from './VariantOptions';
import { AddTextButton } from './AdditionalInfo';
import { GoTrash } from 'react-icons/go';
import { VscListSelection } from 'react-icons/vsc';
import { initialAction } from 'utils/config/enums';
import { CollectionList } from 'components/svgs/advanced';
import { BsPencil } from 'react-icons/bs';
import { IoAdd } from 'react-icons/io5';
import { SlArrowDown } from 'react-icons/sl';
import Default from '../component/Default';
import DeleteContent from 'components/DeleteContent';
import { StyledTrigger } from 'components/custom/SelectWithSearch';
import { useQuery, useMutation } from '@tanstack/react-query';
import { slugify } from 'utils/Slugify';
import request from 'utils/request';
import { qKey } from 'utils/config/queryKeys';
import { MdOutlineCheck } from 'react-icons/md';

// import { v4 as uuidv4 } from 'uuid';

const Properties = ({ product, setValue }) => {
   const [select, setSelect] = useState(initialAction);
   const [list, setList] = useState([]);

   const { data: properties } = useQuery({
      queryKey: [qKey.property, JSON.stringify(product?.properties)],
      queryFn: () => request({ mainUrl: window.urls.product, url: 'property' }),
      onSuccess: (resdata) => {
         if (Object.keys(product?.properties ?? {})?.length > 0) {
            setList(
               resdata
                  ?.filter((item) => Object.keys(product?.properties ?? {})?.includes(item?._source?.key))
                  ?.map((item) => ({
                     id: item._id,
                     ...item?._source,
                     value: product.properties[item?._source?.key] ?? '',
                  })) ?? []
            );

            return;
         }
         setList([]);
      },
   });

   function deleteAction() {
      const newobj = {};
      const filtered = Object.keys(product?.properties)?.filter((item) => item !== select.data.key);
      if (filtered?.length > 0) {
         filtered.forEach((item) => {
            newobj[item] = product?.properties[item];
         });
      }
      setValue('properties', newobj);
      setSelect({ isOpen: false });
   }

   return (
      <StyledVariant>
         {list?.length === 0 ? (
            <Default
               title="Нэмэлт үзүүлэлтүүд"
               description="Бүтээгдэхүүний нэмэлт үзүүлэлтүүдийг оруулах"
               onClick={() => setSelect({ isOpen: true, type: 'add' })}
               icon={<CollectionList />}
               btnprops={{ sizes: 'sm' }}
            />
         ) : (
            <div className="exist_parent">
               <CardTitle className="title">Бүтээгдэхүүний үзүүлэлтүүд</CardTitle>

               {list.map((el, ind) => {
                  return (
                     <div key={ind} className="item">
                        <div onClick={() => setSelect({ isOpen: true, type: 'edit', data: el })} className="item_name one_line">
                           {el.label}
                        </div>
                        {/* <div className="description one_line">{el.label}</div> */}

                        <div onClick={() => setSelect({ isOpen: true, type: 'edit', data: el })} className="choices one_line">
                           <div key={ind} className="choice_item">
                              {el.value}
                           </div>
                        </div>

                        <div className="action_buttons">
                           <div onClick={() => setSelect({ isOpen: true, type: 'edit', data: el })} className="btn">
                              <BsPencil />
                           </div>
                           <div onClick={() => setSelect({ isOpen: true, type: 'delete', data: el })} className="btn">
                              <GoTrash />
                           </div>
                        </div>
                     </div>
                  );
               })}
               <AddTextButton onClick={() => setSelect({ isOpen: true, type: 'add' })}>
                  <IoAdd /> Нэмэх
               </AddTextButton>
            </div>
         )}

         <Dialog
            title="Бүтээгдэхүүний үзүүлэлтүүд"
            width={600}
            open={select.isOpen}
            onCancel={() => setSelect((prev) => ({ ...prev, isOpen: false }))}
         >
            {select.type === 'delete' ? (
               <DeleteContent modal={(e) => setSelect({ isOpen: e, type: 'delete' })} handle={deleteAction} />
            ) : (
               <AdditionAction
                  setProdValue={setValue}
                  propList={properties?.map((item) => ({
                     id: item?._id,
                     ...item?._source,
                     values: [...new Set(item?._source?.values?.flat(2) ?? [])],
                  }))}
                  usedValues={product.properties}
                  {...{ select, setSelect }}
               />
            )}
         </Dialog>
      </StyledVariant>
   );
};

export default Properties;

const initial = { id: null, label: '', key: '', value: '' };
const initialtype = 'add'; //| 'add';

const AdditionAction = ({ select, setSelect, propList, usedValues = {}, setProdValue }) => {
   const isNew = select.type === 'add';
   const [isOpen, setIsOpen] = useState(false);
   const [actionType, setActionType] = useState(initialtype);
   const { control, handleSubmit, setValue, watch, reset, clearErrors } = useForm({ mode: 'onChange', defaultValues: initial });

   const property = watch();

   useEffect(() => {
      if (!isNew) {
         reset(select.data);
         setActionType('select');
         return;
      }
      reset(initial);
   }, [select.isOpen]);

   const { mutate, isLoading } = useMutation({
      mutationFn: ({ method, data }) =>
         request({
            mainUrl: window.urls.product,
            url: `property${method === 'put' ? `/${data.id}` : ``}`,
            method: method,
            body: data,
         }),
      onSuccess: () => {
         setProdValue('properties', { ...usedValues, [property.key]: property.value });
         setSelect({ isOpen: false });
      },
   });

   const unusedList = useMemo(() => {
      const filtered = propList?.filter((item) => !Object.keys(usedValues)?.includes(item?.key) && item?.key !== select?.data?.key) ?? [];
      if (filtered.length > 0) {
         setActionType('select');
      }
      return filtered;
   }, [select.isOpen]);

   function onSubmit(data) {
      const found = propList?.find((item) => item.id === property.id);
      mutate({
         method: actionType === 'add' ? 'post' : 'put',
         data: { ...data, values: found ? [...(found?.values ?? []), data.value] : [data.value] },
      });
   }

   return (
      <StyledContent
         onSubmit={(e) => {
            e.stopPropagation();
            handleSubmit(onSubmit)(e);
         }}
         // className="modal"
      >
         <div className={`row ${isNew ? `` : `disabledheader`} `}>
            <div className="ghost" />
            <div className="name_sector">
               {actionType === 'add' ? (
                  <TextInput
                     control={control}
                     name="label"
                     onChange={(value) => setValue('key', slugify(value))}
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
                     // tooltip="Бүтээгдэхүүний төрөлөө нэрлэнэ, Жин, Хэмжээ.., гэх мэт"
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
                                                   setValue('label', item?.label);
                                                   setValue('key', item?.key);
                                                   setValue('id', item.id);
                                                   // setValue('type', item?.type);
                                                   setValue('value', item?.values?.at(0) ?? '');
                                                   clearErrors();
                                                   setIsOpen(false);
                                                }}
                                                key={index}
                                                className={`item ${property.key === item?.key ? `active_item` : ``}`}
                                             >
                                                {item?.label}
                                             </div>
                                          );
                                       })}
                                    </StyledList>
                                 }
                              >
                                 <StyledTrig
                                    className={`select_inp ${fieldState?.error ? `error_inp` : ``}  ${property.label ? `active_inp` : ``}`}
                                    type="button"
                                 >
                                    {property.label ? property.label : `Сонго...`}
                                    <SlArrowDown />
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
         </div>
         {/* // end hassan value nuudiig nemdeg bolgo */}
         <Fields {...{ control, select, actionType, propList, property, setValue }} />
         <div className="button_par">
            <Button loading={isLoading} type="submit">
               Хадгалах
            </Button>
         </div>
      </StyledContent>
   );
};

const StyledTrig = styled(StyledTrigger)`
   padding:-top:12px;
   paddin-bottom:12px;
`;

const StyledContent = styled(StyledVariantAction)`
   .row {
      grid-template-columns: 1fr;
      grid-gap: 30px;
   }
`;

const Fields = ({ control, select, actionType, propList, property, setValue }) => {
   const filtered = useMemo(() => {
      const found = propList?.find((item) => item.id === property.id);
      return found?.values?.filter((item) => property.value !== item) ?? [];
   }, [select, property.key, property.value, actionType]);

   const { field } = useController({
      name: 'value',
      control,
      rules: {
         required: 'Сонголтоо оруулна уу',
         maxLength: {
            value: 15,
            message: 'Үсэгний урт 15-аас ихгүй байх',
         },
         pattern: {
            value: /^[a-zA-Z0-9а-яА-ЯЁёҮүӨө ]+$/,
            message: 'Тэмдэгт ашиглаж болохгүй',
         },
      },
   });

   return (
      <StyledFields>
         <div className="label">Бүтээгдэхүүний үзүүлэлтэд утга нэмэх</div>
         <div className="item">
            <span className="index">
               <MdOutlineCheck />
            </span>
            <div className="value_parent">
               <TextInput
                  control={control}
                  value={field.value}
                  name={field.name}
                  onChange={field.onChange}
                  onlyInp
                  placeholder="грамм, кг, мг.., гэх мэт"
                  className="values"
               />
            </div>
         </div>

         <div className="item_parent">
            {filtered?.map((item, ind) => {
               return (
                  <div onClick={() => setValue('value', item)} className="items" key={ind}>
                     {item}
                  </div>
               );
            })}
         </div>
      </StyledFields>
   );
};
