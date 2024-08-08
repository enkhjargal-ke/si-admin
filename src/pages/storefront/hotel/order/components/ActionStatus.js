import { useMutation, useQuery } from '@tanstack/react-query'
import { Button, SelectInput, TextInput } from 'components/custom'
import React from 'react'
import { useForm } from 'react-hook-form'
import { GoArrowLeft } from 'react-icons/go'
import { TfiCheck } from 'react-icons/tfi'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import messageAlert from 'utils/MessageAlert'
import request from 'utils/request'
import { statusTranslate } from '../Action'
const initial = {
   status: '',
   note: '',
}

const ActionStatus = ({ select, setSelect, refetch }) => {
   const statusOptions = [
      // { label: statusTranslate['payment_pending'], value: 'payment_pending' },
      { label: statusTranslate['success'], value: 'success' },
      { label: statusTranslate['checked_in'], value: 'checked_in' },
      { label: statusTranslate['checked_out'], value: 'checked_out' },
   ]
   const { handleSubmit, control, reset } = useForm({ defaultValues: initial })

   const { isLoading: isLoadingOrder } = useQuery({
      queryKey: [`${qKey.reservation}/${select?.id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: `${qKey.reservation}/${select?.id}`,
         }),
      onSuccess: (resdata) => {
         reset({ status: resdata?.status, note: '' })
      },
   })

   const { mutate, isLoading } = useMutation({
      mutationFn: (data) =>
         request({
            mainUrl: window.urls.order,
            method: 'post',
            url: `${qKey.reservation}/status/${select?.id}`,
            body: data ?? {},
         }),
      onSuccess: () => {
         setSelect({ isOpen: false, id: '', type: '' })
         messageAlert('Хүсэлт амжилттай')
         refetch()
      },
   })

   const onSubmit = (data) => {
      mutate(data)
   }
   return (
      <StyledC onSubmit={handleSubmit(onSubmit)}>
         <div className="half_row">
            <SelectInput isLoading={isLoadingOrder} label="Төлөв" control={control} name="status" isClearable={false} options={statusOptions} rules={{ required: true }} />
            <TextInput name="note" type="textarea" label="Тайлбар" control={control} placeholder="Тайлбар..." rules={{ required: true }} />
         </div>
         <div className="footer">
            <Button icon={<GoArrowLeft />} onClick={() => setSelect({ isOpen: false })} variant="secondary">
               Болих
            </Button>
            <Button loading={isLoading} variant="primary" icon={<TfiCheck />} type="submit">
               Хадгалах
            </Button>
         </div>
      </StyledC>
   )
}

export default ActionStatus
const StyledC = styled.form`
   .half_row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 40px;
   }
   .footer {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
   }
`
