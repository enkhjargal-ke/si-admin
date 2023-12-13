import React, { useId } from 'react'
import { Root, Indicator } from '@radix-ui/react-checkbox'
import styled, { keyframes } from 'styled-components'
import Checksvg from './utils/CheckboxIcon'

const Checkbox = ({ label, checked, onChange }) => {
   const id = useId()
   return (
      <StyledCheck>
         <CheckboxRoot checked={checked??false} onCheckedChange={onChange} id={id} >
            <CheckboxIndicator>
               <Checksvg />
            </CheckboxIndicator>
         </CheckboxRoot>
         {label && <LabelStyle htmlFor={id}>{label??``}</LabelStyle>}
      </StyledCheck>
   )
}

export default Checkbox

const StyledCheck = styled.div`
   display: flex;
   align-items: center;
   gap: 12px;
`

const contentShow2 = keyframes`
    0% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0); }
`;

const CheckboxRoot = styled(Root)`
   all: unset;
   background-color: ${(props) => props.theme.boxBackground};
   border: 1px solid ${(props) => props.theme.borderColor};
   &:hover{
      background-color: ${(props) => props.theme.bgHover};
   }
   width: 23px;
   height: 23px;
   border-radius: 50%;
   // box-shadow: 0 2px 7px rgba(0, 0, 0, 0.087);
   display: flex;
   align-items: center;
   justify-content: center;
   cursor: pointer;
   padding:0px;
   margin:0;
`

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
      fill: #fff;
      width: 23px;
      height: 23px;
     
   }
`

const LabelStyle = styled.label`
   color: ${(props) => props.theme.lightTextColor};
   font-weight: ${(props) => props.theme.fontSemiBold};
   user-select: none;
   cursor: pointer;
`
