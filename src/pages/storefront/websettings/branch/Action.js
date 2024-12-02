import React, { useEffect } from 'react'
import { Controller, useForm, useFieldArray } from 'react-hook-form'
import { qKey } from 'utils/config/queryKeys'
import { useMutation } from '@tanstack/react-query'
import request, { useReFetch } from 'utils/request'
import SetErrorToInput from 'utils/setErroToInput'
import { useParams } from 'react-router-dom'
import DeleteContent from 'components/DeleteContent'
import { actionTypes } from 'utils/config/enums'
import { TextInput, Switch, Button } from 'components/custom'
import { IoAdd, IoClose } from 'react-icons/io5'
import styled from 'styled-components'
import { RedepoloyBtn } from '../OtherService'
import { WrapperBox } from 'utils/elements/Styles'
import { validDomain } from 'utils/setErroToInput'

const initialEnv = { field: '', value: '' }

const initial = {
   name: '',
   custom_domain: '',
   domain: '',
   is_preview: true,
   env: [],
   //  env: {
   //     key: 'value',
   //  },
}

// /^[a-z]{8}$/
const Action = ({ selected, handle }) => {
   const { storeid } = useParams()
   const { handleSubmit, control, setError, reset } = useForm({ defaultValues: initial })

   const { fields, remove, append } = useFieldArray({
      control,
      name: 'env',
   })

   useEffect(() => {
      if (selected?.type === 'edit') {
         reset({
            ...selected?.data,
            env:
               Object.keys(selected?.data?.env)
                  ?.filter((item) => item)
                  ?.map((item) => ({ field: item, value: selected?.data?.env?.[item] })) ?? [],
         })
      }
   }, [])

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            url: `web-branch${selected.type === 'add' ? `` : `/${selected.data.id}`}`,
            method: actionTypes[selected.type]?.method,
            body: body,
         }),
      onSuccess: () => {
         useReFetch(qKey.web_branch, storeid)
         handle(false)
         reset(initial)
      },
      onError: (err) => SetErrorToInput(err, setError),
   })

   const submitHandle = (data) => {
      let tempEnv = {}
      data?.env?.forEach((item) => {
         tempEnv[item.field] = item.value
      })

      // console.log(data?.env, '========>data?.env')
      // console.log(fields, '----fields')
      // console.log(tempEnv, '----tempEnv')
      mutate({ ...data, domain: `${data.domain}.siro.mn`, env: tempEnv })
   }

   // console.log(selected, '------->selected')
   // console.log(fields, '------fields')
   // fields not working

   if (selected.type === 'delete') {
      return <DeleteContent isLoading={isLoading} modal={handle} handle={() => submitHandle(selected.data)} />
   }

   const IsCheck = (type) => {
      if (selected.type === 'edit') {
         return {}
      }
      if (type === 'domain') {
         return validDomain
      }

      return {
         pattern: {
            value: /^[a-z]{0,8}$/,
            message: 'Дээд тал нь 8-тэмдэгтийн урттай жижиг текст ашиглана уу',
         },
      }
   }

   return (
      <StyledForm onSubmit={handleSubmit(submitHandle)}>
         <div className="row row_v2">
            <TextInput
               label="Нэр"
               name="name"
               disabled={selected.type === 'edit'}
               control={control}
               rules={{
                  required: 'Нэр ээ оруулна уу',
                  ...IsCheck(),
               }}
               placeholder="Нэр"
            />

            {selected.type === 'edit' && (
               <>
                  <RedepoloyBtn deploymentStatus={selected?.data?.status} isFlexRow branchname={selected?.data?.name} />
                  <Controller
                     control={control}
                     name="is_preview"
                     render={({ field }) => {
                        return <Switch checked={field.value} onChange={field.onChange} label="Preview" />
                     }}
                  />
               </>
            )}
         </div>
         <div className="row">
            <TextInput
               disabled={selected.type === 'edit'}
               label="Домайн нэр"
               name="domain"
               addonAfter=".siro.mn"
               control={control}
               rules={{ required: 'Домайн нэр ээ оруулна уу', ...IsCheck('domain') }}
               placeholder="Домайн нэр"
            />

            <TextInput label="Өөрсдийн домайн нэр" name="custom_domain" control={control} placeholder="Өөрсдийн домайн нэр" />
         </div>

         <Button variant="secondary" type="button" onClick={() => append(initialEnv)}>
            <IoAdd /> ENV - Нэмэх
         </Button>

         {fields?.length > 0 && (
            <WrapperBox padding="20px" margin="15px 0 20px 0">
               {fields.map((item, index) => {
                  return (
                     <div key={item.id} className="number_item">
                        <span className="count">{index + 1}.</span>
                        {/* /^\S+$/ */}
                        <TextInput
                           control={control}
                           id={item.id}
                           onlyInp
                           name={`env.${index}.field`}
                           rules={{
                              required: true,
                              pattern: {
                                 value: /^[a-zA-Z]+$/,
                                 message: 'Зөвхөн англи текст ашиглан бичнэ үү',
                              },
                           }}
                           placeholder="Field..."
                        />
                        <TextInput
                           control={control}
                           id={item.id}
                           onlyInp
                           name={`env.${index}.value`}
                           rules={{
                              required: true,
                              // pattern: {
                              //    value: /^\S+$/,
                              //    message: 'Зай авах боломжгүй',
                              // },
                           }}
                           placeholder="Value..."
                        />
                        <div className="close_btn" onClick={() => remove(index)}>
                           <IoClose />
                        </div>
                     </div>
                  )
               })}
            </WrapperBox>
         )}

         <div className="button_par">
            <Button loading={isLoading} type="submit" icon={actionTypes[selected.type]?.icon}>
               {actionTypes[selected.type]?.button_text}
            </Button>
         </div>
      </StyledForm>
   )
}

export default Action

const StyledForm = styled.form`
   .row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 25px;
   }
   .row_v2 {
      grid-template-columns: 48% 1fr 1fr;
      align-items: center;
      gap: 30px;
   }
   .number_item {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: ${(props) => props.theme.fs2};
      font-weight: ${(props) => props.theme.fontSemiBold};
      padding: 6px 3px;
      .count {
         color: ${(props) => props.theme.lightTextColor};
         font-weight: 400;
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
   }
   .button_par {
      display: flex;
      justify-content: flex-end;
      gap: 15px;
      padding-top: 6px;
      button {
         display: flex;
         align-items: center;
         svg {
            font-size: 17px;
         }
      }
   }
`
