import React, { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import Header from 'components/layouts/Header'
import DeleteContent from 'components/DeleteContent'
import { useQuery, useMutation } from '@tanstack/react-query'
import request from 'utils/request'
import { Button, TextInput, Dialog } from 'components/custom' // SelectInput // Popover
import { WrapperBox, CardTitle } from 'utils/elements/Styles'
import { qKey } from 'utils/config/queryKeys'
import styled from 'styled-components'
import MediaInp from 'pages/storefront/content/components/MediaInp'
import messageAlert from 'utils/MessageAlert'
import SelectProduct from '../products/component/SelectProduct'

const initial = {
   name: '',
   description: '',
   level: 1,
   icon: '',
   members:[]
}

// {
//   "name": "string",
//   "description": "string",
//   "level": 1,
//   "icon": "string"
// }

const MembershipAction = (props) => {
   const navigate = useNavigate()
   const { typeid, storeid } = useParams()
   const isCreate = typeid === 'create'
   const [deleteAction, setDeleteAction] = useState(false)
   const {
      handleSubmit,
      control,
      formState: { isDirty },
      reset,
   } = useForm({ defaultValues: initial })

   const {
      data: singleMembership,
      isFetchedAfterMount,
      isFetching,
      refetch,
      isRefetching
   } = useQuery({
      enabled: !isCreate,
      queryKey: [qKey.membership, typeid],
      queryFn: () => request({ mainUrl: window.urls.userservice, url: `${qKey.membership}/id/${typeid}` }),
   })

   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.userservice,
            url: `${qKey.membership}${singleMembership?.id ? `/${singleMembership?.id}` : ``}`,
            // method: actionTypes?.[selected?.type]?.method,
            method: body?.method,
            body: body.data,
         }),
      onSuccess: (resdata, variables) => {
         messageAlert('Хүсэлт амжилттай')
         if (variables?.method === 'delete') {
            setDeleteAction(false)
            navigate(`/webspaces/${storeid}/mainsetting/membership`)
         }

         if (variables.method === 'post') {
            navigate(`/webspaces/${storeid}/mainsetting/membership/${resdata?.id}`)
         }

         if (variables.method === 'put') refetch()
      },
   })

   useEffect(() => {
      if (isFetchedAfterMount && !isCreate) {
         reset(singleMembership)
      }
   }, [isFetchedAfterMount, typeid, isFetching, isRefetching])

   const submitHandle = (data) => {
      mutate({ data: data, method: isCreate ? `post` : `put` })
   }

   return (
      <>
         <Header
            headAction={
               !isCreate && (
                  <Button danger onClick={() => setDeleteAction(true)} type="button">
                     Устгах
                  </Button>
               )
            }
            headerAsset={props?.headerAsset}
            title="Гишүүнчлэл"
         />

         <Dialog open={deleteAction} onCancel={() => setDeleteAction(false)}>
            <DeleteContent
               isLoading={isLoading}
               handle={() => {
                  mutate({ data: singleMembership, method: 'delete' })
                  // navigate(-1)
               }}
            />
         </Dialog>

         <StyledForm onSubmit={handleSubmit(submitHandle)}>
            <WrapperBox padding="0px">
               <CardTitle className="title">
                  <span>Гишүүнчлэлийн мэдээлэл</span>
                  <Button loading={isLoading} fullradius disabled={!isDirty} type="submit">
                     Хадгалах
                  </Button>
               </CardTitle>
               <div className="wrapper">
                  <div className="inputs">
                     <div className="row">
                        <TextInput label="Гишүүнчлэлийн нэр" name="name" control={control} rules={{ required: 'Нэр ээ оруулна уу' }} placeholder="Нэр..." />
                        <TextInput
                           type="number"
                           label="Зэрэг"
                           name="level"
                           rules={{
                              required: true,
                              validate: (value) => {
                                 if (value < 1) return 'Хамгийн багадаа 0-байх ёстой'
                              },
                           }}
                           control={control}
                           placeholder="1..."
                        />
                     </div>
                     <TextInput onlyInp type="textarea" label="Тайлбар" name="description" control={control} placeholder="Тайлбар..." />
                  </div>
                  <Controller
                     control={control}
                     rules={{ required: false }}
                     name="icon"
                     render={({ field }) => {
                        return <MediaInp width="100%" onChange={(_, value) => field.onChange(value?.url ?? '')} value={{ url: field.value }} aspectRatio="1 / 1" />
                     }}
                  />
               </div>
            </WrapperBox>

            <SelectProduct control={control} name="members" isRow />
         </StyledForm>
      </>
   )
}

export default MembershipAction

const StyledForm = styled.form`
   .title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
   }
   .wrapper {
      display: grid;
      grid-template-columns: 1fr 20%;
      gap: 50px;
      padding: 25px;
      .inputs {
         .row {
            display: grid;
            grid-template-columns: 1fr 30%;
            gap: 20px;
         }
      }
   }
`
