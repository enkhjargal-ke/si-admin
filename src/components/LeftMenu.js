import React from 'react'
import styled from 'styled-components'
import { Navigate } from 'react-router-dom'
import { MdOutlineKeyboardBackspace, MdLogout } from "react-icons/md"
import { useLocation, useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from 'hooks/useAuth'
import { Popover } from 'antd'

const LeftMenu = ({ menuData, store }) => {
  let navigate = useNavigate()
  const { user } = useAuth()
  const { storeid } = useParams();

  const useLink = (item) => {
    if (item._back) return navigate("/")
    if (item.push)
      return window.open(`${item.path }/${storeid}`, '_blank');
    if (store)
      return navigate(`/webspaces/${storeid}${item.path ? `/` : ``}${item.path}`)

    navigate(`${item.path}`)
  }

  return (
    <Container store>
      <div className='menu'>
        {store ? <MenuItems useLink={useLink} Data={{ name: "Буцах", _back: true, icon: MdOutlineKeyboardBackspace }} /> : <NameLetter data={user} />}
        <ul className='menu_parent'>
          {menuData.map((El, ind) => <MenuItems useLink={useLink} Data={El} key={ind} linkCond={store ? `/webspaces/${storeid}${El.path ? `/` : ``}` : `/`} />)}
        </ul>
      </div>
      <div className='profile_sector'>
        <Popover content={Content} trigger="click">
          <div className='profile'>
            <NameLetter data={user} sm />
            <div className='name'>{user?.username}</div>
          </div>
        </Popover>
      </div>
    </Container>
  )
}

export default LeftMenu

const Content = () => {
  let navigate = useNavigate()
  const { signOut } = useAuth()

  const linkHandle = async ({out}) =>{
    console.log(out)
    if(!out){
      navigate('profile')
    }else{
      const { success } = await signOut()
      if(success){
        navigate('/')
      }
    }
  }
  
  return (
    <PopoverStyle>
      <div onClick={linkHandle}>
        <div className='list'><p>Profile</p></div>
      </div>

      <div onClick={()=>linkHandle({out:true})}>
        <div className='list'><p>Log out</p><MdLogout /></div>
      </div>
    </PopoverStyle>
  )
}

const MenuItems = ({ Data, useLink, linkCond = '' }) => {
  let location = useLocation();
  return (
    <li onClick={_ => useLink(Data)} className={`menu_item ${`${linkCond}${Data?.path}` === location.pathname ? `active_item` : ``}`}>
      <Data.icon />
      <span className='text'>{Data.name}</span>
    </li>
  )
}

const Container = styled.nav`
  border-radius:8px;
  width:${props => props.theme.leftMenuWidth}px;
  background-color:white;
  border: 1px solid ${props => props.theme.sectionBorderColor};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  .menu{
    padding:20px ${props => props.theme.mainPadding}px;
    .menu_parent{
      padding-top:${props => props.store ? `0` : `33`}px;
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
        color: ${props => props.theme.textColor};
      }
      .text{
        // font-weight:500;
        font-size:14px;
        color: ${props => props.theme.textColor};
      }
      &:hover{
        background-color:${props => props.theme.mainColor};
        svg{
          color:#FFF;
        }
        .text{
          color:#FFF;
        }
      }
    }
    .active_item{
      background-color:${props => props.theme.mainColor};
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
  }
  .profile_sector{
    cursor: pointer;
    padding: 15px;
    border-top: 1px solid ${props => props.theme.sectionBorderColor};
    .profile{
      display: flex;
      align-items: center;
      gap: 10px;
    }
  }
`

const PopoverStyle = styled.div`
.list{
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 5px;
  cursor:pointer;
  &:hover{
    background-color:rgba(0,0,0,0.1);
  }
  p{
    width: 140px;
    font-size:14px;
    color: ${props => props.theme.textColor};
  }
  svg{
    color:${props => props.theme.mainColor};
  }
}
`

export const NameLetter = ({ data, sm }) => {
  return (
    <NameLetterStyle sm={sm} className='profile'>
      <div className='letter'>{data.username?.slice(0, 1).toUpperCase()}</div>
    </NameLetterStyle>
  )
}

const NameLetterStyle = styled.div`
  display:flex;
  align-items:center;
  justify-content:center;
  padding-bottom:${props => props.sm ? `0px` : `15px`};
  .letter{
    background-color:${props => props.theme.mainColor};;
    width:${props => props.sm ? `30px` : `65px`};
    height:${props => props.sm ? `30px` : `65px`};
    font-size:${props => props.sm ? `14px` : `30px`};
    display:flex;
    align-items:center;
    justify-content:center;
    border-radius:50%;
    color:white;
    font-weight:500;
  }
`