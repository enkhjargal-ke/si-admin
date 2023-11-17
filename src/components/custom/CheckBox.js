import React, { useId } from 'react'
import { Root, Indicator } from '@radix-ui/react-checkbox'
// import { CheckAnimated } from './assets/svgs' // delete hii
// import { slideOpen } from './styles'
import styled from 'styled-components'
import Mysvg from 'pages/storefront/users/mysvg'

const Checkbox = () => {
   const id = useId()
   return (
      <StyledCheck>
         <CheckboxRoot defaultChecked id={id}>
            <CheckboxIndicator>
               {/* <CheckAnimated /> */}
               <Mysvg />
            </CheckboxIndicator>
         </CheckboxRoot>
         <LabelStyle htmlFor={id}>Accept terms and conditions.</LabelStyle>
      </StyledCheck>
   )
}

export default Checkbox

const StyledCheck = styled.div`
   display: flex;
   align-items: center;
   gap: 12px;
`

const CheckboxRoot = styled(Root)`
   button {
      all: unset;
   }
   all: unset;
   background-color: ${(props) => props.theme.boxBackground};
   border: 1px solid ${(props) => props.theme.borderColor};
   width: 23px;
   height: 23px;
   border-radius: 4px;
   display: flex;
   align-items: center;
   justify-content: center;
   box-shadow: 0 2px 7px rgba(0, 0, 0, 0.087);
   cursor: pointer;
   &[data-state='checked'] {
    
   }
`

const CheckboxIndicator = styled(Indicator)`
   height: 100%;
   width: 100%;
   // background-color: ${(props) => props.theme.mainColor};
   border-radius: 4px;
   svg {
      fill: #fff;
      width: 25px;
      height: 25px;
   }
`

const LabelStyle = styled.label`
   color: ${(props) => props.theme.lightTextColor};
   user-select: none;
   cursor: pointer;
`
