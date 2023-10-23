import React, { useState } from 'react';
import Header from 'components/layouts/Header';
import request from 'utils/request';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { useMutation } from '@tanstack/react-query';
import ButtonComponent from 'components/library/Button';
import ModalComp from 'components/library/Modal';
import { GiDesertEagle } from 'react-icons/gi';
import { TbWorldWww } from 'react-icons/tb';
import DeleteContent from 'components/DeleteContent';

// delete ni ajillahgui baigaa
const Index = (props) => {
   // const navigate = useNavigate()
   const { storeid } = useParams();
   const [confirm, setConfirm] = useState(false);
   const { isLoading } = useMutation({
      mutationFn: () => request({ url: `web/${storeid}`, method: 'delete' }),
      onSuccess: () => {
         // navigate('/')
      },
   });
   
   const finalDelete = () => {
      // mutate()
   };

   return (
      <>
         <Header title={props.name} />
         <Container>
            <div className="row">
               <div className="delete_par">
                  <div className="label">Вэбийг бүхэлд нь устгах</div>
                  <ButtonComponent loading={isLoading} onClick={() => setConfirm(true)} danger>
                     <div className="btn_text">
                        <GiDesertEagle /> <TbWorldWww /> Устгах
                     </div>
                  </ButtonComponent>
               </div>
            </div>
            <ModalComp
               //    title={confirm}
               open={confirm}
               footer={null}
               onCancel={() => setConfirm(false)}
            >
               <DeleteContent isLoading={isLoading} modal={setConfirm} handle={finalDelete} />
            </ModalComp>
         </Container>
      </>
   );
};

export default Index;

const Container = styled.div`
   background-color: ${(props) => props.theme.boxBackground};
   padding: 30px;
   .label {
      font-size: 14px;
      margin-bottom: 16px;
      font-weight:  ${props=>props.theme.fontSemiBold};
   }
   .delete_par {
      button {
         width: 200px;
      }
      .btn_text {
         display: flex;
         align-items: center;
         justify-content: center;
         gap: 10px;
         svg {
            font-size: 19px;
         }
      }
   }
   .row {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-column-gap: 20px;
   }
`;
