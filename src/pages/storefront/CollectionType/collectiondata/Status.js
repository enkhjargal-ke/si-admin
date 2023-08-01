import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { BsDot } from 'react-icons/bs';
import { MdModeEditOutline } from 'react-icons/md';
import { saveTypeAsset } from 'miscs/enums';

const Status = ({ data, handle }) => {
   const loc = useLocation();
   const navigate = useNavigate();

   const pushModel = () => {
      navigate(loc.pathname.replace(`/${handle}`, '').replace('collectiondata', 'collectiontype'));
   };

   return (
      <Container>
         <div className="contents">
            <StyleStatus {...saveTypeAsset[data?._source?.status ?? 'draft']}>
               <BsDot /> {saveTypeAsset[data?._source?.status ?? 'draft']?.statusText}
            </StyleStatus>
            <div className="general_info">
               <div className="title">Мэдээлэл</div>
               <div className="info">
                  <span className="field">Оруулсан</span>
                  <span className="value">{data?._source?.createdAt?.slice(0, 10) ?? 'Одоо'}</span>
               </div>
               <div className="info">
                  <span className="field">Засварласан</span>
                  <span className="value">{data?._source?.updatedAt?.slice(0, 10) ?? 'Одоо'}</span>
               </div>
            </div>
            <div onClick={pushModel} className="edit_model">
               <MdModeEditOutline /> Контент засварлах
            </div>
         </div>
      </Container>
   );
};

export default Status;

const Container = styled.div`
   grid-column: span 3 / auto;
   max-width: 100%;
   .contents {
      display: flex;
      flex-direction: column;
      gap: 10px;
      .general_info {
         background-color: ${(props) => props.theme.boxBackground};
         padding: 24px 16px 16px;
         border-radius: 5px;
         .info {
            padding-bottom: 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            color: ${(props) => props.theme.lightTextColor};
            .field {
               color: ${(props) => props.theme.textColor};
               font-weight: 500;
            }
         }
         .title {
            text-transform: uppercase;
            font-size: 11px;
            font-weight: 700;
            color: ${(props) => props.theme.lightTextColor};
            margin-bottom: 16px;
            padding-bottom: 16px;
            border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         }
      }
      .edit_model {
         background-color: ${(props) => props.theme.lightMainColor};
         padding: 9px 16px;
         border-radius: 5px;
         border: 1px solid ${(props) => props.theme.sectionBorderColor};
         color: ${(props) => props.theme.mainColor};
         font-size: 12.3px;
         font-weight: 600;
         width: 100%;
         display: flex;
         align-items: center;
         gap: 12px;
         cursor: pointer;
         svg {
            font-size: 18.5px;
            color: ${(props) => props.theme.mainColor};
         }
         &:hover {
            background-color: ${(props) => props.theme.boxBackground};
         }
      }
   }
`;

const StyleStatus = styled.span`
   background-color: ${(props) => props.color};
   padding: 8px 16px;
   border-radius: 5px;
   border: 1px solid ${(props) => props.border};
   color: ${(props) => props.fontColor};
   font-size: 12.3px;
   font-weight: 600;
   width: 100%;
   display: flex;
   align-items: center;
   gap: 2px;
   svg {
      font-size: 30px;
      color: ${(props) => props.fontColor};
   }
`;
