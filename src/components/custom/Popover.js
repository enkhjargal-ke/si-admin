import React from 'react';
import { Root, Trigger, Portal, Content } from '@radix-ui/react-popover';
import styled, { keyframes } from 'styled-components';

const PopoverComponent = ({ content, children, ...props }) => {
   return (
      <Root>
         <Trigger asChild>
            <div>{children ?? <button sizes="sm">Сонгох</button>}</div>
         </Trigger>
         <Portal >
            <PopoverContentStyle hideWhenDetached className={props.className} side="bottom" sideOffset={10} align={props.align??'left'}>
               {content} 
            </PopoverContentStyle>
         </Portal>
      </Root>
   );
};

export default PopoverComponent;

export const slideOpen = keyframes`
    0% { opacity: 0; transform: translateY(-7px) scale(0.95); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
`;

export const slideClose = keyframes`
    0% { opacity: 1; transform: translateY(0) scale(1); }
    100% { opacity: 0; transform: translateY(5px) scale(0.95); }
`;

const PopoverContentStyle = styled(Content)`
   border-radius:6px;
   // padding: 6px 8px;
   // padding: 10px 15px;
   // border:1px solid rgba(0,0,0,0.2);
   background-color: ${props=>props.theme.boxBackground};
   // box-shadow: hsl(206 22% 7% / 35%) 0px 10px 38px -10px, hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
   animation-duration: 250ms;
   box-shadow:0 1px 5px 0 rgba(41,85,115,0.21);
   animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
   border:none;
   &:focus{
      unset:all;
   }
   &[data-state='open'] {
      z-index:3 !important;
      animation-name: ${slideOpen};
   }
   &[data-state='closed'] {
      animation-name: ${slideClose};
   }
`;
