import { useQuery } from '@tanstack/react-query'
import { Button, DatePicker, SelectInput } from 'components/custom'
import React, { useEffect } from 'react'
import { CiTrash } from 'react-icons/ci'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
const OrderItem = ({ control, order, index, remove, setValue, roomTypes }) => {
   const item = order?.items[index]
   const {
      data: rooms = [],
      isLoading,
      isFetched: isFetchedRooms,
   } = useQuery({
      enabled: item?.room_type_id ? true : false,
      queryKey: [`${qKey.reservationRoom}/findAvailable`, item?.room_type_id, item?.checkinDate, item?.checkoutDate],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationRoom}/findAvailable`,
            method: 'get',
            searchParams: {
               roomTypeId: item?.room_type_id,
               checkinDate: item?.checkinDate.substring(0, 10),
               checkoutDate: item?.checkoutDate.substring(0, 10),
            },
         }),
   })

   useEffect(() => {
      if (item?.room_type_id && isFetchedRooms) {
         const hasMatchingIds = item?.room_ids.some((id) => rooms.some((room) => room.id === id))
         if (!hasMatchingIds) {
            setValue(`items.${index}.room_ids`, [])
         }
      }
   }, [item?.room_type_id, isFetchedRooms])

   return (
      <StyledC>
         <div className="half_row">
            <DatePicker label="Эхлэх огноо" name={`items.${index}.checkinDate`} control={control} rules={{ required: 'Эхлэх огноогоо оруулна уу' }} />
            <DatePicker label="Дуусах огноо" name={`items.${index}.checkoutDate`} control={control} rules={{ required: 'Дуусах огноогоо оруулна уу' }} />
         </div>
         <div className="half_row">
            <SelectInput
               // isLoading={isLoadingRoomTypes}
               label="Өрөөний төрөл"
               control={control}
               name={`items.${index}.room_type_id`}
               isClearable={false}
               rules={{ required: true }}
               options={roomTypes?.map((item) => ({ value: item._id, label: item?._source?.name })) ?? []}
            />
            <SelectInput
               isLoading={isLoading}
               label="Өрөө"
               control={control}
               name={`items.${index}.room_ids`}
               isClearable={false}
               rules={{ required: true }}
               options={rooms?.map((item) => ({ value: item.id, label: item?.roomNumber, isDisabled: !item?.available })) ?? []}
               isMulti
            />
         </div>

         <div className="action">
            <Button icon={<CiTrash />} onClick={() => remove(index)} danger>
               Устгах
            </Button>
         </div>
      </StyledC>
   )
}

export default OrderItem
const StyledC = styled.div`
   padding: 24px;
   border-radius: 6px;
   border: 1px solid ${(props) => props.theme.sectionBorderColor};
   .half_row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 40px;
   }
   .item_wrap {
      display: flex;
      gap: 20px;
      align-items: center;
   }
   .three_row {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      grid-gap: 40px;
   }
`
