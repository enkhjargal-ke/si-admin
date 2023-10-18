import React from 'react'
import { HeadTitle } from 'miscs/elements/Styles';
import { RiAddLine } from "react-icons/ri"
import styled from 'styled-components';
// import theme from "contexts/theme"
// import { useThemeCtx } from 'contexts/theme';
import Button from 'components/library/Button';
import Skeleton from 'components/custom/Skeleton';
// import { FaSun, FaMoon } from 'react-icons/fa';

const Header = ({ title, onClick, btntext, isLoading, initialLoad, Icon, className, htmlType }) => {
  return (
    <HeadTitle className={className}>
      {initialLoad ? <Skeleton height="40px" /> : <div className='text'>{title}</div>}
      <div className='addition'>
        {(onClick || htmlType) && <Button loading={isLoading} type="primary" htmlType={htmlType ?? 'button'} icon={Icon ? <Icon /> : <RiAddLine />} onClick={onClick}>{btntext ?? `Нэмэх`}</Button>}
      </div>
    </HeadTitle>
  )
}

export default Header


export const HeaderWithItem = ({ onClick, btntext, isLoading, headAction = null, Icon, className, title, htmlType }) => {
  // const { darkMode, setDarkMode } = useThemeCtx();

  return (
    <Container className={className}> 
      <div className='text'>{title}</div>
      <div className='custom'>
        {headAction}
        {/* <div className='switch_theme'>
          <button onClick={() => setDarkMode(false)} className={`switchbtn ${darkMode?``:`active`}`}><FaSun /></button>
          <button onClick={() => setDarkMode(true)} className={`switchbtn ${darkMode?`active`:``}`}><FaMoon /></button>
        </div> */}
        {(onClick || htmlType) && <Button loading={isLoading} type="primary" size="large" htmlType={htmlType ?? 'button'} icon={Icon ? <Icon /> : <RiAddLine />} onClick={onClick}>{btntext ?? `Нэмэх`}</Button>}
      </div>
    </Container>
  )
}

const Container = styled(HeadTitle)`
  transition: all 0.3s ease;
  .text{
    transition: all 0.3s ease;
  }
  .custom{
    display:flex;
    align-items:center;
    gap:35px;
    .switch_theme{
      border-radius:${props=>props.theme.halfBorderRadius};  
      border:2px solid ${props=>props.theme.sectionBorderColor};
      color:${props=>props.theme.lightTextColor};
      .switchbtn{
        background-color:transparent;
        line-height:100%;
        height:100%;
        cursor:pointer;
      }
      .active{
        background-color:${props=>props.theme.boxBackground};
        cursor:initial;
      }
    }
    .ant-btn{
      svg{
        font-size:19px;
      }
      height: 35px;
      padding: 6px 15px;
    }
  }
`