import { useMutation, useQuery } from '@tanstack/react-query'
import { Button, DatePicker, Dialog, SelectInput, TagActive, TextInput } from 'components/custom'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { GoArrowLeft } from 'react-icons/go'
import styled from 'styled-components'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import { validPhoneNum } from 'utils/setErroToInput'
import { MdCheck } from 'react-icons/md'
import ActionStatus from './components/ActionStatus'
import moment from 'moment'
import { CommaPrice } from 'utils/CellRenders'

const initial = {
   trip_id: '',
   schedule_id: '',
   start_date: '',
   end_date: '',
   guests: {
      adults: 1,
      children: 0,
      infants: 0,
   },
   user_name: '',
   user_email: '',
   user_phone: '',
}
function Action({ select, setSelect, refetch }) {
   const { handleSubmit, control, watch, setValue, reset } = useForm({ defaultValues: initial })
   const isNew = select?.type === 'add'

   const [isOpen, setIsOpen] = useState(false)
   const order = watch()

   useEffect(() => {
      setValue('schedule_id', '')
   }, [order?.trip_id])

   useEffect(() => {
      if (order?.schedule_id) {
         setValue('start_date', getScheduleData()?._source?.startDate)
         setValue('end_date', getScheduleData()?._source?.endDate)
      }
   }, [order?.schedule_id])

   useEffect(() => {
      if (getTripData()?._source?.alwaysOpen && order?.start_date) {
         setValue('end_date', moment(order?.start_date).add(getTripData()?._source?.duration, 'days').format('YYYY-MM-DD'))
      }
   }, [order?.start_date, order?.trip_id])

   useQuery({
      enabled: !isNew && (select?.id ? true : false),
      queryKey: [`${qKey.trip}-booking/${select?.id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: `${qKey.trip}-booking/${select?.id}`,
            method: 'get',
         }),
      onSuccess: (resdata) => {
         if (resdata) {
            reset(resdata)
         }
      },
   })

   const { data: trips, isLoading: isLoadingTrips } = useQuery({
      queryKey: [`${qKey.trip}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.trip}?page=${1}&size=${1000}`,
         }),
   })

   const { data: schedules = [], isFetching } = useQuery({
      enabled: order?.trip_id ? true : false,
      queryKey: [`${qKey.trip}-schedule`, order?.trip_id],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.trip}-schedule`,
            searchParams: {
               tripId: order?.trip_id,
            },
         }),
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
      data.start_date = moment(data?.startDate).format('YYYY-MM-DD')
      mutate({ data, method: isNew ? `post` : 'put', url: isNew ? `${qKey.trip}-booking/admin` : `${qKey.trip}-booking/${select?.id}` })
   }
   const getTripData = () => trips?.find((trip) => trip._id === order?.trip_id)
   const getScheduleData = () => schedules?.find((schedule) => schedule._id === order?.schedule_id)
   const getScheduleOptions = (data) => {
      return {
         label: `${data?._source?.startDate} - ${data?._source?.endDate} ( Сул зай ${data?._source?.remainingSlots}ш )`,
         value: data?._id,
      }
   }
   const calculateAdults = getTripData()?._source?.alwaysOpen
      ? getTripData()?._source?.price?.adult * order?.guests?.adults
      : getScheduleData()?._source?.price?.adult * order?.guests?.adults
   const calculateChildren = getTripData()?._source?.alwaysOpen
      ? getTripData()?._source?.price?.child * order?.guests?.children
      : getScheduleData()?._source?.price?.child * order?.guests?.children
   const calculateInfants = getTripData()?._source?.alwaysOpen
      ? getTripData()?._source?.price?.infant * order?.guests?.infants
      : getScheduleData()?._source?.price?.infant * order?.guests?.infants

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
            <div className="">
               <SelectInput
                  name="trip_id"
                  label="Аялал"
                  isLoading={isLoadingTrips}
                  isClearable={false}
                  control={control}
                  placeholder="Аялал сонгох"
                  rules={{ required: true }}
                  options={trips?.map((item) => ({ label: item?._source?.name, value: item?._id })) ?? []}
               />
               {!getTripData()?._source?.alwaysOpen && (
                  <SelectInput
                     name="schedule_id"
                     isLoading={isFetching}
                     label="Хуваарь"
                     isClearable={false}
                     control={control}
                     placeholder="Хуваарь сонгох"
                     rules={{ required: true }}
                     // isDisabled={!!order?.trip_id}
                     options={schedules?.map(getScheduleOptions)}
                  />
               )}
            </div>
            {order?.schedule_id === '' ? (
               <div className="half_row">
                  <DatePicker label="Эхлэх огноо" name="start_date" control={control} rules={{ required: 'Огноогоо оруулна уу' }} />
                  {/* <DatePicker isDisabled label="Дуусах огноо" name="end_date" control={control} rules={{ required: 'Огноогоо оруулна уу' }} /> */}
                  <TextInput disabled name={`end_date`} label="Дуусах огноо" placeholder="Дуусах огноо" rules={{ required: true }} control={control} />
               </div>
            ) : (
               ''
            )}
            <div className="three_row">
               <TextInput
                  type="number"
                  name={`guests.adults`}
                  label="Том хүн"
                  placeholder="Том хүн"
                  rules={{ required: true }}
                  control={control}
                  addonAfter={<TagActive isActive>{CommaPrice(calculateAdults)}₮</TagActive>}
               />
               <TextInput
                  type="number"
                  name={`guests.children`}
                  label="Хүүхэд"
                  placeholder="Хүүхэд"
                  rules={{ required: true }}
                  control={control}
                  addonAfter={<TagActive isActive>{CommaPrice(calculateChildren)}₮</TagActive>}
               />
               <TextInput
                  type="number"
                  name={`guests.infants`}
                  label="Нярай"
                  placeholder="Нярай"
                  rules={{ required: true }}
                  control={control}
                  addonAfter={<TagActive isActive>{CommaPrice(calculateInfants)}₮</TagActive>}
               />
               <TextInput disabled label="Нийт үнэ" placeholder="Нийт үнэ" value={`${CommaPrice(calculateAdults + calculateChildren + calculateInfants)}₮`} />
            </div>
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
