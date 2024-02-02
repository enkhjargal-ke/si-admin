import { useQuery } from '@tanstack/react-query';
import { Checkbox, Dialog, SelectInput, Table } from 'components/custom';
import { holder } from 'pages/storefront/products';
import AddTextButton from 'pages/storefront/products/component/AddTextButton';
import React, { useEffect, useState } from 'react';
import { useController } from 'react-hook-form';
import { styled } from 'styled-components';
import { initialAction } from 'utils/config/enums';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';

const ChooseData = ({ control, name, optionsData, title, padding }) => {
   const { field } = useController({ control, name });
   return (
      <StyledSelect padding={padding}>
         <StyledList title={title}>
            {title && <div className="header">{title}</div>}
            <div className="list_parent">
               {optionsData?.map((item, index) => {
                  return (
                     <div
                        key={index}
                        id="targetdiv"
                        onClick={(event) => {
                           if (event.target.id === 'targetdiv') {
                              field.onChange(item.value);
                           }
                        }}
                        className="items"
                     >
                        <Checkbox checked={field.value === item.value} />

                        <span className="name">{item.label}</span>
                     </div>
                  );
               })}
            </div>
         </StyledList>
      </StyledSelect>
   );
};
export default ChooseData;
const StyledList = styled.div`
   .header {
      font-size: ${(props) => props.theme.fs2};
      display: ${(props) => (props.title ? 'block' : 'none')};
      font-weight: 600;
   }
   .list_parent {
      .items {
         padding: 10px 25px;
         display: grid;
         align-items: center;
         grid-template-columns: 40px 40px 40px 1fr;
         gap: 18px;
         font-size: ${(props) => props.theme.fs2};
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         cursor: pointer;
         &:last-child {
            border-bottom: none;
         }
         img {
            width: 100%;
            aspect-ratio: 1/1;
            object-fit: cover;
            border-radius: 50%;
         }
         &:hover {
            background-color: ${(props) => props.theme.bgHover};
         }
         .square {
            border-radius: 6px !important;
         }
         .name:first-letter {
            text-transform: uppercase;
         }
      }
   }
`;
const StyledSelect = styled.div`
   padding: ${(props) => props.padding ?? `0px`};
   .table_head {
      padding-bottom: 12px;
      font-size: ${(props) => props.theme.fs2};
      color: ${(props) => props.theme.lightTextColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
      display: flex;
      align-items: center;
      justify-content: space-between;
   }
`;
// const StyledIndex = styled.div`
//    font-weight: ${(props) => props.theme.fontSemiBold};
//    color: ${(props) => props.theme.lightTextColor};
// `;
// const StyledImage = styled.div`
//    display: grid;
//    place-items: center;
//    img {
//       border-radius: ${(props) => props.theme.halfBorderRadius};
//       width: 28px;
//       height: 28px;
//       overflow: hidden;
//       object-fit: cover;
//    }
// `;
