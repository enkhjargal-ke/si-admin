import { useMutation, useQuery } from '@tanstack/react-query'
import { Button, Checkbox, SelectInput, Table, TextInput } from 'components/custom'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import styled from 'styled-components'
import { CommaPrice } from 'utils/CellRenders'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import { validEmail, validPhoneNum } from 'utils/setErroToInput'
import FillFormService from './FillFormService'
import SelectOptions from './SelectOptions'
const pmnt_methods = [
   { label: 'qpay', value: 'qpay' },
   { label: 'socialpay', value: 'socialpay' },
   { label: 'storepay', value: 'storepay' },
   { label: 'khancard', value: 'khancard' },
   { label: 'khanvisa', value: 'khanvisa' },
   { label: 'monpay', value: 'monpay' },
   { label: 'payon', value: 'payon' },
   { label: 'pocket', value: 'pocket' },
]
const initial = {
   service_id: '',
   user: {
      full_name: '',
      phone_number: '',
      email: '',
   },
   service_branch: '',
   service_room: '',
   slot_id: '',
   service_options: [],
   booking_form_data: [],
   pmnt_method: 'qpay',
}
const Appointment = ({ selected, closeDialog, refetch }) => {
   const [slotData, setSlotData] = useState(selected)
   const { handleSubmit, control, watch, setValue } = useForm({
      defaultValues: {
         ...initial,
         service_id: slotData?.service_id,
         slot_id: slotData?.id,
         service_branch: slotData?.branch_id,
         service_room: slotData?.room_id,
      },
   })
   useEffect(() => {
      if (slotData?.service_data?.price.type !== 'fixed') {
         setValue(
            'price_options',
            slotData?.service_data?.price?.price_options?.map((item, index) => ({
               key: item.key,
               name: item.label,
               price: item.price,
               count: index === 0 ? 1 : 0,
            }))
         )
      }
   }, [slotData])
   const book = watch()
   useQuery({
      queryKey: [`${qKey.slot}/${slotData?.service_data?.booking_limit_type}/${book?.slot_id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `slot/${slotData?.service_data?.booking_limit_type}/id/${book?.slot_id}`,
         }),
      onSuccess: (resdata) => {
         setSlotData({ ...resdata?._source, id: resdata?._id })
      },
   })
   const rowAction = (name, condition, rowIndex) => {
      if (name === 'count') {
         const newOne = book?.price_options?.map((item, index) => (index === rowIndex ? { ...item, [name]: condition } : { ...item, count: 0 }))
         setValue('price_options', newOne)
      }
   }
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            method: 'post',
            url: `appointment/admin`,
            body: body ?? {},
            successAlert: true,
         }),
      onSuccess: () => {
         closeDialog()
         refetch()
      },
   })

   const submit = (data) => {
      mutate(data)
   }

   return (
      <StyledContainer onSubmit={handleSubmit(submit)}>
         <div className="box">
            <div className="title">Хэрэглэгчийн мэдээлэл</div>
            <TextInput autoFocus={true} name="user.full_name" label="Овог нэр" control={control} rules={{ required: 'Овог нэр оруулна уу' }} placeholder="Овог нэр..." />
            <div className="row">
               <TextInput
                  control={control}
                  name="user.email"
                  rules={{
                     required: 'Е-мэйл хаяг аа оруулна уу',
                     ...validEmail,
                  }}
                  label="И-мэйл хаяг"
                  placeholder="И-мэйл хаяг"
                  type="email"
                  className="nomargin"
               />
               <TextInput
                  control={control}
                  name="user.phone_number"
                  label="Утасны дугаар"
                  rules={{
                     required: 'Утасны дугаараа оруулна уу',
                     ...validPhoneNum,
                  }}
                  type="number"
                  placeholder="Утасны дугаар"
                  className="nomargin"
               />
            </div>
         </div>
         <div className="box">
            <div className="title">
               <span>Үнэ</span>
            </div>
            <div className="row">
               <TextInput value={slotData?.service_data?.price.price} label="Үндсэн үнэ" disabled addonAfter="₮" isNumeric className="half" />
               <StyledSlot>Боломжит захиалгийн тоо: {slotData?.available_slot}</StyledSlot>
            </div>
            {slotData?.service_data?.price.type !== 'fixed' && (
               <Table
                  hideHead
                  hidePagination
                  data={book?.price_options?.map((el) => ({
                     ...el,
                     rowAction: rowAction,
                  }))}
                  columns={columnDef}
               />
            )}
         </div>
         <div className="box">
            <div className="title">
               <span>Форм бөглөх</span>
            </div>
            <FillFormService setValue={setValue} control={control} name="booking_form_data" formdata={slotData?.service_data?.booking_form} />
         </div>
         {slotData?.service_data?.service_options?.length !== 0 && (
            <div className="box">
               <div className="title">
                  <span>Үйлчилгээний төрөл сонгох</span>
               </div>
               <SelectOptions
                  control={control}
                  name="service_options"
                  data={slotData?.service_data?.service_options?.filter((item) => item.branch === slotData?.branch_id && item.room === slotData?.room_id)}
               />
               {/* <FillFormService
                  setValue={setValue}
                  control={control}
                  name="booking_form_data"
                  formdata={slotData?.service_data?.booking_form}
               /> */}
            </div>
         )}

         <div className="box">
            <div className="title">Төлбөрийн хэлбэр</div>
            <SelectInput control={control} name="pmnt_method" options={pmnt_methods} label="Сонгох" isClearable={false} />
         </div>

         <div className="footer">
            <Button loading={isLoading} type="submit">
               Цаг захиалах
            </Button>
         </div>
      </StyledContainer>
   )
}

export default Appointment
const StyledContainer = styled.form`
   .box {
      padding: 25px;
      border-bottom: 1px solid ${(props) => props.theme.borderColor};
      .title {
         font-size: ${(props) => props.theme.fs2};
         font-weight: 600;
         padding-bottom: 25px;
         display: flex;
         justify-content: space-between;
         align-items: center;
      }
   }
   .row {
      display: flex;
      gap: 25px;
      .half {
         width: 50%;
      }
   }
   .nomargin {
      margin-bottom: 0;
   }
   .footer {
      padding: 25px;
      display: flex;
      justify-content: end;
   }
`
const StyledSlot = styled.div`
   background: ${(props) => props.theme.lightTextColor};
   padding: 10px;
   border-radius: 6px;
   color: #fff;
   width: 50%;
   align-self: center;
`
const columnDef = [
   {
      header: '',
      accessorKey: 'check',
      size: 30,
      enableSorting: false,
      cell: ({ row }) => {
         return (
            <StyledCheck>
               <Checkbox checked={row.original?.count === 1} onChange={(e) => (row.original?.rowAction ? row.original?.rowAction('count', e ? 1 : 0, row.index) : null)} />
            </StyledCheck>
         )
      },
   },
   {
      header: 'Нэр',
      accessorKey: 'name',
      size: 60,
      enableSorting: false,
   },
   {
      header: 'Үнэ',
      accessorKey: 'price',
      size: 60,
      enableSorting: false,
      cell: ({ getValue }) => CommaPrice(getValue()),
   },
   {
      header: 'Тоо/ширхэг',
      accessorKey: 'count',
      size: 50,
      enableSorting: false,
      cell: ({ getValue }) => {
         //  if (row.original?.rowAction) {
         //     return (
         //        <StyledPrice>
         //           <TextInput
         //              name="count"
         //              sizes="sm"
         //              onlyInp
         //              value={getValue()}
         //             //  onChange={(name, value) => {
         //             //     row.original?.rowAction(name, value, row.index);
         //             //  }}
         //           />{' '}
         //        </StyledPrice>
         //     );
         //  }
         return <StyledPrice>{CommaPrice(getValue())}</StyledPrice>
      },
   },
]
const StyledPrice = styled.div`
   display: flex;
   justify-content: center;
   gap: 10px;
   .custom_inp {
      input {
         text-align: right;
      }
   }
   .price {
      font-weight: 300;
      color: ${(props) => props.theme.lightTextColor};
      opacity: 0.8;
   }
`
const StyledCheck = styled.div`
   display: flex;
   justify-content: center;
`
