import React, { useRef } from 'react'
import { Root, Trigger, Content, Arrow, Anchor, Portal } from '@radix-ui/react-popover'
import styled, { keyframes } from 'styled-components'

const PopoverComponent = ({ content, children, anchor, triggerClass, ...props }) => {
   const trigger = useRef()
   const rootProps = props?.onOpenChange ? { open: props.open, onOpenChange: props.onOpenChange } : {}
   // props.triggerOnlyOpen
   const clickable = {
      clickable: {
         onClick: (event) => {
            event.preventDefault()
            props.onOpenChange(true)
         },
      },
      blank: {},
   }
   return (
      <Root {...rootProps} open={props.open}>
         {anchor ? (
            <Anchor>
               <div ref={trigger}>{children}</div>
            </Anchor>
         ) : (
            <StyledTrigger asChild className={triggerClass}>
               {children ? (
                  <div ref={trigger} {...clickable[props.triggerOnlyOpen ? 'clickable' : ['blank']]}>
                     {children}
                  </div>
               ) : (
                  <button sizes="sm">Сонгох</button>
               )}
            </StyledTrigger>
         )}

         <Portal>
            <PopoverContentStyle
               onOpenAutoFocus={(e) => e.preventDefault()}
               className={props.className}
               side={props.side ?? 'bottom'}
               sideOffset={props.sideOffset ?? 5}
               align={props.align ?? 'end'}
               width={props.triggerWidth ? trigger?.current?.offsetWidth : props.contentWidth ?? ``}
            >
               {content}
               {!props.hideArrow && <StyledArrow />}
            </PopoverContentStyle>
         </Portal>
      </Root>
   )
}

export default PopoverComponent

const StyledTrigger = styled(Trigger)`
   // width: fit-content;
`

const StyledArrow = styled(Arrow)`
   fill: ${(props) => props.theme.boxBackground};
   width: 13px;
   height: 6px;
`

export const slideOpen = keyframes`
    0% { opacity: 0; transform: translateY(-5px) scale(0.97); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
`

export const slideClose = keyframes`
    0% { opacity: 1; transform: translateY(0) scale(1); }
    100% { opacity: 0; transform: translateY(5px) scale(0.97); }
`

const PopoverContentStyle = styled(Content)`
   border-radius: ${(props) => props.theme.halfBorderRadius};
   background-color: ${(props) => props.theme.boxBackground};
   animation-duration: 250ms;
   box-shadow: 0 1px 6px ${(props) => (props.theme.isDark ? `rgba(255, 255, 255, 0.2)` : `rgba(0, 0, 0, 0.2)`)};
   animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
   border: 1px solid ${(props) => props.theme.boxBackground} !important;
   ${(props) => (props.width ? `width:${props.width}px;` : ``)}
   z-index: 1002 !important;
   &[data-state='open'] {
      z-index: 1003 !important;
      animation-name: ${slideOpen};
   }
   &[data-state='closed'] {
      animation-name: ${slideClose};
   }
`
