import { Button, TextInput, Switch, TagActive, SelectInput, Skeleton } from 'components/custom'
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import styled from 'styled-components'
import { LuEqual } from 'react-icons/lu'
import { useMutation, useQuery } from '@tanstack/react-query'
import request, { useReFetch } from 'utils/request'
import { FcExpired } from 'react-icons/fc'
import { IoNotificationsOutline } from 'react-icons/io5'
import { qKey } from 'utils/config/queryKeys'

export const RedeemAction = ({ earnData, select, afterSuccess }) => {
   const { control, handleSubmit, reset } = useForm({ defaultValues: { tier_id: earnData.tier_id, point: '', value: '' } })
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            successAlert: true,
            mainUrl: window.urls.order,
            url: !select?.data ? `loyalty-config/redeem/create` : `loyalty-config/redeem/update/${select?.data?.id}`,
            method: select?.data?.id ? 'put' : 'post',
            body: body,
         }),
      onSuccess: () => {
         afterSuccess?.()
         useReFetch(qKey.redeem_config)
      },
   })

   useEffect(() => {
      if (select?.data) {
         reset(select?.data)
      }
   }, [select.isOpen])

   const onSubmit = (data) => {
      mutate(data)
   }

   return (
      <StyledRedeemAction onSubmit={handleSubmit(onSubmit)}>
         <div className="action_par">
            <TextInput
               onlyInp
               control={control}
               label="Оноо"
               rules={{ required: 'Оноо гоо оруулна уу', min: { value: 1, message: '1 ба түүнээс дээш утга ашиглана уу' } }}
               placeholder="Оноо"
               name="value"
               type="number"
            />
            <LuEqual />
            <TextInput
               onlyInp
               control={control}
               label="Хөнгөлөлт үнийн дүнгээр"
               rules={{ required: 'Үнээ оруулна уу', min: { value: 1, message: '1 ба түүнээс дээш утга ашиглана уу' } }}
               placeholder="Үнэ"
               name="point"
               addonBefore="₮"
               type="number"
            />
         </div>

         <div className="btn_par">
            <Button loading={isLoading} type="submit">
               Хадгалах
            </Button>
         </div>
      </StyledRedeemAction>
   )
}

const StyledRedeemAction = styled.form`
   .content_parent {
      margin-bottom: 25px;
      .label {
         margin-bottom: 9px;
      }
      .content {
         display: grid;
         grid-template-columns: 1fr 34px;
         align-items: center;
         grid-gap: 25px;
         img {
            height: 34px;
            object-fit: contain;
            border-radius: 10px;
         }
      }
   }
   textarea {
      min-height: 200px;
   }
   .action_par {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      gap: 20px;
      svg {
         margin-top: 18px;
      }
   }
   .btn_par {
      padding-top: 30px;
      width: 100%;
      display: flex;
      justify-content: flex-end;
   }
`

// {
// "expiry_duration_in_day": 0,
// "expiry_notif_enabled": true,
// "expiry_notif_in_day": 0
//  }
export const ExpiryConfig = ({ select, afterSuccess }) => {
   const { control, handleSubmit, reset, watch, setValue } = useForm({ defaultValues: { expiry_duration_in_day: '', expiry_notif_enabled: true, expiry_notif_in_day: 0 } })
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            url: !select?.data ? `loyalty-config/config/create` : `loyalty-config/config/update/${select?.data?.id}`,
            method: select?.data?.id ? 'put' : 'post',
            body: body,
            successAlert: true,
         }),
      onSuccess: () => {
         afterSuccess?.()
         useReFetch(qKey.expiry_config)
      },
   })

   useEffect(() => {
      if (select?.data) {
         reset(select?.data)
      }
   }, [select.isOpen])

   const onSubmit = (data) => {
      mutate(data)
   }

   return (
      <StyledRedeemAction onSubmit={handleSubmit(onSubmit)}>
         <TextInput
            control={control}
            label="Хүчинтэй хугацаа (Өдөр)"
            rules={{ required: 'Хүчинтэй хугацаа оруулна уу', min: { value: 1, message: '1 ба түүнээс дээш утга ашиглана уу' } }}
            placeholder="Өдөр..."
            name="expiry_duration_in_day"
            type="number"
            addonBefore={<FcExpired />}
         />
         <TextInput
            control={control}
            label="Мэдэгдэл очих хугацаа (Өдөр)"
            rules={{ required: 'Үнээ оруулна уу', min: { value: 0, message: '1 ба түүнээс дээш утга ашиглана уу' } }}
            placeholder="Өдөр..."
            name="expiry_notif_in_day"
            type="number"
            addonBefore={<IoNotificationsOutline />}
         />
         <Switch checked={watch('expiry_notif_enabled')} onChange={(event) => setValue('expiry_notif_enabled', event)} label="Хүчинтэй хугацаа дуусахын өмнө мэдэгдэл илгээх эсэх" />
         <div className="btn_par">
            <Button loading={isLoading} type="submit">
               Хадгалах
            </Button>
         </div>
      </StyledRedeemAction>
   )
}

const items = [
   { key: '$fixed_reward_amount', local_key: '{{Тогтмол дүн}}' },
   { key: '$condition_value', local_key: '{{Нөхцөлт дүн}}' },
   { key: '$rate_reward_amount', local_key: '{{Хүртэх оноо}}' },
]

export const TranslationAction = ({ select, afterSuccess }) => {
   const { control, handleSubmit, reset, setValue, watch } = useForm({ defaultValues: { earn_config_id: '', translation: '', description: '', language: 'mn' } })

   const {
      data: earnData,
      isFetchedAfterMount,
      isLoading: earnLoading,
   } = useQuery({
      queryKey: [qKey.earn_list, watch('language')],
      queryFn: () => request({ mainUrl: window.urls.order, url: `loyalty-config/earn/id/${select?.data?.earn_config_id}`, lang: watch('language') }),
   })

   const { data, isFetching } = useQuery({ queryKey: ['language'], queryFn: () => request({ url: 'web/language/list' }) })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            url: `loyalty-config/translation`,
            method: 'post',
            body: body,
            successAlert: true,
            lang: watch('language'),
         }),
      onSuccess: () => {
         afterSuccess?.()
         useReFetch(qKey.earn_list)
      },
   })

   useEffect(() => {
      if (isFetchedAfterMount) {
         let temp = earnData?.translation?.translation ?? ''
         items.forEach((item) => {
            if (earnData?.translation?.translation?.includes(item.key)) {
               temp = earnData?.translation?.translation?.replaceAll(item.key, item.local_key)
            }
         })
         reset({ ...earnData?.translation, translation: temp, language: watch('language'), earn_config_id: select?.data?.earn_config_id })
      }
   }, [isFetchedAfterMount])

   const onSubmit = (data) => {
      let temp = data.translation
      items.forEach((item) => {
         if (data?.translation?.includes(item.local_key)) {
            temp = data?.translation?.replaceAll(item.local_key, item.key)
         }
      })

      mutate({ ...data, translation: temp })
   }

   return (
      <StyledRedeemAction onSubmit={handleSubmit(onSubmit)}>
         <div className="content_parent">
            <div className="label">Хэл сонгох*</div>
            <div className="content">
               <SelectInput
                  isLoading={isFetching}
                  onlyInp
                  isClearable={false}
                  control={control}
                  name="language"
                  options={data ?? []}
                  // onChange={(value) => selectCounty(value)}
                  selectValue="key"
                  selectLabel="name"
               />
               {watch('language') ? <img src={data?.find((item) => item.key === watch('language'))?.img} alt="" /> : <div />}
            </div>
         </div>

         {earnLoading ? (
            <>
               <Skeleton styles="margin-bottom:20px;" height="220px" />
               <Skeleton styles="margin-bottom:20px;" height="50px" />
               <Skeleton height="60px" />
            </>
         ) : (
            <>
               <TextInput control={control} label="Орчуулга" rules={{ required: 'Орчуулга оруулна уу' }} placeholder="Орчуулга..." name="translation" type="textarea" />

               <StyledItems>
                  {items?.map((item, index) => {
                     return (
                        <div key={index} onClick={() => setValue(`translation`, `${watch('translation')} ${item.local_key}`)}>
                           <TagActive className="active_tags">{item.local_key}</TagActive>
                        </div>
                     )
                  })}
               </StyledItems>

               <TextInput control={control} label="Тайлбар" placeholder="Тайлбар..." name="description" />
            </>
         )}

         <div className="btn_par">
            <Button loading={isLoading} type="submit">
               Хадгалах
            </Button>
         </div>
      </StyledRedeemAction>
   )
}

const StyledItems = styled.div`
   display: flex;
   gap: 18px;
   margin-bottom: 20px;

   .active_tags {
      padding: 5px 10px;
      font-size: 11px;
      cursor: pointer;
      &:hover {
         border: 1px solid ${(props) => props.theme.mainColor};
      }
   }
`
