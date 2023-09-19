import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { MdLogout } from "react-icons/md"
import { useParams, useNavigate, NavLink, useLocation } from 'react-router-dom'
import { useAuth } from 'hooks/useAuth'
import { useQuery } from '@tanstack/react-query'
import request from 'miscs/request'
import { Popover } from 'antd'
import { FiSettings } from "react-icons/fi"
import { FaUser } from "react-icons/fa"
import { IoHome } from "react-icons/io5"
import groupBy from 'miscs/GroupBy'

// lib/button/style/index.less
// import 'antd/styles'

const LeftMenu = ({ menuData, store }) => {
  const { storeid } = useParams()
  const { data: webData = {} } = useQuery({ queryKey: ['web', storeid], queryFn: () => request({ url: `web/${storeid}` }), enabled: !!storeid })
  const [data, setData] = useState({});
  const { user } = useAuth()
  const [popover, setPopover] = useState(false)

  useEffect(() => {
    setData(groupBy(menuData.filter(item=>!item.hide), "group"))
  }, [menuData])

  return (
    <Container store={store} >
      <div className='top'>
        <div className='profile_sector' >
          <>
            <div className='profile'>
              {storeid
                ? <div className='img_par'><img className='store_logo' src="/img/siro.svg" alt='logo' /> </div>
                : <NameLetter data={user} sm />
              }
              <div className='name-wrap'>
                <div className='name one_line'>{storeid ? webData?.name : user?.firstName}</div>
                <div className='role'>Web Owner</div>
              </div>
            </div>
            {!storeid && <Popover open={popover} onOpenChange={e => setPopover(e)} placement="bottomRight" content={() => Content(setPopover)} trigger="click">
              <FiSettings />
            </Popover>}
          </>
        </div>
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
      <div className='bottom'>
        {store && <NavLink to="/" className='help helpback'><IoHome /> Нүүр хуудас </NavLink>}
        {/* <div className='help' onClick={() => setOpen(true)}><HiOutlineInformationCircle />Хэрэглэх заавар</div> */}
        {storeid && <Popover open={popover} onOpenChange={e => setPopover(e)} placement="topRight" content={() => Content(setPopover)} trigger="click">
          <div className='help' ><FaUser /> {user?.firstName}</div>
        </Popover>}
      </div>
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
        window.location.reload();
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

  return (
    <NavLink
      to={useLink()}
      className={({ isActive }) => `menu_item ${isActive || activeCollection || activeForm ? "active_item" : ""}`} end={Data.path === "" ? true : false}
    >
      <Data.icon /><span className='text'>{Data.name}</span>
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
  .top{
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
          gap:7px;
          .sub_title{
            text-transform:uppercase;
            padding:4px 12px;
            font-size:11px;
            font-weight:bold;
            color: ${props => props.theme.lightTextColor};
          }
        }
        a{
          text-decoration:none;
        }
      }
      .menu_item{
        border-radius: ${props => props.theme.halfBorderRadius};
        display:flex;
        align-items:center;
        gap:12px;
        padding:11.5px 12px;
        cursor:pointer;
        svg{
          font-size:18px;
          color: ${props => props.theme.lightTextColor};
        }
        .text{
          font-weight:500;
          font-size:14px;
          color: ${props => props.theme.lightTextColor};
        }
        &:hover{
          background-color: ${props => props.theme.lightMainColor};
          border-radius: ${props => props.theme.halfBorderRadius};
          svg{
            color:${props => props.theme.mainColor};
          }
          .text{
            // font-weight:600;
            color:${props => props.theme.mainColor};
          }
        }
      }
      .active_item{
        background-color: ${props => props.theme.lightMainColor};
        border-radius: ${props => props.theme.halfBorderRadius};
        svg{
          color:${props => props.theme.mainColor};
        }
        .text{
          font-weight:600;
          color:${props => props.theme.mainColor};
        }
      }
    }
    .profile_sector{
      padding: 15px 12px;
      border-bottom: 1px solid ${props => props.theme.sectionBorderColor};
      display: flex;
      align-items: center;
      justify-content: space-between;
      .profile{
        display: flex;
        align-items: center;
        gap: 12px;
        .img_par{
            height: 33px;
            max-width:100px;
            img{
                height: 100%;
                width: auto;
            }
        }
        .name-wrap{
          max-width:110px;
          .name{
            font-size: ${props => props.theme.fs};
            font-weight: 600;
            margin-bottom: 5px;
            color: ${props => props.theme.textColor};
          }
          .role{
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
  .bottom{
    width: 100%;
    padding: 32px 20px;
    .help{
      border-radius: ${props => props.theme.halfBorderRadius};
      padding: 6px 15px;
      font-weight: 600;
      color: ${props => props.theme.textColor};
      font-size: ${props => props.theme.fs};
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      svg{
        width: 19px;
        height: 19px;
        color: ${props => props.theme.mainColor};
      }
      &:hover{
        background-color:${props => props.theme.lightMainColor};
      }
    }
    .helpback{
      text-decoration:none;
      margin-bottom:10px;
      // background: transparent;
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
    width:35px;
    height:35px;
    font-size:${props => props.sm ? `14px` : `30px`};
    display:flex;
    align-items:center;
    justify-content:center;
    border-radius: ${props => props.theme.halfBorderRadius};
    color:white;
    font-weight:500;
  }
`