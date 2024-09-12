import React, { useEffect, useState } from 'react'
import { TextInput, Button, Dialog, Skeleton, SelectInput, DatePicker } from 'components/custom'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import styled from 'styled-components'
import { CiTrash } from 'react-icons/ci'
import { MdCheck } from 'react-icons/md'
import { qKey } from 'utils/config/queryKeys'
import DeleteContent from 'components/DeleteContent'
import SetErrorToInput from 'utils/setErroToInput'
import moment from 'moment'
import { useNavigate, useParams } from 'react-router-dom'

const initial = {
   tripId: '',
   startDate: '',
   endDate: '',
   price: {
      adult: 0,
      child: 0,
      infant: 0,
   },
   slots: 0,
}
function Action({ setSelect, select, refetch, tripId }) {
   const isUpdate = select?.type !== 'add'
   const [confirm, setConfirm] = useState(false)
   const { storeid } = useParams()
   const navigate = useNavigate()
   const {
      handleSubmit,
      control,
      reset,
      setError,
      formState: { isDirty },
   } = useForm({ defaultValues: initial })

   useEffect(() => {
      if (!isUpdate) {
         reset({ ...initial, tripId: tripId ?? '' })
      }
   }, [select?.type])

   const { isLoading: fetchLoad } = useQuery({
      enabled: Boolean(select?.data?.id),
      queryKey: [`${qKey.trip}-schedule/${select?.data?.id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.trip}-schedule/${select?.data?.id}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id })
      },
   })

   const { data: trips, isLoading: isLoadingTrips } = useQuery({
      queryKey: [`${qKey.trip}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.trip}`,
            searchParams: {
               page: 1,
               size: 1000,
            },
            method: 'get',
         }),
   })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: isUpdate ? body.method ?? 'put' : 'post',
            url: `${qKey.trip}-schedule${isUpdate ? `/${select.data.id}` : ``}`,
            body: body,
            successAlert: true,
         }),
      onError: (err) => SetErrorToInput(err, setError),
      onSuccess: () => {
         refetch && refetch()
         setConfirm(false)
         setSelect({ isOpen: false })
         tripId && navigate(`/webspaces/${storeid}/trip`)
      },
   })

   const onHandle = (data) => {
      data.startDate = moment(data?.startDate).format('YYYY-MM-DD')
      data.endDate = moment(data?.endDate).format('YYYY-MM-DD')
      mutate(data)
   }

   return (
      <StyledC
         onSubmit={(e) => {
            e.stopPropagation()
            handleSubmit(onHandle)(e)
         }}
      >
         <div className="button_header">
            {select?.data?.id ? (
               <Button onClick={() => setConfirm(true)} icon={<CiTrash />} danger>
                  Устгах
               </Button>
            ) : (
               <div />
            )}
            <Button icon={<MdCheck />} disabled={!isDirty} loading={isLoading} type="submit">
               Хадгалах
            </Button>
         </div>
         {isUpdate && fetchLoad ? (
            <div className="loading">
               <Skeleton width="100%" height="40px" />
               <Skeleton width="100%" height="220px" />
            </div>
         ) : (
            <>
               <SelectInput
                  isLoading={isLoadingTrips}
                  label="Аялал"
                  control={control}
                  name={`tripId`}
                  isClearable={false}
                  rules={{ required: true }}
                  isDisabled={tripId ? true : isUpdate ? true : false}
                  options={trips?.data?.map((item) => ({ value: item._id, label: item?._source?.name })) ?? []}
               />
               <div className="half_row">
                  <DatePicker label="Эхлэх огноо" name={`startDate`} control={control} rules={{ required: 'Огноо оруулна уу' }} />
                  <DatePicker label="Дуусах огноо" name={`endDate`} control={control} rules={{ required: 'Огноо оруулна уу' }} />
               </div>
               <div className="three_row">
                  <TextInput type="number" addonAfter="₮" name={`price.adult`} label="Том хүн" placeholder="Том хүн" rules={{ required: true }} control={control} />
                  <TextInput type="number" addonAfter="₮" name={`price.child`} label="Хүүхэд" placeholder="Хүүхэд" rules={{ required: true }} control={control} />
                  <TextInput type="number" addonAfter="₮" name={`price.infant`} label="Нярай" placeholder="Нярай" rules={{ required: true }} control={control} />
               </div>
               <div className="row">
                  <TextInput type="number" name={`slots`} label="Нийт тоо" placeholder="" rules={{ required: true }} control={control} />
               </div>
            </>
         )}
         <Dialog depth={1} open={confirm} onCancel={() => setConfirm(false)}>
            <DeleteContent
               isLoading={isLoading}
               handle={() =>
                  mutate(
                     { method: 'delete' },
                     {
                        onSuccess: () => (setSelect({ isOpen: false }), refetch()),
                     }
                  )
               }
            />
         </Dialog>
      </StyledC>
   )
}

export default Action
const StyledC = styled.form`
   padding: 20px 30px;
   .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 25px;
      gap: 8px;
      .self {
         display: flex;
         align-items: center;
         gap: 8px;
         font-size: ${(props) => props.theme.fs2};
         color: ${(props) => props.theme.lightTextColor};
         font-weight: ${(props) => props.theme.fontSemiBold};
         svg {
            font-size: 20px;
         }
      }
   }
   .loading {
      display: flex;
      flex-direction: column;
      gap: 25px;
   }
   .three_row {
      display: grid;
      align-items: center;
      grid-template-columns: 1fr 1fr 1fr;
      grid-gap: 10px;
   }
   .half_row {
      display: grid;
      align-items: center;
      grid-template-columns: 1fr 1fr;
      margin-bottom: 25px;
      grid-gap: 20px;
   }
   .button_header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0px 0px 30px 0px;
      background-color: ${(props) => props.theme.boxBackground};
      // border-bottom:1px solid ${(props) => props.theme.sectionBorderColor};
   }
`
