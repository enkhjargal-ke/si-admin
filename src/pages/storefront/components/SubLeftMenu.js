import React, { useEffect, useState } from 'react'
import styled, { keyframes } from 'styled-components'
import { BsDot } from "react-icons/bs"
import { RiAddLine } from "react-icons/ri"
import { useParams, NavLink } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import request from 'miscs/request'

const datas = [
  {
    id: "1",
    name: "heeey2222",
    data: [
      {
        "type": "text-short",
        "name": "title"
      },
      {
        "type": "text-long",
        "name": "description"
      },
      {
        "type": "richtext",
        "name": "bodyCont"
      }
    ]
  },
  {
    id: "2",
    name: "heeey",
    data: [
      {
        "type": "text-short",
        "name": "title"
      },
      {
        "type": "text-long",
        "name": "description"
      },
      {
        "type": "richtext",
        "name": "bodyCont"
      }
    ]
  }
]

const SubLeftMenu = ({ data }) => {
  const { storeid } = useParams();
  const { isLoading, data:CollectionData } = useQuery({ queryKey: ['test'], queryFn: () => request({ url: `test?web_id=${storeid}` }) })
  const [menuData, setMenuData] = useState({});

  console.log(CollectionData, "heey --->")
  console.log(CollectionData)

  useEffect(() => {
    setMenuData(() =>{
      if(data.contenttype){
        return { ...data, subMenu: [...data.subMenu, ...datas] }
      }else{
        return data
      }
    })
  }, [data])

  return (
    <Container >
      <div className='header'>{menuData.name}</div>
      <div className='menu'>
        <ul className='menu_parent'>
          {menuData.subMenu?.map((El, ind) => <MenuItems parentPath={menuData.path} storeid={storeid} Data={El} key={ind} />)}
        </ul>
      </div>
    </Container>
  )
}

export default SubLeftMenu

const MenuItems = ({ Data, parentPath, storeid }) => {

  if (Data.id) {
    return (
      <NavLink
        to={`/webspaces/${storeid}/${parentPath}/${Data.id}?name=${Data.name}`}
        className={({ isActive }) => `menu_item ${isActive ? "active_item" : ""}`} 
      >
        <BsDot /><span className='text'>{Data.name}</span>
      </NavLink>
    )
  }

  if (Data.name === "#") {
    return
  }

  if (Data.addbtn) {
    return (
      <NavLink
        to={`/webspaces/${storeid}/${parentPath}/new?fromMenu=true`}
        className="addbtn"
      >
        <RiAddLine /><span className='text'>{Data.name}</span>
      </NavLink>
    )
  }

  if (Data.push) {
    return <div className='menu_item' onClick={() => window.open(`${Data.path}/${storeid}?slug=/`, '_blank')}><BsDot /><span className='text'>{Data.name}</span></div>
  }

  return (
    <NavLink
      to={`/webspaces/${storeid}/${parentPath}${Data.path ? `/${Data.path}` : ``}`}
      className={({ isActive }) => `menu_item ${isActive ? "active_item" : ""}`} end={Data.path === "" ? true : false}
    >
      <BsDot /><span className='text'>{Data.name}</span>
    </NavLink>
  )
}

const animate = keyframes`
    0% { transform:translateX(-240px); opacity:0;  }
    100% { transform:translateX(0px); opacity:1; }
`

const Container = styled.nav`
  width:${props => props.theme.leftMenuWidth}px;
  background-color: ${props => props.theme.bodyBackground};
  border-right: 1px solid ${props => props.theme.sectionBorderColor};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height:100%;
  position:sticky;
  top:0;
  left:0;
  overlfow-y:scroll;
  animation:${animate} 0.25s ease;
  .header{
    padding: 24px 24px 24px 24px;
    font-size:16px;
    font-weight:700;
    border-bottom: 1px solid ${props => props.theme.sectionBorderColor};
    text-overflow: ellipsis; 
    white-space: nowrap;
    overflow: hidden;
    color: ${props => props.theme.textColor};
  }
  .menu{
    animation:${animate} 0.5s ease;
    padding:20px 0px;
    height: 100%;
    .menu_parent{
      a{
        text-decoration:none;
      }
    }
    .menu_item{
      display:flex;
      align-items:center;
      padding:6px 15px 6px 20px;
      cursor:pointer;
      gap:3px;
      margin:18px 0px;
      border-right:0px solid ${props => props.theme.mainColor};
      transition:all 0.2s ease;
      .text{
        font-size:14px;
        color: ${props => props.theme.lightTextColor};
        max-width:100%;
        font-weight:500;
        text-overflow: ellipsis; 
        white-space: nowrap;
        overflow: hidden;
      }
      svg{
        font-size:20px;
      }
      &:hover{
        opacity:0.9;
      }
    }
    .addbtn{
      padding:6px 10px 6px 20px;
      color:${props => props.theme.mainColor};
      display:flex;
      align-items:center;
      gap:6px;
      font-weight:500;
      font-size:${props => props.theme.fs2};
      cursor:pointer;
      background:none;
      &:hover{
        opacity:0.8;
      }
      svg{
        font-size:22px;
      }
    }

    .active_item{
      border-right:3px solid ${props => props.theme.mainColor};
      .text{
        font-weight:600;
        color:${props => props.theme.mainColor};
      }
      svg{
        color:${props => props.theme.mainColor};
      }
    }
  }
 
`