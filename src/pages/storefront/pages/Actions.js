import { useMutation } from '@tanstack/react-query'
import request, { afterSuccess, getDefaultLang } from 'utils/request'
import React, { useEffect } from 'react'
import DeleteContent from 'components/DeleteContent'
import { useForm } from 'react-hook-form'
import SetErrorToInput from 'utils/setErroToInput'
import styled from 'styled-components'
import { Button, TextInput, SelectInput } from 'components/custom'
import { BiDuplicate } from 'react-icons/bi'
import { actionTypes } from 'utils/config/enums'
import { qKey } from 'utils/config/queryKeys'
import MediaInp from 'pages/storefront/content/components/MediaInp'

const type = {
   ...actionTypes,
   copy: {
      button_text: 'Хуулах',
      method: 'post',
      icon: <BiDuplicate />,
   },
}

const initial = {
   name: '',
   slug: '',
   seoTitle: '',
   seoDescription: '',
   seoMedia: {},
   layout: [],
   // pageConfig: { layout: ['sticky'] }
}
const configAsset = [
   // layout: ['sticky'],
   { key: 'sticky' },
]

const PageActions = ({ handle, selected }) => {
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            headerBody: { lang: getDefaultLang() },
            url: `page${selected.type === 'copy' ? `` : selected.data.id ? `/${selected.data.id}` : ``}`,
            method: type[selected.type]?.method,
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

   const { handleSubmit, control, watch, setError, reset, setValue } = useForm({ defaultValues: initial })

   const info = watch()

   useEffect(() => {
      // daraa ene seo g zas media ntr tei ni`
      const setReset = { ...selected.data, seoMedia: { url: selected.data.seoMedia } }
      if (selected.type === 'copy') {
         reset({ ...setReset, name: selected.data.name + '-copy', slug: selected.data.slug + '-copy' })
      } else {
         reset(setReset)
      }
   }, [])

   const submitHandle = (data) => {
      let body = { ...data, seoMedia: data.seoMedia?.url, pageConfig: { layout: data.layout ?? [] } }
      if (selected.type === 'copy') {
         body = { ...selected.data, ...body }
      }
      mutate(body)
   }

   if (selected.type === 'delete') {
      return <DeleteContent isLoading={isLoading} modal={handle} handle={() => submitHandle(selected.data)} />
   }

   const onChange = (name, value) => {
      // if(name === "media") return  setValue(name, data);
      setValue(name, value)

      if (name === 'name' && selected.type === 'add') {
         setValue('slug', `/${value}`)
         setValue('seoTitle', value)
      }
   }

   return (
      <>
         {selected.type === 'copy' && (
            <CopyStyle>
               <BiDuplicate /> {selected.data.name}
            </CopyStyle>
         )}

         <SettingComp>
            <form id="form-id" onSubmit={handleSubmit(submitHandle)} className="handle_body">
               <TextInput
                  label="Хуудасны нэр"
                  name="name"
                  control={control}
                  rules={{ required: 'Хуудасны нэр ээ оруулна уу' }}
                  // onChange={(e) => onChange({ ...e, name: 'name' })}
                  onChange={(value) => onChange('name', value)}
                  placeholder="Хуудасны нэр"
               />
               <TextInput label="Холбоос (URL)" name="slug" control={control} rules={{ required: 'Холбоос аа оруулна уу' }} placeholder="Жнь: /pages" />
               <SelectInput
                  name="layout"
                  // rules={{ required: 'Хэрэглэгчийн эрх сонгонуу' }}
                  control={control}
                  label="Нэмэлт тохиргоо"
                  isMulti
                  placeholder="Нэмэлт тохиргоо"
                  options={configAsset}
                  selectValue="key"
                  selectLabel="key"
               />
            </form>
            <div className="seo_sector">
               <div className="title_par">Google - SEO</div>
               <div className="row">
                  <TextInput
                     // label="Хуудасны нэр"
                     name="seoTitle"
                     control={control}
                     rules={{ required: false }}
                     placeholder="Гарчиг"
                  />
                  <TextInput
                     // label="Холбоос (URL)"
                     name="seoDescription"
                     control={control}
                     rules={{ required: false }}
                     placeholder="Тайлбар"
                  />
               </div>
               <div className="image_sector">
                  <MediaInp register={{ name: 'seoMedia' }} width={'100%'} value={info.seoMedia} onChange={(name, data) => setValue(name, data)} />
               </div>
            </div>
            <div className="button_par">
               <Button form="form-id" loading={isLoading} type="submit" icon={type[selected.type]?.icon}>
                  {type[selected.type]?.button_text}
               </Button>
            </div>
         </SettingComp>
      </>
   )
}

export default PageActions

const CopyStyle = styled.div`
   display: flex;
   align-items: center;
   justify-content: flex-end;
   gap: 10px;
   background-color: ${(props) => props.theme.lightMainColor};
   color: ${(props) => props.theme.mainColor};
   padding: 10px 10px;
   border-radius: 5px;
   width: fit-content;
   font-size: 11px;
   font-weight: ${(props) => props.theme.fontBold};
   svg {
      font-size: 16px;
   }
`

const SettingComp = styled.div`
   padding-top: 10px;
   user-select: none;
   .seo_sector {
      position: relative;
      border: 1px solid ${(props) => props.theme.sectionBorderColor};
      padding: 30px;
      margin-bottom: 12px;
      .title_par {
         position: absolute;
         top: -14px;
         left: 18px;
         background-color: ${(props) => props.theme.lightMainColor};
         padding: 2px 12px;
         border-radius: 10px;
         font-size: 12px;
         font-weight: ${(props) => props.theme.fontSemiBold};
      }
      .row {
         display: flex;
         gap: 15px;
      }
   }
   .handle_body {
      padding-bottom: 12px;
      .inputs_parent {
         width: 50%;
         .picker {
            display: flex;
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
