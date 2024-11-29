import { useMutation } from '@tanstack/react-query'
import request, { afterSuccess, getDefaultLang } from 'utils/request'
import React, { useEffect } from 'react'
import DeleteContent from 'components/DeleteContent'
import { useForm } from 'react-hook-form'
import SetErrorToInput from 'utils/setErroToInput'
import styled from 'styled-components'
import { Button, TextInput, SelectInput } from 'components/custom'
import { actionTypes } from 'utils/config/enums'
import { qKey } from 'utils/config/queryKeys'

const initial = {
   name: '',
   slug: '',
   seoTitle: '',
   seoDescription: '',
   seoMedia: {},
   layout: [],
}

const PageActions = ({ handle, selected }) => {
   const { handleSubmit, control, setError, reset } = useForm({ defaultValues: initial })
   const { isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            headerBody: { lang: getDefaultLang() },
            url: `page${selected.type === 'copy' ? `` : selected.data.id ? `/${selected.data.id}` : ``}`,
            method: actionTypes[selected.type]?.method,
            body: body,
         }),
      onSuccess: (resdata) => {
         afterSuccess({
            id: qKey.pages,
            resdata: resdata,
            type: selected.type === 'copy' ? `add` : selected.type,
            dataid: selected?.data?.id,
         })
         handle(false)
         reset(initial)
      },
      onError: (err) => SetErrorToInput(err, setError),
   })
   useEffect(() => {
      // reset(setReset)
   }, [])

   const submitHandle = () => {
      //   mutate(body)
    //   console.log(data)
   }

   if (selected.type === 'delete') {
      return <DeleteContent isLoading={isLoading} modal={handle} handle={() => submitHandle(selected.data)} />
   }

   return (
      <>
         <SettingComp>
            <form onSubmit={handleSubmit(submitHandle)} className="handle_body">
               <TextInput label="Хуудасны нэр" name="name" control={control} rules={{ required: 'Хуудасны нэр ээ оруулна уу' }} placeholder="Хуудасны нэр" />
               <TextInput label="Холбоос (URL)" name="slug" control={control} rules={{ required: 'Холбоос аа оруулна уу' }} placeholder="Жнь: /pages" />
               <SelectInput
                  name="layout"
                  // rules={{ required: 'Хэрэглэгчийн эрх сонгонуу' }}
                  control={control}
                  label="Нэмэлт тохиргоо"
                  isMulti
                  placeholder="Нэмэлт тохиргоо"
                  options={[]}
                  selectValue="key"
                  selectLabel="key"
               />
            </form>
            <div className="button_par">
               <Button loading={isLoading} type="submit" icon={actionTypes[selected.type]?.icon}>
                  {actionTypes[selected.type]?.button_text}
               </Button>
            </div>
         </SettingComp>
      </>
   )
}

export default PageActions

const SettingComp = styled.div`
   padding-top: 10px;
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
