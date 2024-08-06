import { useMutation, useQuery } from '@tanstack/react-query'
import { Button, Switch, TextInput } from 'components/custom'
import ImagesAction from 'pages/storefront/products/container/ImagesAction'
import React, { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { GoArrowLeft } from 'react-icons/go'
import { TfiCheck } from 'react-icons/tfi'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
const initial = {
   floor: 1,
   roomNumber: 100,
   typeId: '',
   bedroomCount: 0,
   bathroomCount: 0,
   dimension: 0,
   bedCount: 0,
   bedType: '',
   image: '',
   images: [],
}
const HandleRoom = ({ select, setSelect, typeId, refetch }) => {
   const isUpdate = select?.type !== 'add' ? true : false
   const { handleSubmit, control, reset, watch, setValue } = useForm({ defaultValues: { ...initial, typeId } })

   const room = watch()
   useEffect(() => {
      if (!isUpdate) {
         reset(initial)
      }
   }, [select?.type])

   useQuery({
      enabled: isUpdate && select?.id ? true : false,
      queryKey: [`${qKey.reservationRoom}/${select?.id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationRoom}/${select?.id}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id })
      },
   })

   const { mutate, isLoading } = useMutation({
      mutationFn: (data) =>
         request({
            mainUrl: window.urls.product,
            method: isUpdate ? data.method ?? 'put' : 'post',
            url: `${qKey.reservationRoom}${isUpdate ? `/${select.id}` : ``}`,
            body: data.body,
         }),
      onSuccess: () => {
         refetch()
         setSelect({ isOpen: false })
      },
   })
   const onSubmit = (data) => {

      mutate({ body: { ...data, roomNumber : parseInt(data?.roomNumber), typeId }, method: select.type !== 'add' ? 'put' : 'post' })
   }

   return (
      <StyledRoom onSubmit={handleSubmit(onSubmit)}>
         {isUpdate && (
            <Controller
               name="isPublished"
               control={control}
               render={({ field }) => {
                  return <Switch checked={field.value} onChange={(e) => field.onChange(e)} label="Нээлттэй эсэх" />
               }}
            />
         )}
         <div className="half_row" style={isUpdate ? { marginTop: '24px' } : {}}>
            <TextInput type="number" name="floor" label="Давхар" placeholder="Давхар" rules={{ required: true }} control={control} />
            <TextInput type="number" name="roomNumber" label="Өрөөний дугаар" placeholder="Дугаар" control={control} />
         </div>
         <div className="half_row">
            <TextInput type="number" name="bathroomCount" label="Угаалгын өрөө (тоо)" placeholder="Угаалгын өрөө (тоо)" control={control} />
            <TextInput type="number" name="bedroomCount" label="Унтлагын өрөө (тоо)" placeholder="Унтлагын өрөө (тоо)" control={control} />
         </div>
         <div className="half_row">
            <TextInput type="number" name="dimension" label="Хэмжээ (м²)" placeholder="Хэмжээ (м²)" rules={{ required: true }} control={control} />
            <TextInput name="bedType" isClearable={false} label="Орны төрөл" control={control} />
         </div>
         <div className="half_row">
            <TextInput type="number" name="bedCount" label="Орны тоо" placeholder="Орны тоо" rules={{ required: true }} control={control} />
         </div>
         <ImagesAction state={room} setValue={setValue} onChange={setValue} />

         <div className="actions">
            <Button icon={<GoArrowLeft />} onClick={() => setSelect({ isOpen: false })} variant="secondary">
               Буцах
            </Button>
            <Button icon={<TfiCheck />} type="submit" loading={isLoading}>
               Хадгалах
            </Button>
         </div>
      </StyledRoom>
   )
}

export default HandleRoom
const StyledRoom = styled.form`
   .half_row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 40px;
   }
   .actions {
      display: flex;
      justify-content: end;
      gap: 24px;
   }
`
