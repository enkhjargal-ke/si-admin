import React, { useEffect } from 'react'
import styled from 'styled-components'
import { Controller, useForm } from 'react-hook-form'
import { Button, Switch, TextInput, SelectInput, TooltipWithTrigger } from 'components/custom'
import { useMutation, useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import { PiCopySimpleLight } from 'react-icons/pi'
import request, { useReFetch } from 'utils/request'
import { useNavigate } from 'react-router-dom'
import messageAlert from 'utils/MessageAlert'
import DeleteContent from 'components/DeleteContent'
import { actionTypes } from 'utils/config/enums'
import { formBody } from 'pages/storefront/form'
import RichText from '../components/RichText'
import { StyledTagString } from '../../notification/template/index'

// "notify_form_users": true,
// "notify_form_id": "string",
// "notify_form_field_key": "string",
// "notify_mail_subject": "string",
// "template": "string"

const initial = { name: '', notify_form_users: false, notify_form_id: '', notify_form_field_key: '', notify_mail_subject: '', template: '' }

export const atype = {
   add: {
      url: 'createCt',
   },
   edit: {
      url: 'updateCt',
   },
   delete: {
      url: 'deleteCt',
   },
}

const CTAction = ({ selected, setSelected }) => {
   const navigate = useNavigate()

   const { handleSubmit, control, reset, watch } = useForm({
      defaultValues: initial,
      mode: 'all',
   })

   const {
      data: formTypes,
      isLoading: loadingForm,
      isFetchedAfterMount,
   } = useQuery({
      queryKey: [qKey.ft],
      queryFn: () => request(formBody),
   })

   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/collection/ct/${atype[selected.type]?.url}`,
            method: actionTypes[selected.type].method,
            body: { ...body, _id: selected?.data?._id },
         }),
      onSuccess: (resdata) => {
         useReFetch(qKey.ct)
         setSelected({ isOpen: false })
         if (selected.type === 'add') {
            navigate(`collectiondata/${resdata._id}`)
            return
         }
      },
   })

   useEffect(() => {
      if (selected.type === 'edit') {
         if (selected?.data?._source?.notify_form_users) {
            let tempStr = selected?.data?._source?.template
            formTypes
               ?.find((item) => item._id === selected?.data?._source?.notify_form_id)
               ?._source?.fields?.forEach((item) => {
                  if (selected?.data?._source?.template.includes(item.key)) {
                     tempStr = tempStr?.replaceAll(item.key, item.label)
                  }
               })

            reset({ ...selected?.data?._source, template: tempStr })
            return
         }

         reset({ ...selected?.data?._source })
      }
   }, [isFetchedAfterMount])

   const subhandle = (inputdata) => {
      if (selected.type === 'add') {
         mutate({ ...inputdata, fields: [] })
         return
      }

      if (inputdata?.notify_form_users) {
         let tempStr = inputdata?.template
         formTypes
            ?.find((item) => item._id === inputdata?.notify_form_id)
            ?._source?.fields?.forEach((item) => {
               if (inputdata?.template.includes(`{{${item.label}}}`)) {
                  tempStr = tempStr?.replaceAll(item.label, item.key)
               }
            })

         mutate({ ...inputdata, template: tempStr })
         return
      }

      mutate({ ...inputdata })
   }

   function copy(text) {
      navigator.clipboard.writeText(text)
      messageAlert('Амжилттай хуулагдлаа')
   }

   if (selected.type === 'delete') return <DeleteContent handle={() => subhandle({})} modal={(e) => setSelected({ isOpen: e })} isLoading={isLoading} />

   return (
      <Container>
         <form onSubmit={handleSubmit(subhandle)}>
            <div className={`row ${selected?.data?._id ? `` : `row_v2`}`}>
               <TextInput
                  name="name"
                  label="Контентийн нэр"
                  control={control}
                  onlyInp
                  rules={{
                     required: 'Контентийн нэр ээ оруулна уу',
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
                  placeholder="Контентийн нэр"
               />
               {selected?.data?._id && (
                  <Controller
                     control={control}
                     name="notify_form_users"
                     render={({ field }) => {
                        return <Switch label="Е-Мэйл илгээх эсэх" checked={field.value} onChange={field.onChange} />
                     }}
                  />
               )}
            </div>

            {watch('notify_form_users') && (
               <>
                  <div className="row">
                     <SelectInput
                        control={control}
                        name="notify_form_id"
                        label="Форм"
                        onlyInp
                        rules={{
                           required: 'Форм оо сонгоно уу',
                        }}
                        isLoading={loadingForm}
                        options={formTypes?.map((item) => ({ ...item?._source, id: item?._id }))}
                        selectValue="id"
                        selectLabel="title"
                     />

                     <SelectInput
                        control={control}
                        name="notify_form_field_key"
                        label="Форм-ын талбар"
                        onlyInp
                        rules={{
                           required: 'Талбар аа оруулна уу',
                        }}
                        isLoading={loadingForm}
                        options={watch('notify_form_id') ? formTypes?.find((item) => item._id === watch('notify_form_id'))?._source?.fields : []}
                        selectValue="key"
                        selectLabel="label"
                     />
                  </div>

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
                     name="template"
                     render={({ field }) => {
                        return <RichText label="Е-мэйлийн загвар" value={field?.value} setChange={(_, value) => field.onChange(value)} />
                     }}
                  />

                  <StyledTagString>
                     <div className="title">
                        Утга дамжуулах жишээ{' '}
                        <TooltipWithTrigger
                           width="300px"
                           content="Загварын агуулга оруулахдаа. Жнь: {{Санал хүсэлт}} гэсэн утга оруулахад энэ утагыг форм-дээр орсон мэдээлэлээс автомат аар авж хэрэглэгчид харуулна"
                        />
                     </div>
                     {watch('notify_form_id') ? (
                        <div className="notify_v2">
                           {formTypes
                              ?.find((item) => item._id === watch('notify_form_id'))
                              ?._source?.fields?.map((item, index) => {
                                 return (
                                    <div key={index} className="tag_items">
                                       <div onClick={() => copy(`{{${item.label}}}`)} className="tag_syntax">
                                          {`{{ ${item.label} }}`}
                                          <div className="svg_btn">
                                             <PiCopySimpleLight />
                                          </div>{' '}
                                       </div>
                                    </div>
                                 )
                              })}
                        </div>
                     ) : (
                        []
                     )}
                  </StyledTagString>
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

export default CTAction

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
   .row_v2 {
      grid-template-columns: 1fr;
   }
`
