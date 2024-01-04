import React, { useRef } from 'react';
import styled from 'styled-components';
import { Popover } from 'components/custom';
import Label from '../component/Label';
import { useController } from 'react-hook-form';
import { SlArrowDown } from 'react-icons/sl';
import { PiDotOutlineDuotone, PiCheckBold } from 'react-icons/pi';
import { StyledSelect, StyledTrigger } from '../component/Styles';

const taglist = Object.freeze(['sale', 'deal', 'new']);

const TagList = ({ control }) => {
   const refs = useRef();
   const { field } = useController({ name: 'taglist', defaultValue: [], control, rules: { required: false } });

   return (
      <StyledTagList>
         <Label title="Taglist" />
         <Popover
            content={
               <StyledSelect width={refs?.current?.offsetWidth??300} className="custom_select">
                  <div className="items">
                     {taglist.map((item, ind) => {
                        return (
                           <div key={ind} className="item_parent">
                              <div
                                 onClick={() => {
                                    if (field.value.includes(item)) {
                                       field.onChange(field.value?.filter((el) => el !== item) ?? []);
                                    } else {
                                       field.onChange([...field.value, item]);
                                    }
                                 }}
                                 className={`item_cat one_line ${field.value?.includes(item) ? `active_item_custom` : ``} `}
                              >
                                 {field.value?.includes(item) ? <PiCheckBold /> : <PiDotOutlineDuotone />}
                                 {item}
                              </div>
                           </div>
                        );
                     })}
                  </div>
               </StyledSelect>
            }
         >
            <StyledTrigger type="button" ref={refs} className={`select_input`}>
               <span className={`text ${field.value?.length > 0 ? `` : `holder`}`}>
                  {field?.value?.length > 0
                     ? field?.value?.map((item, indx) => {
                          return (
                             <span key={indx}>
                                {item}
                                {field.value.length !== indx + 1 ? `, ` : ``}
                             </span>
                          );
                       })
                     : `Сонгох...`}
               </span>
               <SlArrowDown />
            </StyledTrigger>
         </Popover>
      </StyledTagList>
   );
};

export default TagList;

const StyledTagList = styled.div`
   padding: 25px;
   border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
   .select_input {
      margin-bottom: 10px;
   }
   .custom_select {
      .item_parent {
         grid-template-columns: 1fr;
         .item_cat {
            display: flex;
            align-items: center;
            gap: 10px;
            svg {
               color: ${(props) => props.theme.mainColor};
               fill: ${(props) => props.theme.mainColor};
            }
         }
         .active_item_custom {
            color: ${(props) => props.theme.mainColor};
            font-weight: ${(props) => props.theme.fontSemiBold};
         }
      }
   }
`;
