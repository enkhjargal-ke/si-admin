import * as Tooltip from '@radix-ui/react-tooltip'
import { TooltipIcon } from 'components/svgs/menu'
import React from 'react'
import styled, { keyframes } from 'styled-components'

const TooltipWithTrigger = ({ content, children, sideOffset, className, insideInp, side, contentstyle = '', width }) => {
   return (
      <TooltipComponent sideOffset={sideOffset ?? 5} side={side ?? 'top'} align="center" content={content ?? ''} contentstyle={contentstyle} width={width}>
         <StyledTrigger insideinp={insideInp?.toString() ?? ''} className={className}>
            {children ?? <TooltipIcon className="custom_svg" />}
         </StyledTrigger>
      </TooltipComponent>
   )
}

export default TooltipWithTrigger

const StyledTrigger = styled.div`
   position: relative;
   cursor: pointer;
   display: inline-block;
   margin-top: ${(props) => (props.insideinp ? `-2px` : `0px`)};
   .custom_svg {
      width: ${(props) => (props.insideinp ? `17px` : `20px`)};
      height: ${(props) => (props.insideinp ? `17px` : `20px`)};
      color: ${(props) => props.theme.lightTextColor};
      fill: ${(props) => props.theme.lightTextColor};
      opacity: 0.8;
   }
`

export const TooltipComponent = ({ delayDuration, content, children, rootProps = {}, ...props }) => {
   return (
      <Tooltip.Provider delayDuration={delayDuration??80}>
         <Tooltip.Root {...rootProps}>
            <Tooltip.Trigger asChild>{children ?? <button>!</button>}</Tooltip.Trigger>
            <Tooltip.Portal>
               <TooltipContent
                  className={props.className}
                  side={props.side ?? 'top'}
                  sideOffset={props.sideOffset ?? 0}
                  align={props.align ?? 'center'}
                  width={props.width ?? ''}
                  padding={props.padding}
                  borderradius={props.borderRadius ?? ''}
                  contentstyle={props.contentstyle ?? ''}
               >
                  {content}
                  <TooltipArrow />
               </TooltipContent>
            </Tooltip.Portal>
         </Tooltip.Root>
      </Tooltip.Provider>
   )
}

const slideClosed = keyframes`
   from {
      opacity: 1;
      transform: translateY(0px) scale(1);;
   }
   to {
      opacity: 0;
      transform: translateY(10px) scale(0.9);;
   }
`
const slideDownAndFade = keyframes`
   from {
      opacity: 0;
      transform: translateY(10px) scale(0.9);
   }
   to {
      opacity: 1;
      transform: translateY(0) scale(1);
   }
`

const slideLeftAndFade = keyframes`
   from {
      opacity: 0;
      transform: translateX(2px);
   }
   to {
      opacity: 1;
      transform: translateX(0);
   }
`
const slideUpAndFade = keyframes`
   from {
      opacity: 0;
      transform: translateY(6px);
   }
   to {
      opacity: 1;
      transform: translateY(0);
   }
`

const TooltipContent = styled(Tooltip.Content)`
   border-radius: ${(props) => props.theme.halfBorderRadius};
   border-radius: ${(props) => props.borderradius ?? props.theme.halfBorderRadius};
   padding: ${(props) => props.padding ?? `10px 18px`};
   overflow: hidden;
   /* max-width: ${(props) => props.width ?? `220px`}; */
   ${(props) => (props.width ? `max-width:${props.width};` : `max-width:220px;`)}
   ${(props) => (props.width ? `width:${props.width};` : ``)}
   line-height: 1.65;
   color: #fff;
   background-color: #000624;
   box-shadow: hsl(206 22% 7% / 35%) 0px 10px 20px -10px, hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
   user-select: none;
   font-size: ${(props) => props.theme.fs};
   animation-duration: 400ms;
   animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
   will-change: transform, opacity;
   z-index: 1002;
   &[data-state='closed'] {
      animation-name: ${slideClosed};
   }
   &[data-state='delayed-open'][data-side='top'] {
      animation-name: ${slideDownAndFade};
   }
   &[data-state='delayed-open'][data-side='right'] {
      animation-name: ${slideLeftAndFade};
   }
   &[data-state='delayed-open'][data-side='bottom'] {
      animation-name: ${slideUpAndFade};
   }

   ${(props) => props.contentstyle}
`
const TooltipArrow = styled(Tooltip.Arrow)`
   fill: #000624;
`
