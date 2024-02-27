import React from 'react';
import { Root, Thumb } from '@radix-ui/react-switch';
import styled from 'styled-components';
import { TooltipWithTrigger } from 'components/custom';

const Switch = ({ label, tooltip, ...props }) => {
   return (
      <StyledSwitch reverse={props.reverse ?? ''}>
         <SwitchRoot {...props} onCheckedChange={(e) => props?.onChange?.(e)}>
            <SwitchThumb id="mode">
               <span className="icons unchecked">
                  <svg viewBox="0 0 8 2" fill="currentColor" width="8" height="2">
                     <path d="M0 0H8V2H0z"></path>
                  </svg>
               </span>
               <span className="icons checked">
                  <svg viewBox="0 0 9 7" fill="currentColor" width="9" height="7">
                     <path d="M3.2 4L1.2 2 0 3.2 3.2 6.5 8.5 1.2 7.2 0z"></path>
                  </svg>
               </span>
            </SwitchThumb>
         </SwitchRoot>
         {label && (
            <label htmlFor="mode" className="label">
               {label ?? ``}
               {tooltip && <TooltipWithTrigger insideInp content={tooltip} className="toooltipv2" />}
            </label>
         )}
      </StyledSwitch>
   );
};

export default Switch;

const StyledSwitch = styled.div`
   display: flex;
   align-items: center;
   justify-content: start;
   flex-direction: row ${(props) => (props.reverse ? `-reverse` : ``)};
   gap: 14px;
   .label {
      font-size: ${(props) => props.theme.fs2};
      color: ${(props) => props.theme.lightTextColor};
      display:flex;
      align-items:center;
      gap:10px;
   }
`;

const SwitchRoot = styled(Root)`
   all: unset;
   width: 40px;
   min-width:40px;
   height: 21px;
   background-color: rgba(0, 0, 0, 0.1);
   border-radius: 9999px;
   position: relative;
   -webkit-tap-highlight-color: rgba(0, 0, 0, 0.2);
   border: 1px solid ${(props) => props.theme.sectionBorderColor};
   cursor: pointer;
   &:focus {
      box-shadow: 0 0 0 1px black;
   }
   &[data-state='checked'] {
      background-color: ${(props) => props.theme.mainColor};
      .unchecked {
         display: none;
      }
   }
   &[data-disabled] {
      background-color: ${(props) => props.theme.inputBackground};
   }
   &[data-state='unchecked'] {
      background-color: ${(props) => props.theme.lightMainColor};
      .checked {
         display: none;
      }
   }
`;
const SwitchThumb = styled(Thumb)`
   display: block;
   width: 19px;
   height: 19px;
   display: flex;
   align-items: center;
   justify-content: center;
   background-color: ${(props) => props.theme.boxBackground};
   border-radius: 9999px;
   box-shadow: 0 2px 2px gba(0, 0, 0, 0.3);
   transition: transform 0.3s;
   transform: translateX(1px);
   will-change: transform;
   box-shadow: 0 2px 1px 0 rgba(22, 45, 61, 0.48), 0 0 3px 0 rgba(22, 45, 61, 0.12);
   .icons {
      display: flex;
      align-items: center;
      justify-content: center;
      svg {
         fill: ${(props) => props.theme.mainColor};
         margin: 0px;
      }
   }
   &[data-state='checked'] {
      transform: translateX(20px);
   }
`;
