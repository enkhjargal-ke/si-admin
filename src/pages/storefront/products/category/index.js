import React from 'react';
import Header from 'components/layouts/Header';
import styled from 'styled-components';

const Category = ({ name }) => {

   const CategoryAction = () =>{
      
   }

   return (
      <StyledCategory>
         <Header title={name} onClick={CategoryAction} btntext="Ангилал нэмэх" />
         <div className="card_parent">
            <div className="cards">
               <div className='background' />
            </div>
            <div className="cards">
               <div className='background' />
            </div>
         </div>
      </StyledCategory>
   );
};

export default Category;

const StyledCategory = styled.div`
   .card_parent {
      display:grid;
      grid-template-columns:repeat(3, 1fr);
      grid-gap:36px;
      .cards {
         position:relative;
         aspect-ratio: 2 / 1.3;
         background-image: linear-gradient(233deg,#ebdce1,#aae0eb 71%,#ece1d8);
         border-radius: ${props=>props.theme.halfBorderRadius};
         overflow:hidden;
         cursor:pointer;
         transition:box-shadow 0.3s ease;
         &:hover{
            box-shadow:1px 1px 18px -10px ${props=>props.theme.textColor};
         }
         .background{
            position: absolute;
            top: 0;
            bottom: 0;
            right: 0;
            left: 0;
            background: rgba(22,45,61,.2) linear-gradient(180deg,rgba(22,44,60,0),rgba(22,44,60,.6));
            background-blend-mode: multiply;
         }
      }
   }
`;
