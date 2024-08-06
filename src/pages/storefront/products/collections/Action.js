import React, { useState } from 'react'
import { StyledAction } from '../component/Styles'
import { useForm, Controller, useFieldArray } from 'react-hook-form'
import { useParams, useNavigate } from 'react-router-dom'
import { TextInput, Button, Switch, Dialog, Checkbox, Select } from 'components/custom'
import { useMutation, useQuery } from '@tanstack/react-query'
import request, { useReFetch } from 'utils/request'
import SetErrorToInput from 'utils/setErroToInput'
import { qKey } from 'utils/config/queryKeys'
import styled from 'styled-components'
import ImagesAction from '../container/ImagesAction'
import { IoCloseOutline } from 'react-icons/io5'
import Header from 'components/layouts/Header'
import { WrapperBox } from 'utils/elements/Styles'
import { CiTrash } from 'react-icons/ci'
import { TfiCheck } from 'react-icons/tfi'
// import HeadAction from '../container/HeadAction';
import Sticky from 'components/custom/utils/Sticky'
import DeleteContent from 'components/DeleteContent'
import AddTextButton from '../component/AddTextButton'
import RouteHeader from 'components/RouteHeader'
// import { IoAdd } from 'react-icons/io5';
import { GoArrowLeft } from 'react-icons/go'
import SelectProduct from '../component/SelectProduct'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'
import { slugify, SlugOnContent, onlySlug } from 'utils/Slugify'

const method = Object.freeze({
   manual: 'manual',
   auto: 'auto',
})

const options = Object.freeze({
   product_tag: {
      key: 'product_tag',
      label: 'Таг',
      type: 'text',
   },
   product_category: {
      key: 'product_category',
      label: 'Ангилалаар',
      type: 'text',
   },
   product_name: {
      key: 'product_name',
      label: 'Бү-ний нэр',
      type: 'text',
   },
   product_price: {
      key: 'product_price',
      label: 'Бү-ний үнэ',
      type: 'number',
   },
   // product_vendor: {
   //    key: 'product_vendor',
   //    label: 'Борлуулагч',
   // },
   inventory_stock: {
      key: 'inventory_stock',
      label: 'Бү-ний үлдэгдэл',
      type: 'number',
   },
})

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
})
// { number: 0, text: '' }
const initialConditions = { option: '', operation: 'contains', value: '' }

const initial = {
   name: '',
   description: '',
   image: '',
   images: [],
   productIds: [],
   isPublished: true,
   method: method.manual,
   condition_match: 'all',
   conditions: [],
   slug: '',
}

const Action = () => {
   const navigate = useNavigate()
   const { collectid, storeid } = useParams()
   const isNew = collectid === 'new'
   const [confirm, setConfirm] = useState(false)
   const { handleSubmit, control, reset, setValue, watch, setError } = useForm({ defaultValues: initial })
   const collection = watch()

   const { isFetching } = useQuery({
      enabled: !isNew,
      queryKey: [qKey.collection, collectid],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `collection/${collectid}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id })
      },
      onError: () => navigate(`/webspaces/${storeid}/products/collections`),
   })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: body.method,
            url: `collection${!isNew ? `/${collectid}` : ``}`,
            body: body.data ?? {},
            successAlert: true,
         }),
      onError: (err) => SetErrorToInput(err, setError),
      onSuccess: () => {
         useReFetch(`${qKey.collection}/search`)
         navigate(`/webspaces/${storeid}/products/collections`)
      },
   })

   function onSubmit(data) {
      mutate({ data: data, method: isNew ? `post` : `put` })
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
               protectedKey={isNew ? permissionKey.ecom_collection_create : permissionKey.ecom_collection_update}
               title={
                  <RouteHeader
                     height="auto"
                     data={[
                        { title: 'Коллекц', onClick: () => navigate(`/webspaces/${storeid}/products/collections`) },
                        {
                           title: isNew ? 'Коллекц үүсгэх' : collection?.name ?? '...',
                           isActive: true,
                        },
                     ]}
                  />
               }
               btntext="Хадгалах"
               headAction={
                  <>
                     {!isNew ? (
                        <PermissionWrapper accessKey={permissionKey.ecom_collection_delete}>
                           <Button onClick={() => setConfirm(true)} icon={<CiTrash />} danger>
                              Устгах
                           </Button>
                        </PermissionWrapper>
                     ) : (
                        <div />
                     )}
                     <Button icon={<GoArrowLeft />} onClick={() => navigate(`/webspaces/${storeid}/products/collections`)} variant="secondary">
                        Болих
                     </Button>
                  </>
               }
            />
         </Sticky>
         <PermissionWrapper size="lg" accessKey={isNew ? permissionKey.ecom_collection_create : permissionKey.ecom_collection_update}>
            <div className="parent">
               <WrapperBox padding="30px 50px">
                  <div className="row">
                     <TextInput
                        name="name"
                        label="Коллекцийн нэр"
                        control={control}
                        rules={{ required: 'Коллекцийн нэр ээ оруулна уу' }}
                        placeholder="Коллекцийн нэр..."
                        onChange={(value) => {
                           setValue('slug', slugify(value))
                        }}
                     />
                     <TextInput
                        name="slug"
                        label="Slug"
                        control={control}
                        rules={{ required: 'Slug - оруулна уу', ...onlySlug }}
                        placeholder="Slug"
                        tooltipStyle="max-width:100%; padding:0px; overflow:hidden;"
                        tooltip={<SlugOnContent route="collect" slug={collection.slug} />}
                     />
                     <Controller
                        name="isPublished"
                        control={control}
                        rules={{ required: false }}
                        render={({ field }) => {
                           return <Switch checked={field.value} onChange={(e) => field.onChange(e)} label="Нээлттэй эсэх" />
                        }}
                     />
                  </div>
                  <TextInput
                     control={control}
                     name="description"
                     // disabled={isUpdate}
                     // rules={{ required: 'Тайлбар - оруулна уу' }}
                     rules={{ required: false }}
                     label="Тайлбар"
                     placeholder="Тайлбар"
                     type="textarea"
                  />
                  <ImagesAction state={collection} setValue={setValue} onChange={setValue} />
               </WrapperBox>

               <WrapperBox padding="0px 0px 25px 0px">
                  <div className="select_type">
                     <div className="parent_label">
                        Бараа сонгох аргачлал {/* <TooltipWithTrigger content="Сонгосон барааг оруулах эсвэл боломжит бараануудаас нөхцлөөр сонгох эсэх" /> */}
                     </div>
                     <div className="select_section">
                        <Checkbox
                           checked={collection.method === method.manual}
                           // onChange={(e) => setValue('method', e ? 'manual' : 'auto')}
                           label="Гараар сонгох"
                        />
                        {/* <Checkbox
                           checked={collection.method === method.auto}
                           onChange={(e) => (
                              setValue('method', e ? 'auto' : 'manual'), setValue('conditions', e ? [initialConditions] : [])
                           )}
                           label="Нөхцөлтэй сонгох"
                        /> */}
                     </div>
                  </div>
                  {collection?.method === method.manual ? <SelectProduct padding="0px 30px" control={control} /> : <ConditionParent control={control} />}
               </WrapperBox>

               {/* <div className="right_sector">
                  <WrapperBox padding="25px">
                     <Controller
                        name="isPublished"
                        control={control}
                        rules={{ required: false }}
                        render={({ field }) => {
                           return <Switch checked={field.value} onChange={(e) => field.onChange(e)} label="Нээлттэй эсэх" />
                        }}
                     />
                  </WrapperBox>
               </div> */}
            </div>
         </PermissionWrapper>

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
            <DeleteContent protectedKey={permissionKey.ecom_collection_delete} isLoading={isLoading} modal={setConfirm} handle={() => mutate({ method: 'delete' })} />
         </Dialog>
      </StyledCollectAction>
   )
}

export default Action

const ConditionParent = ({ control }) => {
   const { fields, append, remove, update } = useFieldArray({ control, name: 'conditions' })

   const filtered = (select) => {
      return (
         Object.keys(options)
            ?.map((item) => ({ value: item, label: options[item]?.label }))
            ?.filter((filteritem) => !fields.find((el) => el.option === filteritem.value && el.option !== select.option)) ?? []
      )
   }

   return (
      <StyledCondition>
         {fields.length > 0 && (
            <div className="cond_item">
               <span className="count"></span>
               <div className="label">Бараа хайх нөхцөл</div>
               <div className="label">Харьцуулах үйлдэл</div>
               <div className="label">Харьцуулалт хийх утга</div>
            </div>
         )}

         {fields?.map((item, index) => {
            return (
               <div className="cond_item" key={item.id}>
                  <span className="count">{index + 1}.</span>
                  <Select
                     value={item.option}
                     name={`conditions[${index}].option`}
                     width="100%"
                     options={filtered(item)}
                     onChange={(value) => update(index, { ...initialConditions, option: value })}
                  />
                  <Select
                     name={`conditions[${index}].operation`}
                     value={item.operation}
                     width="100%"
                     options={Object.keys(operation)
                        ?.map((item) => ({ value: item, label: operation[item]?.label }))
                        ?.filter((element) => (options[item.option]?.type === 'number' ? element : element.value === 'contains' ? element : false))}
                     onChange={(e) => update(index, { ...item, operation: e })}
                  />
                  <TextInput
                     control={control}
                     name={`conditions[${index}].value`}
                     rules={{ required: 'Утга оруулна уу' }}
                     disabled={!item.option}
                     onlyInp
                     sizes="sm"
                     type={options[item.option]?.type}
                     // type="number"
                     placeholder={options[item.option]?.type === 'number' ? '0.00' : 'Утга оруулна уу'}
                  />
                  <StyledAction className="styled_btn">
                     <button type="button" disabled={fields.length < 2} onClick={() => remove(index)} className="actions v2">
                        <IoCloseOutline />
                     </button>
                  </StyledAction>
               </div>
            )
         })}

         {filtered({ option: null })?.length > 0 ? <AddTextButton onClick={() => append(initialConditions)} padding="20px 38px" text="Бүтээгдэхүүний сонголт нэмэх" /> : null}
      </StyledCondition>
   )
}

const StyledCondition = styled.div`
   padding: 0px 30px;
   .cond_item {
      display: grid;
      align-items: center;
      grid-template-columns: 20px 1fr 1fr 1fr auto;
      grid-gap: 24px;
      margin-bottom: 16px;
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
`

const StyledCollectAction = styled.form`
   margin-bottom: 80px;
   .parent {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: ${(props) => props.theme.cardsGap}px;
      .row {
         display: grid;
         grid-template-columns: 1fr 1fr auto;
         column-gap: 30px;
         margin-bottom: 0px;
      }
   }
   .select_type {
      border-bottom: 1px solid ${(props) => props.theme.borderColor};
      // background-color: ${(props) => props.theme.bgHover};
      margin-bottom: 25px;
      padding: 20px 30px;
      .parent_label {
         display: flex;
         align-items: center;
         gap: 12px;
         font-size: ${(props) => props.theme.fs2};
         margin-bottom: 16px;
      }
      .select_section {
         display: grid;
         grid-template-columns: 1fr 1fr;
         grid-gap: 15px;
      }
   }
`
