import React, { useEffect, useState } from 'react'
import Header from 'components/layouts/Header'
import { useParams } from 'react-router-dom'
import { Empty as EmptySVG } from 'components/svgs/advanced'
import EmptyState from 'components/EmptyState'
import { WrapperBox } from 'utils/elements/Styles'
import { IoClose } from 'react-icons/io5'
import { TextInput, Button, Switch } from 'components/custom'
import { IoAdd } from 'react-icons/io5'
import { Controller, useForm, useFieldArray } from 'react-hook-form'
import { EditNotif } from 'components/svgs/menu' // Monitoring
import styled from 'styled-components'
import { validPhoneNum } from 'utils/setErroToInput'
import { useMutation, useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import { CommaToPrice } from '../../../utils/CellRenders'
import { qKey } from 'utils/config/queryKeys'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'

const initial = { delivery_price: '', delivery_price_threshold: '', sms_notif_enabled: false, sms_notif_numbers: [] }

const MainConfig = (props) => {
   const [success, setSuccess] = useState(false)
   const { storeid } = useParams()
   const { data, refetch, isFetchedAfterMount } = useQuery({
      queryKey: [qKey.orderconfig, storeid],
      queryFn: () => request({ mainUrl: window.urls.order, url: `config/${storeid}`, fullResponse: true }),
   })

   const {
      control,
      handleSubmit,
      reset,
      formState: { isDirty },
   } = useForm({ defaultValues: initial, mode: 'all' })

   // const { setWarnAssets } = useWarning();
   const { fields, append, remove } = useFieldArray({ control, name: 'sms_notif_numbers' })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            url: `config${data?.data ? `/${storeid}` : ``}`,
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
         order_number_prefix: data.order_number_prefix ?? 'BB',
         delivery_price: CommaToPrice(data.delivery_price),
         delivery_price_threshold: CommaToPrice(data.delivery_price_threshold),
         sms_notif_numbers: data.sms_notif_numbers?.map((item) => item.value),
      })
   }

   const propsValue = !data?.data && !success ? { btntext: `${props.name} оруулах`, onClick: () => setSuccess(true) } : {}

   // delivery_price_threshold - 0 ued yahiig medehgui bn
   // left menu deer anhaaruulga hii

   return (
      <>
         <Header protectedKey={permissionKey.order_config} headerAsset={props?.headerAsset} title={props.name} {...propsValue} />
         <PermissionWrapper size="lg" accessKey={permissionKey.order_config}>
            {!data?.data && !success ? (
               <EmptyState icon={<EmptySVG />} action={() => setSuccess(true)} title={`${props.name} байхгүй байна`} actionTitle={`${props.name} оруулах`} />
            ) : (
               <WrapperBox padding="25px 40px">
                  <StyledForm onSubmit={handleSubmit(submitAction)}>
                     <div className="main_sector_order">
                        <div className="row">
                           <TextInput
                              control={control}
                              isNumeric
                              name="delivery_price"
                              label="Хүргэлтийн үнэ"
                              placeholder="Хүргэлтийн үнэ"
                              rules={{ required: 'Хүргэлтийн үнэ оруулна уу' }}
                           />
                           <TextInput
                              control={control}
                              isNumeric
                              name="delivery_price_threshold"
                              label="Үнэгүй хүргүүлэх боломжтой доод үнийн дүн"
                              placeholder="Үнэгүй хүргүүлэх боломжтой доод үнийн дүн"
                              tooltip="Энэхүү оруулсан дүнгээс дээш захиалга хийхэд хүргэлт үнэгүй болно"
                              rules={{
                                 required: 'Үнэгүй хүргүүлэх боломжтой доод үнийн дүн оруулна уу',
                              }}
                           />
                        </div>
                        <div className="sms_config">
                           <div className="title">
                              <EditNotif /> Захиалгын мэдэгдэл хүлээн авах
                           </div>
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
            )}
         </PermissionWrapper>
      </>
   )
}

export default MainConfig

export const StyledForm = styled.form`
   display: flex;
   flex-direction: column;
   .main_sector_order {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      .sms_config {
         .numbers_list {
            // padding:0px 0px;
            margin-top: 20px;
            display: flex;
            flex-direction: column;
            gap: 14px;
            .am_btn {
               margin-top: 0px;
            }
            .number_item {
               display: flex;
               align-items: center;
               gap: 12px;
               font-size: ${(props) => props.theme.fs2};
               font-weight: ${(props) => props.theme.fontSemiBold};
               padding: 6px 3px;
               .count {
                  color: ${(props) => props.theme.lightTextColor};
                  font-weight: 400;
               }
               .close_btn {
                  margin-left: auto;
                  width: 20px;
                  height: 20px;
                  border-radius: 50%;
                  border: 1px solid ${(props) => props.theme.sectionBorderColor};
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  cursor: pointer;
                  color: ${(props) => props.theme.lightTextColor};
                  &:hover {
                     background-color: ${(props) => props.theme.lightMainColor};
                  }
               }
            }
         }
         .title {
            margin-bottom: 25px;
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: ${(props) => props.theme.fs3};
            font-weight: ${(props) => props.theme.fontSemiBold};
            color: ${(props) => props.theme.lightTextColor};
            svg {
               fill: ${(props) => props.theme.lightTextColor};
            }
         }
      }
   }
   .am_btn {
      margin-top: 25px;
      margin-left: auto;
   }
`
