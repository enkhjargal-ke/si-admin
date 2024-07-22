import { useMutation, useQuery } from '@tanstack/react-query'
import { Button, Dialog, Switch, TextInput } from 'components/custom'
import Sticky from 'components/custom/utils/Sticky'
import DeleteContent from 'components/DeleteContent'
import Header from 'components/layouts/Header'
import RouteHeader from 'components/RouteHeader'
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { CiTrash } from 'react-icons/ci'
import { GoArrowLeft } from 'react-icons/go'
import { TfiCheck } from 'react-icons/tfi'
import { useNavigate, useParams } from 'react-router-dom'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import { WrapperBox } from 'utils/elements/Styles'
import request, { useReFetch } from 'utils/request'
import ImagesAction from '../../products/container/ImagesAction'

const initial = {
   name: '',
   image: '',
   images: [],
   description: '',
   isPublished: false,
   location: {
      city: '',
      district: '',
   },
   contactInfo: {
      email: '',
      phoneNumber: '',
   },
}

const Action = () => {
   const navigate = useNavigate()
   const { propertyId, storeid } = useParams()
   const [confirm, setConfirm] = useState(false)
   const { handleSubmit, control, reset, setValue, watch } = useForm({ defaultValues: initial })
   const isNew = propertyId === 'new'
   const property = watch()

   const { isFetching } = useQuery({
      enabled: !isNew,
      queryKey: [qKey.reservationProperty, propertyId],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationProperty}/${propertyId}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id })
      },
      onError: () => navigate(`/webspaces/${storeid}/reservation`),
   })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: body.method,
            url: `${qKey.reservationProperty}${!isNew ? `/${propertyId}` : ``}`,
            body: body.data ?? {},
         }),
      onSuccess: () => {
         useReFetch(qKey.reservationProperty)
         navigate(`/webspaces/${storeid}/reservation`)
      },
   })
   const onSubmit = (data) => {
      mutate({ data, method: isNew ? `post` : `put` })
   }
   return (
      <StyledProperty onSubmit={handleSubmit(onSubmit)}>
         <Sticky stuckClasses="inscroll_header">
            <Header
               initialLoad={isFetching}
               isLoading={isLoading}
               className="header_v2"
               htmlType="submit"
               Icon={isNew ? null : TfiCheck}
               title={
                  <RouteHeader
                     height="auto"
                     data={[
                        { title: 'Үл хөдлөх', onClick: () => navigate(`/webspaces/${storeid}/reservation`) },
                        {
                           title: isNew ? 'Үл хөдлөх үүсгэх' : property?.name ?? '...',
                           isActive: true,
                        },
                     ]}
                  />
               }
               btntext="Хадгалах"
               headAction={
                  <>
                     {!isNew ? (
                        <Button onClick={() => setConfirm(true)} icon={<CiTrash />} danger>
                           Устгах
                        </Button>
                     ) : (
                        <div />
                     )}
                     <Button icon={<GoArrowLeft />} onClick={() => navigate(`/webspaces/${storeid}/reservation`)} variant="secondary">
                        Болих
                     </Button>
                  </>
               }
            />
         </Sticky>
         <Container>
            <WrapperBox padding="0" className="wrapbox">
               <CardTitle>Ерөнхий мэдээлэл</CardTitle>
               <div className="wrapper half_row">
                  <div className="">
                     <TextInput name="name" control={control} rules={{ required: 'Нэр оруулна уу' }} label="Нэр" placeholder="Нэр..." />
                     <TextInput type="textarea" name="description" label="Тайлбар" placeholder="Тайлбар" rules={{ required: true }} control={control} />
                     {!isNew && (
                        <Controller
                           name="isPublished"
                           control={control}
                           render={({ field }) => {
                              return <Switch checked={field.value} onChange={(e) => field.onChange(e)} label="Нээлттэй эсэх" />
                           }}
                        />
                     )}
                  </div>
                  <div className="">
                     <ImagesAction state={property} setValue={setValue} onChange={setValue} />
                  </div>
               </div>
            </WrapperBox>
            <WrapperBox padding="0" className="wrapbox">
               <CardTitle>Байршил</CardTitle>
               <div className="wrapper">
                  {/* <SelectInput label="Улс" control={control} name="country" isClearable={false} options={[]} rules={{ required: true }} /> */}
                  {/* <SelectInput label="Улс" control={control} name="location.city" isClearable={false} options={[]} rules={{ required: true }} /> */}
                  <div className="half_row">
                     <TextInput name="location.city" label="Хот / Аймаг" control={control} placeholder="Хот / Аймаг" rules={{ required: true }} />
                     <TextInput name="location.district" label="Сум / Дүүрэг" control={control} placeholder="Сум / Дүүрэг..." rules={{ required: true }} />
                  </div>
                  {/* <div className="three_row">
                     <SelectInput label="Хот / Аймаг" control={control} name="city" isClearable={false} options={[]} rules={{ required: true }} />
                     <SelectInput label="Сум / Дүүрэг" control={control} name="oblast" isClearable={false} options={[]} rules={{ required: true }} />
                     <TextInput name="zipcode" control={control} label="Zip / Postal code" placeholder="Zip / Postal code..." />
                  </div> */}
                  {/* <div className="three_row">
                     <TextInput name="horoo" control={control} label="Хороо" placeholder="Хороо..." />
                     <TextInput name="apartment" control={control} label="Байр" placeholder="Байр..." />
                     <TextInput name="orts" control={control} label="Орц" placeholder="Орц..." />
                  </div>
                  <div className="half_row">
                     <TextInput name="location_name" label="Байршлын нэр" placeholder="Байршлын нэр" rules={{ required: true }} control={control} />
                     <TextInput name="location_description" label="Нэмэлт тайлбар" placeholder="Нэмэлт тайлбар" control={control} />
                  </div> */}
               </div>
            </WrapperBox>
            <WrapperBox padding="0" className="wrapbox">
               <CardTitle>Холбоо барих</CardTitle>
               <div className="wrapper">
                  <div className="three_row">
                     <TextInput name="contactInfo.email" control={control} label="Имэйл" placeholder="Имэйл..." rules={{ required: true }} />
                     <TextInput name="contactInfo.phoneNumber" control={control} label="Утас" placeholder="Утас..." rules={{ required: true }} />
                  </div>
               </div>
            </WrapperBox>
         </Container>

         <Dialog open={confirm} onCancel={() => setConfirm(false)}>
            <DeleteContent isLoading={isLoading} modal={setConfirm} handle={() => mutate({ method: 'delete' })} />
         </Dialog>
      </StyledProperty>
   )
}

export default Action
const StyledProperty = styled.form`
   margin-bottom: 80px;
   .wrapbox {
      .wrapper {
         padding: 25px;
      }
      .half_row {
         display: grid;
         grid-template-columns: 1fr 1fr;
         grid-gap: 40px;
      }
      .three_row {
         display: grid;
         grid-template-columns: 1fr 1fr 1fr;
         grid-gap: 40px;
      }
   }
`
const Container = styled.div`
   width: 100%;
   display: flex;
   flex-direction: column;
   gap: ${(props) => props.theme.cardsGap}px;
`
export const CardTitle = styled.div`
   padding: 15px 25px;
   display: flex;
   align-items: center;
   gap: 10px;
   font-size: ${(props) => props.theme.fs2};
   font-weight: ${(props) => props.theme.fontSemiBold};
   border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
`
