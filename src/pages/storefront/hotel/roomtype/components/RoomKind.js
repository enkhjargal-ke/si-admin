import { useQuery } from '@tanstack/react-query'
import { SelectInput } from 'components/custom'
import React, { useEffect } from 'react'
import { qKey } from 'utils/config/queryKeys'
import { WrapperBox } from 'utils/elements/Styles'
import request from 'utils/request'
const RoomKind = ({ setValue, control, roomtype, paddingWrap = true }) => {
   const { data = [], isLoading } = useQuery({
      queryKey: [`${qKey.reservationProperty}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationProperty}?page=1&size=1000`,
            method: 'get',
         }),
   })
   useEffect(() => {
      setValue('propertyName', data?.find((item) => item._id === roomtype.propertyId)?._source?.name ?? '')
   }, [roomtype.propertyId])
   return (
      <>
         {paddingWrap ? (
            <WrapperBox padding="25px">
               <SelectInput
                  isLoading={isLoading}
                  label="Үл хөдлөх"
                  rules={{ required: 'Оруулна уу' }}
                  control={control}
                  name="propertyId"
                  isClearable={false}
                  options={data.map((item) => ({ value: item._id, label: item?._source?.name })) ?? []}
               />
            </WrapperBox>
         ) : (
            <SelectInput
               isLoading={isLoading}
               label="Үл хөдлөх"
               rules={{ required: 'Оруулна уу' }}
               control={control}
               name="propertyId"
               isClearable={false}
               options={data.map((item) => ({ value: item._id, label: item?._source?.name })) ?? []}
            />
         )}
      </>
   )
}

export default RoomKind
