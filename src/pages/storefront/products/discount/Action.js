import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import request, { useReFetch } from 'utils/request'
import { useMutation } from '@tanstack/react-query'
import { TextInput, Button, DatePicker, Tabs } from 'components/custom'
import { actionTypes } from 'utils/config/enums'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import DeleteContent from 'components/DeleteContent'
import { CommaToPrice } from 'utils/CellRenders'
import SelectProduct from '../component/SelectProduct'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'

// product_percent

const types = [
   { key: 'product_fixed', label: 'Үнийн дүн' },
   { key: 'product_percent', label: 'Хувь' },
]

const initial = { name: '', description: '', startAt: '', endAt: '', amount: '', productIds: [], type: types?.at(0)?.key }

const Action = ({ selected, handle }) => {
   const { handleSubmit, control, reset, setValue, watch } = useForm({ defaultValues: initial })

   useEffect(() => {
      if (selected.type !== 'add') {
         reset(selected.data)
      }
   }, [])

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            url: `discount${selected.data?.id ? `/${selected.data?.id}` : ``}`,
            method: actionTypes[selected.type]?.method,
            body: body,
            successAlert: true,
         }),
      onSuccess: () => {
         useReFetch(qKey.discount)
         handle(false, handle.type)
      },
   })

   if (selected.type === 'delete') {
      return <DeleteContent protectedKey={permissionKey.ecom_discount_delete} isLoading={isLoading} modal={handle} handle={() => mutate(selected.data)} />
   }

   return (
      <>
         <StyledTabs>
            <Tabs
               activeKey={watch()?.type}
               items={types.map((item) => (selected.type !== 'add' ? (item.key !== selected.data.type ? { ...item, disabled: true } : item) : item))}
               onChange={(value) => (setValue('type', value), setValue('amount', ''))}
            />
         </StyledTabs>
         <StyledAction
            onSubmit={(e) => {
               e.stopPropagation()
               handleSubmit((data) => mutate({ ...data, amount: CommaToPrice(data?.amount) }))(e)
            }}
         >
            <PermissionWrapper size="lg" accessKey={selected.type === 'edit' ? permissionKey.ecom_discount_update : permissionKey.ecom_discount_create}>
               <div className="rowv2">
                  <TextInput rules={{ required: 'Нэр оруулна уу' }} name="name" control={control} placeholder="Нэр" label="Нэр" />
                  <TextInput
                     addonAfter={watch()?.type === 'product_fixed' ? '₮' : '%'}
                     // type="number"
                     name="amount"
                     isNumeric
                     style={{ textAlign: 'right' }}
                     control={control}
                     placeholder="0.00"
                     label={`Хөнгөлөлтийн ${types.find((item) => item.key === watch()?.type)?.label?.toLocaleLowerCase()}`}
                     rules={{ required: 'Үнийн дүн оруулна уу' }}
                  />
               </div>
               <TextInput rules={{ required: 'Тайлбараа оруулна уу' }} name="description" control={control} placeholder="Тайлбар" type="textarea" label="Тайлбар" />
               <div className="row">
                  <DatePicker label="Эхлэх огноо" name="startAt" control={control} rules={{ required: 'Эхлэх огноогоо оруулна уу' }} />
                  <DatePicker label="Дуусах огноо огноо" name="endAt" control={control} rules={{ required: 'Дуусах огноо огноогоо оруулна уу' }} />
               </div>
               <SelectProduct control={control} />
            </PermissionWrapper>

            <div className="sticky_footer button_par">
               <PermissionWrapper size="sm" accessKey={selected.type === 'edit' ? permissionKey.ecom_discount_update : permissionKey.ecom_discount_create}>
                  <Button className="custom_btn" loading={isLoading} type="submit" icon={actionTypes[selected.type]?.icon}>
                     {actionTypes[selected.type]?.button_text}
                  </Button>
               </PermissionWrapper>
            </div>
         </StyledAction>
      </>
   )
}

export default Action

const StyledTabs = styled.div`
   position: sticky;
   top: 0;
   left: 0;
   z-index: 4;
   background-color: ${(props) => props.theme.boxBackground};
`

const StyledAction = styled.form`
   //    padding: 25px 30px;
   .row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 25px;
   }
   .rowv2 {
      display: grid;
      grid-template-columns: 1fr 200px;
      grid-gap: 25px;
   }
   .slugify {
      margin-bottom: 25px;
      color: ${(props) => props.theme.lightTextColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .button_par {
      button {
         display: flex;
         align-items: center;
         svg {
            font-size: 17px;
         }
      }
   }
`
