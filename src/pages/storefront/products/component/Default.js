import React from 'react';
import { Button } from 'components/custom';
import { IoAddSharp } from 'react-icons/io5';
import styled from 'styled-components';

const Default = ({ icon, onClick, btnprops = {}, btntext, ...props }) => {
   return (
      <StyledDefault className="default_parent">
         <div className="maininfo">
            <div className="title">{props.title}</div>
            <div className="description">{props.description}</div>
            <div className="button">
               <Button {...btnprops} onClick={onClick}>
                  <IoAddSharp /> {btntext??`Нэмэх`} 
               </Button>
            </div>
         </div>
         <div className="icons"> {icon}</div>
      </StyledDefault>
   );
};

export default Default;

const StyledDefault = styled.div`
   padding: 25px;
   display: grid;
   grid-template-columns: 73% 1fr;
   .icons {
      display: grid;
      place-items: center;
   }
   .maininfo {
      display: flex;
      flex-direction: column;
      .title {
         font-size: ${(props) => props.theme.fs4};
         font-weight: ${(props) => props.theme.fontSemiBold};
         margin-bottom: 8px;
      }
      .description {
         font-size: ${(props) => props.theme.fs2};
         color: ${(props) => props.theme.lightTextColor};
         line-height: 20px;
      }
      .button {
         margin-top: auto;
         button {
            display: flex;
            align-items: center;
            gap: 6px;
            svg {
               font-size: 17px;
            }
         }
      }
   }
`;
