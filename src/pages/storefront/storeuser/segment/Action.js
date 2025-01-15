import { useQuery, useMutation } from '@tanstack/react-query'
import request, { useReFetch } from 'utils/request'
import React, { useEffect, useState } from 'react'
import DeleteContent from 'components/DeleteContent'
import { useForm, useFieldArray } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { GoTrash } from 'react-icons/go'
import { IoSaveOutline } from 'react-icons/io5'
import Header from 'components/layouts/Header'
import styled from 'styled-components'
import { Button, TextInput, SelectInput, Checkbox, Dialog, TagActive } from 'components/custom' // SelectInput // Popover
import { actionTypes } from 'utils/config/enums'
import { CardTitle } from 'pages/storefront/dashboard'
import { qKey } from 'utils/config/queryKeys'
import SelectProduct from 'pages/storefront/products/component/SelectProduct'
import { WrapperBox } from 'utils/elements/Styles'
import SegmentUsers from './SegmentUsers'
import RouteHeader from 'components/RouteHeader'
import { CiStreamOn } from 'react-icons/ci'
import { IoWarningOutline } from 'react-icons/io5'
import { IoMdCheckmark } from 'react-icons/io'

const initial = {
   title: '',
   description: '',
   condition: [],
}

const initialCondition = {
   type: '',
   sub_type: '',
   operation: '',
   service: '',
   value_num: 0,
   value_str: '',
   values: [],

   isOpen: false,
}

const services = {
   customer: [
      { value: 'trip-service', label: 'Аялал захиалга' },
      { value: 'order-service', label: 'Бүтээгдэхүүн захиалга' },
      { value: 'booking-service', label: 'Цаг захиалга' },
      { value: 'reservation-service', label: 'Буудал захиалга' },
   ],
   demographic: [{ value: 'user-service', label: 'Хэрэглэгч' }],
}

// const valuesType = {

// }

// {
//    "type": "string",
//    "sub_type": "string",
//    "description": "string",
//    "service": "string",
//    "operation": "string",
//    "value_num": "string",
//    "value_num": 0,
//    "values": [
//      null
//    ],
//    "start_date": "string",
//    "end_date": "string"
//  }

const PageActions = (props) => {
   const navigate = useNavigate()
   const { typeid, storeid } = useParams()
   const isCreate = typeid === 'create'
   const [deleteAction, setDeleteAction] = useState(false)
   const {
      handleSubmit,
      control,
      reset,
      watch,
      // formState: { isValid },
   } = useForm({ defaultValues: initial })

   const { fields, remove, append, update } = useFieldArray({
      control,
      name: 'condition',
   })

   const {
      data: singleSegment,
      isFetchedAfterMount,
      isRefetching,
      refetch
   } = useQuery({
      enabled: !isCreate,
      queryKey: [qKey.segment, typeid],
      queryFn: () => request({ mainUrl: window.urls.userservice, url: `segment/single/${typeid}` }),
   })

   const { data: conditionActions, isLoading: condLoading } = useQuery({
      queryKey: [`${qKey.segment}/conditionAction`],
      queryFn: () => request({ mainUrl: window.urls.userservice, url: `segment/condition/actions` }),
   })

   const { data: subTypeRef } = useQuery({ queryKey: [`${qKey.segment}/subtype`], queryFn: () => request({ mainUrl: window.urls.userservice, url: `segment/sub_type/ref` }) })
   const { data: opRef } = useQuery({ queryKey: [`${qKey.segment}/opref`], queryFn: () => request({ mainUrl: window.urls.userservice, url: `segment/op/ref` }) })

   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.userservice,
            url: `segment${singleSegment?.id ? `/${singleSegment?.id}` : ``}`,
            // method: actionTypes?.[selected?.type]?.method,
            method: body?.method === 'delete' ? `delete` : isCreate ? `post` : `put`,
            body: body,
         }),
      onSuccess: (resdata, variables) => {
         if (variables?.method === 'delete') {
            setDeleteAction(false)
            navigate(-1)
         }
         if (isCreate) {
            navigate(`/webspaces/${storeid}/customers/segment/${resdata?.id}`)
            return
         }
         // useReFetch(qKey.segment)
         // setSelect((prev) => ({ ...prev, type: 'edit', data: { ...resdata, _id: resdata?.id } }))
      },
   })

   const { isLoading: initLoading, mutate: initMutate } = useMutation({
      mutationFn: () =>
         request({
            mainUrl: window.urls.userservice,
            url: `segment/initiate?segment_id=${singleSegment?.id}`,
         }),
      onSuccess: () => refetch(),
   })

   const { isLoading: conditionLoading, mutate: conditionMutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.userservice,
            url: `segment/${body.method === 'delete' ? `condition/${body?.data?._id}` : singleSegment?.id}`,
            method: body.method,
            body: body.data,
         }),
      onSuccess: (resdata, variables) => {
         useReFetch(qKey.segment)
         // setSelect((prev) => ({ ...prev, type: 'edit', data: resdata }))
         // append(initialCondition)
         if (variables?.method === 'delete') {
            remove(variables.index)
            return
         }

         update(variables.index, { ...resdata, _id: resdata?.id })
      },
   })

   useEffect(() => {
      if (isFetchedAfterMount && !isCreate) {
         reset({ ...singleSegment, condition: singleSegment?.conditions?.map((item) => ({ ...item, _id: item.id })) })
         if (singleSegment?.conditions?.length > 0) {
            return
         }
         append(initialCondition)
      }
   }, [isFetchedAfterMount, typeid, isRefetching])

   const submitHandle = (data) => {
      if (isCreate) {
         mutate(data)
         return
      }
      let temp = data.condition?.slice(data.condition?.length - 1, data.condition?.length)?.[0]
      delete temp.id
      conditionMutate({ data: temp, index: data.condition?.length - 1, method: 'post' })
   }

   return (
      <>
         <Dialog open={deleteAction} onCancel={() => setDeleteAction(false)}>
            <DeleteContent
               isLoading={isLoading}
               handle={() => {
                  mutate({ data: singleSegment, method: 'delete' })
                  // navigate(-1)
               }}
            />
         </Dialog>

         <StyledAction onSubmit={handleSubmit(submitHandle)}>
            <Header
               headAction={
                  <>
                     {!isCreate && singleSegment?.status !== 'init' ? (
                        <StyledTag isActive={singleSegment?.status === 'active'}>
                           {singleSegment?.status === 'active' ? (
                              <>
                                 <IoMdCheckmark />
                                 {`Сегмент идэвхитэй`}
                              </>
                           ) : (
                              `Алдаатай`
                           )}
                        </StyledTag>
                     ) : null}
                     {!isCreate && (
                        <Button danger onClick={() => setDeleteAction(true)} type="button">
                           Устгах
                        </Button>
                     )}
                  </>
               }
               headerAsset={props?.headerAsset}
               // title="Сегмент"
               title={
                  <RouteHeader
                     height="auto"
                     data={[
                        { title: props?.headerAsset?.name, onClick: () => navigate(`/webspaces/${storeid}/customers`) },
                        { title: 'Сегмент жагсаалт', onClick: () => navigate(`/webspaces/${storeid}/customers/segment`) },
                        {
                           title: watch('title'),
                           isActive: true,
                        },
                     ]}
                  />
               }
               btntext={isCreate && 'Хадгалах'}
               htmlType={isCreate && 'submit'}
            />

            <WrapperBox padding="20px 25px 0 25px" margin="0 0 25px 0" className="row">
               <TextInput disabled={!isCreate} label="Сегментийн нэр" name="title" control={control} rules={{ required: 'Нэр ээ оруулна уу' }} placeholder="Нэр..." />
               <TextInput disabled={!isCreate} label="Тайлбар" name="description" control={control} placeholder="Тайлбар..." />
            </WrapperBox>

            <WrapperBox padding="0px">
               <CardTitle className="title">Нөхцөлүүд</CardTitle>
               <div className="wrap">
                  {fields.length > 0 && (
                     <div className="item_wrapper">
                        {fields.map((item, index) => {
                           const valueType = conditionActions?.condition_inputs?.[item.sub_type]?.[item.operation]
                           return (
                              <div key={item.id} className="items_row">
                                 <SelectInput
                                    isDisabled={!!item.segment_id}
                                    control={control}
                                    name={`condition[${index}].type`}
                                    isLoading={condLoading}
                                    options={Object.keys(conditionActions?.condition_types ?? {})?.map((item) => ({ value: item, label: item }))}
                                    onChange={(value) => {
                                       if (value?.value === 'demographic') {
                                          update(index, { ...item, operation: '', sub_type: '', service: 'user-service' })
                                          return
                                       }
                                       update(index, { ...item, operation: '', sub_type: '', service: '' })
                                    }}
                                    onlyInp
                                    label={index === 0 && 'Үндсэн нөхцөл'}
                                    rules={{ required: true }}
                                 />

                                 {item.type === 'customer' ? (
                                    <SelectInput
                                       isDisabled={!!item.segment_id}
                                       control={control}
                                       name={`condition[${index}].service`}
                                       width="200px"
                                       options={services.customer}
                                       onChange={() => update(index, { ...item, operation: '', sub_type: '' })}
                                       label={index === 0 && 'Төрөл'}
                                       rules={{ required: true }}
                                       onlyInp
                                    />
                                 ) : (
                                    <div />
                                 )}

                                 {item.service ? (
                                    <SelectInput
                                       isDisabled={!!item.segment_id}
                                       control={control}
                                       name={`condition[${index}].sub_type`}
                                       isLoading={condLoading}
                                       options={Object.keys(conditionActions?.condition_types?.[item.type] ?? {})?.map((item) => ({
                                          value: item,
                                          label: subTypeRef?.find((el) => el.key === item)?.name,
                                       }))}
                                       onChange={() => update(index, { ...item, operation: '' })}
                                       onlyInp
                                       label={index === 0 && 'Дэд нөхцөл'}
                                       rules={{ required: true }}
                                    />
                                 ) : (
                                    <div />
                                 )}

                                 {item.sub_type ? (
                                    <SelectInput
                                       isDisabled={!!item.segment_id}
                                       control={control}
                                       name={`condition[${index}].operation`}
                                       isLoading={condLoading}
                                       onlyInp
                                       options={conditionActions?.condition_types?.[item.type][item.sub_type]?.map((item) => ({
                                          value: item,
                                          label: opRef?.find((el) => el.key === item)?.name,
                                       }))}
                                       label={index === 0 && 'Нөхцөл'}
                                       onChange={() => update(index, valueType ? { ...item, [valueType]: '' } : item)}
                                       rules={{ required: true }}
                                    />
                                 ) : (
                                    <div />
                                 )}

                                 <Dialog
                                    key={item.id}
                                    width={1000}
                                    title="Бүтээгдэхүүн сонгох"
                                    open={item.isOpen}
                                    onCancel={() => update(index, { ...watch('condition')?.find((el) => el.isOpen), isOpen: false })}
                                 >
                                    <StyledProductList>
                                       <SelectProduct isRow name={`condition[${index}].values`} control={control} />
                                       <div className="btn_par">
                                          <Button type="button" onClick={() => update(index, { ...watch('condition')?.find((el) => el.isOpen), isOpen: false })}>
                                             Болсон
                                          </Button>
                                       </div>
                                    </StyledProductList>
                                 </Dialog>

                                 {item.operation && valueType ? (
                                    valueType === 'value_arr' ? (
                                       <Button disabled={!!item.segment_id} width="100%" onClick={() => update(index, { ...item, isOpen: true })} size="lg" variant="secondary">
                                          Сонгосон: {item.values?.length}
                                       </Button>
                                    ) : (
                                       <TextInput
                                          disabled={!!item.segment_id}
                                          type={valueType === 'value_num' ? `number` : `text`}
                                          control={control}
                                          name={`condition[${index}].${valueType}`}
                                          onlyInp
                                          label={index === 0 && 'Утга'}
                                          rules={{ required: true }}
                                       />
                                    )
                                 ) : (
                                    <div />
                                 )}

                                 <div className={`action_buttons ${index === 0 ? `first` : ``}`}>
                                    {item.segment_id ? (
                                       <Checkbox checked />
                                    ) : (
                                       <Button loading={conditionLoading} variant="secondary" icon={<IoSaveOutline />} className="close_btn" type="submit" />
                                    )}
                                    {/* <Popover content={<div>heheh</div>}> */}
                                    {singleSegment?.status !== 'active' ? (
                                       <Button
                                          disabled={!item.segment_id && fields.length === 1}
                                          loading={conditionLoading}
                                          variant="secondary"
                                          className="close_btn"
                                          onClick={() => (item.segment_id ? conditionMutate({ data: item, index: index, method: 'delete' }) : remove(index))}
                                          type="button"
                                          icon={<GoTrash />}
                                       />
                                    ) : (
                                       <div />
                                    )}
                                    {/* </Popover> */}
                                 </div>
                              </div>
                           )
                        })}
                     </div>
                  )}
                  {!isCreate && singleSegment?.status !== 'active' && fields?.every((item) => !!item.segment_id) && (
                     <Button
                        // disabled={!watch('title')}
                        // onClick={() => (isValid ? conditionHandle() : null)}
                        onClick={() => append(initialCondition)}
                        variant="secondary"
                        loading={isLoading}
                        // width="100%"
                        // type={!isValid ? 'submit' : 'button'}
                        // type="submit"
                        fullradius
                        type="button"
                        icon={actionTypes['add']?.icon}
                     >
                        {/* {isValid ? `Хадгалах` : `Нөхцөл нэмэх`} */}
                        Нөхцөл нэмэх
                     </Button>
                  )}
               </div>
            </WrapperBox>
            {singleSegment?.status === 'init' && (
               <StyledActionToActive>
                  <span className="warn_text">
                     <IoWarningOutline />
                     {fields?.filter((item) => !!item.segment_id)?.length === 0
                        ? `Оруулсан нөхцөлүүдээ хадгалсны дараа Сегмэнт-г идэвхжүүлэх боломжтой`
                        : `Сегментийг идэвхжүүлсний дараа бүх нөхцөлүүдийг засах болон устгах боломжгүй болохыг анхаарна уу!`}
                  </span>
                  <Button
                     disabled={fields?.filter((item) => !!item.segment_id)?.length === 0}
                     loading={initLoading}
                     onClick={() => initMutate()}
                     icon={<CiStreamOn />}
                     sizes="lg"
                     width="280px"
                     variant="secondary"
                     type="button"
                     fullradius
                  >
                     Сегмент идэвхжүүлэх
                  </Button>
               </StyledActionToActive>
            )}

            {!isCreate && singleSegment?.status === 'active' && <SegmentUsers segment_id={singleSegment?.id} segment_name={watch('title')} />}

            {/* {!isCreate && (
               <div className="button_par">
                  <Button loading={isLoading} type="submit">
                     Хадгалах
                  </Button>
               </div>
            )} */}
         </StyledAction>
      </>
   )
}

export default PageActions

const StyledActionToActive = styled.div`
   display: flex;
   align-items: center;
   justify-content: space-between;
   gap: 30px;
   margin-top: 20px;
   .warn_text {
      color: ${(props) => props.theme.warnColor};
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 13px;
      svg {
         font-size: 18px;
      }
   }
`
const StyledTag = styled(TagActive)`
   // width: 100%;
   display: flex;
   justify-content: center;
   gap: 10px;
   padding: 6px 10px;
   font-size: 12px;
   margin-bottom: 12px;
   border-radius: 8px;
   svg {
      font-size: 15px;
   }
`
const StyledProductList = styled.div`
   .btn_par {
      width: 100%;
      display: flex;
      justify-content: flex-end;
   }
`

const StyledAction = styled.form`
   .item_wrapper {
      margin-bottom: 35px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      .items_row {
         display: grid;
         grid-template-columns: 1fr auto 1fr 1fr 1fr auto;
         align-items: center;
         gap: 20px;
      }
   }
   .row {
      display: grid;
      grid-template-columns: 34% 1fr;
      gap: 35px;
      // border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      // margin-bottom: 24px;
   }
   .action_buttons {
      display: flex;
      gap: 10px;
      .close_btn {
         width: 28px;
         min-width: 28px;
         height: 28px;
         border-radius: 50%;
         padding: 0;
      }
   }
   .first {
      margin-top: 24px;
   }
   .wrap {
      padding: 0px 25px 25px 25px;
   }
`

// {
//    birth_date: ['eq']
//    birth_date: {
//       eq: ['value_str'],
//       neq: ['value_str']
//    }

//   condition:{
//    eq: ['value_str'],
//    neq: ['value_str']
//   }
// }
