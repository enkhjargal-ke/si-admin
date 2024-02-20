import React, { useId } from 'react';
import { Root, Indicator } from '@radix-ui/react-checkbox';
import styled, { keyframes } from 'styled-components';
import { TooltipWithTrigger } from 'components/custom';
import Checksvg from './utils/CheckboxIcon';
import LoadingIcon from './form/LoadingIcon';

const Checkbox = ({ label, checked, onChange, size = 'md', tooltip, disabled = false, isLoading, padding="" }) => {
   const id = useId();
   return (
      <StyledCheck padding={padding}>
         <CheckboxRoot disabled={disabled} checked={checked ?? false} onCheckedChange={(e) => onChange?.(e)} id={id} size={size} padding={padding}>
            {isLoading ? (
               <LoadingIcon />
            ) : (
               <CheckboxIndicator size={size}>
                  <Checksvg />
               </CheckboxIndicator>
            )}
         </CheckboxRoot>
         {label && (
            <LabelStyle htmlFor={id}>
               {label ?? ``} {tooltip && <TooltipWithTrigger content={tooltip} className="toooltipv2" />}
            </LabelStyle>
         )}
      </StyledCheck>
   );
};

export default Checkbox;

const StyledCheck = styled.div`
   display: flex;
   align-items: center;
   gap: 12px;
   padding: ${(props) => props.padding??'0px'};
`;

const contentShow2 = keyframes`
    0% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0); }
`;

const CheckboxRoot = styled(Root)`
   all: unset;
   background-color: ${(props) => props.theme.boxBackground};
   border: 1px solid ${(props) => props.theme.borderColor};
   &:hover {
      background-color: ${(props) => props.theme.bgHover};
   }
   position: relative;

   ${(props) =>
      props.size === 'md'
         ? ` width: 22px;
            height: 22px;`
         : `
         width: 18px;
         height: 18px;
   `}
   border-radius: 50%;
   // box-shadow: 0 2px 7px rgba(0, 0, 0, 0.087);
   display: flex;
   align-items: center;
   justify-content: center;
   cursor: pointer;
   padding: 0px;
   margin: 0;
`;

const CheckboxIndicator = styled(Indicator)`
   height: 100%;
   width: 100%;
   border-radius: 50px;
   // &[data-state='checked'] {
   // }
   &[data-state='unchecked'] {
      animation: ${contentShow2} 500ms cubic-bezier(0.16, 1, 0.3, 1);
   }
   svg {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      fill: #fff;
      ${(props) =>
         props.size === 'md'
            ? ` width: 24px;
               height: 24px;`
            : `
            width: 20px;
            height: 20px;
      `}
   }
`;

const LabelStyle = styled.label`
   color: ${(props) => props.theme.lightTextColor};
   font-weight: ${(props) => props.theme.fontSemiBold};
   user-select: none;
   cursor: pointer;
   display: flex;
   align-items: center;
   gap: 10px;
`;
