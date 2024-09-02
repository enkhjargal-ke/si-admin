import React, { useEffect, useState } from 'react'
import { TextInput, Button, Dialog, Skeleton } from 'components/custom'
import { useForm, Controller } from 'react-hook-form'
import { useMutation, useQuery } from '@tanstack/react-query'
import { slugify, SlugOnContent, onlySlug } from 'utils/Slugify'
import request from 'utils/request'
import styled from 'styled-components'
import MediaInp from 'pages/storefront/content/components/MediaInp'
import { CiTrash } from 'react-icons/ci'
import { MdCheck } from 'react-icons/md'
import { qKey } from 'utils/config/queryKeys'
import DeleteContent from 'components/DeleteContent'
import SetErrorToInput from 'utils/setErroToInput'
const initial = { name: '', slug: '', image: '' }

function Action({ setSelect, select, refetch }) {
   const isUpdate = select?.type !== 'add'
   const [confirm, setConfirm] = useState(false)
   const {
      handleSubmit,
      control,
      reset,
      watch,
      setError,
      setValue,
      formState: { isDirty },
   } = useForm({ defaultValues: initial })

   useEffect(() => {
      if (!isUpdate) {
         reset(initial)
      }
   }, [select?.type])

   const category = watch()

   const { isLoading: fetchLoad } = useQuery({
      enabled: Boolean(select?.data?.id),
      queryKey: [`${qKey.trip}-category/${select?.data?.id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.trip}-category/${select?.data?.id}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id })
      },
   })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: isUpdate ? body.method ?? 'put' : 'post',
            url: `${qKey.trip}-category${isUpdate ? `/${select.data.id}` : ``}`,
            body: body,
            successAlert: true,
         }),
      onError: (err) => SetErrorToInput(err, setError),
      onSuccess: () => {
         refetch()
         setConfirm(false)
         setSelect({ isOpen: false })
      },
   })

   return (
      <StyledCategory
         // onSubmit={handleSubmit((data) => mutate(data))}
         onSubmit={(e) => {
            e.stopPropagation()
            handleSubmit((data) => mutate(data))(e)
         }}
      >
         {' '}
         <div className="button_header">
            {select?.data?.id ? (
               <Button onClick={() => setConfirm(true)} icon={<CiTrash />} danger>
                  Устгах
               </Button>
            ) : (
               <div />
            )}
            <Button icon={<MdCheck />} disabled={!isDirty} loading={isLoading} type="submit">
               Хадгалах
            </Button>
         </div>
         {isUpdate && fetchLoad ? (
            <div className="loading">
               <Skeleton width="100%" height="40px" />
               <Skeleton width="100%" height="220px" />
            </div>
         ) : (
            <>
               <div className="row">
                  <TextInput
                     label="Ангилалын нэр"
                     onlyInp
                     name="name"
                     control={control}
                     onChange={(value) => {
                        setValue('slug', slugify(value))
                     }}
                     rules={{ required: 'Ангилалын нэр ээ оруулна уу' }}
                     placeholder="Ангилалын нэр..."
                  />
                  <TextInput
                     control={control}
                     name="slug"
                     onlyInp
                     rules={{ required: 'Slug - оруулна уу', ...onlySlug }}
                     label="Холбоос (slug):"
                     placeholder="Slug"
                     tooltipStyle="max-width:100%; padding:5px;"
                     tooltip={<SlugOnContent route="category" slug={category?.slug} />}
                  />
               </div>

               <Controller
                  name="image"
                  control={control}
                  rules={{ required: false }}
                  render={({ field }) => {
                     return <MediaInp label="Ковер зураг" width={'100%'} value={{ url: field.value }} onChange={(_, data) => field.onChange(data?.url ?? '')} />
                  }}
               />
            </>
         )}
         <Dialog depth={1} open={confirm} onCancel={() => setConfirm(false)}>
            <DeleteContent
               isLoading={isLoading}
               handle={() =>
                  mutate(
                     { method: 'delete' },
                     {
                        onSuccess: () => (setSelect({ isOpen: false }), refetch()),
                     }
                  )
               }
            />
         </Dialog>
      </StyledCategory>
   )
}

export default Action
const StyledCategory = styled.form`
   padding: 20px 30px;
   .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 25px;
      gap: 8px;
      .self {
         display: flex;
         align-items: center;
         gap: 8px;
         font-size: ${(props) => props.theme.fs2};
         color: ${(props) => props.theme.lightTextColor};
         font-weight: ${(props) => props.theme.fontSemiBold};
         svg {
            font-size: 20px;
         }
      }
   }
   .loading {
      display: flex;
      flex-direction: column;
      gap: 25px;
   }
   .row {
      display: grid;
      align-items: center;
      grid-template-columns: 1fr auto;
      gap: 25px;
      margin-bottom: 25px;
   }
   .button_header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0px 0px 30px 0px;
      background-color: ${(props) => props.theme.boxBackground};
      // border-bottom:1px solid ${(props) => props.theme.sectionBorderColor};
   }
`
