import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { styled } from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';
import moment from 'moment';
import Sticky from 'components/custom/utils/Sticky';
import { TfiCheck } from 'react-icons/tfi';
import RouteHeader from 'components/RouteHeader';
import Header from 'components/layouts/Header';
import { WrapperBox } from 'utils/elements/Styles';
import { holder } from 'pages/storefront/products';
import { TagActive, TextInput } from 'components/custom';
import { CommaPrice } from 'utils/CellRenders';
moment.locale('mn');

const Action = () => {
   const { orderid, storeid } = useParams();
   const [data, setData] = useState();
   const navigate = useNavigate();
   const { isFetching } = useQuery({
      //   enabled: !isNew,
      queryKey: [qKey.appointment, orderid],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: `appointment/${orderid}`,
         }),
      onSuccess: (resdata) => {
         setData(resdata);
         //  reset({ ...resdata?._source, id: resdata?._id });
      },
      onError: () => navigate(`/webspaces/${storeid}/timeservice/order`),
   });
   const { data: servicedata, isFetching: isFetchingService } = useQuery({
      enabled: data?.service_id ? true : false,
      queryKey: [qKey.product, data?.service_id],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `services/${data?.service_id}`,
         }),
      onError: () => navigate(`/webspaces/${storeid}/timeservice/order`),
   });
   return (
      <StyledContainer>
         <Sticky stuckClasses="inscroll_header">
            <Header
               initialLoad={isFetching}
               //    isLoading={isLoading}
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
               //    btntext="Хадгалах"
               //    headAction={
               //       <>
               //          {!isNew ? (
               //             <Button onClick={() => setConfirm(true)} icon={<CiTrash />} danger>
               //                Устгах
               //             </Button>
               //          ) : (
               //             <div />
               //          )}
               //          <Button
               //             icon={<GoArrowLeft />}
               //             onClick={() => navigate(`/webspaces/${storeid}/timeservice/service`)}
               //             variant="secondary"
               //          >
               //             Болих
               //          </Button>
               //       </>
               //    }
            />
         </Sticky>
         <div className="parent">
            <div className="main_sectors">
               <WrapperBox padding="0" className="wrapper">
                  <div className="header">Үйлчилгээ</div>
                  <div className="content">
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
                                 {moment(data?.app_date_time).add(data?.appointment_duration_minute, 'minutes').format('MMM Do YY, HH:mm')}
                              </div>
                           </div>
                        </div>
                     </div>

                     <div className="right">
                        <TagActive>{data?.pay_status}</TagActive>
                        <div className="price">{CommaPrice(data?.price)}₮</div>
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
            .content {
               padding: 25px;
               display: flex;
               justify-content: space-between;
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
   }
   //    .select_type {
   //       border-bottom: 1px solid ${(props) => props.theme.borderColor};
   //       // background-color: ${(props) => props.theme.bgHover};
   //       margin-bottom: 25px;
   //       padding: 20px 30px;
   //       .parent_label {
   //          display: flex;
   //          align-items: center;
   //          gap: 12px;
   //          font-size: ${(props) => props.theme.fs2};
   //          margin-bottom: 16px;
   //       }
   //       .select_section {
   //          display: grid;
   //          grid-template-columns: 1fr 1fr;
   //          grid-gap: 15px;
   //       }
   //    }
`;
