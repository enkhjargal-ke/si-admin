import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { IoClose } from 'react-icons/io5';
import { IoWarningOutline } from 'react-icons/io5';
import { useParams } from 'react-router-dom';
import { useWarning } from 'utils/hooks/useZustand';
import Checksvg from 'components/custom/utils/Checksvg';

const NotificiationContent = () => {
   const { storeid } = useParams();
   const warninglist = useWarning((state) => state.warnAssets.filter((item) => item.isActive) ?? []);
   const [isHide, setIsHide] = useState(true);

   useEffect(() => {
      setIsHide(true);
      setTimeout(() => {
         setIsHide(false);
      }, 5000);
   }, [warninglist?.length]);

   if (warninglist?.length === 0 || !storeid) return;

   const seleced = warninglist?.at(0);

   return (
      <StyledCustomNotify isHide={isHide ? `true` : ``}>
         <div className="main_content">
            <IoWarningOutline />
            <span className="maintext">{seleced?.label?.slice(0, 100)}</span>
            <Link to={`/webspaces/${storeid}/${seleced?.group}/${seleced?.key}`} className="to_link">
               {seleced?.btntext}
            </Link>
         </div>
         <div onClick={() => setIsHide(true)} className="close_button">
            <IoClose />
         </div>
      </StyledCustomNotify>
   );
};

export default NotificiationContent;

const StyledCustomNotify = styled.div`
   width: 100%;
   padding: 0px 10px;
   transition: height 0.2s ease;
   height: ${(props) => (props.isHide ? `0px` : `40px`)};
   color: #fff;
   gap: 10px;
   overflow: hidden;
   display: flex;
   align-items: center;
   background-color: ${(props) => props.theme.warnColor};
   font-size: ${(props) => props.theme.fs2};
   position: sticky;
   top: 0;
   left: 0;
   z-index: 10;
   .main_content {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      gap: 16px;
      max-width: 100%;
      svg {
         font-size: 18px;
      }
      .maintext {
      }
      .to_link {
         color: #fff;
         &:hover {
            opacity: 0.7;
         }
      }
   }

   .close_button {
      background-color: #162d3d3d;
      border-radius: 50%;
      height: 18px;
      width: 18px;
      display: grid;
      place-items: center;
      /* margin-left: auto; */
      cursor: pointer;
      &:hover {
         opacity: 0.7;
      }
   }
`;

import { SlClose } from 'react-icons/sl';

export const TestNotify = ({ isSuccess, successContent, failedContent }) => {
   return (
      <StyledFinal>
         {isSuccess ? <Checksvg /> : <SlClose className="close" />}
         <div className="final_message">{isSuccess ? successContent : failedContent}</div>
      </StyledFinal>
   );
};

const StyledFinal = styled.div`
   display: flex;
   flex-direction: column;
   align-items: center;
   gap: 50px;
   .close {
      font-size: 96px;
      color: ${(props) => props.theme.dangerColor};
   }
   .final_message {
      text-align: center;
      font-size: ${(props) => props.theme.fs6};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
`;
