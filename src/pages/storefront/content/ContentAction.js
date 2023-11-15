import React, { useState } from 'react';
import CollectionData from './collectiondata';
import styled from 'styled-components';
import CollectionType from './collectiontype';
import { AiOutlineClose } from 'react-icons/ai';

const ActionHome = () => {
   const [ctActive, setCTActive] = useState(false);

   return (
      <StyledAction ctActive={ctActive}>
         <div className="cd_parent">
            <CollectionData setCTActive={setCTActive} />
         </div>
         
         <div className="ct_parent">
            <div className="header">
               <span className="title">Контент удирдах</span>
               <span onClick={() => setCTActive(false)} className="close"><AiOutlineClose /></span>
            </div>
            <CollectionType setCTActive={setCTActive} />
         </div>
      </StyledAction>
   );
}

export default ActionHome;

const StyledAction = styled.div`
   display: flex;
   height: 100%;
   margin: 0px -${(props) => props.theme.mainPadding}px;
   .cd_parent {
      transition: all 0.4s ease;
      padding-right: ${(props) => (props.ctActive ? `25` : props.theme.mainPadding)}px;
      padding-left: ${(props) => props.theme.mainPadding}px;
      flex-grow: 1;
   }
   .ct_parent {
      margin-top:-${props=>props.theme.routeHeader}px;
      box-shadow: rgba(22, 45, 61, 0.18) 0px 3px 24px 0px, rgba(22, 45, 61, 0.12) 0px 8px 8px 0px;
      transition: all 0.4s ease;
      margin-right: ${(props) => (props.ctActive ? `0` : `-350`)}px;
      min-width: 350px;
      max-width: 350px;
      background-color: ${(props) => props.theme.boxBackground};
      .header{
        display:flex;
        align-items:center;
        padding:0px 20px;
        height:${props=>props.theme.routeHeader + 10}px;
        justify-content:space-between;
        border-bottom:1px solid ${(props) => props.theme.sectionBorderColor};
        .title{
            font-size:${(props) => props.theme.fs4};
            font-weight:${(props) => props.theme.fontSemiBold};
        }
        .close{
            cursor:pointer;
            color:${(props) => props.theme.mainColor}; 
            svg{
                font-size:18px;
            }
            &:hover{
                opacity:0.7;
            }
        }
      }
   }
`;
