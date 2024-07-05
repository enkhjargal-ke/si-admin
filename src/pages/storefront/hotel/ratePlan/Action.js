import { useMutation, useQuery } from '@tanstack/react-query'
import { Button, DatePicker, SelectInput, TextInput } from 'components/custom'
import React, { useEffect } from 'react'
import { useFieldArray, useForm } from 'react-hook-form'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import CalculatePrice from '../roomtype/components/CalculatePrice'
const typeOptions = [
   { value: 'specific-date', label: 'specific-date' },
   { value: 'week-days', label: 'week-days' },
   { value: 'date-range', label: 'date-range' },
]
const weekOptions = [
   { value: 1, label: 'Даваа' },
   { value: 2, label: 'Мягмар' },
   { value: 3, label: 'Лхагва' },
   { value: 4, label: 'Пүрэв' },
   { value: 5, label: 'Баасан' },
   { value: 6, label: 'Бямба' },
   { value: 7, label: 'Ням' },
]
const Action = ({ maxGuestCount, select, setSelect, refetch }) => {
   const { handleSubmit, control, reset, setValue, watch } = useForm({
      defaultValues: {
         isMaster: select?.isMaster,
         roomTypeId: select?.roomTypeId,
         type: 'specific-date',
         rates: [],
         weekdays: [],
         // startDate: '',
         // endDate: '',
         // date: '',
      },
   })
   const isCreate = select?.type === 'add' ? true : false
   useQuery({
      enabled: !isCreate && select?.id ? true : false,
      queryKey: [qKey.reservationRatePlan],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `reservation/rate-plan/${select?.id}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id })
      },
      onError: () => {
         // navigate(`/webspaces/${storeid}/reservation/roomType`)
      },
   })

   const { fields, update, replace } = useFieldArray({
      control,
      name: 'rates',
   })
   const ratePlan = watch()
   useEffect(() => {
      const prevDefaultIndex = fields.findIndex((item) => item.isDefault)
      if (prevDefaultIndex > -1 && prevDefaultIndex !== ratePlan?.defaultRateIndex) {
         update(prevDefaultIndex, { ...fields[prevDefaultIndex], isDefault: false })
      }
      update(ratePlan?.defaultRateIndex, { ...fields[ratePlan?.defaultRateIndex], isDefault: true })
   }, [ratePlan?.defaultRateIndex])
   useEffect(() => {
      if (isCreate) {
         let arr = []
         if (fields.length === 0) {
            for (let index = 1; index <= maxGuestCount; index++) {
               arr.push({
                  guestCount: index,
                  price: 0,
                  isDefault: false,
                  impactType: 'percentage',
                  impactSide: 'increase',
                  impactValue: 0,
               })
            }
            replace(arr)
         }
      }
   }, [])
   useEffect(() => {
      const defaultRateIndex = fields.findIndex((item) => item.isDefault)
      if (defaultRateIndex > -1) {
         setValue('defaultRateIndex', defaultRateIndex)

         const defaultField = fields[defaultRateIndex]
         const basePrice = getBasePrice(defaultField)
         setValue('price', basePrice)
      }
   }, [fields.length])

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: body?.method,
            url: `${qKey.reservationRatePlan}` + (isCreate ? '' : `/${select?.id}`),
            body: body?.data ?? {},
         }),
      onSuccess: () => {
         refetch()
         setSelect({ isOpen: false })
      },
   })

   const getBasePrice = (obj) => {
      if (obj.impactValue) {
         let side = 1
         if (obj.impactSide === 'increase') {
            side = 1
         } else {
            side = -1
         }
         if (obj.impactType === 'percentage') {
            const pr = obj.price / ((100 + side * obj.impactValue) / 100)
            return pr
         } else {
            return obj.price - obj.impactValue * side
         }
      } else {
         return obj.price
      }
   }

   const onSubmit = (data) => {
      mutate({ data: data, method: isCreate ? `post` : `put` })
   }
   return (
      <StyledDetails onSubmit={handleSubmit(onSubmit)}>
         {!ratePlan?.isMaster && (
            <>
               <div className="half_row">
                  <SelectInput label="Төрөл" rules={{ required: 'Сонгоно уу' }} control={control} name="type" isClearable={false} options={typeOptions} />
                  {ratePlan.type === 'specific-date' && <DatePicker width="100%" label="Огноо" name="date" control={control} rules={{ required: 'Огноогоо оруулна уу' }} />}
               </div>
               {ratePlan.type === 'date-range' && (
                  <div className="half_row">
                     <DatePicker width="100%" label="Эхлэх огноо" name="startDate" control={control} rules={{ required: 'Огноогоо оруулна уу' }} />
                     <DatePicker width="100%" label="Дуусах огноо" name="endDate" control={control} rules={{ required: 'Огноогоо оруулна уу' }} />
                  </div>
               )}
               {ratePlan.type === 'week-days' && (
                  <SelectInput isMulti label="Төрөл" rules={{ required: 'Сонгоно уу' }} control={control} name="weekdays" isClearable={false} options={weekOptions} />
               )}
            </>
         )}

         <div className="half_row">
            <HeaderRate control={control} priceName="price" defaultRateIndexName="defaultRateIndex" fields={fields} />
         </div>
         {fields.map((field, index) => (
            <CalculatePrice key={index} field={field} index={index} update={update} basicPrice={ratePlan?.price} />
         ))}
         <div className="action">
            <Button type="submit" variant="primary" loading={isLoading}>
               Хадгалах
            </Button>
         </div>
      </StyledDetails>
   )
}

const StyledDetails = styled.form`
   .half_row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 40px;
   }
   .action {
      display: flex;
      justify-content: end;
   }
`

export default Action
export const HeaderRate = ({ control, priceName, defaultRateIndexName, fields }) => {
   return (
      <>
         <TextInput name={priceName} addonAfter="₮" isNumeric control={control} rules={{ required: 'Үнэ' }} label="Үнэ" placeholder="Үнэ..." />
         <SelectInput
            label="Үндсэн үнэ сонгох"
            rules={{ required: 'Сонгоно уу' }}
            control={control}
            name={defaultRateIndexName}
            isClearable={false}
            options={fields.map((item, index) => ({ value: index, label: `${item?.guestCount} үйлчлүүлэгч` })) ?? []}
         />
      </>
   )
}
