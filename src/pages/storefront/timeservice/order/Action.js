import { useMutation, useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import request, { useReFetch } from 'utils/request';
import moment from 'moment';
import Sticky from 'components/custom/utils/Sticky';
import { TfiCheck } from 'react-icons/tfi';
import RouteHeader from 'components/RouteHeader';
import Header from 'components/layouts/Header';
import { WrapperBox } from 'utils/elements/Styles';
import { holder } from 'pages/storefront/products';
import { Button, DatePicker, SelectInput, TagActive, TextInput } from 'components/custom';
import { CommaPrice } from 'utils/CellRenders';
import { GoArrowLeft } from 'react-icons/go';
import { useForm } from 'react-hook-form';
import 'moment/locale/mn';
import { FaArrowAltCircleRight } from 'react-icons/fa';
moment.locale('mn');
const pay_status = [
   { label: 'Хүлээгдэж байна', value: 'pending' },
   { label: 'Төлсөн', value: 'paid' },
   { label: 'Буцаагдсан', value: 'refunded' },
   { label: 'Цуцлагдсан', value: 'canceled' },
   { label: 'Алдаатай', value: 'failed' },
];
const app_status = [
   { label: 'Хүлээгдэж байна', value: 'pending' },
   { label: 'Баталгаажсан', value: 'confirmed' },
   { label: 'Амжилттай', value: 'success' },
   { label: 'Татгалзсан', value: 'declined' },
   { label: 'Цуцлагдсан', value: 'canceled' },
];
const initial = { status: '', pay_status: '', note: '', appointment_date_time: '' };
const Action = () => {
   const { app_number, storeid } = useParams();
   const [data, setData] = useState();
   const { handleSubmit, control, reset, watch } = useForm(initial);
   const navigate = useNavigate();

   const app = watch();

   const { isFetching } = useQuery({
      queryKey: [qKey.appointment, app_number],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: `appointment/app_number/${app_number}`,
         }),
      onSuccess: (resdata) => {
         setData(resdata);
         reset({
            status: resdata?.app_status,
            pay_status: resdata?.pay_status,
            slot_id: resdata?.app_slot_id,
            date: resdata?.app_date_time,
         });
      },
      onError: () => navigate(`/webspaces/${storeid}/timeservice/order`),
   });
   const { data: servicedata } = useQuery({
      enabled: data?.service_id ? true : false,
      queryKey: [qKey.product, data?.service_id],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `services/${data?.service_id}`,
         }),
      onError: () => navigate(`/webspaces/${storeid}/timeservice/order`),
   });

   const { data: slotDatas = [], isLoading: isLoadingSlot } = useQuery({
      queryKey: [`${qKey.slot}/${servicedata?._source?.booking_limit_type}/list`, app.date],
      enabled: servicedata?._source?.booking_limit_type ? true : false,
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `slot/${servicedata?._source?.booking_limit_type}/list`,
            method: 'post',
            body: {
               service_id: data?.service_id,
               branch_id: data?.service_branch,
               room_id: data?.service_room,
               range: {
                  start: moment(app.date).startOf('day').format(),
                  end: moment(app.date).endOf('day').format(),
               },
            },
         }),
   });
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            method: 'put',
            url: `appointment/app_number/${app_number}`,
            body: body,
         }),
      onSuccess: () => {
         useReFetch(`${qKey.appointment}/list`);
         navigate(`/webspaces/${storeid}/timeservice/order`);
      },
   });
   const slotDataOptions = () => {
      return slotDatas?.data?.map((item) => {
         const start = moment(item?._source?.date_with_time_zone).format('YYYY MMM Do, HH:mm');
         const end = moment(item?._source?.date_with_time_zone)
            .add(item?._source?.interval_duration_minute, 'minutes')
            .format('YYYY MMM Do, HH:mm');
         return {
            label: `${start} - ${end}`,
            value: item?._id,
         };
      });
   };
   return (
      <StyledContainer
         onSubmit={(e) => {
            e.stopPropagation();
            handleSubmit((data) => mutate(data))(e);
         }}
      >
         <Sticky stuckClasses="inscroll_header">
            <Header
               initialLoad={isFetching}
               isLoading={isLoading}
               className="header_v2"
               htmlType="submit"
               Icon={TfiCheck}
               title={
                  <RouteHeader
                     height="auto"
                     data={[
                        { title: 'Захиалга', onClick: () => navigate(`/webspaces/${storeid}/timeservice/order`) },
                        {
                           title: `Захиалга ${data?.app_number}`,
                           isActive: true,
                        },
                     ]}
                  />
               }
               btntext="Хадгалах"
               headAction={
                  <>
                     <Button icon={<GoArrowLeft />} onClick={() => navigate(`/webspaces/${storeid}/timeservice/order`)} variant="secondary">
                        Болих
                     </Button>
                  </>
               }
            />
         </Sticky>
         <div className="parent">
            <div className="main_sectors">
               <WrapperBox padding="0" className="wrapper">
                  <div className="header">Төлөв өөрчлөх</div>

                  <div className="options">
                     <div className="row">
                        <SelectInput control={control} name="status" options={app_status} label="Захиалгийн төлөв" isClearable={false} />
                        <SelectInput control={control} name="pay_status" options={pay_status} label="Төлбөрийн төлөв" isClearable={false} />
                     </div>
                     <div className="row">
                        <DatePicker label="Огноо" name="date" control={control} />
                        <SelectInput
                           isLoading={isLoadingSlot}
                           control={control}
                           name="slot_id"
                           options={slotDataOptions()}
                           label="Цаг өөрчлөх"
                           isClearable={false}
                        />
                     </div>
                  </div>
               </WrapperBox>
               <WrapperBox padding="0" className="wrapper">
                  <div className="header">Үйлчилгээ</div>
                  <div className="content">
                     <div className="box">
                        <div className="left">
                           <div className="image">
                              <img src={servicedata?._source.image ? servicedata?._source.image : holder} alt="img" />
                           </div>
                           <div className="desc">
                              <div className="name">{servicedata?._source.name}</div>
                              <div className="items">
                                 <span className="label">Эхлэх</span>
                                 <div className="val">{moment(data?.app_date_time).format('MMM Do YY, HH:mm')}</div>
                              </div>
                              <div className="items">
                                 <span className="label">Дуусах</span>
                                 <div className="val">
                                    {moment(data?.app_date_time)
                                       .add(data?.appointment_duration_minute, 'minutes')
                                       .format('MMM Do YY, HH:mm')}
                                 </div>
                              </div>
                           </div>
                        </div>

                        <div className="right">
                           <TagActive>{data?.pay_status}</TagActive>
                           <div className="price">{CommaPrice(data?.price_total)}₮</div>
                        </div>
                     </div>
                     <div className="hr"></div>
                     <div className="service-options">
                        <span> {data?.service_option_name_1}</span>
                        <span className='icon'> {data?.service_option_name_2 && <FaArrowAltCircleRight size={18} />}</span>
                        <span> {data?.service_option_name_2}</span>
                        <span className='icon'> {data?.service_option_name_3 && <FaArrowAltCircleRight size={18} />}</span>
                        <span> {data?.service_option_name_3}</span>
                     </div>
                  </div>
               </WrapperBox>
               <WrapperBox padding="0" className="wrapper">
                  <div className="header">Форм</div>
                  <div className="content">
                     <div className="form_items">
                        {data?.form_fields_filled.map((item, index) => (
                           <TextInput key={index} disabled label={item.label} value={item.value} />
                        ))}
                     </div>
                  </div>
               </WrapperBox>
            </div>
            <div className="right_sector">
               <WrapperBox padding="0" className="right_wrapper">
                  <div className="header">Хэрэглэгчийн мэдээлэл</div>
                  <div className="content">
                     <div className="name">
                        <div className="icon">{data?.user_full_name?.charAt(0)}</div>
                        <span className="text">{data?.user_full_name}</span>
                     </div>
                     <div className="email">{data?.user_email}</div>
                     <div className="phone">{data?.user_phone}</div>
                  </div>
               </WrapperBox>
            </div>
         </div>
      </StyledContainer>
   );
};

export default Action;
const StyledContainer = styled.form`
   margin-bottom: 80px;
   .service-body {
      display: flex;
      flex-direction: column;
      gap: 24px;
   }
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
         .wrapper {
            .form_items {
               display: flex;
               gap: 20px;
               flex-wrap: wrap;
               > * {
                  width: calc(50% - 20px);
               }
            }
            .options {
               display: flex;
               flex-direction: column;
               padding: 25px;
            }
            .content {
               padding: 25px;
            }
            .box {
               display: flex;
               justify-content: space-between;
            }
            .left {
               display: flex;
               gap: 20px;
               .desc {
                  display: flex;
                  flex-direction: column;
                  gap: 10px;
                  .name {
                     font-size: 16px;
                     font-weight: 500;
                  }
                  .items {
                     display: flex;
                     gap: 5px;
                     .label {
                        font-weight: 500;
                     }
                  }
               }
            }

            .right {
               display: flex;
               flex-direction: column;
               align-items: center;
               gap: 10px;
            }
            .image {
               img {
                  border-radius: ${(props) => props.theme.halfBorderRadius};
                  width: 38px;
                  height: 38px;
                  overflow: hidden;
                  object-fit: cover;
               }
            }
         }
      }
      .right_sector {
         grid-column: span 4 / auto;
         display: flex;
         flex-direction: column;
         gap: 25px;
         .right_wrapper {
            display: flex;
            flex-direction: column;
            .content {
               padding: 25px;
               display: flex;
               flex-direction: column;
               gap: 10px;
               .name {
                  display: flex;
                  gap: 10px;
                  align-items: center;
                  .text {
                     color: ${(props) => props.theme.mainColor};
                  }
                  .icon {
                     border-radius: 15px;
                     height: 30px;
                     width: 30px;
                     background-color: #17b0e2;
                     display: flex;
                     align-items: center;
                     justify-content: center;
                     color: #fff;
                  }
               }
            }
         }
      }
      .header {
         padding: 25px;
         font-size: ${(props) => props.theme.fs2};
         font-weight: ${(props) => props.theme.fontSemiBold};
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      }
      .row {
         width: 100%;
         display: flex;
         gap: 20px;
      }
   }
   .service-options {
      display: flex;
      align-items: center;
      gap: 10px;
      .icon {
         display: flex;
         align-items: center;
      }
   }
   .hr {
      margin: 15px 0;
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
   }
`;
