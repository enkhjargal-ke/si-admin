import React, { useEffect } from 'react'
import { useMutation } from '@tanstack/react-query'
import request from 'utils/request'
import { useForm } from 'react-hook-form'
import { Button, TextInput } from 'components/custom'

const UserAction = ({ select, handle }) => {
   const { handleSubmit, control, reset } = useForm({ defaultValues: { vipCardNumber: '' } })

   useEffect(() => {
      // daraa ene seo g zas media ntr tei ni`
      reset(select.data)
   }, [])

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.userservice,
            url: `user/update`,
            method: 'patch',
            body: { ...body, ...select.data },
         }),
      onSuccess: () => handle(false),
   })

   //  const submitHandle = (data) => {
   //     mutate(body)
   //  }

   return (
      <form onSubmit={handleSubmit((data) => mutate(data))} className="handle_body">
         <TextInput label="Vip дугаар" name="vipCardNumber" control={control} rules={{ required: 'Vip дугаар ээ оруулна уу' }} placeholder="Vip дугаар" />

         <div className="button_footer">
            <Button loading={isLoading} type="submit">
               Хадгалах
            </Button>
         </div>
      </form>
   )
}

export default UserAction
