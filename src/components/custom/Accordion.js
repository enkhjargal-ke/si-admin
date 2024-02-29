import React from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import styled, { keyframes } from 'styled-components';
import { ChevronDownArrow } from './assets/svgs';

const AccordionComp = ({ opions = [], width, defaultValue, value, onValueChange, withBorder = false, ...rest }) => {
   const rootProps = onValueChange ? { value: value, onValueChange: onValueChange } : {};
   const defaultV = defaultValue !== undefined ? { defaultValue: `value-${defaultValue}` } : {};
   return (
      <AccordionRoot
         width={width}
         withborder={withBorder ? withBorder?.toString() : ``}
         {...defaultV}
         {...rootProps}
         {...rest}
         collapsible
      >
         {opions?.map((item, index) => {
            return (
               <AccordionItem key={index} value={`value-${index}`}>
                  <AccordionTrigger>{item.title}</AccordionTrigger>
                  <AccordionContent padding={rest.padding}>{item.content}</AccordionContent>
               </AccordionItem>
            );
         })}
      </AccordionRoot>
   );
};

const AccordionTrigger = React.forwardRef(({ children, ...props }, forwardedRef) => (
   <StyledHeader>
      <StyledTrigger {...props} ref={forwardedRef}>
         <StyledChevron aria-hidden className="AccordionChevron" />
         {children}
      </StyledTrigger>
   </StyledHeader>
));
AccordionTrigger.displayName = 'AccordionTrigger';

const AccordionContent = React.forwardRef(({ children, ...props }, forwardedRef) => (
   <StyledContent {...props} ref={forwardedRef}>
      <StyledContentText {...props}>{children}</StyledContentText>
   </StyledContent>
));

AccordionContent.displayName = 'AccordionContent';

const slideDown = keyframes`
 from { height: 0; }
  to { height: var(--radix-accordion-content-height); }
`;

const slideUp = keyframes`
    from {  height: var(--radix-accordion-content-height); }
    to { height: 0; }
`;

const StyledContentText = styled.div`
   padding: ${(props) => props.padding ?? '18px 53px'};
`;

const StyledChevron = styled(ChevronDownArrow)`
   color: ${(props) => props.theme.lightTextColor};
   transition: transform 300ms cubic-bezier(0.87, 0, 0.13, 1);
   transform: rotate(-90deg);
`;
const StyledHeader = styled(Accordion.Header)`
   display: flex;
`;

const StyledContent = styled(Accordion.Content)`
   overflow: hidden;
   font-size: ${(props) => props.theme.fs};
   color: ${(props) => props.theme.textColor};
   // background-color: ${(props) => props.theme.bgHover};
   &[data-state='open'] {
      animation: ${slideDown} 250ms cubic-bezier(0.87, 0, 0.13, 1);
      border: 1px solid ${(props) => props.theme.borderColor};
      border-top:none;
   }
   &[data-state='closed'] {
      animation: ${slideUp} 250ms cubic-bezier(0.87, 0, 0.13, 1);
   }
`;

const StyledTrigger = styled(Accordion.Trigger)`
   padding: 14px 20px;
      // height: 45px;
   flex: 1;
   display: flex;
   align-items: center;
   gap: 18px;
   // justify-content: space-between;
   font-size: ${(props) => props.theme.fs2};
   font-weight: ${(props) => props.theme.fontSemiBold};
   line-height: 1;
   color: ${(props) => props.theme.textColor};
   background-color: ${(props) => props.theme.boxBackground};
   border-radius: 0px;
   border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
   &[data-state='open'] > .AccordionChevron {
      transform: rotate(0deg);
     
   }
   &[data-state='open'] {
      border: 1px solid ${(props) => props.theme.borderColor};
      border-bottom:none;
   }
   &:hover {
      // background-color: ${(props) => props.theme.bgHover};
      opacity:0.8;
   }
   &:focus-within {
      background-color: ${(props) => props.theme.bgHover};
   }
`;

const AccordionRoot = styled(Accordion.Root)`
   border-radius: ${(props) => props.theme.halfBorderRadius};
   width: ${(props) => props.width ?? `100%`};
   background-color: ${(props) => props.theme.boxBackground};
   margin-bottom:20px;
   ${(props) =>
      props.withborder
         ? `
         border:1px solid ${props.theme.sectionBorderColor};
         border-bottom:none;
         `
         : `
   box-shadow: 0 2px 8px ${props.theme.sectionBorderColor};
   `}
`;

const AccordionItem = styled(Accordion.Item)`
   overflow: hidden;
   margin-top: 1px;
   &:first-child {
      margin-top: 0;
      border-top-left-radius: ${(props) => props.theme.halfBorderRadius};
      border-top-right-radius: ${(props) => props.theme.halfBorderRadius};
   }
   &:last-child {
      border-bottom-left-radius: ${(props) => props.theme.halfBorderRadius};
      border-bottom-right-radius: ${(props) => props.theme.halfBorderRadius};
   }
   &:focus-within {
      position: relative;
      z-index: 1;
      // box-shadow: 0px 1px 0px 1px ${(props) => props.theme.borderColor};
   }
`;

export default AccordionComp;
