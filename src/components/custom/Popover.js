import React from 'react';
import { Root, Trigger, Portal, Content, Arrow } from '@radix-ui/react-popover';
import styled, { keyframes } from 'styled-components';

const PopoverComponent = ({ content, children, ...props }) => {
   const [value, setValue] = React.useState("");

   return (
      <Root open={value} onOpenChange={setValue}>
         <Trigger asChild >
            <div>{children ?? <button sizes="sm">Сонгох</button>}</div>
         </Trigger>
         <Portal >
            <PopoverContentStyle className={props.className} side="bottom" sideOffset={10} align={props.align??'left'}>
               <>{content} 
               <StyledArrow /></>
            </PopoverContentStyle>
         </Portal>
      </Root>
   );
};

export default PopoverComponent;

const StyledArrow = styled(Arrow)`
   fill: white;
   width:13px;
   height:6px;
`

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
   background-color: ${props=>props.theme.boxBackground};
   // box-shadow: hsl(206 22% 7% / 35%) 0px 10px 38px -10px, hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
   animation-duration: 250ms;
   box-shadow: 0 2px 12px ${props=>props.theme.isDark?`rgba(255, 255, 255, 0.2)`:`rgba(0, 0, 0, 0.3)`} ;
   animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
   border:1px solid ${props=>props.theme.boxBackground} !important;
   border:none;
   &[data-state='open'] {
      z-index:3 !important;
      animation-name: ${slideOpen};
   }
   &[data-state='closed'] {
      animation-name: ${slideClose};
   }
`;
