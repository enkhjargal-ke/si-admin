import React from 'react';
import Header from 'components/layouts/Header';
import EmptyState from 'components/EmptyState';
import { TranslateSVG } from 'components/svgs/advanced';
import { WrapperBox } from 'utils/elements/Styles';
import { MNG } from 'components/svgs/flags';
import styled from 'styled-components';

const Translate = ({ name }) => {
   const addAction = () => {
      return null;
   };

   return (
      <Container>
         <Header title={name} onClick={addAction} btntext="Хэлний сонголт нэмэх" />
         <div className="empty_comp">
            <WrapperBox padding="0px" className="wrap_box">
               {/* <CardTitle>Үндсэн хэл</CardTitle>/ */}
               <div className="content">
                  <MNG />
                  <div className='title'>
                     <span>Монгол хэл</span>
                     <span className='description'>Үндсэн хэл</span>
                  </div>
               </div>
            </WrapperBox>
            <EmptyState
               className="empty"
               icon={<TranslateSVG />}
               action={() => addAction('new')}
               title="Сайт дээр хэлний сонголт нэмэх"
               actionTitle={`Хэлний сонголт нэмэх`}
            />
         </div>
      </Container>
   );
};

export default Translate;

const Container = styled.div`
   .empty_comp {
      display: grid;
      grid-template-columns: 20% 1fr;
      grid-gap: 20px;
      .wrap_box {
         height:fit-content;
         // display:flex;
         // align-items:center;
         .content {
            display:flex;
            align-items:center;
            padding:15px 20px;
            gap:14px;
            font-weight:500;
            .title{
               display:flex;
               flex-direction:column;
               font-size:${(props) => props.theme.fs4};
               gap:3px;
               color:${(props) => props.theme.textColor};
               .description{
                  color:${(props) => props.theme.lightTextColor};
                  font-size:${(props) => props.theme.fs2};
               }
            }
            svg {
               width: 36px;
               height: 36px;
            }
         }
      }
   }
`;
