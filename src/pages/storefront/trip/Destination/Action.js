import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import request from 'utils/request'
import { useMutation, useQuery } from '@tanstack/react-query'
import { TextInput, Button, Skeleton, Dialog } from 'components/custom'
import styled from 'styled-components'
import DeleteContent from 'components/DeleteContent'
import SetErrorToInput from 'utils/setErroToInput'
import { qKey } from 'utils/config/queryKeys'
import { CiTrash } from 'react-icons/ci'
import { MdCheck } from 'react-icons/md'

const initial = { name: '' }
function Action({ select, setSelect, refetch }) {
   const {
      handleSubmit,
      control,
      reset,
      setError,
      formState: { isDirty },
   } = useForm({ defaultValues: initial })
   const [confirm, setConfirm] = useState(false)
   const isUpdate = select?.type !== 'add'
   useEffect(() => {
      if (!isUpdate) {
         reset(initial)
      }
   }, [select?.type])

   const { isLoading: fetchLoad } = useQuery({
      enabled: Boolean(select?.data?.id),
      queryKey: [`${qKey.trip}-destination/${select?.data?.id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.trip}-destination/${select?.data?.id}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id })
      },
   })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: isUpdate ? body.method ?? 'put' : 'post',
            url: `${qKey.trip}-destination${isUpdate ? `/${select.data.id}` : ``}`,
            body: body,
            successAlert: true,
         }),
      onError: (err) => SetErrorToInput(err, setError),
      onSuccess: () => {
         refetch()
         setConfirm(false)
         setSelect({ isOpen: false })
      },
   })

   return (
      <StyledCategory
         // onSubmit={handleSubmit((data) => mutate(data))}
         onSubmit={(e) => {
            e.stopPropagation()
            handleSubmit((data) => mutate(data))(e)
         }}
      >
         {' '}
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
               <div className="row">
                  <TextInput label="Газрын нэр" onlyInp name="name" control={control} rules={{ required: 'Газрын нэр ээ оруулна уу' }} placeholder="Газрын нэр..." />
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
      </StyledCategory>
   )
}

export default Action
const StyledCategory = styled.form`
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
   .row {
      display: grid;
      align-items: center;
      grid-template-columns: 1fr auto;
      gap: 25px;
      margin-bottom: 25px;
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
