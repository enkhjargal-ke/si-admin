import { useMutation, useQuery } from '@tanstack/react-query'
import { Button, DatePicker, Dialog, Switch, TextInput } from 'components/custom'
import Sticky from 'components/custom/utils/Sticky'
import Header from 'components/layouts/Header'
import RouteHeader from 'components/RouteHeader'
import ImagesAction from 'pages/storefront/products/container/ImagesAction'
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { GoArrowLeft } from 'react-icons/go'
import { TfiCheck } from 'react-icons/tfi'
import { useNavigate, useParams } from 'react-router-dom'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import { WrapperBox } from 'utils/elements/Styles'
import request, { useReFetch } from 'utils/request'
import { CardTitle } from '../property/Action'
import CreateMaster from '../ratePlan/component/CreateMaster'
import Amenties from './components/Amenties'
import ContinueManage from './components/ContinueManage'
import RoomKind from './components/RoomKind'
const initial = {
   propertyId: '',
   name: '',
   code: '',
   minStay: 0,
   maxStay: 0,
   maxGuestCount: 1,
   maxAdultGuestCount: 0,
   maxChildGuestCount: 0,
   bedCount: 0,
   bedroomCount: 0,
   bathroomCount: 0,
   dimension: 0,
   bedType: '',
   featureIds: [],
   image: '',
   images: [],
   lastAvailableDate: '',

   propertyName: '',
}
const Edit = () => {
   const {
      handleSubmit,
      control,
      reset,
      setValue,
      watch,
      formState: { isDirty },
   } = useForm({ defaultValues: initial })
   const navigate = useNavigate()
   const [manageConfirm, setManageConfirm] = useState({
      isShow: false,
      url: '',
   })
   const { roomTypeId, storeid } = useParams()
   const isNew = roomTypeId === 'new'
   const roomType = watch()
   const { isFetching } = useQuery({
      enabled: !isNew,
      queryKey: [qKey.reservationRoomType, roomTypeId],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationRoomType}/${roomTypeId}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id })
      },
      onError: () => {
         // navigate(`/webspaces/${storeid}/hotel/roomtype`)
      },
   })
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: body.method,
            url: `${qKey.reservationRoomType}${!isNew ? `/${roomTypeId}` : ``}`,
            body: body.data ?? {},
         }),
      onSuccess: (response) => {
         useReFetch(`${qKey.reservationRoomType}`)
         if (manageConfirm.isShow) {
            navigate(`/webspaces/${storeid}/reservation/roomType/${isNew ? response?._id : roomTypeId}/${manageConfirm.url}`)
         } else {
            navigate(`/webspaces/${storeid}/reservation/roomType`)
         }
      },
   })
   const handleManage = (url) => {
      if (isDirty || isNew) {
         setManageConfirm({ isShow: true, url })
      } else {
         navigate(`/webspaces/${storeid}/reservation/roomType/${roomTypeId}/${url}`)
      }
   }
   const validError = () => {
      setManageConfirm({ isShow: false, url: '' })
   }
   const calculateImages = () => {
      let length = 0
      if (roomType?.image) {
         length += 1
      }
      if (roomType?.images) {
         length += roomType?.images.length
      }
      return length
   }
   const handleContinue = (e) => {
      e.stopPropagation()
      handleSubmit((data) => {
         onSubmit(data)
      }, validError)(e)
   }
   const onSubmit = (data) => {
      mutate({ data: data, method: isNew ? `post` : `put` })
   }
   return (
      <StyledC onSubmit={handleSubmit(onSubmit)}>
         <Sticky stuckClasses="inscroll_header">
            <Header
               initialLoad={isFetching}
               isLoading={isLoading}
               className="header_v3"
               Icon={isNew ? null : TfiCheck}
               htmlType="submit"
               title={
                  <RouteHeader
                     height="auto"
                     data={[
                        { title: 'Өрөөний төрөл', onClick: () => navigate(`/webspaces/${storeid}/reservation/roomType`) },
                        {
                           title: roomType?.name !== '' ? roomType?.name : '...',
                           isActive: true,
                        },
                     ]}
                  />
               }
               btntext="Хадгалах"
               headAction={
                  <>
                     {/* <Button onClick={() => setConfirm(true)} icon={<CiTrash />} danger>
                        Устгах
                     </Button> */}
                     <Button icon={<GoArrowLeft />} onClick={() => navigate(`/webspaces/${storeid}/reservation/roomType`)} variant="secondary">
                        Болих
                     </Button>
                  </>
               }
            />
         </Sticky>
         <div className="wrapper">
            <div className="left_wrap">
               <WrapperBox padding="0" className="wrapbox">
                  <CardTitle className="space_between">
                     <span>Ерөнхий мэдээлэл</span>
                     {!isNew && (
                        <Controller
                           name="isPublished"
                           control={control}
                           render={({ field }) => {
                              return <Switch checked={field.value} onChange={(e) => field.onChange(e)} label="Нээлттэй эсэх" />
                           }}
                        />
                     )}
                  </CardTitle>
                  <div className="wrap_row">
                     <div className="half_row">
                        <RoomKind control={control} setValue={setValue} roomtype={roomType} paddingWrap={false} />
                        <TextInput name="name" control={control} rules={{ required: 'Нэр оруулна уу' }} label="Нэр" placeholder="Нэр..." />
                     </div>
                     <div className="half_row">
                        <TextInput
                           type="number"
                           name="minStay"
                           control={control}
                           rules={{ required: true }}
                           label="Захиалгын тоо (Хамгийн бага)"
                           placeholder="Захиалгын тоо (Хамгийн бага)..."
                        />
                        <TextInput type="number" name="maxStay" control={control} rules={{ required: true }} label="Захиалгын тоо (Хамгийн их)" placeholder="Захиалгын тоо (Хамгийн их)..." />
                     </div>
                     <div className="three_row">
                        <TextInput name="maxAdultGuestCount" type="number" control={control} rules={{ required: 'Том хүн' }} label="Том хүн" placeholder="Том хүн..." />
                        <TextInput name="maxChildGuestCount" type="number" control={control} rules={{ required: 'Хүүхэд' }} label="Хүүхэд" placeholder="Хүүхэд..." />
                        <TextInput
                           name="maxGuestCount"
                           type="number"
                           control={control}
                           rules={{ required: 'Нийт тоо(хүүхэд оруулаад)' }}
                           label="Нийт тоо(хүүхэд оруулаад)"
                           placeholder="Нийт тоо(хүүхэд оруулаад)..."
                        />
                     </div>
                     <div className="border"></div>
                     <div className="roomTitle">Өрөөний мэдээлэл</div>
                     <div className="three_row">
                        <TextInput name="bedroomCount" type="number" control={control} rules={{ required: 'Унтлагын өрөө' }} label="Унтлагын өрөө" placeholder="Унтлагын өрөө..." />
                        <TextInput name="bathroomCount" type="number" control={control} rules={{ required: 'Угаалгын өрөө' }} label="Угаалгын өрөө" placeholder="Угаалгын өрөө..." />
                        <TextInput name="bedCount" type="number" control={control} rules={{ required: 'Орны тоо' }} label="Орны тоо" placeholder="Орны тоо..." />
                     </div>
                     <div className="three_row">
                        <TextInput name="dimension" type="number" control={control} rules={{ required: 'Хэмжээ (м²)' }} label="Хэмжээ (м²)" placeholder="Хэмжээ (м²)..." />
                        <TextInput name="bedType" control={control} rules={{ required: 'Орны төрөл' }} label="Орны төрөл" placeholder="Орны төрөл..." />
                        <TextInput name="code" control={control} rules={{ required: true }} label="Код" placeholder="Код..." />
                     </div>
                     <DatePicker label="Сүүлийн захиалга авах огноо" name="lastAvailableDate" control={control} rules={{ required: 'Огноогоо оруулна уу' }} />

                     <div className="border"></div>
                     <div className="roomTitle">Зураг</div>
                     <ImagesAction state={roomType} setValue={setValue} onChange={setValue} />
                  </div>
               </WrapperBox>
               <Amenties roomtype={roomType} control={control} setValue={setValue} />
               {isNew ? (
                  <WrapperBox padding="0" className="wrapbox">
                     <CardTitle>Үнийн мэдээлэл</CardTitle>
                     <CreateMaster padding="25px" control={control} roomType={roomType} maxGuestCount={roomType?.maxAdultGuestCount} />
                  </WrapperBox>
               ) : (
                  <WrapperBox padding="25px">
                     <div className="manage_wrap">
                        <div className="manage_left">
                           <div className="manage_name">Үнэ</div>
                        </div>
                        <div className="manage_right">
                           <Button onClick={() => handleManage(`ratePlan`)} variant="secondary">
                              Тохируулах
                           </Button>
                        </div>
                     </div>
                  </WrapperBox>
               )}

               <WrapperBox padding="25px">
                  <div className="manage_wrap">
                     <div className="manage_left">
                        <div className="manage_name">Өрөөний дэлгэрэнгүй</div>
                     </div>
                     <div className="manage_right">
                        <Button onClick={() => handleManage(`roomDesc`)} variant="secondary">
                           Тохируулах
                        </Button>
                     </div>
                  </div>
               </WrapperBox>
            </div>
            <WrapperBox padding="0" className="wrapbox2">
               <CardTitle>Мэдээлэл</CardTitle>
               <div className="summary_wrap">
                  <div className="sum_box">
                     <div className="top">
                        <div className="name">Өрөөний дэлгэрэнгүй</div>
                        <div className="link" onClick={() => handleManage(`roomDesc`)}>
                           Тохируулах
                        </div>
                     </div>
                  </div>
                  {/* <div className="sum_box">
                     <div className="top">
                        <div className="name">Amenties</div>
                     </div>
                     <div className="bottom">{roomType?.featureIds.length}</div>
                  </div> */}
                  <div className="sum_box">
                     <div className="top">
                        <div className="name">Зураг</div>
                     </div>
                     <div className="bottom">{calculateImages()}</div>
                  </div>
                  <div className="sum_box">
                     <div className="top">
                        <div className="name">Үнэ</div>
                        <div className="link" onClick={() => handleManage(`ratePlan`)}>
                           Тохируулах
                        </div>
                     </div>
                  </div>
               </div>
            </WrapperBox>
         </div>
         <Dialog open={manageConfirm.isShow} onCancel={() => setManageConfirm({ url: '', isShow: false })}>
            <ContinueManage isLoading={isLoading} modal={setManageConfirm} handle={handleContinue} />
         </Dialog>
      </StyledC>
   )
}

export default Edit
const StyledC = styled.form`
   margin-bottom: 80px;
   .header_v2 {
      padding-bottom: 15px;
   }
   .wrapper {
      display: grid;
      grid-template-columns: 2fr 1fr;
      grid-gap: 40px;
      .left_wrap {
         display: flex;
         flex-direction: column;
         gap: 25px;
      }
      .wrapbox {
         .space_between {
            justify-content: space-between;
         }
      }
      .wrapbox2 {
         height: max-content;
         position: sticky;
         top: 100px;
         .summary_wrap {
            padding: 25px;
            .sum_box {
               border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
               padding-bottom: 15px;
               margin-bottom: 15px;
               .top {
                  display: flex;
                  justify-content: space-between;
                  padding-bottom: 15px;
                  .name {
                     font-size: ${(props) => props.theme.fs2};
                     color: rgb(134, 138, 165);
                  }
                  .link {
                     cursor: pointer;
                     color: ${(props) => props.theme.mainColor};
                  }
               }
               .bottom {
               }
            }
         }
      }
      .wrap_row {
         padding: 25px;
         .half_row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            grid-gap: 40px;
         }
         .three_row {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            grid-gap: 40px;
         }
         .border {
            border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
            margin-bottom: 25px;
         }
         .roomTitle {
            padding-bottom: 25px;
            font-size: ${(props) => props.theme.fs2};
            font-weight: ${(props) => props.theme.fontSemiBold};
         }
      }
   }
   .manage_wrap {
      display: flex;
      align-items: center;
      justify-content: space-between;
      .manage_left {
         .manage_name {
            font-size: ${(props) => props.theme.fs2};
            font-weight: ${(props) => props.theme.fontBold};
         }
      }
   }
`
