import React from 'react'
import styled, { keyframes } from 'styled-components'
import { BsDot } from "react-icons/bs"
import { useLocation, useParams, useNavigate } from 'react-router-dom'

const SubLeftMenu = ({ data }) => {
  let navigate = useNavigate()
  const { storeid } = useParams();

  const useLink = (item) => {
    if (item._back) return navigate("/")
    if (item.push) return window.open(`${item.path}/${storeid}?slug=/`, '_blank');
    navigate(`/webspaces/${storeid}${data.path ? `/${data.path}`: ``}${item.path ? `/${item.path}` : ``}`)
  }

  return (
    <Container >
      <div className='header'>{data.name}</div>
      <div className='menu'>
        <ul className='menu_parent'>
          {data.subMenu?.map((El, ind) => <MenuItems parentPath={data.path} useLink={useLink} Data={El} key={ind} linkCond={`/webspaces/${storeid}${El.path !== "" ? `/` : ``}`} />)}
        </ul>
      </div>
    </Container>
  )
}

export default SubLeftMenu

const MenuItems = ({ Data, useLink, linkCond = '', parentPath }) => {
  let location = useLocation();
 
  const active = () =>{
    if(Data.path === ""){
      if(`${linkCond}${parentPath ? `/${parentPath}`: ``}` === location.pathname){
        return "active_item"
      }else{
        return ""
      }
    }else{
      if(`${linkCond}${parentPath ? `${parentPath}/`: ``}${Data?.path}` === location.pathname){
        return "active_item"
      }else{
        return ""
      }
    }
   
  } 

  return (
    <li onClick={()=> useLink(Data)} className={`menu_item ${active()}`}>
      <BsDot /> <span className='text'>{Data.name}</span>
    </li>
  )
}

const animate = keyframes`
    0% { width:100px; opacity:0.5;  }
    100% { width:${props => props.theme.leftMenuWidth}px; opacity:1; }
`

const Container = styled.nav`
  width:${props => props.theme.leftMenuWidth}px;
  background-color: transparent;
  border-right: 1px solid ${props => props.theme.sectionBorderColor};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  animation:${animate} 0.3s ease;
  
  .header{
    padding: 28px 24px 37.5px 24px;
    font-size:16px;
    font-weight:700;
    border-bottom: 1px solid ${props => props.theme.sectionBorderColor};
    text-overflow: ellipsis; 
    white-space: nowrap;
    overflow: hidden;
    color: ${props => props.theme.textColor};
  }
  .menu{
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
      padding:6px 15px 6px 10px;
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