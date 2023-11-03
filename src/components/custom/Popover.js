import React, { useRef } from 'react';
import { Root, Trigger, Portal, Content, Arrow, Anchor } from '@radix-ui/react-popover';
import styled, { keyframes } from 'styled-components';

const PopoverComponent = ({ content, children, anchor, ...props }) => {
   const trigger = useRef();
   const rootProps = props?.onOpenChange ? { open: props.open, onOpenChange: props.onOpenChange } : {};

   return (
      <StyledRoot {...rootProps}>
         {anchor ? (
            <Anchor >
               <div ref={trigger}>{children}</div>
            </Anchor>
         ) : (
            <Trigger asChild>{children ? <div ref={trigger}>{children}</div> : <button sizes="sm">Сонгох</button>}</Trigger>
         )}

         <Portal>
            <PopoverContentStyle
               onOpenAutoFocus={(e) => e.preventDefault()}
               className={props.className}
               side={props.side ?? 'bottom'}
               sideOffset={props.sideOffset ?? 5}
               align={props.align ?? 'end'}
               width={props.triggerWidth ? trigger?.current?.offsetWidth : ``}
            >
               <>
                  {content}
                  {!props.hideArrow && <StyledArrow />}
               </>
            </PopoverContentStyle>
         </Portal>
      </StyledRoot>
   );
};

export default PopoverComponent;

const StyledArrow = styled(Arrow)`
   fill: white;
   width: 13px;
   height: 6px;
`;

export const slideOpen = keyframes`
    0% { opacity: 0; transform: translateY(-7px) scale(0.95); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
`;

export const slideClose = keyframes`
    0% { opacity: 1; transform: translateY(0) scale(1); }
    100% { opacity: 0; transform: translateY(5px) scale(0.95); }
`;

const StyledRoot = styled(Root)`
   z-index:100000;
`

const PopoverContentStyle = styled(Content)`
   border-radius: 6px;
   background-color: ${(props) => props.theme.boxBackground};
   // box-shadow: hsl(206 22% 7% / 35%) 0px 10px 38px -10px, hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
   animation-duration: 250ms;
   box-shadow: 0 1px 6px ${(props) => (props.theme.isDark ? `rgba(255, 255, 255, 0.2)` : `rgba(0, 0, 0, 0.2)`)};
   animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
   border: 1px solid ${(props) => props.theme.boxBackground} !important;
   border: none;
   ${(props) => (props.width ? `width:${props.width}px;` : ``)}
   &[data-state='open'] {
      z-index: 1002 !important;
      animation-name: ${slideOpen};
   }
   &[data-state='closed'] {
      animation-name: ${slideClose};
   }
`;
