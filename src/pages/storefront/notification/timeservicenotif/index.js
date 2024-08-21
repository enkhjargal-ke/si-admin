import React, { useEffect } from 'react'
import Header from 'components/layouts/Header'
import { useParams } from 'react-router-dom'
import { WrapperBox } from 'utils/elements/Styles'
import { IoClose } from 'react-icons/io5'
import { TextInput, Button, Switch } from 'components/custom'
import { IoAdd } from 'react-icons/io5'
import { Controller, useForm, useFieldArray } from 'react-hook-form'
import { validPhoneNum } from 'utils/setErroToInput'
import { useMutation, useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import { qKey } from 'utils/config/queryKeys'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'
import { StyledForm } from 'pages/storefront/orders/MainConfig'

const initial = { sms_notif_enabled: false, sms_notif_numbers: [] }

const MainConfig = (props) => {
   const { storeid } = useParams()
   const { data, refetch, isFetchedAfterMount } = useQuery({
      queryKey: [qKey.services, storeid],
      queryFn: () => request({ mainUrl: window.urls.order, url: `app_config/${storeid}`, fullResponse: true }),
   })

   const {
      control,
      handleSubmit,
      reset,
      formState: { isDirty },
   } = useForm({ defaultValues: initial, mode: 'all' })

   const { fields, append, remove } = useFieldArray({ control, name: 'sms_notif_numbers' })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            url: `app_config${data?.data ? `/${storeid}` : ``}`,
            method: data?.data ? 'put' : 'post',
            body: body,
            fullResponse: true,
            successAlert: true,
         }),
      onSuccess: (resdata) => {
         refetch()
         reset({ ...resdata?.data, sms_notif_numbers: resdata?.data?.sms_notif_numbers?.map((val) => ({ value: val })) ?? [] } ?? initial)
      },
   })

   useEffect(() => {
      if (isFetchedAfterMount) {
         reset({ ...data?.data, sms_notif_numbers: data?.data?.sms_notif_numbers?.map((val) => ({ value: val })) ?? [] } ?? initial)
      }
   }, [isFetchedAfterMount])

   function submitAction(data) {
      mutate({
         ...data,
         web_id: storeid,
         sms_notif_numbers: data.sms_notif_numbers?.map((item) => item.value),
      })
   }

   return (
      <>
         <Header protectedKey={permissionKey.order_config} headerAsset={props?.headerAsset} title={props.name} />
         <PermissionWrapper size="lg" accessKey={permissionKey.order_config}>
            <WrapperBox padding="25px 40px">
               <StyledForm onSubmit={handleSubmit(submitAction)}>
                  <div className="main_sector_order">
                     <div className="sms_config">
                        <Controller
                           control={control}
                           name="sms_notif_enabled"
                           render={({ field }) => {
                              return <Switch checked={field.value} onChange={(value) => field.onChange(value)} label="Хүлээн авах нь нээлттэй эсэх" />
                           }}
                        />
                        <div className="numbers_list">
                           {fields?.map((item, index) => {
                              return (
                                 <div key={item.id} className="number_item">
                                    <span className="count">{index + 1}.</span>
                                    <TextInput
                                       control={control}
                                       name={`sms_notif_numbers[${index}].value`}
                                       onlyInp
                                       placeholder="Утасны дугаараа оруулна уу"
                                       rules={{
                                          required: 'Утасны дугаараа оруулна уу',
                                          ...validPhoneNum,
                                       }}
                                    />
                                    <div className="close_btn" onClick={() => remove(index)}>
                                       <IoClose />
                                    </div>
                                 </div>
                              )
                           })}
                           <Button onClick={() => append({ value: '' })} width="100%" fullradius variant="secondary" type="button">
                              <IoAdd /> Дугаар нэмэх
                           </Button>
                        </div>
                     </div>
                  </div>

                  <Button disabled={!isDirty} loading={isLoading} type="submit">
                     Хадгалах
                  </Button>
               </StyledForm>
            </WrapperBox>
         </PermissionWrapper>
      </>
   )
}

export default MainConfig
