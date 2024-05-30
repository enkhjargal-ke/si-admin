import React from 'react'
import { useForm } from 'react-hook-form'
import request from 'utils/request'
import { useMutation, useQuery } from '@tanstack/react-query'
import { TextInput, Button, DatePicker, Tabs } from 'components/custom'
import { formatISO9075, isDate } from 'date-fns'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import { useParams, useNavigate } from 'react-router-dom'
import Header from 'components/layouts/Header'
import { CommaToPrice } from 'utils/CellRenders'
import SelectProduct from '../component/SelectProduct'
import { GoArrowLeft } from 'react-icons/go'
import { WrapperBox } from 'utils/elements/Styles'

// product_percent

function isTimeOrNot(dateValue) {
   if (dateValue) {
      if (isDate(new Date(dateValue))) {
         return formatISO9075(new Date(dateValue), { representation: 'time' })?.slice(0,5)
      }
      return ''
   }

   return ''
}

const types = [
   { key: 'product_fixed', label: 'Үнийн дүн' },
   { key: 'product_percent', label: 'Хувь' },
]

const initial = { name: '', description: '', startAt: '', endAt: '', amount: '', productIds: [], type: types?.at(0)?.key }

const Action = () => {
   const { discountId, storeid } = useParams()
   const navigate = useNavigate()
   const isNew = discountId === 'create'
   const { handleSubmit, control, reset, setValue, watch } = useForm({ defaultValues: initial })

   const { isFetching, data } = useQuery({
      enabled: !isNew,
      queryKey: [qKey.discount, discountId],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `discount/${discountId}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id })
      },
      // onError: () => navigate(`/webspaces/${storeid}/products/collections`),
   })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            url: `discount${!isNew ? `/${data?._id}` : ``}`,
            method: isNew ? `post` : `put`,
            body: body,
            successAlert: true,
         }),
      onSuccess: () => {
         navigate(`/webspaces/${storeid}/products/discount`)
      },
   })

   return (
      <form
         style={{ paddingBottom: `35px` }}
         onSubmit={(e) => {
            e.stopPropagation()
            handleSubmit((data) => mutate({ ...data, startAt: new Date(data.startAt), endAt: new Date(data.endAt), amount: CommaToPrice(data?.amount) }))(e)
         }}
      >
         <Header
            // backAction={()=>Actions()}
            initialLoad={isFetching}
            className="header_v2"
            title={isNew ? `Хөнгөлөлт оруулах` : data?._source.name}
            isLoading={isLoading}
            htmlType="submit"
            btntext="Хадгалах"
            headAction={
               <>
                  <Button icon={<GoArrowLeft />} onClick={() => navigate(`/webspaces/${storeid}/products/discount`)} variant="secondary">
                     Болих
                  </Button>
               </>
            }
         />
         <WrapperBox margin="0px 0px 25px 0px">
            <StyledTabs>
               <Tabs
                  activeKey={watch()?.type}
                  items={types.map((item) => (!isNew ? (item.key !== data?._source?.type ? { ...item, disabled: true } : item) : item))}
                  onChange={(value) => setValue('type', value)}
               />
            </StyledTabs>
            <StyledAction>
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
                  <StyledTimeInput
                     disabled={!isTimeOrNot(watch()?.startAt)}
                     value={isTimeOrNot(watch()?.startAt)}
                     min="00:00"
                     max="23:59"
                     onChange={(event) => {
                        const value = event.target.value
                        const sliced = watch()?.startAt?.slice(0, 11)
                        setValue('startAt', sliced + (value !== '' ? value : '00:00') + ':00+08:00')
                     }}
                     type="time"
                  />
               </div>
               <div className="row">
                  <DatePicker label="Дуусах огноо огноо" name="endAt" control={control} rules={{ required: 'Дуусах огноо огноогоо оруулна уу' }} />
                  <StyledTimeInput
                     type="time"
                     min="00:00"
                     max="23:59"
                     disabled={!isTimeOrNot(watch()?.endAt)}
                     value={isTimeOrNot(watch()?.endAt)}
                     onChange={(event) => {
                        const value = event.target.value
                        const sliced = watch()?.endAt?.slice(0, 11)
                        setValue('endAt', sliced + (value !== '' ? value : '00:00') + ':00+08:00')
                     }}
                  />
               </div>
            </StyledAction>
         </WrapperBox>
         <WrapperBox padding="25px">
            <SelectProduct control={control} />
         </WrapperBox>
      </form>
   )
}

const StyledTimeInput = styled.input`
   height: 36px;
   align-self: end;
   margin-bottom: 24px;
   border: 1px solid ${(props) => props.theme.borderColor};
   border-radius: 8px;
   &:disabled {
      cursor: not-allowed;
      opacity: 0.7;
   }
`

export default Action

const StyledTabs = styled.div`
   position: sticky;
   top: 0;
   left: 0;
   z-index: 4;
   background-color: ${(props) => props.theme.boxBackground};
`

const StyledAction = styled.div`
   padding: 25px 30px;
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
