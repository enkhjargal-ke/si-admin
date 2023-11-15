import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import { Popover } from 'components/custom';
import { SlArrowDown } from 'react-icons/sl';

const SelectWithSearch = ({ value, onChange, options, name, label = 'label' }) => {
   const refs = useRef();
   const [popover, setPopover] = useState(false);
   return (
      <Popover
         open={popover}
         onOpenChange={setPopover}
         content={
            <SelectContainer
               label={label}
               name={name}
               setPopover={setPopover}
               width={refs?.current?.offsetWidth}
               onChange={onChange}
               options={options}
            />
         }
      >
         <StyledTrigger ref={refs} className="select_input">
            {value ? options.find(item=> item.key === value)?.[label] ?? 'Сонгох...' : `Сонгох...`}
            <SlArrowDown />
         </StyledTrigger>
      </Popover>
   );
};

export default SelectWithSearch;

export const StyledTrigger = styled.button`
   width: 100%;
   background-color: ${(props) => props.theme.boxBackground};
   border: 1px solid ${(props) => props.theme.borderColor};
   display: flex;
   align-items: center;
   justify-content: space-between;
   gap: 10px;
   padding: 10px 14px;
   .svgs {
      display: flex;
      svg {
         font-size: 17px;
      }
   }
   svg {
      color: ${(props) => props.theme.mainColor};
      font-size: 9px;
   }
   .text {
      margin-right: auto;
      font-size: ${(props) => props.theme.fs};
      color: ${(props) => props.theme.textColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
`;

const SelectContainer = ({ width, onChange, setPopover, options, name, label }) => {
   const [search, setSearch] = useState('');
   return (
      <StyledSelect width={width}>
         <div className="search_inpt">
            <input placeholder="Хайх..." value={search} onChange={(e) => setSearch(e.target.value)} />
         </div>
         <div className="items">
            {(search
               ? options?.filter((item) => (item?.[label] ?? item.label)?.toLowerCase()?.includes(search.toLowerCase()))
               : options
            )?.map((item, ind) => {
               return (
                  <div
                     onClick={() => {
                        onChange(name, item), setPopover(false);
                     }}
                     key={ind}
                     className="item"
                  >
                     {item?.[label]}
                  </div>
               );
            })}
         </div>
      </StyledSelect>
   );
};

const StyledSelect = styled.div`
   width: ${(props) => props.width}px;
   padding: 15px;
   .search_inpt {
      margin-bottom: 15px;
      width: 100%;
      input {
         color: ${(props) => props.theme.textColor};
         background-color: ${(props) => props.theme.inputBackground};
         border: 1px solid ${(props) => props.theme.sectionBorderColor};
         border-radius: ${(props) => props.theme.halfBorderRadius};
         width: 100%;
      }
   }
   .items {
      .item {
         font-size: ${(props) => props.theme.fs2};
         padding: 10px 10px;
         cursor: pointer;
         border-radius: ${(props) => props.theme.halfBorderRadius};
         &:hover {
            background-color: ${(props) => props.theme.lightMainColor};
         }
      }
   }
`;
