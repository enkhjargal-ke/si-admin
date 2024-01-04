import React from 'react';
import styled from 'styled-components';
import { WrapperBox } from 'utils/elements/Styles';
import { IoAddOutline } from 'react-icons/io5';
import { Empty } from 'components/svgs/advanced';
import { Empty as EmptySmSvg } from 'components/custom/assets/svgs';

const EmptyState = ({ icon, title, actionTitle, margin, action, className, padding }) => {
   return (
      <WrapperBox className={className ?? ``} margin={margin}>
         <StyledEmpty padding={padding}>
            {icon ?? <Empty />}
            {title ? <div className="title">{title}</div> : null}
            <div onClick={action} className="message">
               {actionTitle && <IoAddOutline />}
               {actionTitle}
            </div>
         </StyledEmpty>
      </WrapperBox>
   );
};

export default EmptyState;

const StyledEmpty = styled.div`
   padding: ${(props) => (props.padding ? `` : `30px 0px`)};
   width: 100%;
   display: flex;
   flex-direction: column;
   align-items: center;
   gap: 18px;
   .title {
      font-size: ${(props) => props.theme.fs5};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .message {
      display: flex;
      align-items: center;
      cursor: pointer;
      color: ${(props) => props.theme.mainColor};
      font-size: ${(props) => props.theme.fs4};
      // font-weight: ${(props) => props.theme.fontSemiBold};
      gap: 10px;
      &:hover {
         opacity: 0.8;
      }
      svg {
         font-size: 20px;
      }
   }
`;

export const EmptySm = () => {
   return (
      <StyledEmptySm>
         <EmptySmSvg />
         <span className='text'>Мэдээлэл байхгүй байна</span>
      </StyledEmptySm>
   );
};

const StyledEmptySm = styled.div`
   padding: 15px;
   display: flex;
   justify-content: center;
   align-items: center;
   flex-direction: column;
   gap: 10px;
   color: ${(props) => props.theme.lightTextColor};
   font-weight: ${(props) => props.theme.fontSemiBold};
   .text{
      opacity:0.7;
   }
   svg {
      width: 50px;
      ${(props) =>
         props.theme.isDark
            ? `path {
         fill: rgba(255, 255, 255, 0.2) !important;
      }
      ellipse {
         fill: rgba(255, 255, 255, 0.2) !important;
      }`
            : ``};
   }
`;
