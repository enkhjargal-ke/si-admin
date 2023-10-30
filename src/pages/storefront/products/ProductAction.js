import React from 'react';
import Header from 'components/layouts/Header';
import { WrapperBox } from 'utils/elements/Styles';
import styled from 'styled-components';

const ProductAction = () => {
   const ProductAction = () => {
      return null;
   };

   return (
      <StyledAction>
         <Header className="header_v2" title="Бүтээгдэхүүн" onClick={() => ProductAction()} btntext="Хадгалах" />
         <div className="parent">
            <WrapperBox className='wrap_box'>
               <h1>coming soon...</h1>
            </WrapperBox>
            <div className='right_sector'>
              <WrapperBox>soon2</WrapperBox>
            </div>
         </div>
      </StyledAction>
   );
};

export default ProductAction;

const StyledAction = styled.div`
   .parent {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 16px;
      .wrap_box {
         grid-column: span 8 / auto;
         max-width: 100%;
         display: flex;
         flex-wrap: wrap;
         gap: 25px;
         .rows {
            .ant-select {
               width: 100% !important;
            }
         }
      }
      .right_sector{
        grid-column: span 4 / auto;
      }
   }
`;
