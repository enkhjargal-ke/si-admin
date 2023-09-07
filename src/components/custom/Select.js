import React, { forwardRef } from 'react';
import * as Select from '@radix-ui/react-select';
import styled, { keyframes } from 'styled-components';
import { CheckOnly, DownArrow } from './assets/svgs';
// import { styled } from '@stitches/react';
// import { violet, mauve, blackA } from '@radix-ui/colors';
// import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from '@radix-ui/react-icons';

const SelectComponent = forwardRef(({ options, trigger, ...props }, forwardRef) => {
   return (
      <Select.Root defaultValue={props.defaultValue} value={props.value} onValueChange={props.onValueChange}>
         <SelectTrigger aria-label="Food">
            {trigger ?? (
               <>
                  <Select.Value placeholder="Сонго..." />
                  <SelectIcon>
                     <DownArrow />
                  </SelectIcon>
               </>
            )}
         </SelectTrigger>

         <Select.Portal>
            <SelectContent position="popper" sideOffset={5} ref={forwardRef}>
               <Select.ScrollUpButton />
               <ScrollButtonStyles>
                  <DownArrow />
               </ScrollButtonStyles>
               <SelectViewport>
                  {/* <SelectSeparator /> // label */}
                  <Select.Group>
                     {options?.map((el, ind) => {
                        return (
                           <SelectItem key={ind} value={el.value}>
                              {el.label}
                           </SelectItem>
                        );
                     })}
                     {/* <SelectLabel>Meat</SelectLabel> */}
                  </Select.Group>
               </SelectViewport>
               <ScrollButtonStyles2>
                  <DownArrow />
               </ScrollButtonStyles2>
            </SelectContent>
         </Select.Portal>
      </Select.Root>
   );
});

SelectComponent.displayName = 'SelectComponent';
export default SelectComponent;

const SelectItem = ({ children, ...props }) => {
   return (
      <StyledItem {...props}>
         {children}
         {/* <Select.ItemText>{children}</Select.ItemText> */}
         {/* <StyledItemIndicator>
            <CheckOnly />
         </StyledItemIndicator> */}
      </StyledItem>
   );
};

const SelectIcon = styled(Select.SelectIcon)`
   color: ${(props) => props.theme.textColor};
   display: flex;
   svg {
      fill: ${(props) => props.theme.textColor};
      height: 20px;
      width: 20px;
   }
`;

const SelectTrigger = styled(Select.SelectTrigger)`
   border: 1px solid ${(props) => props.theme.sectionBorderColor};
   display: inline-flex;
   align-items: center;
   justify-content: space-between;
   border-radius: 5px;
   padding: 0px 4px 0px 12px;
   line-height: 1;
   height: 35px;
   gap: 8px;
   background-color: white;
   color: ${(props) => props.theme.lightTextColor};
   font-weight: 500;
   box-shadow: 0 1px 5px -2px rgba(0, 0, 0, 0.057);
   width: fit-content;
   min-width:200px;
   svg {
      fill: ${(props) => props.theme.lightTextColor};
   }
   &:hover {
      background-color: ${(props) => props.theme.inputBackground};
   }
   &:focus {
      box-shadow: 0 0 0 1px black;
   }
   &[data-placeholder] {
      color: ${(props) => props.theme.lightTextColor};
   }
   &[data-disabled] {
      opacity: 0.6;
   }
`;

const contentShow = keyframes`
    0% { opacity: 0; transform: scale(0.94); }
    100% { opacity: 1; transform: scale(1); }
`;

const contentClose = keyframes`
    0% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0.94); }
`;

const SelectContent = styled(Select.Content)`
   overflow: hidden;
   background-color: white;
   border-radius: 6px;
   box-shadow: 0px 10px 38px -10px rgba(22, 23, 24, 0.35), 0px 10px 20px -15px rgba(22, 23, 24, 0.2);
   animation-duration: 200ms;
   animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
   opacity: 1;
   transform: scale(1);
   will-change: transform, opacity;
   &[data-state='open'] {
      animation-name: ${contentShow};
   }
   &[data-state='closed'] {
      animation-name: ${contentClose};
   }
`;

const SelectViewport = styled(Select.Viewport)`
   padding: 5px;
`;

const StyledItem = styled(Select.Item)`
   line-height: 1;
   color: ${(props) => props.theme.textColor};
   border-radius: 3px;
   display: flex;
   align-items: center;
   height: 27px;
   padding: 10px 10px;
   position: relative;
   user-select: none;
   &[data-disabled] {
      color: ${(props) => props.theme.lightTextColor};
      pointer-events: none;
   }
   &[data-state='checked'] {
      background-color: ${(props) => props.theme.inputBackground};
   }
   &[data-highlighted] {
      outline: none;
      background-color: ${(props) => props.theme.inputBackground};
      // color: #fff;
      // svg {
      //    fill: #fff;
      // }
   }
`;

// const StyledItemIndicator = styled(Select.ItemIndicator)`
//    position: absolute;
//    left: 0;
//    width: 25px;
//    display: inline-flex;
//    align-items: center;
//    justify-content: center;
//    svg {
//       color: ${(props) => props.theme.textColor};
//    }
// `;

const ScrollButtonStyles = styled(Select.ScrollUpButton)`
   display: flex;
   align-items: center;
   justify-content: center;
   height: 25px;
   background-color: white;
   color: ${(props) => props.theme.mainColor};
   cursor: default;
`;

const ScrollButtonStyles2 = styled(Select.ScrollDownButton)`
   display: flex;
   align-items: center;
   justify-content: center;
   height: 25px;
   background-color: white;
   color: ${(props) => props.theme.mainColor};
   cursor: default;
   svg {
      transform: rotate(180deg);
   }
`;
// const SelectScrollUpButton = styled(, scrollButtonStyles)``
