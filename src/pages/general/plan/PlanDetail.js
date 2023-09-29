import React, { useEffect, useState } from 'react';
import { WrapperBox, ButtonStyle } from 'miscs/elements/Styles';
import { useQuery, useMutation } from '@tanstack/react-query';
import { IoIosCheckmarkCircle } from 'react-icons/io';
import { BiTimeFive } from 'react-icons/bi';
import { getThemeSettings } from 'miscs/themeSettings';
import { BsArrowLeft } from 'react-icons/bs';
import request from 'miscs/request';
import { Slider, ConfigProvider } from 'antd';
import styled from 'styled-components';

const initialDay = 30;

const PlanDetail = ({ data, setSearch }) => {
   const [price, setPrice] = useState(0);
   const [day, setDay] = useState(initialDay);
   const { data: variantData = [], isSuccess } = useQuery({
      enabled: !!data?.id,
      queryKey: ['variant'],
      queryFn: () => request({ mainUrl: window.urls.plan, url: `plan-variant?plan_id=${data?.id}` }),
   });

   const { mutate } = useMutation({
      enabled: !!data?.id,
      queryKey: ['check_calculate'],
      queryFn: () => request({ mainUrl: window.urls.plan, url: `/subscription/calculate` }),
   });

   const filtered = variantData?.filter((item) => item.duration !== 1);

   const onDayChange = (event) => {
      const discount = filtered?.find((item) => item.duration === event);
      setDay(event);

      setPrice(Comma(discount ? discount.price : event * data?.price));
   };

   useEffect(() => {
      onDayChange(initialDay);
   }, [isSuccess]);

   return (
      <Container>
         <div className="header">
            <BsArrowLeft className="svg" onClick={() => setSearch({})} />
         </div>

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
                  {price} ₮
               </div>
               <div className="slider">
                  <ConfigProvider
                    theme={{
                      components: {
                        Slider: {
                          trackBg:getThemeSettings()?.mainColor,
                          // dotActiveBorderColor:'#000',
                          dotSize:14,
                          railSize:8,
                          handleSize:17,
                          handleSizeHover:22,
                        },
                      },
                    }}
                  >
                     <Slider
                        onChange={onDayChange}
                        value={day}
                        draggableTrack
                        min={14}
                        max={365}
                        defaultValue={30}
                        marks={{ ...convert(filtered, 'duration'), ...marks }}
                     />
                  </ConfigProvider>
               </div>
               <div className="filter_buttons">
                  {filtered.map((item, i) => {
                     return (
                        <ButtonStyle
                           onClick={() => onDayChange(item.duration)}
                           key={i}
                           secondary
                           className={item.duration === day ? `active_button` : ''}
                        >
                           <div className="one_line">
                              {item.duration}өдөр / {Comma(item.price)} ₮
                           </div>
                           <div className="check">
                              <IoIosCheckmarkCircle />
                           </div>
                        </ButtonStyle>
                     );
                  })}
               </div>
            </div>
            <div className='footer'><ButtonStyle >Худалдаж авах</ButtonStyle></div>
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
  .footer{
    display:flex;
    justify-content:flex-end;
    padding-top:40px;
  }
   .header {
      width: 100%;
      max-width: 50dvw;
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
      max-width: 50dvw;
      padding: 40px;
      .body_sector {
         display: flex;
         flex-direction: column;
         gap: 50px;
         .price_holder {
            font-size: ${(props) => props.theme.fs6};
            font-weight: 600;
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
            .active_button {
               color: green;
               border: 1px solid green;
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
            font-weight: 700;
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
   font-weight: ${(props) => (props.active ? `600` : `normal`)};
`;

const marks = {
   14: { label: <SLabel>14</SLabel> },
   100: { label: <SLabel>100</SLabel> },
   200: { label: <SLabel>200</SLabel> },
   300: { label: <SLabel>300</SLabel> },
   365: { label: <SLabel className="one_line">1-жил</SLabel> },
};
