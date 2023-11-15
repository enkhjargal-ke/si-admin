import React, { useEffect, useState } from 'react';
import SubscriptionActivate from './SubscriptionActivate';
import ModalComp from 'components/library/Modal';
import { WrapperBox, ButtonStyle } from 'utils/elements/Styles';
import messageAlert from 'utils/MessageAlert';
import { useQuery, useMutation } from '@tanstack/react-query';
import { IoIosCheckmarkCircle } from 'react-icons/io';
import { BiTimeFive } from 'react-icons/bi';
import useSearchParams from 'utils/hooks/CustomSearchParams';
import { Skeleton } from 'components/custom';
import { getThemeSettings } from 'utils/config/themeSettings';
import ButtonComponent from 'components/library/Button';
import request from 'utils/request';
import { Slider, ConfigProvider } from 'antd';
import styled from 'styled-components';

const initialDay = 30;

const PlanDetail = ({ data }) => {
   const [activate, setActivate] = useState({ open: false, data: {} });
   const [search] = useSearchParams({});
   const [price, setPrice] = useState({ price: 0, loading: false, refetch: false });
   const [day, setDay] = useState(initialDay);

   const { data: variantData = [], isSuccess } = useQuery({
      enabled: !!data?.id,
      queryKey: ['variant'],
      queryFn: () => request({ mainUrl: window.urls.web, url: `plan-variant?plan_id=${data?.id}` }),
   });

   const { mutate, isLoading } = useMutation({
      enabled: !price.loading,
      mutationKey: ['check_calculate'],
      mutationFn: (body) => request({ mainUrl: window.urls.web, body: body, method: 'post', url: `subscription/calculate` }),
      onSuccess: (resdata) => {
         setPrice({ price: Comma(resdata?.newSubscription?.price), loading: false });
      },
   });

   const { mutate: finalSubmit, isLoading: finalLoad } = useMutation({
      enabled: !price.loading,
      mutationKey: ['subscription'],
      mutationFn: (body) => request({ mainUrl: window.urls.web, body: body, method: 'post', url: `subscription` }),
      onSuccess: (resdata) => {
         setActivate({ open: true, data: { ...resdata.subscription } });
      },
   });

   const filtered = variantData?.filter((item) => item.duration !== 1);

   const onDayChange = (event) => {
      setDay(event);
      setPrice((prev) => ({ price: prev.price, loading: true }));
   };

   const onAfterChange = (event) => {
      setDay(event);
      mutate({ planId: data?.id, webId: search.webid, duration: event });
   };

   useEffect(() => {
      if (isSuccess) {
         setDay(initialDay);
         mutate({ planId: data?.id, webId: search.webid, duration: initialDay });
      }
   }, [isSuccess]);

   function Subscription() {
      if (parseFloat(price.price?.replace?.(/,/g, '') ?? price.price) < 0) {
         messageAlert('Хасах дүнгээр багц сонгох боломжгүй байна', 'error');
         return;
      }

      finalSubmit({ planId: data?.id, webId: search.webid, duration: day });
   }

   return (
      <Container>
         {/* <div className="header">
            <BsArrowLeft className="svg" onClick={() => setSearch({})} />
         </div> */}
         <ModalComp title="Төлбөр баталгаажуулах" open={activate.open} maskClosable={false} onCancel={() => setActivate({ open: false })}>
            <SubscriptionActivate {...activate} />
         </ModalComp>
         <WrapperBox className="wrapper_box">
            <div className="caption">
               <h5 className="title">{data?.name} </h5>
               <p>{data?.name}</p>
            </div>
            <div className="body_sector">
               <div className="price_holder">
                  <span className="label">
                     <BiTimeFive /> {day} - өдөр
                  </span>
                  <span>/</span>
                  {price.loading || isLoading ? <Skeleton width="125px" /> : price.price} ₮
               </div>
               <div className="slider">
                  <ButtonComponent disabled={day <= 14} onClick={() => onAfterChange(day - 1, true)} type="default" className="countbtn">
                     -
                  </ButtonComponent>
                  <div className="slider_item">
                     <ConfigProvider
                        theme={{
                           components: {
                              Slider: {
                                 trackBg: getThemeSettings()?.mainColor,
                                 // dotActiveBorderColor:'#000',
                                 dotSize: 14,
                                 railSize: 4,
                                 handleSize: 15,
                                 handleSizeHover: 22,
                              },
                           },
                        }}
                     >
                        <Slider
                           onChange={(e) => onDayChange(e)}
                           value={day}
                           draggableTrack
                           onAfterChange={(e) => onAfterChange(e)}
                           min={14}
                           max={365}
                           defaultValue={30}
                           marks={{ ...convert(filtered, 'duration'), ...marks }}
                        />
                     </ConfigProvider>
                  </div>

                  <ButtonComponent disabled={day >= 365} onClick={() => onAfterChange(day + 1, true)} type="default" className="countbtn">
                     +
                  </ButtonComponent>
               </div>
               <div className="filter_buttons">
                  {filtered.map((item, i) => {
                     return (
                        <ButtonStyle
                           onClick={() => onAfterChange(item.duration, true)}
                           key={i}
                           secondary
                           className={item.duration === day ? `active_button` : 'custom_btn'}
                        >
                           <div className="one_line">
                              {item.duration}-өдөр / {Comma(item.price)} ₮
                           </div>
                           <div className="check">
                              <IoIosCheckmarkCircle />
                           </div>
                        </ButtonStyle>
                     );
                  })}
               </div>
            </div>
            <div className="footer">
               <ButtonComponent disabled={price.loading || isLoading} size="large" loading={finalLoad} onClick={Subscription}>
                  Худалдаж авах
               </ButtonComponent>
            </div>
         </WrapperBox>
      </Container>
   );
};

export default PlanDetail;

const Container = styled.div`
   display: flex;
   flex-direction: column;
   align-items: center;
   gap: 12px;
   .footer {
      display: flex;
      justify-content: flex-end;
      padding-top: 40px;
   }
   .header {
      width: 100%;
      .svg {
         max-width: 50dvw;
         color: ${(props) => props.theme.lightTextColor};
         cursor: pointer;
         font-size: 24px;
         align-self: flex-start;
         &:hover {
            color: ${(props) => props.theme.mainColor};
         }
      }
   }
   .wrapper_box {
      width: 100%;
      padding: 40px;
      .body_sector {
         display: flex;
         flex-direction: column;
         gap: 50px;
         .slider {
            display: flex;
            // align-items:center;
            gap: 20px;
            .slider_item {
               flex-grow: 1;
            }
            .countbtn {
               width: 30px;
               height: 30px;
               font-size: 20px;
               font-size: ${(props) => props.theme.fs5};
               border-radius: 100px;
               display: flex;
               align-items: center;
               justify-content: center;
               color: ${(props) => props.theme.lightTextColor};
            }
         }
         .price_holder {
            font-size: ${(props) => props.theme.fs6};
            font-weight: ${(props) => props.theme.fontBold};
            color: ${(props) => props.theme.textColor};
            display: flex;
            gap: 12px;
            align-items: center;
            .label {
               display: flex;
               gap: 10px;
               color: ${(props) => props.theme.lightTextColor};
               font-size: ${(props) => props.theme.fs3};
               svg {
                  font-size: 18px;
               }
            }
         }
         .filter_buttons {
            display: flex;
            gap: 18px;
            flex-wrap: wrap;
            .check {
               position: absolute;
               top: -11px;
               right: 0px;
               z-index: 2;
               background-color: #fff;
               transition: scale 0.3s ease;
               scale: 0;
            }
            .custom_btn {
               position: relative;
               color: ${(props) => props.theme.lightTextColor};
               border: 1px solid ${(props) => props.theme.sectionBorderColor};
            }
            .active_button {
               position: relative;
               color: green;
               border: 1px solid green;
               color: ${(props) => props.theme.mainColor};
               border: 1px solid ${(props) => props.theme.mainColor};
               .check {
                  scale: 1;
               }
            }
         }
      }
      .caption {
         margin-bottom: 30px;
         .title {
            font-size: ${(props) => props.theme.fs6};
            font-weight: ${(props) => props.theme.fontBold};
            margin-bottom: 5px;
            color: ${(props) => props.theme.textColor};
         }
         p {
            color: ${(props) => props.theme.lightTextColor};
         }
      }
   }
`;

const convert = (array, key) => {
   const initialValue = {};
   return array.reduce((obj, item) => {
      return {
         ...obj,
         [item[key]]: { label: <SLabel active>{item.duration}</SLabel> },
      };
   }, initialValue);
};

export const Comma = (el) => {
   if (el) {
      //  let number = parseFloat(parseFloat(el).toFixed(2)).toFixed(2);
      let number = el.toLocaleString('mn');
      return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
   } else {
      return 0;
   }
};

const SLabel = styled.div`
   color: ${(props) => (props.active ? `green` : props.theme.lightTextColor)};
   font-weight: ${(props) => (props.active ? `${(props) => props.theme.fontBold}` : `normal`)};
`;

const marks = {
   14: { label: <SLabel>14</SLabel> },
   // 100: { label: <SLabel>100</SLabel> },
   200: { label: <SLabel>200</SLabel> },
   300: { label: <SLabel>300</SLabel> },
   365: { label: <SLabel className="one_line">1-жил</SLabel> },
};
