import React, { useContext } from 'react';
import theme from 'contexts/theme';
import styled from 'styled-components';
import { InputStyle } from 'utils/elements/Styles';
import SwitchComponent from 'components/library/Switch';
import { FaSun, FaMoon } from 'react-icons/fa';

const ThemeSettings = () => {
   const { darkMode, setDarkMode } = useContext(theme);

   return (
      <Container>
         <h3 className="title">Үндсэн тохиргоо</h3>
         <div className="input_style">
            <InputStyle>
               <div className="label">Өдөр шөнийн тохиргоо</div>
               <SwitchComponent
                  checked={darkMode}
                  size="large"
                  onChange={(e) => setDarkMode(e)}
                  checkedChildren={
                     <div className="contain">
                        <FaSun className="sun" /> Өдрийн горим
                     </div>
                  }
                  unCheckedChildren={
                     <div className="contain contain2">
                        <FaMoon className="moon" /> Шөнийн горим
                     </div>
                  }
               />
            </InputStyle>
         </div>
      </Container>
   );
};

export default ThemeSettings;

const Container = styled.div`
   border: 1px solid rgba(5, 5, 5, 0.06);
   border-radius: 15px;
   padding: 30px 30px 15px 30px;
   display: flex;
   flex-direction: column;
   gap: 30px;
   background: ${(props) => props.theme.boxBackground};
   .input_style {
      .label{
        margin-bottom:18px;
      }
      .ant-switch {
         height: 35px;
         &[aria-checked=false]{
            background-color:${(props) => props.theme.inputBackground};
            .contain2{
                color:${(props) => props.theme.textColor};
            }
         }
         .ant-switch-handle {
            display: none;
         }
         .ant-switch-inner {
            padding-inline-start: 9px;
         }
         .contain {
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 0px 5px;
            height: 35px;
         }
         .contain2 {
            height: 9px;
         }
         svg {
            font-size: 18px;
         }
         .sun {
            color: #fff;
         }
      }
   }
   .title {
      font-size: ${(props) => props.theme.fs3};
   }
`;
