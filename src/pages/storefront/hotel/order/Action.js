import { useMutation, useQuery } from '@tanstack/react-query'
import { Button, Dialog, TextInput } from 'components/custom'
import React, { useState } from 'react'
import { useFieldArray, useForm } from 'react-hook-form'
import { GoArrowLeft } from 'react-icons/go'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import { validPhoneNum } from 'utils/setErroToInput'
import { MdCheck } from 'react-icons/md'
import OrderItem from './components/OrderItem'
import messageAlert from 'utils/MessageAlert'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'
import ActionStatus from './components/ActionStatus'
import { RiAddLine } from 'react-icons/ri'
import ServiceItem from './components/ServiceItem'

const initial = {
   user_name: '',
   user_email: '',
   user_phone: '',
   items: [],
   services: [],
}
const initialItem = {
   room_type_id: '',
   room_ids: [],
   checkinDate: '',
   checkoutDate: '',
}
const initialService = {
   id: '',
   quantity: 1,
}

const Action = ({ select, setSelect, refetch }) => {
   const { handleSubmit, control, watch, setValue, reset } = useForm({ defaultValues: initial })
   const isNew = select?.type === 'add'

   const [isOpen, setIsOpen] = useState(false)
   const order = watch()

   useQuery({
      enabled: !isNew && (select?.id ? true : false),
      queryKey: [`${qKey.reservation}/${select?.id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: `${qKey.reservation}/${select?.id}`,
            method: 'get',
         }),
      onSuccess: (resdata) => {
         let data = { ...resdata }
         data.items = transformItems(resdata?.reservation_items)
         data.services = resdata?.reservation_services?.map((service) => ({ id: service?.service_id, quantity: service?.quantity }))
         reset(data)
         // if (resdata) {
         //    setPagination((prev) => ({ ...prev, total: resdata.meta?.itemCount }))
         // }
      },
   })

   const { data: roomTypes = [] } = useQuery({
      // enabled: item?.checkinDate && item?.checkoutDate ? true : false,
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
   })

   const { data: services = [] } = useQuery({
      queryKey: [`${qKey.reservationService}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationService}`,
            method: 'get',
            searchParams: {
               page: '1',
               size: '1000',
            },
         }),
   })

   const { fields, remove, append } = useFieldArray({
      control,
      name: 'items',
   })
   const {
      fields: fieldsService,
      remove: removeService,
      append: appendService,
   } = useFieldArray({
      control,
      name: 'services',
   })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            method: body.method,
            url: body.url,
            body: body.data ?? {},
         }),
      onSuccess: () => {
         setSelect({ isOpen: false })
         refetch()
      },
   })
   const onSubmit = (data) => {
      if (data?.items.length === 0) {
         messageAlert('Өрөө сонгоно уу', 'error')
         return
      }
      const newData = []
      data.items?.forEach((item) => {
         const arr = item?.room_ids.map((room_id) => ({
            checkinDate: item?.checkinDate.substring(0, 10),
            checkoutDate: item?.checkoutDate.substring(0, 10),
            room_id: room_id,
            room_type_id: item?.room_type_id,
         }))
         newData.push(...arr)
      })
      data.items = newData
      mutate({ data, method: isNew ? `post` : 'put', url: isNew ? `${qKey.reservation}/admin` : `${qKey.reservation}/admin/${select?.id}` })
   }

   function transformItems(data) {
      const groupedData = {}
      data?.forEach((item) => {
         const key = `${item.checkin_date}-${item.checkout_date}-${item.room_type_id}`
         if (!groupedData[key]) {
            groupedData[key] = { room_ids: [], checkinDate: item.checkin_date, checkoutDate: item.checkout_date, room_type_id: item.room_type_id }
         }
         groupedData[key].room_ids.push(item.room_id)
      })

      return Object.values(groupedData)
   }

   return (
      <StyledAction onSubmit={handleSubmit(onSubmit)}>
         <div className="wrapper">
            <div className="three_row">
               <TextInput rules={{ required: 'Нэр оруулна уу' }} name="user_name" control={control} placeholder="Нэр" label="Нэр" />
               <TextInput
                  // rules={{
                  //    required: 'И-мэйл оруулна уу',
                  //    ...validEmail,
                  // }}
                  name="user_email"
                  control={control}
                  placeholder="И-мэйл"
                  label="И-мэйл"
               />
               <TextInput rules={{ required: 'Оруулна уу', ...validPhoneNum }} name="user_phone" control={control} placeholder="Утасны дугаар" label="Утасны дугаар" />
            </div>

            <div className="section_wrapper">
               <div className="section_head">
                  <div className="title">Өрөө</div>
                  <Button onClick={() => append(initialItem)} loading={isLoading} icon={<RiAddLine />}>
                     Өрөө нэмэх
                  </Button>
               </div>
               {fields.length > 0 && (
                  <div className="item_wrapper">
                     {fields.map((item, index) => (
                        <OrderItem key={item.id} order={order} control={control} index={index} isNew={isNew} roomTypes={roomTypes} setValue={setValue} remove={remove} />
                     ))}
                  </div>
               )}
            </div>
            {/* <div className="border" /> */}
            <div className="section_wrapper">
               <div className="section_head">
                  <div className="title">Үйлчилгээ</div>
                  <Button onClick={() => appendService(initialService)} loading={isLoading} icon={<RiAddLine />}>
                     Үйлчилгээ нэмэх
                  </Button>
               </div>
               {fieldsService.length > 0 && (
                  <div className="item_wrapper">
                     {fieldsService.map((item, index) => (
                        <ServiceItem key={item.id} control={control} index={index} isNew={isNew} services={services} remove={removeService} />
                     ))}
                  </div>
               )}
            </div>

            {/* <div className="new-field-action" onClick={() => append(initialItem)}>
               <AddTextButton text="Өрөө нэмэх" />
            </div> */}
            <div className="action">
               <Button icon={<GoArrowLeft />} onClick={() => setSelect({ isOpen: false })} variant="secondary">
                  Болих
               </Button>
               <PermissionWrapper accessKey={isNew ? permissionKey.reservation_create : permissionKey.reservation_update}>
                  <Button loading={isLoading} icon={<MdCheck />} type="submit">
                     Хадгалах
                  </Button>
               </PermissionWrapper>
            </div>
         </div>

         <Dialog title="Төлөв өөрчлөх" width={400} open={isOpen} onCancel={(e) => setIsOpen(e)}>
            <ActionStatus refetch={refetch} id={select?.id} setSelect={setIsOpen} />
         </Dialog>
      </StyledAction>
   )
}

export default Action
const StyledAction = styled.form`
   .wrapper {
      .section_wrapper {
         width: 100%;
         border: 1px solid ${(props) => props.theme.sectionBorderColor};
         padding: 24px;
         border-radius: 8px;
         display: flex;
         flex-direction: column;
         gap: 24px;
         margin-bottom: 24px;
         .section_head {
            display: flex;
            justify-content: space-between;
         }
      }
      .item_wrapper {
         display: flex;
         flex-direction: column;
         gap: 24px;
      }
      // .border {
      //    margin: 15px 0;
      //    border: 1px solid ${(props) => props.theme.sectionBorderColor};
      // }
      .status_wrapper {
         display: flex;
         gap: 24px;
         align-items: center;
      }
      .half_row {
         display: grid;
         grid-template-columns: 1fr 1fr;
         grid-gap: 15px;
      }
      .three_row {
         display: grid;
         grid-template-columns: 1fr 1fr 1fr;
         grid-gap: 15px;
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
      .action {
         display: flex;
         justify-content: end;
         gap: 24px;
      }
      .title {
         font-weight: ${(props) => props.theme.fontBold};
      }
   }
`
export const statusTranslate = {
   payment_pending: 'Payment Pending',
   success: 'Success',
   canceled: 'Canceled',
   checked_in: 'Checked In',
   checked_out: 'Checked out',
}
