import React, { useState, useRef, useMemo } from 'react';
import styled from 'styled-components';
import { Popover, Skeleton } from 'components/custom';
import { useQuery } from '@tanstack/react-query';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';
// import SelectWithSearch from 'components/custom/SelectWithSearch';
import { StyledTrigger } from '../ProductAction';
// import { IoAdd, IoCloseOutline } from 'react-icons/io5';
// import { SlArrowRight } from "react-icons/sl";
import { useController } from 'react-hook-form';
import { SlArrowDown } from 'react-icons/sl';
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
import { ParentPath } from '../category/CategoryAction';
// const initial = { isOpen: false, value: '' };

const SelectCategory = ({ name, control, isUpdate }) => {
   const refs = useRef();
   const [headNav, setHeadNav] = useState({ id: '0' });
   const [popover, setPopover] = useState(false);

   const {
      field,
      fieldState: { error },
   } = useController({ name, control, rules: { required: 'Ангилалаа сонгоно уу' } });

   const { data, isSuccess, isLoading } = useQuery({
      enabled: headNav?.id === '0',
      queryKey: [`${qKey.category}/search`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'category/search',
            method: 'post',
            body: {
               parentId: '0',
               sort: {
                  field: 'createdAt',
                  order: 'desc',
               },
            },
         }),
   });

   const {
      data: dataOne,
      isSuccess: successOfOne,
      isFetching,
   } = useQuery({
      enabled: Boolean(headNav?.id) && headNav?.id !== '0',
      queryKey: [`${qKey.category}/${headNav?.id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `category/${headNav?.id}`,
         }),
   });

   const renderData = useMemo(() => {
      function cn(key) {
         return (
            dataOne?._source?.children?.categories_by_depth?.buckets?.find((item) => item.key === key)?.categories_by_parent?.buckets?.at(0)
               ?.categories?.hits?.hits ?? []
         );
      }
      let temparr = [];

      if (dataOne?._source?.depth === 0) {
         temparr =
            cn(1)?.map((item) => {
               let child = [];
               cn(2)?.forEach((element) => {
                  if (element._source.parentId === item._id) {
                     child.push(element);
                  }
               });
               return { ...item, _source: { ...item._source, children: { data: child } } };
            }) ?? [];
      }

      if (dataOne?._source?.depth === 1) {
         temparr = cn(2);
      }

      return headNav?.id !== '0' ? temparr ?? [] : data?.data ?? [];
   }, [isSuccess, successOfOne, headNav?.id]);

  useQuery({
      enabled: isUpdate && Boolean(field.value),
      queryKey: [`${qKey.category}/${field.value}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `category/${field.value}`,
         }),
      onSuccess:(resdata) =>{
         setHeadNav({ id:resdata?._source?.parentId })
      }
   });

   // product iin update deer shuud item aa olj orj irj baival duusaa
   return (
      <StyledSelectSearch>
         <div className="label">
            Ангилал <span className="red">*</span>
         </div>
         <Popover
            open={popover}
            onOpenChange={setPopover}
            content={
               <StyledSelect width={refs?.current?.offsetWidth}>
                  {headNav?.id !== '0' && (
                     <ParentPath
                        withSelect={dataOne?._source?.name}
                        headNav={[...(dataOne?._source?.parents ?? []), dataOne?._source?.name] ?? []}
                        onClick={() => setHeadNav({ id: dataOne?._source?.parentId })}
                     />
                  )}

                  <div className="items">
                     {isLoading || isFetching ? (
                        <Skeleton width="100%" height="34px" range={4} styles={'margin-bottom:10px;'} />
                     ) : (
                        renderData.map((item, ind) => {
                           return (
                              <div key={ind} className="item_parent">
                                 <div
                                    onClick={() => (field.onChange(item._id), setPopover(false))}
                                    className={`item_cat one_line ${item?._id === field.value ? `active_item` : ``} `}
                                 >
                                    {item?._source?.name}
                                 </div>

                                 {item?._source?.children?.data?.length > 0 ? (
                                    <div onClick={() => setHeadNav({ id: item._id })} className="arrow">
                                       <MdOutlineKeyboardArrowRight />
                                    </div>
                                 ) : (
                                    <div />
                                 )}
                              </div>
                           );
                        })
                     )}
                  </div>
               </StyledSelect>
            }
         >
            <StyledTrigger withError={error?.message ?? ''} type="button" ref={refs} className={`select_input`}>
               <span className={`text ${field.value ? `` : `holder`}`}>
                  {field.value ? renderData.find((item) => item._id === field.value)?._source?.name : `Ангилал сонгох..`}
               </span>
               <SlArrowDown />
            </StyledTrigger>
         </Popover>
      </StyledSelectSearch>
   );
};

export default SelectCategory;

const StyledSelect = styled.div`
   width: ${(props) => props.width}px;
   max-height: 300px;
   overflow-y: auto;
   .header_route {
      padding: 15px 25px;
      background-color: ${(props) => props.theme.inputBackground};
      font-weight: ${(props) => props.theme.fontBold};
      border-radius: ${(props) => props.theme.halfBorderRadius};
      position: sticky;
      top: 0;
      z-index: 2;
   }
   .items {
      padding: 12px 0px;
      .item_parent {
         display: grid;
         grid-template-columns: 1fr 30px;
         align-items: center;
         gap: 20px;
         padding: 0px 15px;
         .item_cat {
            width: 100%;
            font-size: ${(props) => props.theme.fs2};
            padding: 12px;
            margin: 4px 0px;
            cursor: pointer;
            border-radius: ${(props) => props.theme.halfBorderRadius};
            color: ${(props) => props.theme.lightTextColor};
            font-weight: ${(props) => props.theme.fontSemiBold};
            &:hover {
               background-color: ${(props) => props.theme.bgHover};
               color: ${(props) => props.theme.textColor};
            }
         }
         .active_item {
            background-color: ${(props) => props.theme.lightMainColor};
            color: ${(props) => props.theme.textColor};
            &:hover {
               background-color: ${(props) => props.theme.lightMainColor};
            }
         }
         .arrow {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            cursor: pointer;
            background-color: ${(props) => props.theme.bgHover};
            display: grid;
            place-items: center;
            svg {
               font-size: 20px;
               color: ${(props) => props.theme.lightTextColor};
            }
            &:hover {
               background-color: ${(props) => props.theme.inputBackground};
               svg {
                  color: ${(props) => props.theme.mainColor};
               }
            }
         }
      }
   }
`;

const StyledSelectSearch = styled.div`
   .label {
      font-size: ${(props) => props.theme.fs2};
      margin-bottom: 8px;
      font-weight: ${(props) => props.theme.fontSemiBold};
      .red {
         color: ${(props) => props.theme.dangerColor};
      }
   }
   .select_input {
      margin-bottom: 10px;
   }
   // .add_category {
   //    .add_action {
   //       margin-bottom: 10px;
   //       display: flex;
   //       align-items: center;
   //       gap: 12px;
   //       .myinp {
   //          flex-grow: 1;
   //       }
   //    }
   //    .add_btn {
   //       display: flex;
   //       align-items: center;
   //       gap: 10px;
   //       color: ${(props) => props.theme.mainColor};
   //       cursor: pointer;
   //       &:hover {
   //          opacity: 0.8;
   //       }
   //       svg {
   //          font-size: 16px;
   //       }
   //    }
   // }
`;

// const category = [{ label: 'Гутал' }, { label: 'Хувцас' }, { label: 'Гэр ахуй' }, { label: 'Цахилгаан хэрэгсэл' }, { label: 'Хоол, Хүнс' }];
