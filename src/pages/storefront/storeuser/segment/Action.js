import { useQuery, useMutation } from '@tanstack/react-query'
import request, { useReFetch } from 'utils/request'
import React, { useEffect } from 'react'
import DeleteContent from 'components/DeleteContent'
import { useForm, useFieldArray } from 'react-hook-form'
import { GoTrash } from 'react-icons/go'
import { IoSaveOutline } from 'react-icons/io5'
import styled from 'styled-components'
import { Button, TextInput, SelectInput, Checkbox, Dialog } from 'components/custom' // SelectInput // Popover
import { actionTypes } from 'utils/config/enums'
import { qKey } from 'utils/config/queryKeys'
import SelectProduct from 'pages/storefront/products/component/SelectProduct'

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

const PageActions = ({ setSelect, selected }) => {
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
            url: `segment${selected.data.id ? `/${selected.data.id}` : ``}`,
            method: actionTypes[selected.type]?.method,
            body: body,
         }),
      onSuccess: (resdata) => {
         useReFetch(qKey.segment)
         setSelect((prev) => ({ ...prev, type: 'edit', data: { ...resdata, _id: resdata?.id } }))
      },
   })

   const { isLoading: conditionLoading, mutate: conditionMutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.userservice,
            url: `segment/${body.method === 'delete' ? `condition/${body?.data?._id}` : selected.data?.id}`,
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
      if (selected.type !== 'add') {
         reset({ ...selected.data, condition: selected.data?.conditions?.map((item) => ({ ...item, _id: item.id })) })
         if (selected?.data?.conditions?.length > 0) {
            return
         }
         append(initialCondition)
      }
   }, [selected.type])

   const submitHandle = (data) => {
      if (selected.type !== 'edit') {
         mutate(data)
         return
      }
      let temp = data.condition?.slice(data.condition?.length - 1, data.condition?.length)?.[0]
      delete temp.id
      // console.log(temp, '----------->temp')
      conditionMutate({ data: temp, index: data.condition?.length - 1, method: 'post' })
   }

   // const conditionHandle = (data) => {
   //    console.log(fields.pop(), '--------->fields.pop()')
   //    // conditionMutate(data)
   // }

   if (selected.type === 'delete') {
      return (
         <DeleteContent
            isLoading={isLoading}
            handle={() => {
               submitHandle(selected.data)
               setSelect({ isOpen: false })
            }}
         />
      )
   }

   // console.log(selected, 'conditionActions')
   // console.log(watch(), 'hehehe')

   return (
      <StyledAction onSubmit={handleSubmit(submitHandle)}>
         <div className="row">
            <TextInput disabled={selected.type !== 'add'} label="Сегментийн нэр" name="title" control={control} rules={{ required: 'Нэр ээ оруулна уу' }} placeholder="Нэр..." />
            <TextInput disabled={selected.type !== 'add'} label="Тайлбар" name="description" control={control} placeholder="Тайлбар..." />
         </div>

         {fields.length > 0 && (
            <div className="item_wrapper">
               {fields.map((item, index) => {
                  const valueType = conditionActions?.condition_inputs?.[item.sub_type]?.[item.operation]
                  // console.log(valueType, '------->valueType')
                  // console.log(conditionActions?.condition_inputs?.[item.sub_type]?.[item.operation], 'heheheh')
                  // console.log(item.operation, '------------>item.operation')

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
                              options={conditionActions?.condition_types?.[item.type][item.sub_type]?.map((item) => ({ value: item, label: opRef?.find((el) => el.key === item)?.name }))}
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
                           {item.segment_id ? <Checkbox checked /> : <Button loading={conditionLoading} variant="secondary" icon={<IoSaveOutline />} className="close_btn" type="submit" />}
                           {/* <Popover content={<div>heheh</div>}> */}
                           <Button
                              disabled={!item.segment_id && fields.length === 1}
                              loading={conditionLoading}
                              variant="secondary"
                              className="close_btn"
                              onClick={() => (item.segment_id ? conditionMutate({ data: item, index: index, method: 'delete' }) : remove(index))}
                              type="button"
                              icon={<GoTrash />}
                           />
                           {/* </Popover> */}
                        </div>
                     </div>
                  )
               })}
            </div>
         )}

         {selected.type !== 'add' && fields?.every((item) => !!item.segment_id) && (
            <Button
               // disabled={!watch('title')}
               // onClick={() => (isValid ? conditionHandle() : null)}
               onClick={() => append(initialCondition)}
               variant="secondary"
               loading={isLoading}
               // width="100%"
               // type={!isValid ? 'submit' : 'button'}
               // type="submit"
               type="button"
               icon={actionTypes['add']?.icon}
            >
               {/* {isValid ? `Хадгалах` : `Нөхцөл нэмэх`} */}
               Нөхцөл нэмэх
            </Button>
         )}

         {selected.type === 'add' && (
            <div className="button_par">
               <Button loading={isLoading} type="submit" icon={actionTypes[selected.type]?.icon}>
                  {actionTypes[selected.type]?.button_text}
               </Button>
            </div>
         )}
      </StyledAction>
   )
}

export default PageActions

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
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      margin-bottom: 24px;
   }
   .button_par {
      display: flex;
      justify-content: flex-end;
      padding-top: 0px;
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
