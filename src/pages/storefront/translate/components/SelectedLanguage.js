import React, { useState } from 'react';
import { PiArrowRightBold } from 'react-icons/pi';
import styled from 'styled-components';
import { CheckOnly } from 'components/custom/assets/svgs';
import { MdKeyboardArrowDown } from 'react-icons/md';
import { Popover } from 'components/custom';

const SelectedLanguage = ({ langlist, value, onChange }) => {
   const [open, setOpen] = useState(false);
   const find = langlist?.languages?.find((item) => item.key === value);

   return (
      <StyledSelected className="action_parent">
         <div className="select_lang">
            <img src={`https://static-storage.siro.mn/country-flags/mn.svg`} alt="" />
            Монгол
         </div>
         <PiArrowRightBold className="arrow" />
         <Popover open={open} onOpenChange={setOpen} content={<PopoverContent options={langlist?.languages} find={find} onChange={onChange} setOpen={setOpen} />}>
            <div className="select_lang">
               <img src={find?.img} alt="" />
               {find?.name}
               {/* <img src={select.data?.img} alt="" />
               {select.data?.name} */}
               <MdKeyboardArrowDown />
            </div>
         </Popover>
      </StyledSelected>
   );
};

export default SelectedLanguage;

const StyledSelected = styled.div`
   display: flex;
   align-items: center;
   justify-content: space-between;
   gap:10px;
   //    border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
   //    padding-bottom: 20px;
   .arrow {
      font-size: 14px;
      color: ${(props) => props.theme.lightTextColor};
    }
   .select_lang {
      border-radius: ${(props) => props.theme.halfBorderRadius};
      cursor: pointer;
      padding: 8px 15px;
      display: flex;
      align-items: center;
      gap: 2px;
      font-size: ${(props) => props.theme.fs};
      font-weight: ${(props) => props.theme.fontSemiBold};
      color: ${(props) => props.theme.lightTextColor};
      background-color: ${(props) => props.theme.bgHover};
      img {
         margin-right: 8px;
         width: 17px;
         height: 17px;
         object-fit: contain;
      }
      &:hover {
         background-color: ${(props) => props.theme.inputBackground};
      }
      svg {
         color: ${(props) => props.theme.lightTextColor};
         font-size: 18px;
      }
   }
`;

const PopoverContent = ({ options, find, onChange, setOpen }) => {
   return (
      <StyledContent>
         {options.map((item, ind) => {
            return (
               <div onClick={() => (onChange(item), setOpen(false))} key={ind} className={`items ${find?.key === item.key ? `active` : ``}`}>
                  <img src={item?.img} alt="" />
                  <div className="text">{item?.name}</div>
                  {find?.key === item.key && <CheckOnly className="checkonly" />}
               </div>
            );
         })}
      </StyledContent>
   );
};

const StyledContent = styled.div`
   width: 180px;
   padding: 12px 0px;
   .items {
      display: flex;
      align-items: center;
      // justify-content: space-between;
      font-size: ${(props) => props.theme.fs};
      color: ${(props) => props.theme.textColor};
      padding: 8px 20px;
      cursor: pointer;
      gap: 12px;
      img {
         width: 20px;
         height: 20px;
      }
      .text {
         display: flex;
         align-items: center;
         gap: 6px;
      }
      &:hover {
         background-color: ${(props) => props.theme.bgHover};
      }
      .checkonly {
         fill: ${(props) => props.theme.lightTextColor};
         margin-left: auto;
      }
   }
   .active {
      background-color: ${(props) => props.theme.bgHover};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
`;
