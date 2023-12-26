import React, { useState } from 'react';
import { StyledAction } from '../component/Styles';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import { TextInput, Button, Switch, Dialog, Checkbox, TooltipWithTrigger, Select } from 'components/custom';
import { useMutation, useQuery } from '@tanstack/react-query';
import request, { useReFetch } from 'utils/request';
import { qKey } from 'utils/config/queryKeys';
import styled from 'styled-components';
import ImagesAction from '../container/ImagesAction';
import { IoCloseOutline } from 'react-icons/io5';
import Header from 'components/layouts/Header';
import { WrapperBox } from 'utils/elements/Styles';
import { TfiCheck } from 'react-icons/tfi';
import HeadAction from '../container/HeadAction';
import Sticky from 'components/custom/utils/Sticky';
import DeleteContent from 'components/DeleteContent';
import AddTextButton from '../component/AddTextButton';
import RouteHeader from 'components/RouteHeader';
// import { IoAdd } from 'react-icons/io5';
import { GoArrowLeft } from 'react-icons/go';

import SelectProduct from '../component/SelectProduct';

const method = Object.freeze({
   manual: 'manual',
   auto: 'auto',
});

const options = Object.freeze({
   product_tag: {
      type: 'product_tag',
      label: 'Таг',
   },
   product_category: {
      type: 'product_category',
      label: 'Ангилалаар',
   },
   product_name: {
      type: 'product_name',
      label: 'Бү-ний нэр',
   },
   product_price: {
      type: 'product_price',
      label: 'Бү-ний үнэ',
   },
   product_vendor: {
      type: 'product_vendor',
      label: 'Борлуулагч',
   },
   inventory_stock: {
      type: 'inventory_stock',
      label: 'Бү-ний үлдэгдэл',
   },
});

const operation = Object.freeze({
   contains: {
      type: 'contains',
      label: 'Агуулсан',
   },
   eq: {
      type: 'eq',
      label: 'Тэнцүү',
   },
   gte: {
      type: 'gte',
      label: 'Үүнээс их',
   },
   lte: {
      type: 'lte',
      label: 'Үүнээс бага',
   },
});

const initialConditions = { option: '', operation: 'contains', value: { number: 0, text: '' } };
const initial = {
   name: '',
   image: '',
   images: [],
   productIds: [],
   published: true,
   method: method.auto,
   condition_match: 'all',
   conditions: [initialConditions],
};

const Action = () => {
   const navigate = useNavigate();
   const { collectid, storeid } = useParams();
   const isNew = collectid === 'new';
   const [confirm, setConfirm] = useState(false);
   const { handleSubmit, control, reset, setValue, watch } = useForm({ defaultValues: initial });
   const collection = watch();

   const { isFetching } = useQuery({
      enabled: !isNew,
      queryKey: [qKey.collection, collectid],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `collection/${collectid}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id });
      },
      onError: () => navigate(`/webspaces/${storeid}/collections`),
   });

   // useEffect(() => {
   //    if (select?.type !== 'add') {
   //       reset(select.data);
   //    }
   // }, [select?.type]);

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: body.method,
            url: `collection${!isNew ? `/${collectid}` : ``}`,
            body: body.data ?? {},
         }),
      onSuccess: () => {
         useReFetch(`${qKey.collection}/search`);
         navigate(`/webspaces/${storeid}/collections`);
         // setConfirm(false);
         // setSelect({ isOpen: false, type: select.type });
      },
   });

   function onSubmit(data) {
      mutate({ data: data, method: isNew ? `post` : `put` });
   }

   return (
      <StyledCollectAction onSubmit={handleSubmit(onSubmit)}>
         <Sticky stuckClasses="inscroll_header">
            <Header
               // backAction={()=>Actions()}
               initialLoad={isFetching}
               isLoading={isLoading}
               className="header_v2"
               htmlType="submit"
               Icon={isNew ? null : TfiCheck}
               title={
                  <RouteHeader
                     height="auto"
                     data={[
                        { title: 'Коллекц', onClick: () => navigate(`/webspaces/${storeid}/collections`) },
                        {
                           title: isNew ? 'Коллекц үүсгэх' : collection?.name ?? '...',
                           isActive: true,
                        },
                     ]}
                  />
               }
               btntext="Хадгалах"
               headAction={
                  <HeadAction
                     {...{ mutate, isLoading }}
                     isUpdate={!isNew}
                     addition={
                        <Button icon={<GoArrowLeft />} onClick={() => navigate(`/webspaces/${storeid}/collections`)} variant="secondary">
                           Болих
                        </Button>
                     }
                  />
               }
            />
         </Sticky>
         <div className="parent">
            <div className="main_sectors">
               <WrapperBox padding="25px 25px">
                  <TextInput
                     name="name"
                     label="Коллекц нэр"
                     control={control}
                     rules={{ required: 'Коллекц нэр ээ оруулна уу' }}
                     placeholder="Коллекц нэр..."
                  />

                  <ImagesAction state={collection} setValue={setValue} onChange={setValue} />
               </WrapperBox>

               <WrapperBox padding="0px 0px 25px 0px">
                  <div className="select_type">
                     <div className="parent_label">
                        Бараа сонгох аргачлал{' '}
                        <TooltipWithTrigger content="Сонгосон барааг оруулах эсвэл боломжит бараануудаас нөхцлөөр сонгох эсэх" />
                     </div>
                     <div className="select_section">
                        <Checkbox
                           checked={collection.method === method.manual}
                           onChange={(e) => setValue('method', e ? 'manual' : 'auto')}
                           label="Гараар сонгох"
                        />
                        <Checkbox
                           checked={collection.method === method.auto}
                           onChange={(e) => setValue('method', e ? 'auto' : 'manual')}
                           label="Нөхцөлтэй сонгох"
                        />
                     </div>
                  </div>

                  {collection?.method === method.manual ? (
                     <SelectProduct padding="0px 30px" control={control} />
                  ) : (
                     <ConditionParent control={control} />
                  )}
               </WrapperBox>
            </div>
            <div className="right_sector">
               <WrapperBox padding="25px">
                  <Controller
                     name="published"
                     control={control}
                     rules={{ required: false }}
                     render={({ field }) => {
                        return <Switch checked={field.value} onChange={(e) => field.onChange(e)} label="Нээлттэй эсэх" />;
                     }}
                  />
               </WrapperBox>
            </div>
         </div>

         {/* <div className="button_header">
            {!isNew ? (
               <Button onClick={() => setConfirm(true)} icon={<CiTrash />} danger>
                  Устгах
               </Button>
            ) : (
               <div />
            )}
            <Button icon={<MdCheck />} loading={isLoading} type="submit">
               Хадгалах
            </Button>
         </div> */}

         <Dialog open={confirm} onCancel={() => setConfirm(false)}>
            <DeleteContent isLoading={isLoading} modal={setConfirm} handle={() => mutate({ method: 'delete' })} />
         </Dialog>
      </StyledCollectAction>
   );
};

export default Action;

const ConditionParent = ({ control }) => {
   const { fields, append, remove, update } = useFieldArray({ control, name: 'conditions' });

   // console.log(fields, '------------>');dd

   const filtered = (select) => {
      return (
         Object.keys(options)
            ?.map((item) => ({ value: item, label: options[item]?.label }))
            ?.filter((filteritem) => !fields.find((el) => el.option === filteritem.value && el.option !== select.option)) ?? []
      );
   };

   return (
      <StyledCondition>
         <div className="cond_item">
            <span className="count"></span>
            <div className="label">Бараа хайх нөхцөл</div>
            <div className="label">Харьцуулах үйлдэл</div>
            <div className="label">Харьцуулалт хийх утга</div>
         </div>

         {fields?.map((item, index) => {
            return (
               <div className="cond_item" key={item.id}>
                  <span className="count">{index + 1}.</span>
                  <Select
                     value={item.option}
                     name={`conditions[${index}].option`}
                     width="100%"
                     options={filtered(item)}
                     onChange={(e) => update(index, { ...item, option: e })}
                  />
                  <Select
                     name={`conditions[${index}].operation`}
                     value={item.operation}
                     width="100%"
                     options={Object.keys(operation)?.map((item) => ({ value: item, label: operation[item]?.label }))}
                     onChange={(e) => update(index, { ...item, operation: e })}
                  />
                  <TextInput
                     control={control}
                     name={`conditions[${index}].value.text`}
                     onlyInp
                     sizes="sm"
                     placeholder="Утга оруулна уу"
                     rules={{ required: 'Утга оруулна уу' }}
                  />
                  <StyledAction className="styled_btn">
                     <button type="button" disabled={fields.length < 2} onClick={() => remove(index)} className="actions v2">
                        <IoCloseOutline />
                     </button>
                  </StyledAction>
               </div>
            );
         })}

         {filtered({ option: null })?.length > 0 ? (
            <AddTextButton onClick={() => append(initialConditions)} padding="20px 38px" text="Бүтээгдэхүүний сонголт нэмэх" />
         ) : null}
      </StyledCondition>
   );
};

const StyledCondition = styled.div`
   padding: 0px 30px;
   .cond_item {
      display: grid;
      align-items: center;
      grid-template-columns: 20px 1fr 1fr 1fr auto;
      grid-gap: 24px;
      margin-bottom: 13px;
      .label {
         color: ${(props) => props.theme.lightTextColor};
         font-size: 11px;
      }
      .count {
         color: ${(props) => props.theme.lightTextColor};
         font-weight: ${(props) => props.theme.fontBold};
         font-size: ${(props) => props.theme.fs4};
         opacity: 0.7;
      }
   }
`;

const StyledCollectAction = styled.form`
   margin-bottom: 80px;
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
   .select_type {
      border-bottom: 1px solid ${(props) => props.theme.borderColor};
      background-color: ${(props) => props.theme.bgHover};
      margin-bottom: 25px;
      padding: 20px 30px;
      .parent_label {
         display: flex;
         align-items: center;
         gap: 12px;
         font-size: ${(props) => props.theme.fs2};
         margin-bottom: 14px;
      }
      .select_section {
         display: grid;
         grid-template-columns: 1fr 1fr;
         grid-gap: 15px;
      }
   }
   .row {
      display: grid;
      align-items: center;
      grid-template-columns: 1fr auto;
      gap: 25px;
      margin-bottom: 35px;
   }
   .button_header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 30px 30px 10px 30px;
      background-color: ${(props) => props.theme.boxBackground};
   }
`;
