import React from 'react';
import styled from 'styled-components';
import { BsDot } from 'react-icons/bs';
import { saveTypeAsset } from 'miscs/enums';

const Status = ({ data }) => {

   return (
      <Container>
        <div className='contents'>
            <StyleStatus {...saveTypeAsset[data?._source?.status]}><BsDot /> {saveTypeAsset[data?._source?.status]?.statusText}</StyleStatus>
            <div className='general_info'>
                <div className='title'>Мэдээлэл</div>
                <div className='info'>
                    <span className='field'>Оруулсан</span>
                    <span className='value'>{data?._source?.createdAt?.slice(0,10)}</span>
                </div>
                <div className='info'>
                    <span className='field'>Засварласан</span>
                    <span className='value'>{data?._source?.updatedAt?.slice(0,10)}</span>
                </div>
            </div>
        </div>
      </Container>
   );
};

export default Status;

const Container = styled.div`
   grid-column: span 3 / auto;
   max-width: 100%;
   .contents{
    display:flex;
    flex-direction:column;
    gap:10px;
    .general_info{
        background-color:${props=>props.theme.boxBackground};
        padding: 24px 16px 16px;
        border-radius: 5px;
        .info{
            padding-bottom:16px;
            display:flex;
            align-items:center;
            justify-content:space-between;
            color: ${props=>props.theme.lightTextColor};
            .field{
               color: ${props=>props.theme.textColor};
               font-weight:500;
            }
        }
        .title{
            text-transform:uppercase;
            font-size:11px;
            font-weight:700;
            color:${props=>props.theme.lightTextColor};
            margin-bottom:16px;
            padding-bottom:16px;
            border-bottom:1px solid ${props=>props.theme.sectionBorderColor};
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
   font-size: 13px;
   font-weight: 600;
   width:100%;
   display:flex;
   align-items:center;
   gap:2px;
   svg{
    font-size:30px;
    color: ${(props) => props.fontColor};
   }
`;
