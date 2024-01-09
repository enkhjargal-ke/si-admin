import React from 'react';
import { styled } from 'styled-components';
import { CheckThin } from './assets/svgs';

// status ="finish | process | wait"

const Steps = ({ items, current, onChange }) => {
   return (
      <StyledSteps>
         {items.map((el, index) => {
            return (
               <div
                  className={`step_items 
                  ${current > index || el.status === 'finish' ? `step_items_finish` : ``} 
                  ${current === index || el.status === 'process' ? `step_items_process` : ``} 
                  ${current < index || el.status === 'wait' ? `step_items_wait` : ``}`}
                  key={index}
                  onClick={() => (el.status === 'finish' ? onChange?.(index) : null)}
               >
                  <div className="step_icon">{current > index || el.status === 'finish' ? <CheckThin /> : index + 1}</div>
                  <div className="step_content">
                     <div className="title">{el.title ?? ''}</div>
                     <div className="description">{el.description ?? ''}</div>
                  </div>
               </div>
            );
         })}
      </StyledSteps>
   );
};

export default Steps;

const StyledSteps = styled.div`
   box-sizing: border-box;
   margin: 0;
   padding: 0;
   color: ${(props) => props.theme.textColor};
   line-height: 1.6153846153846154;
   display: flex;
   .step_items {
      flex: 1;
      display: flex;
      gap: 8px;
      padding-inline-start: 16px;
      overflow: hidden;
      &:first-child {
         padding-inline-start: 0px;
      }
      .step_icon {
         width: 32px;
         height: 32px;
         border-radius: 32px;
         line-height: 32px;
         background: ${(props) => props.theme.lightMainColor};
         border: 1px solid ${(props) => props.theme.lightMainColor};
         display: grid;
         place-items: center;
         font-size: ${(props) => props.theme.fs2};
         svg {
            fill: ${(props) => props.theme.mainColor};
         }
      }
      .step_content {
         //  display: flex;
         //  flex-direction: column;
         .title {
            line-height: 30px;
            font-size: ${(props) => props.theme.fs3};
            position: relative;
            display: inline-block;
            padding-right: 16px;
            // overflow:hidden;
            &::after {
               position: absolute;
               top: 16px;
               inset-inline-start: 100%;
               display: block;
               width: 9999px;
               height: 1px;
               background: ${(props) => props.theme.sectionBorderColor};
               content: '';
            }
         }
      }
      &:last-child {
         flex: none;
         .step_content {
            .title {
               padding-right: 0px;
               &::after {
                  display: none !important;
               }
            }
         }
      }
   }
   .step_items_finish {
      color: ${(props) => props.theme.textColor};
      cursor: pointer;
      .step_content {
         .title {
            &::after {
               background: ${(props) => props.theme.mainColor};
            }
         }
      }
      &:hover {
         .step_content {
            .step_icon {
               border: 1px solid ${(props) => props.theme.mainColor} !important;
            }
            .title {
               color: ${(props) => props.theme.mainColor};
            }
         }
      }
   }
   .step_items_process {
      color: ${(props) => props.theme.textColor};
      .step_icon {
         color: #fff;
         background: ${(props) => props.theme.mainColor};
      }
   }
   .step_items_wait {
      color: ${(props) => props.theme.lightTextColor};
      opacity: 0.7;
      .step_icon {
         background: ${(props) => props.theme.sectionBorderColor};
      }
   }
`;
