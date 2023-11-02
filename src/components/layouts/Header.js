import React from 'react';
import { HeadTitle } from 'utils/elements/Styles';
import { RiAddLine } from 'react-icons/ri';
import styled from 'styled-components';
// import theme from "contexts/theme"
// import { useThemeCtx } from 'contexts/theme';
import Button from 'components/library/Button';
import Skeleton from 'components/custom/Skeleton';
// import { FaSun, FaMoon } from 'react-icons/fa';

const Header = ({ title, onClick, btntext, isLoading, initialLoad, Icon, className, htmlType, backAction, headAction = null, }) => {
   return (
      <HeadTitle className={className}>
         {initialLoad ? <Skeleton height="40px" /> : <div className="text">{backAction} {title}</div>}
         <div className="addition">
            {headAction??null}
            {(onClick || htmlType) && (
               <Button
                  loading={isLoading}
                  type="primary"
                  htmlType={htmlType ?? 'button'}
                  icon={Icon ? <Icon /> : <RiAddLine />}
                  onClick={onClick}
               >
                  {btntext ?? `Нэмэх`}
               </Button>
            )}
         </div>
      </HeadTitle>
   );
};

export default Header;

export const HeaderWithItem = ({ onClick, btntext, isLoading, headAction = null, Icon, className, title, htmlType }) => {
   // const { darkMode, setDarkMode } = useThemeCtx();

   return (
      <Container className={className}>
         <div className="text">{title}</div>
         <div className="custom">
            {headAction}
            {/* <div className='switch_theme'>
                  <button onClick={() => setDarkMode(false)} className={`switchbtn ${darkMode?``:`active`}`}><FaSun /></button>
                  <button onClick={() => setDarkMode(true)} className={`switchbtn ${darkMode?`active`:``}`}><FaMoon /></button>
               </div> */}
            {(onClick || htmlType) && (
               <Button
                  loading={isLoading}
                  type="primary"
                  size="large"
                  htmlType={htmlType ?? 'button'}
                  icon={Icon ? <Icon /> : <RiAddLine />}
                  onClick={onClick}
               >
                  {btntext ?? `Нэмэх`}
               </Button>
            )}
         </div>
      </Container>
   );
};

const Container = styled(HeadTitle)`
   width:100%;
   transition: all 0.3s ease;
   .text {
      transition: all 0.3s ease;
   }
   .custom {
      display: flex;
      align-items: center;
      gap: 35px;
      .ant-btn {
         svg {
            font-size: 19px;
         }
         height: 35px;
         padding: 6px 15px;
      }
   }
`;

import Sticky from 'components/custom/utils/Sticky';

export const StickyHeader = (props) => {
   return (
      <StyledHead>
         <Sticky className='header_parent' stuckClasses="inscroll">
            <HeaderWithItem {...{ ...props }} className={`header ${props.className}`} />
         </Sticky>
      </StyledHead>
   );
};

const StyledHead = styled(Sticky)`
   display: flex;
   justify-content: center;
   position: sticky;
   top: 0;
   left: 0;
   z-index: 1;
   width: 100%;
   margin-bottom: 25px;
   .header_parent{
      width: 100%;
      display: flex;
      justify-content: center;
      .ant-input{
         background-color:${(props) => props.theme.boxBackground};
         border: 1px solid ${(props) => props.theme.lightMainColor};
      }
   }
   .header {
      padding-top: 25px;
      padding-bottom: 25px;
      width: 1200px;
      align-self: flex-start;
   }
   .inscroll {
      background-color: ${(props) => props.theme.boxBackground};
      box-shadow: 0 1px 5px 0 rgba(41, 85, 115, 0.21);
      .header {
         padding-top: 10px;
         padding-bottom: 10px;
         .text {
            transition: all 0.3s ease;
            font-size: ${(props) => props.theme.fs3};
         }
         .ant-input{
            background-color:${(props) => props.theme.inputBackground};
         }
      }
   }
`;
