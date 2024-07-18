import { useMutation, useQuery } from '@tanstack/react-query'
import { Button, Dialog, SelectInput, TextInput } from 'components/custom'
import Sticky from 'components/custom/utils/Sticky'
import DeleteContent from 'components/DeleteContent'
import Header from 'components/layouts/Header'
import RouteHeader from 'components/RouteHeader'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { CiTrash } from 'react-icons/ci'
import { GoArrowLeft } from 'react-icons/go'
import { TfiCheck } from 'react-icons/tfi'
import { useNavigate, useParams } from 'react-router-dom'
import styled from 'styled-components'
import { CommaToPrice } from 'utils/CellRenders'
import { qKey } from 'utils/config/queryKeys'
import { WrapperBox } from 'utils/elements/Styles'
import request, { useReFetch } from 'utils/request'
import ImagesAction from '../../products/container/ImagesAction'
const chargeTypeOprions = [
   { value: 'per_stay', label: 'per_stay' },
   { value: 'per_night', label: 'per_night' },
]
const initial = {
   name: '',
   description: '',
   image: '',
   images: [''],
   chargeType: 'per_stay',
   price: 0,
   unit: '',
   roomTypeIds: [],
}

const Action = () => {
   const navigate = useNavigate()
   const { serviceId, storeid } = useParams()
   const [confirm, setConfirm] = useState(false)
   const { handleSubmit, control, reset, setValue, watch } = useForm({ defaultValues: initial })
   const isNew = serviceId === 'new'
   const service = watch()

   const { isFetching } = useQuery({
      enabled: !isNew,
      queryKey: [qKey.reservationService, serviceId],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationService}/${serviceId}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id })
      },
      onError: () => navigate(`/webspaces/${storeid}/reservation/service`),
   })

   const { data: roomTypes = [], isLoading: isLoadingRoomTypes } = useQuery({
      queryKey: [`${qKey.reservationRoomType}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationRoomType}?page=1&size=1000`,
            method: 'get',
         }),
   })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: body.method,
            url: `${qKey.reservationService}${!isNew ? `/${serviceId}` : ``}`,
            body: body.data ?? {},
         }),
      onSuccess: () => {
         useReFetch(qKey.reservationService)
         navigate(`/webspaces/${storeid}/reservation/service`)
      },
   })
   const onSubmit = (data) => {
      mutate({ data: { ...data, price: CommaToPrice(data.price) }, method: isNew ? `post` : `put` })
   }

   return (
      <StyledService onSubmit={handleSubmit(onSubmit)}>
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
                        { title: 'Үйлчилгээ', onClick: () => navigate(`/webspaces/${storeid}/reservation/service`) },
                        {
                           title: isNew ? 'Үйлчилгээ үүсгэх' : service?.name ?? '...',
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
                     <Button icon={<GoArrowLeft />} onClick={() => navigate(`/webspaces/${storeid}/reservation/service`)} variant="secondary">
                        Болих
                     </Button>
                  </>
               }
            />
         </Sticky>
         <Container>
            <WrapperBox padding="0" className="wrapbox">
               <div className="wrapper">
                  <TextInput name="name" control={control} rules={{ required: 'Нэр оруулна уу' }} label="Нэр" placeholder="Нэр..." />
                  <div className="half_row">
                     <ImagesAction state={service} setValue={setValue} onChange={setValue} />
                     <TextInput type="textarea" name="description" label="Тайлбар" placeholder="Тайлбар" rules={{ required: true }} control={control} />
                  </div>
                  <div className="half_row">
                     <SelectInput label="Захиалгын төрөл" control={control} name="chargeType" rules={{ required: true }} isClearable={false} options={chargeTypeOprions} />
                     <SelectInput
                        isLoading={isLoadingRoomTypes}
                        label="Өрөөний төрлүүд"
                        control={control}
                        name="roomTypeIds"
                        isClearable={false}
                        isMulti
                        options={roomTypes?.map((item) => ({ value: item._id, label: item?._source?.name })) ?? []}
                     />
                  </div>
                  <div className="half_row">
                     <TextInput isNumeric name="price" label="Үнэ" placeholder="Үнэ" rules={{ required: true }} control={control} />
                     <TextInput name="unit" label="Нэгж" placeholder="Нэгж" control={control} />
                  </div>
               </div>
            </WrapperBox>
         </Container>

         <Dialog open={confirm.isOpen} onCancel={(e) => setConfirm((prev) => ({ ...prev, isOpen: e }))}>
            <DeleteContent
               //    protectedKey={permissionKey.ecom_product_delete}
               handle={() => mutate({ id: confirm.id })}
               modal={(e) => setConfirm({ id: '', isOpen: e })}
               isLoading={isLoading}
               useMutation
            />
         </Dialog>
      </StyledService>
   )
}

export default Action
const StyledService = styled.form`
   margin-bottom: 80px;
   .wrapbox {
      .wrapper {
         padding: 25px;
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
