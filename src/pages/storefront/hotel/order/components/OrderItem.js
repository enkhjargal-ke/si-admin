import { useQuery } from '@tanstack/react-query'
import { Button, DatePicker, SelectInput, TextInput } from 'components/custom'
import React, { useEffect, useState } from 'react'
import { useFieldArray } from 'react-hook-form'
import { CiTrash } from 'react-icons/ci'
import { IoAddOutline } from 'react-icons/io5'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
const initialServiceItem = {
   id: '',
   quantity: 0,
}
const OrderItem = ({ control, order, index, remove, setValue }) => {
   const item = order?.items[index]
   const [roomTypes, setRoomTypes] = useState([])
   const { isLoading: isLoadingRoomTypes } = useQuery({
      enabled: item?.checkinDate && item?.checkoutDate ? true : false,
      queryKey: [`${qKey.reservationRoomType}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationRoomType}`,
            method: 'get',
            searchParams: {
               page: 1,
               size: 1000,
            },
         }),
      onSuccess: (resdata) => {
         setRoomTypes(resdata)
      },
   })

   const { data: services = [] } = useQuery({
      queryKey: [`${qKey.reservationService}`, item?.room_type_id],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationService}`,
            method: 'get',
            searchParams: {
               page: '1',
               size: '1000',
               ...(item?.room_type_id ? { roomTypeId: item?.room_type_id } : {}),
            },
         }),
   })
   const { data: rooms = [], isLoading } = useQuery({
      enabled: item?.room_type_id ? true : false,
      queryKey: [`${qKey.reservationRoom}/findAvailable`, item?.room_type_id],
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
      if (item?.room_type_id) {
         setValue(`items.${index}.room_id`, '')
      }
   }, [item?.room_type_id])

   useEffect(() => {
      if (!item?.checkinDate || !item?.checkoutDate) {
         setValue(`items.${index}.room_type_id`, '')
         setRoomTypes([])
      }
   }, [item?.checkinDate, item?.checkoutDate])
   const {
      fields,
      remove: removeService,
      append,
   } = useFieldArray({
      control,
      name: `items.${index}.services`,
   })

   return (
      <StyledC>
         <div className="half_row">
            <DatePicker label="Эхлэх огноо" name={`items.${index}.checkinDate`} control={control} rules={{ required: 'Эхлэх огноогоо оруулна уу' }} />
            <DatePicker label="Дуусах огноо" name={`items.${index}.checkoutDate`} control={control} rules={{ required: 'Дуусах огноогоо оруулна уу' }} />
         </div>
         <div className="half_row">
            <SelectInput
               isLoading={isLoadingRoomTypes}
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
               name={`items.${index}.room_id`}
               isClearable={false}
               rules={{ required: true }}
               options={rooms?.map((item) => ({ value: item.id, label: item?.roomNumber, isDisabled: !item?.available })) ?? []}
               isMulti
            />
         </div>
         <div className="service_wrapper">
            {fields.length > 0 && <div className="service_title">Үйлчилгээнүүд</div>}
            <div className="services">
               {fields.map((service, indexService) => (
                  <div key={service.id} className="service_item">
                     <div className="item_wrap">
                        <SelectInput
                           label="Үйлчилгээ"
                           control={control}
                           name={`items.${index}.services.${indexService}.id`}
                           isClearable={false}
                           rules={{ required: true }}
                           options={services?.map((item) => ({ value: item._id, label: item?._source?.name })) ?? []}
                        />
                        <TextInput
                           type="number"
                           rules={{ required: 'Оруулна уу' }}
                           name={`items.${index}.services.${indexService}.quantity`}
                           control={control}
                           placeholder="Тоо хэмжээ"
                           label="Тоо хэмжээ"
                        />
                        <Button className="remove_item" onClick={() => removeService(indexService)} icon={<CiTrash />} danger>
                           Устгах
                        </Button>
                     </div>
                  </div>
               ))}
               <div className="action">
                  <Button icon={<IoAddOutline />} onClick={() => append(initialServiceItem)} variant="secondary">
                     Үйлчилгээ нэмэх
                  </Button>
                  <Button icon={<CiTrash />} onClick={() => remove(index)} danger>
                     Устгах
                  </Button>
               </div>
            </div>
         </div>
      </StyledC>
   )
}

export default OrderItem
const StyledC = styled.div`
   padding: 24px;
   border-radius: 6px;
   border: 1px solid ${(props) => props.theme.sectionBorderColor};
   margin-bottom: 15px;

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
   .new-field-action {
      background: ${(props) => props.boxBackground};
      border: dashed 1px #3899ec;
      border-radius: 6px;
      cursor: pointer;
      height: 60px;
      margin-top: 12px;
      width: 100%;

      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
   }
   .service_wrapper {
      .service_title {
         margin-bottom: 24px;
         font-weight: ${(props) => props.theme.fontBold};
      }
      .action {
         border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
         padding-top: 15px;
         margin-top: 0;
      }
   }
`
