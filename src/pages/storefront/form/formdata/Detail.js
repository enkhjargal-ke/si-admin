import React from 'react';
import { StyledCard } from '../components/Styles';
import styled from 'styled-components';
import { selectTypes, ftAssets } from '../components/SelectItems';

const Detail = ({ selected, formData }) => {
   return (
      <Container>
         {formData?._source?.fields?.map((item, index) => {
            return (
               <StyledCard key={index} className="detail_card">
                  <div className="title">
                     {item.label} {item.required && <span className="req">*</span>}
                  </div>
                  <div className="content_parent">
                     {selectTypes.includes(item.type) ? (
                        <div className="select_body">
                           {item.choice.map((el, index) => {
                              return (
                                 <div
                                    key={index}
                                    className={`select_items ${
                                       item.type !== 'checkbox'
                                          ? selected?.fdata[item.key]?.choiceKey === el.choiceKey
                                             ? `select_items_active`
                                             : ``
                                          : selected?.fdata[item.key]?.find((item) => item.choiceKey === el.choiceKey)
                                          ? `select_items_active`
                                          : ``
                                    }`}
                                 >
                                    {ftAssets[item.type]?.icon}
                                    <span>{el.label}</span>
                                 </div>
                              );
                           })}
                        </div>
                     ) : (
                        <div className="text_type">{selected?.fdata[item.key]}</div>
                     )}
                  </div>
               </StyledCard>
            );
         })}
      </Container>
   );
};

export default Detail;

const Container = styled.div`
   display: flex;
   flex-direction: column;
   gap: 15px;
   .detail_card {
      .content_parent {
         .text_type {
            padding: 12px 0px;
            border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         }
         .select_body {
            .select_items {
               padding: 6px 0px;
               display: flex;
               align-items: center;
               gap: 15px;
               svg {
                  opacity: 0.25;
                  font-size: 25px;
               }
            }
            .select_items_active {
               color: ${(props) => props.theme.textColor};
               font-weight: ${(props) => props.theme.fontSemiBold};
               svg {
                  opacity: 1;
                  color: ${(props) => props.theme.mainColor};
               }
            }
         }
      }
      .title {
         color: ${(props) => props.theme.textColor};
         font-size: ${(props) => props.theme.fs2};
         font-weight: ${(props) => props.theme.fontSemiBold};
         margin-bottom: 10px;
         .req {
            color: #d93025;
         }
      }
   }
`;
