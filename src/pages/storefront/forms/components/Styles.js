import React from 'react';
import styled, { keyframes } from 'styled-components';
import SkeletonComp from 'components/custom/Skeleton';

export const cardWidth = `768px`;

export const Skeleton = () => {
   return <SkeletonComp width={cardWidth} height="80vh" />
};

export const zoomOut = keyframes`
   0% { transform:scale(1); opacity:1; }
   100% { transform:scale(0.9); opacity:0; }
`;
export const fadeInUp = keyframes`
   0% { transform:translateY(25px); opacity:0; }
   100% { transform:translateY(0px); opacity:1; }
`;

export const StyledSelectBody = styled.div`
   padding-bottom: 24px;
   .choice_items {
      animation: ${fadeInUp} 0.4s ease;
      display: flex;
      align-items: center;
      gap: 14px;
      // padding: 12px 0px;
      svg {
         color: ${(props) => props.theme.lightTextColor};
         font-size: 25px;
      }
      .ant-btn {
         padding: 0px;
         font-weight:  ${props=>props.theme.fontSemiBold};
      }
      .close_button {
         all:unset;
         cursor: pointer;
         display: flex;
         align-items: center;
         justify-content: center;
         border: 1px solid transparent;
         border-radius: 50px;
         height:100%;
         margin-top:10px;
         &:hover {
            border: 1px solid ${(props) => props.theme.sectionBorderColor};
         }
      }
      .hide {
         opacity: 0;
      }
      .tag_svg {
         height:100%;
         display:flex;
         align-items:center;
         padding-top:10px;
         svg {
            opacity: 0.5;
         }
      }
      .styled_input {
         width: 100%;
         input {
            padding-top:22px;
            background-color: transparent;
            font-size:${(props) => props.theme.fs2};
         }
      }
   }
   .last_one{
      padding-top:18px;  
      .tag_svg {
         padding-top:0px;
      }
   }
`;

export const StyledCard = styled.div`
   position: relative;
   background-color: ${(props) => props.theme.boxBackground};
   border: 1px solid ${(props) => props.theme.sectionBorderColor};
   border-radius: ${(props) => props.theme.halfBorderRadius};
   padding: 30px;
   display: flex;
   flex-direction: column;
   gap: 10px;
   width: ${cardWidth};
`;


export const TopBorder = styled.div`
   border-top-left-radius: ${(props) => props.theme.halfBorderRadius};
   border-top-right-radius: ${(props) => props.theme.halfBorderRadius};
   height: 5px;
   left: -1px;
   top: -1px;
   position: absolute;
   width: calc(100% + 1px);
   color: rgba(255, 255, 255, 1);
   background-color: ${(props) => props.theme.mainColor};
`;

export const BorderLeft = styled(TopBorder)`
   border-radius: 0;
   border-top-left-radius: ${(props) => props.theme.halfBorderRadius};
   border-bottom-left-radius: ${(props) => props.theme.halfBorderRadius};
   width: 4px;
   height: calc(100% + 2px);
   left: -1px;
   top: -1px;
`;