import React, { useEffect, useState } from 'react'
import styled, { keyframes } from 'styled-components'
// import { PopoverStyle } from "components/layouts/LeftMenu"
import { BsDot } from "react-icons/bs"
// import { Popover } from 'antd'
import { RiAddLine } from "react-icons/ri"
// import { FaExternalLinkAlt } from "react-icons/fa"
import { useParams, NavLink } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import request from 'miscs/request'

const SubLeftMenu = ({ data }) => {
  const { storeid } = useParams();
 
  const { isLoading, isRefetching, data: listCollection = [] } = useQuery(
    {
      queryKey: ['collection'],
      // queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/listCollection`, method: "post", body: { webId: storeid }, restype:"elastic" })
      queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/ct/listCt`, method: "post", body:{}, headerBody:{ webId: storeid }, restype:"elastic" })
    }
  )

  const [menuData, setMenuData] = useState({});


  useEffect(() => {
    setMenuData(() => {
      if (data.contenttype) {
        return { ...data, subMenu: [ ...data.subMenu, ...listCollection ] }
      } else {
        return data
      }
    })
  }, [data, isLoading, isRefetching])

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
  // const [popover, setPopover] = useState(false)

  if (Data._id) {
    return (
      <NavLink
        // ?name=${Data.name}
        to={`/webspaces/${storeid}/${parentPath}/${Data._id}`}
        className={({ isActive }) => `menu_item ${isActive ? "active_item" : ""}`}
      >
        <BsDot /><span className='text'>{Data?._source?.name}</span>
      </NavLink>
    )
  }

  if (Data.name === "#") {
    return
  }

  if (Data.addbtn) {
    return (
      <NavLink
        to={`/webspaces/${storeid}/${parentPath}/fromMenu=true`}
        className="addbtn"
      >
        <RiAddLine /><span className='text'>{Data.name}</span>
      </NavLink>
    )
  }

  if (Data.push) {
    return (
      <div className='menu_item' onClick={() => window.open(`${Data.pushLink}/${storeid}?slug=/`, '_blank')}>
        <BsDot /><span className='text'>{Data.name}</span>
      </div>
      // <Popover
      //   open={popover}
      //   onOpenChange={e => setPopover(e)}
      //   placement="bottomRight"
      //   content={() => Content(setPopover, `${Data.pushLink}/${storeid}?slug=/`, `/webspaces/${storeid}/${parentPath}${Data.path ? `/${Data.path}` : ``}`)}
      //   trigger="click"
      // >
      //   <div className='menu_item' >
      //     <BsDot /><span className='text'>{Data.name}</span>
      //   </div>
      // </Popover>
    )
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

// const Content = (setPopover, link, path) => {
//   const navigate = useNavigate()

//   const linkHandle = (push) => {
//     if (push) {
//       window.open(link, '_blank')
//     } else {
//       navigate(path)
//     }
//     setPopover(false)
//   }

//   return (
//     <PopoverStyle>
//       <div onClick={() => linkHandle(false)}>
//         <div className='list'><p>Ашиглах</p></div>
//       </div>
//       <div onClick={() => linkHandle(true)}>
//         <div className='list'><p>Үсрэх</p><FaExternalLinkAlt /></div>
//       </div>
//     </PopoverStyle>
//   )
// }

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
        line-height: normal;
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