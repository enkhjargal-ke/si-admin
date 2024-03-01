import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Button, TooltipComponent } from 'components/custom';
import { BsExclamationLg } from 'react-icons/bs';
import { IoIosArrowRoundForward } from 'react-icons/io';

export default function WarnTrigger({ data, side, size }) {
   const [open, onOpenChange] = useState(false);
   const navigate = useNavigate();
   const loc = useLocation();
   const { storeid } = useParams();

   useEffect(() => {
      setTimeout(() => onOpenChange(false), 50);
   }, [loc.pathname]);

   if (!data) return;
   return (
      <TooltipComponent
         side="right"
         width="300px"
         sideOffset={10}
         rootProps={{ open, onOpenChange }}
         content={
            <CustonContent>
               {data?.label}{' '}
               <Button onClick={() => navigate(`/webspaces/${storeid}/${data?.group}/${data?.key}`)} sizes="sm">
                  {data?.btntext} <IoIosArrowRoundForward />
               </Button>
            </CustonContent>
         }
      >
         <StyledWarnIcon side={side ?? 'right'} size={size ?? 'md'}>
            <BsExclamationLg />
         </StyledWarnIcon>
      </TooltipComponent>
   );
}

const CustonContent = styled.div`
   display: flex;
   flex-direction: column;
   align-items: flex-end;
   gap: 20px;
`;

const StyledWarnIcon = styled.div`
   position: absolute;
   z-index: 2;
   right: -14px;

   ${(props) =>
      props.side === 'right'
         ? `top: 50%;
   transform: translate(-0%, -50%);`
         : `
   top: 0%;
   transform: translate(-0%, -50%);
   
   `}
   width: ${(props) => (props.size === 'md' ? `20` : `16`)}px;
   height: ${(props) => (props.size === 'md' ? `20` : `16`)}px;
   background-color: ${(props) => props.theme.dangerColor};
   border-radius: 50%;
   display: grid;
   place-items: center;
   cursor: pointer;
   transition: all 0.3s ease;
   svg {
      color: #fff !important;
      fill: #fff !important;
      font-size: ${(props) => (props.size === 'md' ? `16` : `14`)}px !important;
      width: ${(props) => (props.size === 'md' ? `16` : `14`)}px !important;
      height: ${(props) => (props.size === 'md' ? `16` : `14`)}px !important;
      transition: rotate 0.3s ease;
   }
`;
