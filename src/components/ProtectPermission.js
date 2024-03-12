import React, { useState } from 'react';
import { Protect } from './svgs/advanced';
import styled from 'styled-components';
import { SlLock } from 'react-icons/sl';
import { TooltipComponent, Dialog } from './custom';

const ProtectPermission = () => {
   return (
      <div>
         <h1>Protect</h1>
         <Protect />
      </div>
   );
};

export default ProtectPermission;

export const LockedButton = ({ children, fullradius, isAccess }) => {
   const [isOpen, setIsOpen] = useState(false);
   if (isAccess) return children;
   return (
      <StyledLockedBtn fullradius={fullradius ?? ''}>
         <TooltipComponent content={<AlertContent hideDesc />}>
            <div onClick={() => setIsOpen(true)} className="locked_parent">
               <SlLock />
            </div>
         </TooltipComponent>
         <Dialog open={isOpen} onCancel={setIsOpen}>
            <AlertContent size="lg" />
         </Dialog>
         <div className="ghost" onClick={() => setIsOpen(true)} />
         {children}
      </StyledLockedBtn>
   );
};

const AlertContent = ({ size = 'md', hideDesc }) => {
   return (
      <StyledContent size={size}>
         <Protect />
         <span className={`alert_text size_${size}`}>Энэ үйлдлийг хийх эрхгүй байна</span>
         {!hideDesc && <span className="alert_recommend">Вэбийн эзэмшигч эрхтэй админд хандан эрхээ нэмүүлнэ үү!</span>}
      </StyledContent>
   );
};

const StyledContent = styled.div`
   display: flex;
   flex-direction: column;
   align-items: center;
   gap: 10px;
   padding: 5px 0px;
   svg {
      margin-bottom: 5px;
   }
   .alert_text {
      text-align: center;
   }
   .size_md {
      font-size: ${(props) => props.theme.fs2};
   }
   .size_lg {
      font-size: ${(props) => props.theme.fs5};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .alert_recommend {
      font-size: 12px;
      text-align: center;
      color: ${(props) => props.theme.lightTextColor};
      font-style: italic;
   }
`;

const StyledLockedBtn = styled.div`
   position: relative;
   width: fit-content;
   .ghost {
      position: absolute;
      z-index: 2;
      background-color: ${(props) => props.theme.ghostBg};
      width: 100%;
      height: 100%;
      border-radius: ${(props) => (props.fullradius ? `100px` : props.theme.halfBorderRadius)};
      cursor: pointer;
   }
   .locked_parent {
      position: absolute;
      top: -12px;
      right: -10px;
      z-index: 3;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background-color: #fff;
      display: grid;
      place-items: center;
      cursor: pointer;
      border: 1px solid ${(props) => props.theme.borderColor};
      svg {
         font-size: 15px;
         color: ${(props) => props.theme.dangerColor};
         stroke-width: 20px;
      }
   }
`;
