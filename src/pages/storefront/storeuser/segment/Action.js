import { useQuery, useMutation } from '@tanstack/react-query'
import request, { useReFetch } from 'utils/request'
import React, { useEffect } from 'react'
import DeleteContent from 'components/DeleteContent'
import { useForm, useFieldArray } from 'react-hook-form'
import { GoTrash } from 'react-icons/go'
import SetErrorToInput from 'utils/setErroToInput'
import styled from 'styled-components'
import { Button, TextInput, SelectInput } from 'components/custom' // SelectInput
import { actionTypes } from 'utils/config/enums'
import { qKey } from 'utils/config/queryKeys'

const initial = {
   title: '',
   description: '',
   condition: [],
}

const initialCondition = {
   type: '',
   sub_type: '',

   operation: '',
}

// {
//    "type": "string",
//    "sub_type": "string",
//    "description": "string",
//    "service": "string",
//    "operation": "string",
//    "value_str": "string",
//    "value_num": 0,
//    "values": [
//      null
//    ],
//    "start_date": "string",
//    "end_date": "string"
//  }

const PageActions = ({ handle, selected }) => {
   const { handleSubmit, control, setError, reset, watch } = useForm({ defaultValues: initial })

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
      onSuccess: () => {
         useReFetch(qKey.segment)
         handle(false)
      },
      onError: (err) => SetErrorToInput(err, setError),
   })
   useEffect(() => {
      if (selected.type !== 'add') {
         reset(selected.data)
      }
   }, [])

   const submitHandle = (data) => {
      mutate(data)
   }

   if (selected.type === 'delete') {
      return <DeleteContent isLoading={isLoading} modal={handle} handle={() => submitHandle(selected.data)} />
   }

   // console.log(conditionActions, '------------<conditionActions')
   // console.log(subTypeRef, '------------------>subTypeRef')
   // console.log(opRef, '------------------>opRef')
   // console.log(watch(), '--------------watch')
   // console.log(Object.keys(conditionActions[item.type]), "--------------Object.keys(conditionActions[item.type])")

   return (
      <StyledAction onSubmit={handleSubmit(submitHandle)}>
         <div className="row">
            <TextInput label="Сегментийн нэр" name="title" control={control} rules={{ required: 'Нэр ээ оруулна уу' }} placeholder="Нэр..." />
            <TextInput label="Тайлбар" name="description" control={control} placeholder="Тайлбар..." />
         </div>

         {fields.length > 0 && (
            <div className="item_wrapper">
               {fields.map((item, index) => {
                  return (
                     <div key={item.id} className="items_row">
                        <SelectInput
                           control={control}
                           name={`condition[${index}].type`}
                           isLoading={condLoading}
                           options={Object.keys(conditionActions)?.map((item) => ({ value: item, label: item }))}
                           onChange={() => update(index, { ...item, sub_type: '' })}
                           onlyInp
                        />
                        {item.type ? (
                           <SelectInput
                              control={control}
                              name={`condition[${index}].sub_type`}
                              isLoading={condLoading}
                              options={Object.keys(conditionActions[item.type] ?? {})?.map((item) => ({ value: item, label: subTypeRef?.find((el) => el.key === item)?.name }))}
                              onChange={() => update(index, { ...item, operation: '' })}
                              onlyInp
                           />
                        ) : (
                           <div />
                        )}
                        {!!item.type && !!item.sub_type ? (
                           <SelectInput
                              control={control}
                              name={`condition[${index}].operation`}
                              isLoading={condLoading}
                              onlyInp
                              options={conditionActions?.[item.type][item.sub_type]?.map((item) => ({ value: item, label: opRef?.find((el) => el.key === item)?.name }))}
                           />
                        ) : (
                           <div />
                        )}
                        <div className="close_btn" onClick={() => remove(index)}>
                           <GoTrash />
                        </div>
                     </div>
                  )
               })}
            </div>
         )}

         <Button disabled={!watch('title')} onClick={() => append(initialCondition)} fullradius variant="secondary" loading={isLoading} type="button" icon={actionTypes['add']?.icon}>
            Нөхцөл нэмэх
         </Button>

         <div className="button_par">
            <Button loading={isLoading} type="submit" icon={actionTypes[selected.type]?.icon}>
               {actionTypes[selected.type]?.button_text}
            </Button>
         </div>
      </StyledAction>
   )
}

export default PageActions

const StyledAction = styled.form`
   .item_wrapper {
      margin-bottom: 18px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      .items_row {
         display: grid;
         grid-template-columns: 1fr 35% 1fr auto;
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
      padding-top: 38px;
   }

   .close_btn {
      margin-left: auto;
      width: 25px;
      min-width: 25px;
      height: 25px;
      border-radius: 50%;
      border: 1px solid ${(props) => props.theme.sectionBorderColor};
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: ${(props) => props.theme.lightTextColor};
      &:hover {
         background-color: ${(props) => props.theme.lightMainColor};
      }
   }
`
