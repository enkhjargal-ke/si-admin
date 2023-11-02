import React, { forwardRef } from 'react';
import * as Select from '@radix-ui/react-select';
import styled, { keyframes } from 'styled-components';
import { DownArrow, CheckOnly } from './assets/svgs';
import groupBy from 'utils/GroupBy';
// import { styled } from '@stitches/react';
// import { violet, mauve, blackA } from '@radix-ui/colors';
// import { CheckIcon} from '@radix-ui/react-icons';

const SelectInput = forwardRef(({ options, disabled, trigger, isGroup, triggerClassName = '', ...props }, forwardRef) => {
   let isGroped = {};
   if (isGroup) {
      isGroped = groupBy(options, 'group');
   }

   return (
      <Select.Root disabled={disabled} defaultValue={props.defaultValue} value={props.value} onValueChange={props.onValueChange} >
         {trigger ? (
            <Select.SelectTrigger asChild>
               <div>{trigger}</div>
            </Select.SelectTrigger>
         ) : (
            <SelectTrigger asChild={!!trigger} className={triggerClassName}>
               <Select.Value placeholder="Сонго..." />
               <SelectIcon>
                  <DownArrow />
               </SelectIcon>
            </SelectTrigger>
         )}

         <Select.Portal>
            <SelectContent position="popper" sideOffset={6} ref={forwardRef}>
               <Select.ScrollUpButton />
               <ScrollButtonStyles>
                  <DownArrow />
               </ScrollButtonStyles>
               <SelectViewport>
                  {isGroup
                     ? isGroped.keys?.map((item, index) => {
                          return (
                             <React.Fragment key={index}>
                                <div className='grouptitle'>{item}</div>
                                {/* <SelectSeparator /> */}
                                <Select.Group>
                                   {isGroped?.group[item]?.map((el, ind) => {
                                      return (
                                         <SelectItem key={ind} disabled={el.disabled} value={el.value}>
                                            {el.label}
                                         </SelectItem>
                                      );
                                   })}
                                </Select.Group>
                             </React.Fragment>
                          );
                       })
                     : options?.map((el, ind) => {
                          return (
                             <SelectItem key={ind} disabled={el.disabled} value={el.value}>
                                {el.label}
                             </SelectItem>
                          );
                       })}
               </SelectViewport>
               <ScrollButtonStyles2>
                  <DownArrow />
               </ScrollButtonStyles2>
            </SelectContent>
         </Select.Portal>
      </Select.Root>
   );
});

SelectInput.displayName = 'SelectInput';
export default SelectInput;

const SelectItem = ({ children, ...props }) => {
   return (
      <StyledItem {...props}>
         {/* {children} */}
         <StyledItemIndicator>
            <CheckOnly />
         </StyledItemIndicator>
         <Select.ItemText>{children}</Select.ItemText>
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

// zoriulaad style bichigdsen
const SelectTrigger = styled(Select.SelectTrigger)`
   border: 1px solid ${(props) => props.theme.sectionBorderColor};
   display: flex;
   align-items: center;
   justify-content: space-between;
   font-weight: ${(props) => props.theme.fontSemiBold};
   border-radius: ${(props) => props.theme.halfBorderRadius};
   padding:8px;
   height: 36px;
   gap: 8px;
   background-color: ${(props) => props.theme.boxBackground};
   color: ${(props) => props.theme.lightTextColor};
   font-size:${(props) => props.theme.fs2};
   font-weight: ${(props) => props.theme.fontSemiBold};
   box-shadow: 0 1px 5px -2px rgba(0, 0, 0, 0.057);
   width: fit-content;
   width:100%:
   overflow: hidden;
   svg {
      fill: ${(props) => props.theme.lightTextColor};
   }
   &:hover {
      background-color: ${(props) => props.theme.lightMainColor};
   }
   &:focus {
      border:none;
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
   background-color:${(props) => props.theme.boxBackground};
   border-radius: ${(props) => props.theme.halfBorderRadius};
   box-shadow: 0px 10px 38px -10px rgba(22, 23, 24, 0.35), 0px 10px 20px -15px rgba(22, 23, 24, 0.2);
   animation-duration: 200ms;
   animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
   opacity: 1;
   width: var(--radix-select-trigger-width);
   max-height: var(--radix-select-content-available-height);
   transform: scale(1);
   will-change: transform, opacity;
   .grouptitle{
      background-color:${(props) => props.theme.inputBackground};
      border-bottom:1px solid ${(props) => props.theme.sectionBorderColor};
      border-top:1px solid ${(props) => props.theme.sectionBorderColor};
      padding:10px;
      color:${(props) => props.theme.lightTextColor};
   }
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
   font-size: ${(props) => props.theme.fs2};
   border-radius: 3px;
   display: flex;
   align-items: center;
   padding: 10px 0px;
   padding-left:30px;
   max-width: 100%;
   position: relative;
   cursor: pointer;
   user-select: none;
   &[data-disabled] {
      opacity: 0.6;
      pointer-events: none;
   }
   &[data-state='checked'] {
      background-color: ${(props) => props.theme.lightMainColor};
   }
   &[data-highlighted] {
      outline: none;
      background-color: ${(props) => props.theme.lightMainColor};
   }
`;

// const SelectSeparator = styled(Select.Separator)`
//    height: 1px;
//    margin: 6px 0px;
//    background-color: ${(props) => props.theme.sectionBorderColor};
// `;

const StyledItemIndicator = styled(Select.ItemIndicator)`
   position: absolute;
   left: 0;
   width: 25px;
   display: inline-flex;
   align-items: center;
   justify-content: center;
   svg {
      fill: ${(props) => props.theme.mainColor};
   }
`;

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
