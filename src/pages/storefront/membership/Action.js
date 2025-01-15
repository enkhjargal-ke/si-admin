import React, { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import DeleteContent from 'components/DeleteContent'
import { useQuery, useMutation } from '@tanstack/react-query'
import request from 'utils/request'
import { Button, TextInput, Dialog } from 'components/custom' // SelectInput // Popover
import { WrapperBox, CardTitle } from 'utils/elements/Styles'
import { qKey } from 'utils/config/queryKeys'
import styled from 'styled-components'
import MediaInp from 'pages/storefront/content/components/MediaInp'
import { GoTrash } from 'react-icons/go'
import messageAlert from 'utils/MessageAlert'
import SelectCustomer from './SelectCustomer'
import SelectPerk from './SelectPerk'
import RouteHeader from 'components/RouteHeader'

const initial = {
   name: '',
   description: '',
   level: 1,
   icon: '',
   members: [],
   perks: [],
}

export const useMembershipUsers = ({ membership_id, enabled }) => {
   return useQuery({
      enabled: enabled,
      queryKey: [qKey.membership, membership_id],
      queryFn: () => request({ mainUrl: window.urls.userservice, url: `${qKey.membership}/id/${membership_id}` }),
   })
}

const MembershipAction = (props) => {
   const navigate = useNavigate()
   const { typeid, storeid } = useParams()
   const isCreate = typeid === 'create'
   const [deleteAction, setDeleteAction] = useState(false)

   const {
      handleSubmit,
      control,
      formState: { isDirty },
      watch,
      reset,
   } = useForm({ defaultValues: initial })

   const {
      data: singleMembership,
      isFetchedAfterMount,
      isFetching,
      refetch,
      isRefetching,
   } = useMembershipUsers({ membership_id: typeid, enabled: !isCreate })

   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.userservice,
            url: `${qKey.membership}${singleMembership?.id ? `/${singleMembership?.id}` : ``}`,
            method: body?.method,
            body: body.data,
         }),
      onSuccess: (resdata, variables) => {
         messageAlert('Хүсэлт амжилттай')
         if (variables?.method === 'delete') {
            setDeleteAction(false)
            navigate(`/webspaces/${storeid}/customers/membership`)
         }

         if (variables.method === 'post') {
            navigate(`/webspaces/${storeid}/customers/membership/${resdata?.id}`)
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
      <StyledComponent>
         <RouteHeader
            // className="custom_header"
            height="80px"
            data={[
               { title: props?.headerAsset?.name, onClick: () => navigate(`/webspaces/${storeid}/customers`) },
               { title: 'Гишүүнчлэл жагсаалт', onClick: () => navigate(`/webspaces/${storeid}/customers/membership`) },
               {
                  title: watch('name'),
                  isActive: true,
               },
            ]}
            rightAction={
               !isCreate && (
                  <Button icon={<GoTrash />} fullradius danger onClick={() => setDeleteAction(true)} type="button">
                     Устгах
                  </Button>
               )
            }
         />
         <Dialog open={deleteAction} onCancel={() => setDeleteAction(false)}>
            <DeleteContent
               isLoading={isLoading}
               modal={() => setDeleteAction(false)}
               handle={() => {
                  mutate({ data: singleMembership, method: 'delete' })
               }}
            />
         </Dialog>

         <StyledForm onSubmit={handleSubmit(submitHandle)}>
            <WrapperBox padding="0px" margin="0 0 25px 0">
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
         </StyledForm>

         {!isCreate && <SelectPerk typeid={typeid} />}

         {!isCreate && (
            <WrapperBox padding="20px 25px 0px 25px" margin="25px 0 0 0">
               <SelectCustomer title="хэрэглэгчид" refetch={refetch} typeid={typeid} control={control} name="members" isRow />
            </WrapperBox>
         )}
      </StyledComponent>
   )
}

export default MembershipAction

const StyledComponent = styled.div`
   padding-bottom: 50px;
   .title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
   }
`

const StyledForm = styled.form`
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
