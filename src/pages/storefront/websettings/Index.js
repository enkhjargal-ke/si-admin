import React from 'react'
import { HeadTitle } from 'miscs/elements/Styles'
import styled from 'styled-components'
import Resource from "./Resource"
import DropDown from 'miscs/DropDown';


const Index = () => {
  return (
    <Container>
      <HeadTitle><div className='text'>Үндсэн тохиргоо</div></HeadTitle>
      <DropDown title="Вэбийн нэмэлт сан" childComp={Resource} />
      <DropDown title="Үндсэн өнгөнүүд" childComp={Resource} />
      <DropDown title="Үсэгний фонт " childComp={Resource} />
    </Container>
  )
}

export default Index
// ant-menu-item ant-menu-item-selected ant-menu-item-only-child
const Container = styled.div`
  .setting_parent{
    .resource_parent{
      .title{
        color:${props=>props.theme.textColor};
        font-size:15px;
        font-weight:500;
        padding-bottom:15px;
      }
      .menu_par{
        border:1px solid rgba(0,0,0,0.1);
        .ant-menu{
          .ant-menu-submenu{
            border-bottom:1px solid rgba(0,0,0,0.1);
          }
          .ant-menu-item{
            height: auto;
            line-height: initial;
            &:hover{
              background-color:rgba(0,0,0,0.01);
            }
          }
          // .ant-menu-item-active{
          //   background-color:rgba(0,0,0,0.01);
          // }
        }
        .add_btn{
          cursor:pointer;
          display:flex;
          align-items:center;
          justify-content:center;
          gap:10px;
          // border-top:1px solid rgba(0,0,0,0.1);
          height: 40px;
          line-height: 40px;
          font-size:16px;
          font-weight:600;
          color:${props=>props.theme.mainColor};
          // color:#007eff;
          &:hover{
            background-color:rgba(0,0,0,0.037);
          }
          svg{
            font-size:28px;
          }
        }
      }
    }
  }
`