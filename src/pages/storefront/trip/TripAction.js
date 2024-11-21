import { useMutation, useQuery } from '@tanstack/react-query'
import { Accordion, Button, Dialog, Switch, TextInput } from 'components/custom'
import Sticky from 'components/custom/utils/Sticky'
import Header from 'components/layouts/Header'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { GoArrowLeft, GoTrash } from 'react-icons/go'
import { useNavigate, useParams } from 'react-router-dom'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import messageAlert from 'utils/MessageAlert'
import HeadAction from '../products/container/HeadAction'
import request, { useReFetch } from 'utils/request'
import SetErrorToInput from 'utils/setErroToInput'
import { TfiCheck } from 'react-icons/tfi'
import RouteHeader from 'components/RouteHeader'
import { WrapperBox } from 'utils/elements/Styles'
import { permissionKey } from 'components/PermissionWrapper'
import { slugify, SlugOnContent, onlySlug } from 'utils/Slugify'
import { CardTitle } from '../hotel/service/Action'
import ImagesAction from '../products/container/ImagesAction'
import { IoAddOutline } from 'react-icons/io5'
import RichText from '../content/components/RichText'
import MediaInp from '../content/components/MediaInp'
import SelectCategory from './components/SelectCategory'
import SelectDestination from './components/SelectDestination'
import Action from './Schedule/Action'
import { BsImage } from 'react-icons/bs'
import MediaIndex from 'siro-media-library'
import SelectSchedule from './components/SelectSchedule'

const initial = {
   name: '',
   slug: '',
   image: '',
   images: [],
   description: '',
   destinationIds: [],
   categoryIds: [],
   itineraries: [],
   includedItems: [],
   notIncludedItems: [],
   price: {
      adult: 0,
      child: 0,
      infant: 0,
   },
   alwaysOpen: false,
   isPublished: true,
   duration: '',
}

function TripAction() {
   const { tripId, storeid } = useParams() //storeid
   const isUpdate = tripId !== 'new'
   const navigate = useNavigate()
   const [select, setSelect] = useState({ isOpen: false })
   const {
      setValue,
      watch,
      control,
      handleSubmit,
      setError,
      clearErrors,
      reset,
      formState: { errors },
   } = useForm({ defaultValues: initial })
   const [mediaOpen, setMediaOpen] = useState(false)

   const trip = watch()
   const { isFetching } = useQuery({
      enabled: isUpdate,
      queryKey: [qKey.trip, tripId],
      queryFn: () => request({ mainUrl: window.urls.product, url: `trip/${tripId}` }),
      onSuccess: (resdata) => {
         reset({
            ...resdata._source,
            id: resdata?._id,
            includedItems: resdata._source?.includedItems?.map((item) => ({ ...item, icon: { url: item.icon } })) ?? [],
            notIncludedItems: resdata._source?.notIncludedItems?.map((item) => ({ ...item, icon: { url: item.icon } })) ?? [],
         })
      },
   })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            body: body,
            method: body?.method === 'delete' ? body?.method : isUpdate ? 'put' : 'post',
            url: `trip${isUpdate ? `/${tripId}` : ``}`,
         }),
      onError: (err) => SetErrorToInput(err, setError),
      onSuccess: (data) => {
         messageAlert('Хүсэлт амжилттай')
         if (!data?._source?.alwaysOpen && !isUpdate) {
            setSelect({ id: data?._id, isOpen: true, type: 'add' })
         } else {
            useReFetch(qKey.trip)
            navigate(`/webspaces/${storeid}/trip`)
         }
      },
   })

   const onChange = (name, value) => {
      clearErrors()
      setValue(name, value)
   }

   const onSubmit = (data) => {
      if (data?.itineraries.length === 0) {
         messageAlert('Аялалын хөтөлбөр оруулна уу', 'error')
         return
      }
      if (data?.description === '') {
         messageAlert('Аялалын дэлгэрэнгүй оруулна уу', 'error')
         return
      }
      mutate({
         ...data,
         includedItems: data?.includedItems?.map((item) => ({ ...item, icon: item.icon?.url })) ?? [],
         notIncludedItems: data?.notIncludedItems?.map((item) => ({ ...item, icon: item.icon?.url })) ?? [],
      })
   }
   const handleCancel = () => {
      setSelect({ isOpen: false })
      useReFetch(qKey.trip)
      navigate(`/webspaces/${storeid}/trip`)
   }
   const selectFile = (data) => {
      setMediaOpen(false)
      setValue('fileUrl', data?.url)
   }

   return (
      <StyledAction
         onSubmit={(e) => {
            e.stopPropagation()
            handleSubmit(onSubmit)(e)
         }}
      >
         <Sticky stuckClasses="inscroll_header" unstuckClasses="normal_header">
            <Header
               initialLoad={isFetching}
               isLoading={isLoading}
               className="header_v2"
               htmlType="submit"
               Icon={isUpdate ? TfiCheck : null}
               protectedKey={isUpdate ? permissionKey.trip_update : permissionKey.trip_create}
               title={
                  <RouteHeader
                     height="auto"
                     data={[
                        { title: 'Аялал', onClick: () => navigate(-1) },
                        {
                           title: isUpdate ? trip?.name ?? '...' : 'Аялал үүсгэх',
                           isActive: true,
                        },
                     ]}
                  />
               }
               btntext="Хадгалах"
               headAction={
                  <HeadAction
                     {...{ mutate, isLoading, isUpdate }}
                     addition={
                        <Button icon={<GoArrowLeft />} onClick={() => navigate(-1)} variant="secondary">
                           Болих
                        </Button>
                     }
                  />
               }
            />
         </Sticky>
         <div className="parent">
            <div className="main_sectors">
               <WrapperBox padding="0px" className="wrap_box">
                  <div className="wrappers ">
                     <div className="row">
                        <TextInput
                           control={control}
                           onChange={(value) => {
                              setValue('slug', slugify(value))
                              clearErrors('slug')
                           }}
                           name="name"
                           rules={{ required: 'Аялал нэр' }}
                           label="Аялал нэр"
                           placeholder="Нэр нэмэх"
                        />

                        <TextInput
                           control={control}
                           // disabled={isUpdate}
                           name="slug"
                           // rules={{ required: 'Slug - оруулна уу' }}
                           rules={{ required: 'Slug - оруулна уу', ...onlySlug }}
                           label="Slug"
                           placeholder="Slug"
                           tooltipStyle="max-width:100%; padding:0px; overflow:hidden;"
                           tooltip={<SlugOnContent route="product" slug={trip?.slug} />}
                        />
                     </div>
                     {/* <MainDescription value={trip?.description} onChange={onChange} isLoading={isFetching} /> */}
                     <RichText
                        width="240px"
                        name={`description`}
                        value={trip?.description}
                        setChange={(_, value) => {
                           setValue(`description`, value)
                        }}
                        label="Аялалын дэлгэрэнгүй"
                     />

                     <div className="file_header">
                        <Button icon={<BsImage />} type="button" sizes="sm" onClick={() => setMediaOpen(true)}>
                           Файл оруулах
                        </Button>
                        <TextInput disabled control={control} name="fileUrl" placeholder="Файлын хаяг оруулна уу" />
                     </div>
                  </div>
               </WrapperBox>
               <WrapperBox padding="0px" className="wrap_box">
                  <CardTitle>Зураг</CardTitle>
                  <ImagesAction state={trip} {...{ setValue, onChange, errors }} />
               </WrapperBox>
               <WrapperBox padding="0px" className="wrap_box">
                  <CardTitle>Аялалын хөтөлбөр</CardTitle>
                  <>
                     <Accordion
                        defaultValue={0}
                        opions={trip?.itineraries?.map((element, index) => {
                           return {
                              title: (
                                 <StyledTitle>
                                    {element?.title}
                                    <div className="action">
                                       {' '}
                                       <Button
                                          icon={<GoTrash />}
                                          onClick={() =>
                                             setValue(
                                                `itineraries`,
                                                trip?.itineraries?.filter((item, ind) => ind !== index)
                                             )
                                          }
                                          width="100%"
                                          danger
                                          variant="default"
                                       />
                                    </div>{' '}
                                 </StyledTitle>
                              ),
                              content: (
                                 <StyledCont>
                                    <div className="half_row">
                                       <TextInput name={`itineraries.${index}.title`} label="Гарчиг" placeholder="Гарчиг" rules={{ required: true }} control={control} />
                                       <TextInput type="number" name={`itineraries.${index}.day`} label="Өдөр" placeholder="Өдөр" rules={{ required: true }} control={control} />
                                    </div>
                                    <RichText
                                       width="240px"
                                       name={`itineraries.${index}.description`}
                                       value={element?.description}
                                       setChange={(name, value) => {
                                          setValue(`itineraries.${index}.description`, value)
                                       }}
                                       label="Хөтөлбөрийн дэлгэрэнгүй"
                                    />
                                 </StyledCont>
                              ),
                           }
                        })}
                     />
                     <div style={{ padding: '0px 25px 25px 25px' }}>
                        <Button
                           icon={<IoAddOutline />}
                           onClick={() =>
                              setValue(`itineraries`, [
                                 ...(trip?.itineraries ?? []),
                                 {
                                    title: `Хөтөлбөр ${trip?.itineraries?.length + 1}`,
                                    day: 1,
                                    description: `Хөтөлбөр ${trip?.itineraries?.length + 1} дэлгэрэнгүй`,
                                 },
                              ])
                           }
                           variant="secondary"
                           width="100%"
                        >
                           Нэмэх
                        </Button>
                     </div>
                  </>
               </WrapperBox>
               <WrapperBox padding="0px" className="wrap_box">
                  <CardTitle>Багтах зүйлс</CardTitle>
                  <>
                     <Accordion
                        defaultValue={0}
                        opions={trip?.includedItems?.map((element, index) => {
                           return {
                              title: (
                                 <StyledTitle>
                                    {element?.name}
                                    <div className="action">
                                       {' '}
                                       <Button
                                          icon={<GoTrash />}
                                          onClick={() =>
                                             setValue(
                                                `includedItems`,
                                                trip?.includedItems?.filter((item, ind) => ind !== index)
                                             )
                                          }
                                          width="100%"
                                          danger
                                          variant="default"
                                       />
                                    </div>{' '}
                                 </StyledTitle>
                              ),
                              content: (
                                 <StyledCont>
                                    <div className="half_row2">
                                       <TextInput name={`includedItems.${index}.name`} label="Нэр" placeholder="Нэр" rules={{ required: true }} control={control} />
                                       <MediaInp register={{ name: `includedItems.${index}.icon` }} width={'100%'} value={element?.icon} onChange={(name, value) => setValue(name, value)} />
                                    </div>
                                 </StyledCont>
                              ),
                           }
                        })}
                     />
                     <div style={{ padding: '0px 25px 25px 25px' }}>
                        <Button
                           icon={<IoAddOutline />}
                           onClick={() =>
                              setValue(`includedItems`, [
                                 ...(trip?.includedItems ?? []),
                                 {
                                    name: `.....`,
                                    icon: '',
                                 },
                              ])
                           }
                           variant="secondary"
                           width="100%"
                        >
                           Нэмэх
                        </Button>
                     </div>
                  </>
               </WrapperBox>
               <WrapperBox padding="0px" className="wrap_box">
                  <CardTitle>Багтахгүй зүйлс</CardTitle>
                  <>
                     <Accordion
                        defaultValue={0}
                        opions={trip?.notIncludedItems?.map((element, index) => {
                           return {
                              title: (
                                 <StyledTitle>
                                    {element?.name}
                                    <div className="action">
                                       {' '}
                                       <Button
                                          icon={<GoTrash />}
                                          onClick={() =>
                                             setValue(
                                                `notIncludedItems`,
                                                trip?.notIncludedItems?.filter((item, ind) => ind !== index)
                                             )
                                          }
                                          width="100%"
                                          danger
                                          variant="default"
                                       />
                                    </div>{' '}
                                 </StyledTitle>
                              ),
                              content: (
                                 <StyledCont>
                                    <div className="half_row2">
                                       <TextInput name={`notIncludedItems.${index}.name`} label="Нэр" placeholder="Нэр" rules={{ required: true }} control={control} />
                                       <MediaInp
                                          register={{ name: `notIncludedItems.${index}.icon` }}
                                          width={'100%'}
                                          value={element?.icon}
                                          onChange={(name, value) => setValue(name, value)}
                                       />
                                    </div>
                                 </StyledCont>
                              ),
                           }
                        })}
                     />
                     <div style={{ padding: '0px 25px 25px 25px' }}>
                        <Button
                           icon={<IoAddOutline />}
                           onClick={() =>
                              setValue(`notIncludedItems`, [
                                 ...(trip?.notIncludedItems ?? []),
                                 {
                                    name: `.....`,
                                    icon: '',
                                 },
                              ])
                           }
                           variant="secondary"
                           width="100%"
                        >
                           Нэмэх
                        </Button>
                     </div>
                  </>
               </WrapperBox>
            </div>
            <div className="right_sector">
               <WrapperBox className="top_box" padding="25px">
                  <Switch checked={trip.alwaysOpen} onChange={(e) => setValue('alwaysOpen', e)} label="Байнгын эсэх" />
                  {trip?.alwaysOpen && (
                     <TextInput type="number" name={`duration`} onlyInp label="Үргэлжлэх хугацаа (өдөр)" placeholder="Хугацаа" rules={{ required: true }} control={control} />
                  )}
                  <Switch checked={trip.isPublished} onChange={(e) => setValue('isPublished', e)} label="Нээлттэй эсэх" />
               </WrapperBox>
               {trip?.alwaysOpen && (
                  <WrapperBox padding="0px" className="wrap_box">
                     <CardTitle>Үнэ</CardTitle>
                     <div className="padding">
                        <TextInput type="number" addonAfter="₮" name={`price.adult`} label="Том хүн" placeholder="Том хүн" rules={{ required: true }} control={control} />
                        <TextInput type="number" addonAfter="₮" name={`price.child`} label="Хүүхэд" placeholder="Хүүхэд" rules={{ required: true }} control={control} />
                        <TextInput type="number" addonAfter="₮" name={`price.infant`} label="Нярай" placeholder="Нярай" rules={{ required: true }} control={control} />
                     </div>
                  </WrapperBox>
               )}
               <WrapperBox padding="25px">
                  <SelectCategory control={control} name="categoryIds" isUpdate={isUpdate} />
                  <SelectDestination control={control} name="destinationIds" isUpdate={isUpdate} />
                  {isUpdate && !trip?.alwaysOpen && <SelectSchedule tripId={tripId} />}
               </WrapperBox>
            </div>
         </div>

         <MediaIndex setImage={selectFile} open={mediaOpen} onCancel={() => setMediaOpen(false)} />
         <Dialog title="Хуваарь оруулах" width={550} open={select?.isOpen} drawer={select.type !== 'delete'} onCancel={handleCancel}>
            <Action tripId={select?.id} select={select} setSelect={setSelect} onHandled={() => navigate(`/webspaces/${storeid}/trip`)} />
         </Dialog>
      </StyledAction>
   )
}

export default TripAction
const StyledAction = styled.form`
   margin-bottom: 50px;
   .parent {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: ${(props) => props.theme.cardsGap}px;
      .main_sectors {
         grid-column: span 8 / auto;
         display: flex;
         flex-direction: column;
         gap: ${(props) => props.theme.cardsGap}px;
         .row {
            display: grid;
            grid-template-columns: 60% 1fr;
            grid-gap: 25px;
         }
         .rowv2 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            grid-gap: 40px;
         }
         .wrap_box {
            margin-bottom: 0px;
            .wrappers {
               padding: 25px;
               .rows {
                  display: grid;
                  grid-template-columns: repeat(2, 1fr);
                  gap: 30px;
               }
            }
            .bottom_0 {
               padding-bottom: 0px;
            }
         }
      }
      .right_sector {
         grid-column: span 4 / auto;
         display: flex;
         flex-direction: column;
         gap: 25px;
         .discount_info {
            display: flex;
            justify-content: space-between;
            // margin-bottom:12px;
            font-size: ${(props) => props.theme.fs2};
            .count {
               font-size: ${(props) => props.theme.fs3};
               font-weight: ${(props) => props.theme.fontBold};
            }
         }
         .wrappers {
            padding: 25px;
            display: flex;
            flex-direction: column;
            gap: 18px;
         }
         .top_box {
            display: flex;
            flex-direction: column;
            gap: 18px;
         }
      }
   }
   .three_row {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      grid-gap: 40px;
   }
   .padding {
      padding: 25px;
   }
   .file_header {
      display: flex;
      flex-direction: column;
      gap: 14px;
   }
`
const StyledCont = styled.div`
   .half_row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 40px;
   }
   .half_row2 {
      display: grid;
      grid-template-columns: 2fr 1fr;
      grid-gap: 40px;
   }
`
const StyledTitle = styled.div`
   display: flex;
   justify-content: space-between;
   align-items: center;
   width: 100%;
   .action {
      display: flex;
      align-items: center;
      gap: 10px;
      color: ${(props) => props.theme.mainColor};
      font-weight: ${(props) => props.theme.fontBold};
      font-size: ${(props) => props.theme.fs2};
   }
`
