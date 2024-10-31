import React, { useEffect } from 'react'
import styled from 'styled-components'
import { TextInput, Button, Switch, SelectInput } from 'components/custom'
import RichText from 'pages/storefront/content/components/RichText'
import { useForm, Controller } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import request, { useReFetch } from 'utils/request'
import DeleteContent from 'components/DeleteContent'
import { actionTypes } from 'utils/config/enums'

const initial = { title: '', description: '', notify_submitted_users: false, notify_contact_field_key: '', notify_mail_subject: '', notify_mail_body: '' }

const HandleForm = ({ selected, setSelected }) => {
   const atype = {
      add: { url: 'create', method: 'post' },
      edit: { url: '', method: 'patch' },
      delete: { url: `?id=${selected?.data?._id}`, method: 'delete' },
   }

   const { handleSubmit, control, reset, watch } = useForm({
      defaultValues: initial,
      mode: 'all',
   })

   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/form/${atype[selected.type]?.url}`,
            method: atype[selected.type].method,
            body: { ...body, _id: selected?.data?._id },
         }),
      onSuccess: () => {
         useReFetch(qKey.ft)
         setSelected({ isOpen: false })
         // if (selected.type === 'add') {
         //    navigate(`formtype/${resdata._id}`);
         //    return;
         // }
      },
   })

   useEffect(() => {
      if (selected.type === 'edit') {
         reset(selected.data?._source)
      }
   }, [])

   const subhandle = (inputdata) => {
      if (selected.type === 'add') {
         mutate({ ...inputdata, onlyAuth: false, status: 'active', fields: [] })
         return
      }
      //daraa delete hii
      mutate({ ...inputdata, onlyAuth: false, status: 'active', fields: selected?.data?._source?.fields })
   }

   if (selected.type === 'delete') return <DeleteContent handle={() => subhandle({})} modal={(e) => setSelected({ isOpen: e })} isLoading={isLoading} />

   return (
      <Container>
         <form onSubmit={handleSubmit(subhandle)}>
            <TextInput
               name="title"
               label="Форм нэр"
               control={control}
               rules={{
                  required: 'Форм нэр ээ оруулна уу',
                  maxLength: {
                     value: 15,
                     message: 'Үсэгний урт 15-аас ихгүй байх',
                  },
                  minLength: {
                     value: 3,
                     message: 'Үсэгний урт 3-аас багагүй байх',
                  },
                  pattern: {
                     value: /^[a-z0-9]+$/,
                     message: 'Зөвхөн жижиг энгийн англи текст болон тоо ашиглана зай авалгүйгээр мөн үсэгний урт 3-15ийн хооронд байх',
                  },
               }}
               disabled={selected.type === 'delete'}
               placeholder="Форм нэр"
            />

            <TextInput name="description" label="Тайлбар" control={control} rules={{ required: false }} placeholder="Тайлбар" disabled={selected.type === 'delete'} />

            <div className="row">
               {selected?.data?._id && (
                  <Controller
                     control={control}
                     name="notify_submitted_users"
                     render={({ field }) => {
                        return <Switch label="Е-Мэйл илгээх эсэх" checked={field.value} onChange={field.onChange} />
                     }}
                  />
               )}

               {watch('notify_submitted_users') ? (
                  <SelectInput
                     control={control}
                     name="notify_contact_field_key"
                     label="Форм-ын талбар"
                     onlyInp
                     rules={{
                        required: 'Талбар аа оруулна уу',
                     }}
                     options={selected?.data?._source?.fields ?? []}
                     selectValue="key"
                     selectLabel="label"
                  />
               ) : (
                  <div />
               )}
            </div>

            {watch('notify_submitted_users') && (
               <>
                  <TextInput
                     control={control}
                     name="notify_mail_subject"
                     label="Е-мэйлийн гарчиг (Subject)"
                     rules={{
                        required: 'Е-мэйлийн гарчиг аа оруулна уу',
                     }}
                     placeholder="Гарчиг..."
                  />

                  <Controller
                     control={control}
                     name="notify_mail_body"
                     render={({ field }) => {
                        return <RichText label="Е-мэйлийн загвар" value={field?.value} setChange={(_, value) => field.onChange(value)} />
                     }}
                  />
               </>
            )}

            <div className="button_par">
               <Button loading={isLoading} type="submit">
                  {actionTypes[selected.type]?.button_text}
               </Button>
            </div>
         </form>
      </Container>
   )
}

export default HandleForm

const Container = styled.div`
   padding-top: 20px;
   .button_par {
      padding-top: 20px;
      display: flex;
      justify-content: flex-end;
   }
   .row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: end;
      gap: 30px;
      margin-bottom: 30px;
   }
`
