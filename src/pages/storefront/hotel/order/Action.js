import { useMutation } from '@tanstack/react-query'
import { Button, TextInput } from 'components/custom'
import React from 'react'
import { useFieldArray, useForm } from 'react-hook-form'
import { GoArrowLeft } from 'react-icons/go'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import { validEmail, validPhoneNum } from 'utils/setErroToInput'
import AddTextButton from 'pages/storefront/products/component/AddTextButton'
import { MdCheck } from 'react-icons/md'
import OrderItem from './components/OrderItem'
import messageAlert from 'utils/MessageAlert'

const initial = {
   user_name: '',
   user_email: '',
   user_phone: '',
   items: [],
}
const initialItem = {
   room_type_id: '',
   room_id: '',
   services: [],
   checkinDate: '',
   checkoutDate: '',
}

const Action = ({ setSelect, refetch }) => {
   const { handleSubmit, control, watch, setValue } = useForm({ defaultValues: initial })
   const { fields, remove, append } = useFieldArray({
      control,
      name: 'items',
   })
   const order = watch()
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            method: body.method,
            url: `${qKey.reservation}/admin`,
            body: body.data ?? {},
         }),
      onSuccess: () => {
         refetch()
         setSelect({ isOpen: false })
      },
   })
   const onSubmit = (data) => {
      if (data?.items.length === 0) {
         messageAlert('Өрөө сонгоно уу', 'error')
         return
      }
      const newData = []
      data.items?.forEach((item) => {
         const arr = item?.room_id.map((room_id) => ({
            checkinDate: item?.checkinDate.substring(0, 10),
            checkoutDate: item?.checkoutDate.substring(0, 10),
            room_id: room_id,
            room_type_id: item?.room_type_id,
            services: item?.services,
         }))
         newData.push(...arr)
      })
      data.items = newData
      mutate({ data, method: `post` })
   }

   return (
      <StyledAction onSubmit={handleSubmit(onSubmit)}>
         <div className="wrapper">
            <div className="three_row">
               <TextInput rules={{ required: 'Нэр оруулна уу' }} name="user_name" control={control} placeholder="Нэр" label="Нэр" />
               <TextInput
                  rules={{
                     required: 'И-мэйл оруулна уу',
                     ...validEmail,
                  }}
                  name="user_email"
                  control={control}
                  placeholder="И-мэйл"
                  label="И-мэйл"
               />
               <TextInput rules={{ required: 'Оруулна уу', ...validPhoneNum }} name="user_phone" control={control} placeholder="Утасны дугаар" label="Утасны дугаар" />
            </div>

            <div className="title">Өрөө</div>

            {fields.map((item, index) => (
               <OrderItem key={item.id} order={order} control={control} index={index} setValue={setValue} remove={remove} />
            ))}
            <div className="new-field-action" onClick={() => append(initialItem)}>
               <AddTextButton text="Өрөө нэмэх" />
            </div>
            <div className="action">
               <Button icon={<GoArrowLeft />} onClick={() => setSelect({ isOpen: false })} variant="secondary">
                  Болих
               </Button>
               <Button loading={isLoading} icon={<MdCheck />} type="submit">
                  Хадгалах
               </Button>
            </div>
         </div>
      </StyledAction>
   )
}

export default Action
const StyledAction = styled.form`
   .wrapper {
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
         margin-top: 24px;
      }
      .title {
         margin-bottom: 24px;
         font-weight: ${(props) => props.theme.fontBold};
      }
   }
`
export const statusTranslate = {
   success: 'Амжилттай',
   pending: 'Хүлээгдэж буй',
}
