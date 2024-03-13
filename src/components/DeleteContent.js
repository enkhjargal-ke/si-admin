import React from 'react'
import styled from 'styled-components'
import { Button } from 'components/custom'
import { Delete } from './svgs/advanced'
import { GoTrash } from 'react-icons/go'
import PermissionWrapper from './PermissionWrapper'
// import Modal

const DeleteContent = ({ handle, modal, isLoading, protectedKey }) => {

   return (
      <PermissionWrapper forceOpen forceSkip={!protectedKey} accessKey={protectedKey}>
         <Container>
            {/* <h3 className='title'>Баталгаажуулалт</h3> */}
            <div className="bodys">
               <Delete className="deletesvg" />
               <div className="text_body">
                  <div className="text">Мэдээллийг устгахдаа итгэлтэй байна уу?</div>
                  <div className="buttons">
                     <Button onClick={() => modal?.(false, 'delete')} width="100%" variant="default">
                        Болих
                     </Button>
                     <Button icon={<GoTrash />} onClick={handle} loading={isLoading} width="100%" danger variant="default">
                        Устгах
                     </Button>
                  </div>
               </div>
            </div>
         </Container>
      </PermissionWrapper>
   )
}

export default DeleteContent

const Container = styled.div`
   color: ${(props) => props.theme.textColor};
   display: flex;
   flex-direction: column;
   align-items: center;
   .bodys {
      padding: 20px 0px;
      padding-bottom: 30px;
      display: flex;
      gap: 40px;
      .deletesvg {
         font-size: 40px;
         color: #ff4d4f;
      }
      .text_body {
         display: flex;
         flex-direction: column;
         align-items: space-between;
         .text {
            font-size: ${(props) => props.theme.fs4};
            line-height: 25px;
            color: ${(props) => props.theme.lightTextColor};
            font-weight: ${(props) => props.theme.fontSemiBold};
         }
         .buttons {
            margin-top: auto;
            width: 100%;
            display: flex;
            gap: 30px;
         }
      }
   }
`
