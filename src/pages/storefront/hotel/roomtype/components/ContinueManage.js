import React from 'react'
import styled from 'styled-components'
import { Button } from 'components/custom'
const ContinueManage = ({ handle, modal, isLoading }) => {
   return (
      <Container>
         {/* <h3 className='title'>Баталгаажуулалт</h3> */}
         <div className="bodys">
            <div className="text_body">
               <div className="text">Хадгалаад үргэлжлүүлэх үү?</div>
               <div className="buttons">
                  <Button onClick={() => modal?.({ isShow: false, url: '' })} width="100%" variant="secondary">
                     Болих
                  </Button>
                  <Button onClick={handle} loading={isLoading} width="100%" danger variant="default">
                     Үргэлжлүүлэх
                  </Button>
               </div>
            </div>
         </div>
      </Container>
   )
}

export default ContinueManage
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
         gap: 24px;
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
