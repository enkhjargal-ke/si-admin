import React from 'react'
import styled from 'styled-components'
import { MdOutlineKeyboardBackspace } from "react-icons/md"
import { useLocation, useParams, useNavigate } from 'react-router-dom'
import { useAuth } from 'hooks/useAuth'

const LeftMenu = ({ menuData, store }) => {
  let navigate = useNavigate()
  let { storeid } = useParams();
  const {user} = useAuth()
  React.useEffect(() => {
    console.log(user, 'user')
  }, [])

  const useLink = (item) => {
    if(item._back) return navigate("/")
    if(store)
    return navigate(`/webspaces/${storeid}${item.path?`/`:``}${item.path}`)
    
    navigate(`${item.path}`)
  }
  
  return (
    <Container store>
      {store?<MenuItems useLink={useLink} Data={{ name:"Буцах", _back:true, icon:MdOutlineKeyboardBackspace }} />:<NameLetter data={user} />}
      <ul className='menu_parent'>
        {menuData.map((El,ind) => <MenuItems useLink={useLink} Data={El} key={ind} linkCond={store?`/webspaces/${storeid}${El.path?`/`:``}`:`/`} />)}
      </ul>
    </Container>
  )
}

export default LeftMenu

const MenuItems = ({ Data, useLink, linkCond='' }) =>{
  let location = useLocation();
  return(
    <li onClick={_=>useLink(Data)} className={`menu_item ${`${linkCond}${Data?.path}` === location.pathname ? `active_item`: ``}`}>
      <Data.icon />
      <span className='text'>{Data.name}</span>  
    </li>
  )
}

const Container = styled.nav`
  border-radius:8px;
  width:${props=>props.theme.leftMenuWidth}px;
  background-color:white;
  padding:20px ${props=>props.theme.mainPadding}px;
  border: 1px solid ${props => props.theme.sectionBorderColor};
  .menu_parent{
    padding-top:${props=>props.store?`0`:`33`}px;
    a{
      text-decoration:none;
    }
  }
  .menu_item{
    border-radius:50px;
    display:flex;
    align-items:center;
    gap:10px;
    padding:10px 15px;
    cursor:pointer;
    margin:12px 0px;
    svg{
      font-size:18px;
      color: ${props=>props.theme.textColor};
    }
    .text{
      // font-weight:500;
      font-size:14px;
      color: ${props=>props.theme.textColor};
    }
    &:hover{
      background-color:${props=>props.theme.mainColor};
      svg{
        color:#FFF;
      }
      .text{
        color:#FFF;
      }
    }
  }
  .active_item{
    
    background-color:${props=>props.theme.mainColor};
    svg{
      color:#FFF;
    }
    .text{
      color:#FFF;
    }
  }
  li{
    list-style:none;
  }
`

export const NameLetter = ({ data, sm }) => {
  return(
    <NameLetterStyle sm={sm} className='profile'>
        <div className='letter'>{data.username?.slice(0, 1).toUpperCase()}</div>
    </NameLetterStyle>
  )
}

const NameLetterStyle = styled.div`
  display:flex;
  align-items:center;
  justify-content:center;
  padding-bottom:${props=>props.sm ? `0px`: `15px`};
  .letter{
    background-color:#5c6bc0;
    width:${props=>props.sm ? `30px`: `65px`};
    height:${props=>props.sm ? `30px`: `65px`};
    font-size:${props=>props.sm ? `14px`: `30px`};
    display:flex;
    align-items:center;
    justify-content:center;
    border-radius:50%;
    color:white;
    font-weight:500;
  }
`