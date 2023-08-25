import React, { useState } from 'react';
import Header from 'components/layouts/Header';
// import CustomThemeContextProvider from 'contexts/theme';
import request from 'miscs/request';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { useMutation } from '@tanstack/react-query';
import ButtonComponent from 'components/library/Button';
// import { InputStyle } from 'miscs/elements/Styles';
// import SwitchComponent from 'components/library/Switch';
import ModalComp from 'components/library/Modal';
// import { FaSun, FaMoon } from 'react-icons/fa';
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
   
   // const { setDarkMode, darkMode } = useContext(CustomThemeContextProvider);

   const finalDelete = () => {
      // mutate()
   };

   return (
      <>
         <Header title={props.name} />
         <Container>
            <div className="row">
               {/* <InputStyle>
                  <div className="label">Өдөр шөнийн тохиргоо</div>
                  <SwitchComponent
                     // checked={!darkMode}
                     size="large"
                     // onChange={(e) => setDarkMode(!e)}
                     checkedChildren={
                        <div className="contain">
                           <FaSun className="sun" /> Өдрийн тохиргоо
                        </div>
                     }
                     unCheckedChildren={
                        <div className="contain contain2">
                           <FaMoon className="moon" /> Шөнийн тохиргоо
                        </div>
                     }
                  />
               </InputStyle> */}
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
      font-weight: 500;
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
   // .ant-switch {
   //    height: 35px;
   //    .ant-switch-inner-checked {
   //    }
   //    .ant-switch-handle {
   //       display: none;
   //    }
   //    .contain {
   //       display: flex;
   //       align-items: center;
   //       gap: 6px;
   //       padding: 0px 5px;
   //       height: 35px;
   //    }
   //    .contain2 {
   //       height: 5px;
   //    }
   //    svg {
   //       font-size: 18px;
   //    }
   //    .sun {
   //       //  margin-top: 2px;
   //       color: #fff;
   //    }
   // }
`;
