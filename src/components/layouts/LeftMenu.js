import React, { useRef, useState } from 'react'
import styled from 'styled-components'
import { MdOutlineKeyboardBackspace, MdLogout } from "react-icons/md"
import { useLocation, useParams, useNavigate, NavLink } from 'react-router-dom'
import { useAuth } from 'hooks/useAuth'
import { Popover, Tour } from 'antd'
import { FiSettings } from "react-icons/fi"
import { HiOutlineInformationCircle } from "react-icons/hi"

const LeftMenu = ({ menuData, store }) => {
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  let navigate = useNavigate()
  const { user } = useAuth()
  const { storeid } = useParams();
  const [open, setOpen] = useState(false);

  const steps = [
    {
      title: 'Profile',
      description: 'Өөрийн үндсэн мэдээллийг харах',
      target: () => ref1.current,
    },
    {
      title: 'Menu',
      description: 'Үндсэн меню хэсэг',
      target: () => ref2.current,
    },
  ];

  const useLink = (item) => {
    if (item._back) return navigate("/")
    if (item.push)
      return window.open(`${item.path}/${storeid}?slug=/`, '_blank');
    if (store)
      return navigate(`/webspaces/${storeid}${item.path ? `/${item.path}` : ``}`)

    navigate(`${item.path}`)
  }

  return (
    <Container store={store} >
      <div className='top'>
        <div className='profile_sector' ref={ref1}>
          <div className='profile'>
            <NameLetter data={user} sm />
            <div className='name-wrap'>
              <div className='name'>{user?.firstName}</div>
              <div className='role'>Web Owner</div>
            </div>

          </div>
          <Popover placement="bottomRight" content={Content} trigger="click">
            <FiSettings />
          </Popover>
        </div>
        <Tour
          open={open}
          onClose={() => setOpen(false)}
          steps={steps}
          indicatorsRender={(current, total) => (
            <span>
              {current + 1} / {total}
            </span>
          )}
        />
        <div className='menu'>
          {/* {store && <MenuItems useLink={useLink} Data={{ name: "Буцах", _back: true, icon: MdOutlineKeyboardBackspace }} />} */}
          
          <div className='menu_parent' ref={ref2}>
            {store && <NavLink to="/" className='menu_item'>
              <MdOutlineKeyboardBackspace/>
              <span className='text'>Буцах</span>
            </NavLink>}
            {menuData.map((El, ind) => <MenuItems useLink={useLink} Data={El} key={ind} storeid={storeid} store={store} />)}
          </div>
        </div>
      </div>
      <div className='bottom'>
        <div className='help' onClick={() => setOpen(true)}><HiOutlineInformationCircle />Хэрэглэх заавар</div>
      </div>
    </Container>
  )
}

export default LeftMenu

const Content = () => {
  let navigate = useNavigate()
  const { signOut } = useAuth()

  const linkHandle = async ({ out }) => {
    if (!out) {
      navigate('/profile')
    } else {
      const { success } = await signOut()
      if (success) {
        navigate('/')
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
  // let location = useLocation();

  const useLink = () => {
    if (store)
      return `/webspaces/${storeid}${Data.path ? `/${Data.path}` : ``}`
    return Data.path
  }


  // onClick={() => useLink(Data)}
  return (
    <NavLink
      to={useLink()}
      className={({ isActive, isPending }) =>`menu_item ${isPending ? "pending" : isActive ? "active_item" : ""}` }
    >
      <Data.icon />
      <span className='text'>{Data.name}</span>
    </NavLink>
  )

  // return (
  //   <li onClick={() => useLink(Data)}
  //     className={`menu_item ${Data?.path === "" ? `${linkCond}${Data?.path}` === location.pathname ? "active_item" : `` : location.pathname.includes(`${linkCond}${Data?.path}`) ? `active_item` : ``}`}
  //   >
  //     <Data.icon />
  //     <span className='text'>{Data.name}</span>
  //   </li>
  // )
}

const Container = styled.nav`
  width:${props => props.theme.leftMenuWidth}px;
  background-color: ${props => props.theme.background};
  border-right: 1px solid ${props => props.theme.sectionBorderColor};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  .top{
    .menu{
      padding:20px 20px;
      height: 100%;
      .menu_parent{
        a{
          text-decoration:none;
        }
      }
      .menu_item{
        border-radius:6px;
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
          background-color: ${props => props.theme.lightMainColor};
          border-radius: ${props => props.theme.borderRadius};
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
        border-radius: ${props => props.theme.borderRadius};
        svg{
          color:${props => props.theme.mainColor};
        }
        .text{
          font-weight:600;
          color:${props => props.theme.mainColor};
        }
      }
      li{
        list-style:none;
      }
    }
    .profile_sector{
      padding: 20px 15px;
      border-bottom: 1px solid ${props => props.theme.sectionBorderColor};
      display: flex;
      align-items: center;
      justify-content: space-between;
      .profile{
        display: flex;
        align-items: center;
        gap: 10px;
        .name-wrap{
          .name{
            font-size: ${props => props.theme.fs2};
            font-weight: 600;
            margin-bottom: 5px;
            color: ${props => props.theme.textColor};
          }
          .role{
            font-size: 12px;
            color: ${props => props.theme.lightTextColor};
          }
        }
      }
      svg{
        width: 22px;
        height: 22px;
        color: ${props => props.theme.textColor};
        cursor: pointer;
      }
    }
  }
  .bottom{
    width: 100%;
    padding: 32px 16px;
    .help{
      background: ${props => props.theme.lightMainColor};
      border-radius: ${props => props.theme.borderRadius};
      padding: 10px 15px;
      font-weight: 600;
      color: ${props => props.theme.textColor};
      font-size: ${props => props.theme.fs2};
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      svg{
        width: 21px;
        height: 21px;
        color: ${props => props.theme.mainColor};
      }
    }
  }
`

const PopoverStyle = styled.div`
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
    width:44px;
    height:44px;
    font-size:${props => props.sm ? `14px` : `30px`};
    display:flex;
    align-items:center;
    justify-content:center;
    border-radius: ${props => props.theme.borderRadius};
    color:white;
    font-weight:500;
  }
`