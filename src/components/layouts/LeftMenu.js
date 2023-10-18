import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { MdLogout } from "react-icons/md"
import { useParams, useNavigate, NavLink, useLocation } from 'react-router-dom'
import { useAuth } from 'hooks/useAuth'
// import { useQuery } from '@tanstack/react-query'
// import request from 'miscs/request'
import Ripple from 'components/custom/miscs/Ripple'
// import { AiOutlineHome } from 'react-icons/ai'
import { Popover } from 'antd'
// import { FiSettings } from "react-icons/fi"
// import { BsArrowLeft } from "react-icons/bs"
import groupBy from 'miscs/GroupBy'

import { Settings } from 'components/svgs'
// lib/button/style/index.less
// import 'antd/styles'

const LeftMenu = ({ menuData, store }) => {
  const { storeid } = useParams()
  // const { webData } = getWeb({ storeid })
  // const { data: webData = {} } = useQuery({ queryKey: ['web', storeid], queryFn: () => request({ url: `web/${storeid}` }), enabled: !!storeid })
  const [data, setData] = useState({});
  const { user } = useAuth()
  const [popover, setPopover] = useState(false)

  useEffect(() => {
    setData(groupBy(menuData.filter(item=>!item.hide), "group"))
  }, [menuData])

  return (
    <Container store={store} >
      <div className='top'>
        {/* <div className='profile_sector' >
          <>
            <div className='profile'>
              {storeid
                ? <div className='img_par'><img className='store_logo' src={webData.renderData?.mainconfig?.thumbnail??"/img/siro.svg"} alt='logo' /> </div>
                : <NameLetter data={user} sm />
              }
              <div className='name-wrap'>
                <div className='name one_line'>{storeid ? webData?.name : user?.firstName}</div>
                <div className='role one_line'>{webData?.domain}</div>
              </div>
            </div>
            {!storeid && <Popover open={popover} onOpenChange={e => setPopover(e)} placement="bottomRight" content={() => Content(setPopover)} trigger="click">
              <FiSettings />
            </Popover>}
          </>
        </div> */}

        {/* {storeid && <NavLink to="/" className='back_btn'><AiOutlineHome /><span className='text'>Нүүр хуудас</span><BsArrowLeft /></NavLink> } */}

        <div className='menu'>
          <div className='menu_parent' >
            {data?.keys?.map((el, ind) => {
              return (
                <div key={ind} className='sub_parent'>
                  {(el !== "" && el !== "undefined") ? <div className='sub_title'>{el}</div> : null}
                  {data?.group[el]?.map((El, ind) => <MenuItems Data={El} key={ind} storeid={storeid} store={store} />)}
                </div>
              )
            })}
            {/* {menuData.map((El, ind) => <MenuItems Data={El} key={ind} storeid={storeid} store={store} />)} */}
          </div>
        </div>
      </div>
        {/* <NavLink to="/" className='help helpback'><IoHome /> Нүүр хуудас </NavLink> */}
        {/* <div className='help' onClick={() => setOpen(true)}><HiOutlineInformationCircle />Хэрэглэх заавар</div> */}
        {storeid && <Popover open={popover} onOpenChange={e => setPopover(e)} placement="topRight" content={() => Content(setPopover)} trigger="click">
          <div className='bottom_profile'>
            <NameLetter data={user} sm />
            <span className='one_line'>{user?.firstName}</span> 
            <Settings className="profile_svg" />
          </div>
        </Popover>}
    </Container>
  )
}

export default LeftMenu

const Content = (setPopover) => {
  let navigate = useNavigate()
  const { signOut } = useAuth()

  const linkHandle = async ({ out }) => {
    if (!out) {
      navigate('profile')
      setPopover(false)
    } else {
      const { success } = await signOut()
      if (success) {
        navigate('/', { replace: true })
        // window.location.reload();
      }
    }
  }

  return (
    <PopoverStyle>
      <div onClick={linkHandle}>
        <div className='list'><p>Профайл</p></div>
      </div>
      <div onClick={() => linkHandle({ out: true })}>
        <div className='list'><p>Гарах</p><MdLogout /></div>
      </div>
    </PopoverStyle>
  )
}

const MenuItems = ({ Data, storeid, store }) => {
  const location = useLocation()
  const activeCollection = location.pathname.includes('collectiondata') && Data.path === 'collectiontype'
  const activeForm = location.pathname.includes('formdata') && Data.path === 'formtype'
  // let navigate = useNavigate()


  const useLink = () => {
    if (store)
      return `/webspaces/${storeid}${Data.path ? `/${Data.path}` : ``}`
    return Data.path
  }

  if(Data.name === "Хянах самбар") return

  return (
    <NavLink
      to={useLink()}
      className={({ isActive }) => `menu_item ${isActive || activeCollection || activeForm ? "active_item" : ""}`} end={Data.path === "" ? true : false}
    >
      <Data.icon /><span className='text'>{Data.name}</span>
      <Ripple />
    </NavLink>
  )
}

const Container = styled.nav`
  width:${props => props.theme.leftMenuWidth}px;
  background-color: ${props => props.theme.boxBackground};
  border-right: 1px solid ${props => props.theme.sectionBorderColor};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height:calc(100dvh - ${props=>props.theme.topNavHeight}px);
  .top{
    max-height:100%;
    overflow-y:scroll;
    padding-top:10px;
    .menu{
      padding:20px 12px;
      height: 100%;
      .menu_parent{
        display:flex;
        flex-direction:column;
        gap:30px;
        .sub_parent{
          display:flex;
          flex-direction:column;
          gap:14px;
          .sub_title{
            text-transform:uppercase;
            padding:0px 12px;
            font-size:9px;
            font-weight: 800;
            color: ${props => props.theme.lightTextColor};
            letter-spacing:0.2px;
          }
        }
        a{
          text-decoration:none;
        }
      }
      .menu_item{
        position: relative;
        overflow: hidden;
        border-radius: ${props => props.theme.halfBorderRadius};
        display:flex;
        align-items:center;
        gap:13px;
        padding:7px 12px;
        cursor:pointer;
        svg{
          font-size:24px;
          width:26px;
          height:26px;
          color: ${props => props.theme.lightTextColor};
          fill: ${props => props.theme.lightTextColor};
          stroke-width: 10px;
        }
        .text{
          font-size:${props => props.theme.fs};
          font-weight: ${props => props.theme.fontSemiBold};
          color: ${props => props.theme.lightTextColor};
        }
        &:hover{
          background-color: ${props => props.theme.lightMainColor};
          border-radius: ${props => props.theme.halfBorderRadius};
          svg{
            color:${props => props.theme.mainColor};
          }
          .text{
            color:${props => props.theme.mainColor};
          }
        }
      }
      .active_item{
        background-color: ${props => props.theme.lightMainColor};
        border-radius: ${props => props.theme.halfBorderRadius};
        svg{
          color:${props => props.theme.mainColor};
          fill:${props => props.theme.mainColor};
        }
        .text{
          font-weight: ${props=>props.theme.fontSemiBold};
          color:${props => props.theme.mainColor};
        }
      }
    }
    .profile_sector{
      padding: 15px 10px;
      border-bottom: 1px solid ${props => props.theme.sectionBorderColor};
      display: flex;
      align-items: center;
      justify-content: space-between;
      .profile{
        display: flex;
        align-items: center;
        gap: 10px;
        .img_par{
            width: calc(${props => props.theme.leftMenuWidth / 2}px - 20px);
            aspect-ratio: 16 / 6.8;
            overflow:hidden;
            img{
                width: 100%;
                height:auto;
                object-fit:cover;
            }
        }
        .name-wrap{
          .name{
            width: calc(${props => props.theme.leftMenuWidth / 2}px - 20px);
            font-size: ${props => props.theme.fs2};
            font-weight:  ${props=>props.theme.fontSemiBold};
            color: ${props => props.theme.textColor};
          }
          .role{
            width: calc(${props => props.theme.leftMenuWidth / 2}px - 20px);
            font-size: 11px;
            color: ${props => props.theme.lightTextColor};
          }
        }
      }
      svg{
        width: 20px;
        height: 20px;
        color: ${props => props.theme.textColor};
        cursor: pointer;
      }
    }
  }
  .bottom_profile{
    border-top: 1px solid ${props => props.theme.sectionBorderColor};
    padding: 12px 20px;
    display:flex;
    justify-content:space-between;
    align-items:center;
    gap:10px;
    cursor:pointer;
    font-weight: ${props=>props.theme.fontSemiBold};
    .profile_svg{
      width:34px;
      fill: ${props => props.theme.lightTextColor};
    }
  }
  .back_btn{
    border-bottom: 1px solid ${props => props.theme.sectionBorderColor};
    padding: 10px 20px;
    display:flex;
    gap:10px;
    align-items:center;
    text-decoration:none;
    color:${props => props.theme.lightTextColor};
    .text{
      font-size:11px;
      flex:1;
      font-weight: ${props=>props.theme.fontSemiBold};
    }
    svg{
      font-size:14px;
    }
    &:hover{
      background:${props => props.theme.lightMainColor};
    }
  }
`

export const PopoverStyle = styled.div`
  .list{
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px;
    cursor:pointer;
    &:hover{
        background-color: ${props => props.theme.lightMainColor};
        border-radius: ${props => props.theme.borderRadius};
        p{
          color: ${props => props.theme.mainColor};
        }
    }
    p{
      width: 160px;
      font-size: ${props => props.theme.fs2};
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
      <div className='letter'>{data?.firstName?.slice(0, 1).toUpperCase()}</div>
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
    width:28px;
    height:28px;
    font-size:${props => props.sm ? `14px` : `30px`};
    display:flex;
    align-items:center;
    justify-content:center;
    border-radius: ${props => props.theme.halfBorderRadius};
    color:white;
    font-weight: ${props=>props.theme.fontSemiBold};
  }
`