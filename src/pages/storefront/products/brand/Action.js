import React, { useEffect } from 'react'
import { slugify, SlugOnContent, onlySlug } from 'utils/Slugify'
import { useForm } from 'react-hook-form'
import request from 'utils/request'
import { useMutation } from '@tanstack/react-query'
import { TextInput, Button, TagActive } from 'components/custom'
import { actionTypes } from 'utils/config/enums'
import styled from 'styled-components'
import ImagesAction from '../container/ImagesAction'
import DeleteContent from 'components/DeleteContent'
import SetErrorToInput from 'utils/setErroToInput'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'

const initial = { name: '', slug: '', image: '', images: [], icon: '' }

const Action = ({ selected, handle, refetch }) => {
   const { handleSubmit, control, watch, setValue, reset, clearErrors, setError } = useForm({ mode: 'onChange', defaultValues: initial })
   const brand = watch()

   useEffect(() => {
      if (selected.type !== 'add') {
         reset(selected.data)
      }
   }, [selected.isOpen])

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            url: `brand${selected.data?.id ? `/${selected.data?.id}` : ``}`,
            method: actionTypes[selected.type]?.method,
            successAlert: true,
            body: body,
         }),
      onError: (err) => SetErrorToInput(err, setError),
      onSuccess: () => {
         refetch?.()
         handle(false, handle.type)
      },
   })

   if (selected.type === 'delete') {
      return <DeleteContent protectedKey={permissionKey.ecom_brand_delete} isLoading={isLoading} modal={handle} handle={() => mutate(selected.data)} />
   }

   return (
      <PermissionWrapper size="lg" accessKey={permissionKey.ecom_brand_update}>
         <StyledAction
            // onSubmit={handleSubmit(onSubmit)}
            onSubmit={(e) => {
               e.stopPropagation()
               handleSubmit((data) => mutate(data))(e)
            }}
         >
            <TextInput
               rules={{ required: 'Брэндийн нэр ээ оруулна уу' }}
               name="name"
               control={control}
               onChange={(value) => {
                  setValue('slug', slugify(value))
                  clearErrors('slug')
                  // if (selected.type !== 'add') {
                  //    setValue('slug', slugify(value))
                  //    clearErrors("slug")
                  // }
               }}
               placeholder="Брэндийн нэр"
               label="Брэндийн нэр"
            />

            <TextInput
               control={control}
               name="slug"
               // disabled={selected.type !== 'add'}
               rules={{ required: 'Slug - оруулна уу', ...onlySlug }}
               label="Холбоос (slug):"
               placeholder="Slug"
               tooltipStyle="max-width:100%; padding:5px;"
               tooltip={<SlugOnContent route="brands" slug={brand.slug} />}
            />

            <div className="slugify">
               <span className="text_value">
                  Холбоос (slug): <TagActive className="custom">{brand.slug}</TagActive>
               </span>
            </div>

            <ImagesAction state={brand} setValue={setValue} onChange={setValue} />
            <div className="button_par">
               <Button loading={isLoading} type="submit" icon={actionTypes[selected.type]?.icon}>
                  {actionTypes[selected.type]?.button_text}
               </Button>
            </div>
         </StyledAction>
      </PermissionWrapper>
   )
}

export default Action

const StyledAction = styled.form`
   padding: 25px 30px;
   .slugify {
      padding-bottom: 55px;
      color: ${(props) => props.theme.lightTextColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
      .text_value {
         display: flex;
         align-items: center;
         gap: 10px;
         font-size: ${(props) => props.theme.fs2};
         .custom {
            font-size: ${(props) => props.theme.fs};
         }
      }
   }
   .button_par {
      display: flex;
      justify-content: flex-end;
      gap: 15px;
      padding-top: 30px;
      button {
         display: flex;
         align-items: center;
         svg {
            font-size: 17px;
         }
      }
   }
`
