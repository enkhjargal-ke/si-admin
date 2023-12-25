import React, { useState } from 'react';
import styled from 'styled-components';
import { BiDotsHorizontalRounded } from 'react-icons/bi';
import { Popover, Dialog } from 'components/custom';
import { CiTrash } from 'react-icons/ci';
import DeleteContent from 'components/DeleteContent';

const HeadAction = ({ isLoading, mutate, addition, isUpdate }) => {
   const [confirm, setConfirm] = useState(false);

   return (
      <StyledAddition>
         {isUpdate && <Popover
            content={
               <StyledContent>
                  <div onClick={() => setConfirm(true)} className="item">
                     <CiTrash /> Бүтээгдэхүүн устгах
                  </div>
               </StyledContent>
            }
         >
            <div className="action">
               <BiDotsHorizontalRounded />
            </div>
         </Popover>}
         {addition}
         <Dialog open={confirm} onCancel={(e) => setConfirm(e)}>
            <DeleteContent handle={() => mutate({ method: 'delete' })} modal={(e) => setConfirm(e)} isLoading={isLoading} />
            {/* <DeleteContent handle={() => setConfirm(false)} modal={(e) =>setConfirm(e)} isLoading={isLoading} /> */}
         </Dialog>
      </StyledAddition>
   );
};

export default HeadAction;

const StyledAddition = styled.div`
   display:flex;
   gap:20px;
   .action {
      cursor: pointer;
      border-radius: 50%;
      height: 32px;
      width: 32px;
      display: flex;
      color: #fff;
      align-items: center;
      justify-content: center;
      background-color: ${(props) => props.theme.boxBackground};
      border:1px solid ${(props) => props.theme.borderColor};
      svg {
         color: #fff;
         font-size: 23px;
         color: ${(props) => props.theme.mainColor};
      }
      &:hover {
         background-color: ${(props) => props.theme.mainColor};
         svg {
            color: #fff;
         }
      }
   }
`;

const StyledContent = styled.div`
    padding:20px 0px;
    .item{
        display:flex;
        align-items:center;
        gap:8px;
        font-weight:${(props) => props.theme.fontSemiBold};
        cursor:pointer;
        padding:8px 25px;
        svg{
            font-size 18px;
        }
        &:hover{
            background-color:${(props) => props.theme.bgHover};
        }
    }
`;
