import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
import Header from 'components/layouts/Header';
import { useQuery } from '@tanstack/react-query';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';
import Landing from './components/Landing';
import styled from 'styled-components';
import HandleCollection from 'pages/storefront/content/collectiontype/HandleCollection';
import ModalComp from 'components/library/Modal';

const render = {
   title:'Контент',
   navUrl:'collectiondata',
   type:'content'
}

const Content = ({ name }) => {
   // const navigate = useNavigate();
   const [selected, setSelected] = useState({ isOpen: false, type: 'add', data: undefined });

   const { data: resdata, isLoading } = useQuery({
      queryKey: [qKey.ct],
      queryFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: '/collection/ct/listCt',
            method: 'post',
            body: { pagination: { size: 50, number: 0 } },
         }),
   })

   return (
      <StyledContent>
         {/* <Header onClick={() => navigate('collectiontype/new')} title={name} btntext="Контент үүсгэх" /> */}
         <Header onClick={() => setSelected({ isOpen: true, type: 'add' })} title={name} btntext="Контент үүсгэх" />
         <Landing resdata={resdata} isLoading={isLoading} setSelected={setSelected} render={render} />
         <ModalComp title="Контент" width={500} open={selected.isOpen} onCancel={() => setSelected({ isOpen: false })}>
            <HandleCollection selected={selected} setSelected={setSelected} />
         </ModalComp>
      </StyledContent>
   );
};

export default Content;

export const StyledContent = styled.div`
   .empty {
      width: 100%;
      display: flex;
      flex-direction: column;
      // justify-content:center;
      align-items: center;
      gap: 15px;
      .message {
         display: flex;
         align-items: center;
         cursor: pointer;
         color: ${(props) => props.theme.mainColor};
         font-size: ${(props) => props.theme.fs4};
         font-weight: ${(props) => props.theme.fontSemiBold};
         gap: 10px;
         &:hover {
            opacity: 0.8;
         }
         svg {
            font-size: 20px;
         }
      }
   }
   .header_text {
      font-size: ${(props) => props.theme.fs4};
      font-weight: ${(props) => props.theme.fontBold};
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      display: flex;
      gap: 10px;
      .count {
         color: ${(props) => props.theme.lightTextColor};
         opacity: 0.7;
      }
   }
   .card_parent {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      grid-gap: 16px;
      .card_item {
         position: relative;
         .item_parent {
            padding: 18px 18px 12px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0px 0px 7px -6px ${(props) => props.theme.lightTextColor};
            border-radius: ${(props) => props.theme.halfBorderRadius};
            background-color: ${(props) => props.theme.boxBackground};
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            height: 110px;
            .title {
               font-size: ${(props) => props.theme.fs3};
               font-weight: ${(props) => props.theme.fontSemiBold};
            }
            .createdat {
               color: ${(props) => props.theme.lightTextColor};
            }
         }

         &:hover {
            box-shadow: 0px 0px 12px -5px ${(props) => props.theme.lightTextColor};
         }
         .action {
            cursor: pointer;
            position: absolute;
            top: 5px;
            right: 5px;
            border-radius: 50%;
            z-index: 2;
            height: 25px;
            width: 25px;
            display: flex;
            color: ${(props) => props.theme.lightTextColor};
            align-items: center;
            justify-content: center;
            svg {
               color: ${(props) => props.theme.mainColor};
               font-size: 17px;
            }
            &:hover {
               background-color: ${(props) => props.theme.lightMainColor};
            }
         }
      }
   }
`;
