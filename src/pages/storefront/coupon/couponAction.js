import React, { useEffect, useState } from 'react'
import Header from 'components/layouts/Header'
import RouteHeader from 'components/RouteHeader'
import { GoArrowLeft } from 'react-icons/go'
import { TfiCheck } from 'react-icons/tfi'
import { Button, TextInput, SelectInput, Popover, Checkbox } from 'components/custom'
import { CardTitle } from '../products/ProductAction'
import { useMutation, useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import HeadAction from '../products/container/HeadAction'
import { WrapperBox } from 'utils/elements/Styles'
import { useParams, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { useForm } from 'react-hook-form'
import { DayPicker } from 'react-day-picker'
import { mn } from 'date-fns/locale'
import { StyledDatePick } from '../dashboard/DahsboardHeader'
import { IoIosArrowRoundForward } from 'react-icons/io'
import { Date as DateSvg } from 'components/custom/assets/svgs'
import { formatISO, startOfDay, endOfDay, getYear } from 'date-fns'
import { formatDateToCustomISO } from 'utils/config/CustomTimeZone'
import CouponCodes from './CouponCodes'
import { qKey } from 'utils/config/queryKeys'

const initial = {
   coupon_type: 'discount', //[ discount, free_shipping, x_y ]
   coupon_name: '',
   coupon_count: 0,

   discount_type: '', // [ fixed, percentage ] //fixed
   discount_value: '',

   start_date: formatISO(startOfDay(new Date()), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
   end_date: formatISO(endOfDay(new Date()), "yyyy-MM-dd'T'HH:mm:ss'Z'"),

   min_subtotal: 0, // eniig margaash asuuna
   limit_total_uses: 0,
   limit_one_per_user: false,

   // temp use for ckeckbox only usage of frontend
   limit_total_uses_active: false,
}

// percentage - gej yvuulj baihad 100 gaas baga baij bolohgui gesen error ogj bn
// &sort=created::desc - not working

export const rewardType = [
   { value: 'fixed', label: ' Тогтмол дүнгээр - ₮' },
   { value: 'percentage', label: 'Хувиар - %' },
]

// "min_subtotal": 0,

const CouponAction = () => {
   const { typeid } = useParams()
   const navigate = useNavigate()
   const isUpdate = typeid !== 'create'
   const [isOpen, setIsOpen] = useState(false)
   const { handleSubmit, control, watch, setValue, reset } = useForm({ defaultValues: initial })

   const { data, isFetchedAfterMount, isRefetching } = useQuery({
      enabled: isUpdate,
      queryKey: [qKey.coupon_config, typeid],
      queryFn: () => request({ mainUrl: window.urls.order, url: `coupon-config/${typeid}` }),
   })

   useEffect(() => {
      if (isFetchedAfterMount) {
         reset({
            ...data,
            limit_total_uses_active: data?.limit_total_uses > 0,
            start_date: formatDateToCustomISO(new Date(data?.start_date))?.replace(' undefined', ''),
            end_date: formatDateToCustomISO(new Date(data?.end_date))?.replace(' undefined', ''),
         })
      }
   }, [isFetchedAfterMount, isRefetching])

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            body: body,
            method: body?.method === 'delete' ? body?.method : isUpdate ? 'put' : 'post',
            url: `coupon-config${isUpdate ? (body?.method === 'delete' ? `/${typeid}` : `/config/${typeid}`) : ``}`,
         }),
      onSuccess: () => {
         navigate(-1)
      },
   })

   //  const betweenDuration = intervalToDuration({ start: watch('start_date'), end: watch('end_date') })

   const onSubmit = (data) => {
      mutate(data)
   }

   return (
      <StyledCouponAction onSubmit={handleSubmit(onSubmit)}>
         <Header
            title={
               <RouteHeader
                  height="auto"
                  data={[
                     { title: 'Купон', onClick: () => navigate(-1) },
                     {
                        title: isUpdate ? `Купон нэр` ?? '...' : 'Купон үүсгэх',
                        isActive: true,
                     },
                  ]}
               />
            }
            btntext="Хадгалах"
            htmlType="submit"
            Icon={isUpdate ? TfiCheck : null}
            headAction={
               <HeadAction
                  {...{ mutate, isLoading, isUpdate }}
                  addition={
                     <Button type="button" icon={<GoArrowLeft />} onClick={() => navigate(-1)} variant="secondary">
                        Болих
                     </Button>
                  }
               />
            }
         />
         <div className="parent">
            <div className="main_sectors">
               <WrapperBox margin="0px 0px 25px 0px" padding="25px" className="wrap_flex">
                  <TextInput label="Купоны нэр" rules={{ required: 'Купоны нэр...' }} placeholder="Нэр..." control={control} name="coupon_name" onlyInp />
                  <TextInput
                     label="Купоны тоо ширхэг"
                     rules={{
                        required: 'Купоны тоо ширхэг...',
                        validate: (value) => (value < 1 ? 'Хамгийн багадаа 1 байх боломжтой' : null),
                     }}
                     disabled={isUpdate}
                     placeholder="Тоо..."
                     control={control}
                     name="coupon_count"
                     type="number"
                     onlyInp
                     tooltip="Энэхүү өгөгдсөн тоо бүрээр купон код GENERATE - хийж өгнө"
                  />
               </WrapperBox>

               <WrapperBox margin="0px 0px 25px 0px" padding="0px">
                  <CardTitle>Үнэ цэнэ</CardTitle>
                  <div className="price_section">
                     <SelectInput control={control} name="discount_type" rules={{ required: 'Төрөл сонгоно уу' }} isLoading={isLoading} label="Төрөл" options={rewardType} onlyInp />

                     <TextInput
                        addonAfter={watch('discount_type') === 'percentage' ? '%' : '₮'}
                        rules={{ required: ` ${watch('discount_type') === 'percentage' ? `Бодох хувь` : `Тогтмол дүн`} оруулна уу` }}
                        control={control}
                        name="discount_value"
                        type="number"
                        label={`${watch('discount_type') === 'percentage' ? `Бодох хувь` : `Тогтмол дүн`}`}
                        onlyInp
                     />
                  </div>
               </WrapperBox>

               <WrapperBox margin="0px 0px 25px 0px" padding="0px">
                  <CardTitle>Хүчинтэй хугацаа</CardTitle>
                  <div className="price_section">
                     <Popover
                        align="center"
                        side="bottom"
                        sideOffset={10}
                        open={isOpen}
                        onOpenChange={setIsOpen}
                        content={
                           <StyledDatePick>
                              <div className="main_sector">
                                 <div className="action_of_calendar">
                                    <div className="custom_picker">
                                       <DayPicker
                                          mode="range"
                                          captionLayout="dropdown-buttons"
                                          locale={mn}
                                          numberOfMonths={2}
                                          fromYear={getYear(new Date())}
                                          disabled={[{ before: new Date() }]}
                                          defaultMonth={watch('start_date')}
                                          // max={31}
                                          selected={{ from: watch('start_date'), to: watch('end_date') }}
                                          onSelect={(value) => {
                                             if (!value) {
                                                setValue('end_date', formatISO(endOfDay(watch('start_date')), "yyyy-MM-dd'T'HH:mm:ss'Z'"))
                                                return
                                             }
                                             if (!value?.to) {
                                                setValue('start_date', formatISO(startOfDay(value.from), "yyyy-MM-dd'T'HH:mm:ss'Z'"))
                                                return
                                             }
                                             setValue('start_date', formatISO(startOfDay(value.from), "yyyy-MM-dd'T'HH:mm:ss'Z'"))
                                             setValue('end_date', formatISO(endOfDay(value.to), "yyyy-MM-dd'T'HH:mm:ss'Z'"))
                                          }}
                                       />
                                    </div>
                                 </div>
                              </div>
                           </StyledDatePick>
                        }
                     >
                        <div className="date_select">
                           <div className="values">
                              <>
                                 <span>{watch('start_date')?.slice(0, 10)}</span>
                                 <IoIosArrowRoundForward />
                                 <span> {watch('end_date')?.slice(0, 10)}</span>
                              </>
                           </div>
                           <DateSvg />
                        </div>
                     </Popover>
                  </div>
               </WrapperBox>
               <WrapperBox margin="0px 0px 25px 0px" padding="0px">
                  <CardTitle>Хэрэглээний хязгаарлалт</CardTitle>
                  <div className="limit_section">
                     <TextInput
                        label="Доод хасагдах дүн"
                        rules={{
                           required: 'Доод хасагдах дүн...',
                           validate: (value) => (value < 0 ? 'Хамгийн багадаа 0 байх боломжтой' : null),
                        }}
                        addonBefore={'₮'}
                        placeholder="Дүн..."
                        control={control}
                        name="min_subtotal"
                        type="number"
                        // tooltip="Энэхүү өгөгдсөн тоо бүрээр купон код GENERATE - хийж өгнө"
                     />

                     <Checkbox
                        checked={watch('limit_total_uses_active')}
                        onChange={(e) => {
                           setValue('limit_total_uses_active', e)
                        }}
                        label="Купоны дахин ашиглах нийт тоо"
                     />

                     {watch('limit_total_uses_active') && (
                        <TextInput
                           rules={{
                              validate: (value) => (value < 2 ? 'Хамгийн багадаа 2 байх боломжтой' : null),
                           }}
                           placeholder="Тоо..."
                           control={control}
                           name="limit_total_uses"
                           type="number"
                        />
                     )}

                     <Checkbox checked={watch('limit_one_per_user')} onChange={(e) => setValue('limit_one_per_user', e)} label="Хэрэглэгч бүр дээр ганц удаа ашиглана" />
                  </div>
               </WrapperBox>

               {isUpdate && <CouponCodes data={watch()} />}
            </div>
            <div className="right_sector">
               <WrapperBox padding="0px">
                  <CardTitle>Хураангуй</CardTitle>
                  <div className="right_child">
                     <ul>
                        {watch('discount_value') && watch('discount_type') && (
                           <li>
                              {watch('discount_value')} {watch('discount_type') === 'percentage' ? '%' : '₮'} - ын хөнгөлөлт
                           </li>
                        )}

                        {/* <li>{betweenDuration?.days ? `${(betweenDuration.months * 30)??0 + betweenDuration?.days} - өдрийн` : `${betweenDuration?.hours} - цагийн`} хүчинтэй хугацаатай</li> */}

                        <li>{watch('limit_total_uses') > 1 ? `Купоныг ${watch('limit_total_uses')} - удаа дахин ашиглана` : `Купоныг дахин ашиглах боломжгүй`}</li>
                        <li>{watch('limit_one_per_user') ? `Нэг хэрэглэгч 1 удаа ашиглана` : `Нэг хэрэглэгч олон удаа ашиглана`}</li>
                     </ul>
                  </div>
               </WrapperBox>
            </div>
         </div>
      </StyledCouponAction>
   )
}

export default CouponAction

const StyledCouponAction = styled.form`
   margin-bottom: 50px;
   .parent {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: ${(props) => props.theme.cardsGap}px;

      .main_sectors {
         grid-column: span 8 / auto;
         .wrap_flex {
            display: flex;
            gap: 30px;
         }
         .limit_section {
            padding: 25px;
            display: flex;
            flex-direction: column;
            gap: 12px;
         }
         .price_section {
            display: flex;
            gap: 30px;
            padding: 25px;
         }

         .date_select {
            width: 320px;
            height: 44px;
            border-radius: ${(props) => props.theme.halfBorderRadius};
            cursor: pointer;
            padding: 10px 15px;
            display: flex;
            justify-content: space-between;
            border: 1px solid ${(props) => props.theme.borderColor};
            align-items: center;
            gap: 16px;
            font-size: ${(props) => props.theme.fs3};
            font-weight: ${(props) => props.theme.fontBold};
            color: ${(props) => props.theme.textColor};
            background-color: ${(props) => props.theme.boxBackground};
            .values {
               display: flex;
               align-items: center;
               gap: 30px;
            }
            &:hover {
               background-color: ${(props) => props.theme.inputBackground};
            }
            svg {
               color: ${(props) => props.theme.lightTextColor};
               font-size: 18px;
            }
         }
      }
      .right_sector {
         grid-column: span 4 / auto;
         .right_child {
            padding: 25px;
            padding-left: 40px;
            font-weight: 500;
            ul {
               li {
                  font-size: ${(props) => props.theme.fs2};
                  color: ${(props) => props.theme.lightTextColor};
                  margin-bottom: 15px;
               }
            }
         }
      }
   }
`
