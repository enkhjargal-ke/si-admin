import React, { useEffect, useState } from 'react'
import styled, { keyframes } from 'styled-components'
// import { PopoverStyle } from "components/layouts/LeftMenu"
import { BsDot } from "react-icons/bs"
// import { Popover } from 'antd'
import { RiAddLine } from "react-icons/ri"
// import { FaExternalLinkAlt } from "react-icons/fa"
import { useParams, NavLink } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { coretypes } from 'miscs/enums'
import request from 'miscs/request'
import { Skeleton } from 'antd';

const SubLeftMenu = ({ data }) => {
  const { storeid } = useParams();
  const [menuData, setMenuData] = useState({});
 
  const { isSuccess, isRefetching, isLoading, data: listCollection = [] } = useQuery(
    {
      queryKey: [data.mainpath],
      enabled:!!data.mainpath,
      // queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/listCollection`, method: "post", restype:"elastic" })
      queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: data.fetchpath, method: "post", restype:"elastic" })
    }
  )

  useEffect(() => {
    setMenuData(() => {
      if (data.dynamicmenu) {
        return { ...data, subMenu: [ ...data.subMenu, ...listCollection ] }
      } else {
        return data
      }
    })
  }, [data.path, isSuccess, isRefetching])

  // console.log(data.key === coretypes.ft)
  return (
    <Container >
      <div className='header one_line'>{menuData?.name}</div>
      <div className='menu'>
        <ul className='menu_parent'>
          {menuData.subMenu?.map((El, ind) => <MenuItems parentdata={data} parentPath={menuData.path} storeid={storeid} Data={El} key={ind} />)}
          {/* {data.key === coretypes.ft && <div>add more</div>} */}
          {isLoading && !!data.mainpath && <div className='loader'>
            {[1,2,3,4,5,6].map((_,index)=>{
              return <Skeleton.Input key={index} active size="small" shape="square" block />
            })}
          </div>}
        </ul>
      </div>
    </Container>
  )
}

export default SubLeftMenu

const MenuItems = ({ Data, parentPath, storeid, parentdata }) => {
  // const [popover, setPopover] = useState(false)

  if (Data?._id) {
    return (
      <NavLink
        // ?name=${Data.name}
        to={`/webspaces/${storeid}/${parentPath}/${Data._id}`}
        className={({ isActive }) => `menu_item ${isActive ? "active_item" : ""}`}
      >
        <BsDot /><span className='text'>{parentdata.key === coretypes.ct ? Data?._source?.name:Data?._source?.title}</span>
      </NavLink>
    )
  }

  if (Data.name === "#") {
    return <div />
  }

  if (parentdata.dynamicmenu) {
    return (
      <NavLink
        to={`/webspaces/${storeid}/${parentdata.mainpath}/${parentdata.key === coretypes.ct?`fromMenu=true`:`new`}`}
        className="addbtn"
      >
        <RiAddLine /><span className='text'>{Data.name}</span>
      </NavLink>
    )
  }

  if (Data.push) {
    return (
      <div className='menu_item' onClick={() => window.open(`${Data.pushLink}/${storeid}?slug=/&type=page`, '_blank')}>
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
    0% { transform:translateX(-40px); opacity:0;  }
    100% { transform:translateX(0px); opacity:1; }
`

const Container = styled.nav`
  width:${props => props.theme.leftMenuWidth}px;
  background-color: ${props => props.theme.boxBackground};
  border-right: 1px solid ${props => props.theme.sectionBorderColor};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height:100vh;
  max-height:100vh;
  overlfow-y:hidden;
  animation:${animate} 0.2s ease;
  .header{
    padding:0px 24px;
    display:flex;
    align-items:center;
    font-size:16px;
    font-weight:700;
    border-bottom: 1px solid ${props => props.theme.sectionBorderColor};
    text-overflow: ellipsis; 
    white-space: nowrap;
    overflow: hidden;
    color: ${props => props.theme.textColor};
    min-height:64px;
  }
  .menu{
    animation:${animate} 0.5s ease;
    padding:20px 0px;
    flex: 1;
    max-height:calc(100% - 64px);
    overflow-y:scroll;
    .menu_parent{
      a{
        text-decoration:none;
      }
      .loader{
        padding:6px 25px 6px 25px;
        display:flex;
        flex-direction:column;
        margin-top:18px;
        gap:18px;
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
        font-weight:500;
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