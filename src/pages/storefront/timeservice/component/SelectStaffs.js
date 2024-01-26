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

const SelectStaffs = ({ control, name }) => {
   const { field } = useController({ control: control, name: name, defaultValue: [] });
   const { data, isLoading } = useQuery({
      queryKey: [`${qKey.staff}/search`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'staff/search',
            method: 'post',
            body: {
               page: 1,
               pageSize: 10,
            },
         }),
   });
   return (
      <StyledSelect>
         <StyledList>
            <div className="header_search"></div>
            <div className="list_parent">
               {data?.map((item, index) => {
                  const backColor = Math.floor(Math.random() * 16777215).toString(16);
                  return (
                     <div
                        key={index}
                        id={`targetdiv${index}`}
                        onClick={(e) => {
                           if (e.target.id === `targetdiv${index}`) {
                              field.value?.includes(item._id)
                                 ? field.onChange(field.value?.filter((element) => element !== item._id))
                                 : field.onChange([...(field.value ?? []), item._id]);
                           }
                        }}
                        className="items"
                     >
                        {/* <input type='checkbox' checked={field.value?.includes(item._id)} /> */}
                        <Checkbox checked={field.value?.includes(item._id)} />
                        {item._source?.image === '' ? (
                           <ColorName backgcolor={backColor}>{item._source?.firstname.charAt(0).toUpperCase()}</ColorName>
                        ) : (
                           <img src={item._source?.image ?? holder} alt="img" />
                        )}

                        <span className="name">
                           {item._source?.firstname} {item._source?.lastname}{' '}
                        </span>
                     </div>
                  );
               })}
            </div>
         </StyledList>
      </StyledSelect>
   );
};
export default SelectStaffs;
const StyledList = styled.div`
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
const ColorName = styled.div`
   display: flex;
   align-items: center;
   justify-content: center;
   width: 100%;
   aspect-ratio: 1/1;
   object-fit: cover;
   border-radius: 50%;

   color: #fff;
   ${(props) => (props.backgcolor === 'ffffff' ? `color: #000;` : ``)}
   background: #${(props) => props?.backgcolor};
   border-radius: 50%;
`;
