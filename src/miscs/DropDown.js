import React, { useState } from 'react'
import styled from 'styled-components'
import { Menu } from 'antd';
import { BsArrowsAngleExpand } from 'react-icons/bs';
import { IoAdd } from 'react-icons/io5';

const MenuGenerator = (title, subKey, ChildComp, childProps ) => {
    function getItem(label, key, children, icon ) {
      return { key, icon, children, label };
    }
    return getItem(title, `key${subKey}`,  [ getItem(<ChildComp {...childProps} />, subKey ) ], <BsArrowsAngleExpand />, )
}
const Data = [
  { type:"12123123", url: "/agsfgasfg" },
  { type:"bla2", url: "/agsfgasfg" },
  { type:"124142", url: "/agsfgasfg" },
  { type:"124142", url: "/agsfgasfg" },
  { type:"124142", url: "/agsfgasfg" },
  { type:"124142", url: "/agsfgasfg" },
  { type:"124142", url: "/agsfgasfg" },
  { type:"124142", url: "/agsfgasfg" },
  { type:"124142", url: "/agsfgasfg" },
] 

const DropDown = ({ title, childComp }) => {
  const [openKeys, setOpenKeys] = useState(['']);
  const onOpenChange = (keys) => {
    const latestOpenKey = keys.find((key) => openKeys.indexOf(key) === -1);
    setOpenKeys(latestOpenKey ? [latestOpenKey] : []);
  };

  return (
    <Container >
        <div className='resource_parent'>
          <div className='title'>{title}</div>
          <div className='menu_par'>
            <Menu
              mode="inline"
              openKeys={openKeys}
              onOpenChange={onOpenChange}
              selectable={false}
              style={{width: `100%`, borderRight:`none` }}
              items={Data.map((item, ind) => MenuGenerator(item.type, ind, childComp, { text:"jello" }  ))}
            />
            <div className='add_btn'><IoAdd />Нэмэх</div>
          </div>
        </div>
      </Container>
  )
}

export default DropDown

const Container = styled.div`
    padding-bottom:30px;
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
`