import React, { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
// import Ripple from 'components/custom/utils/Ripple';
import { DownToRight, DownOnly, SmArrow } from 'components/svgs/menu'
import { useParams, NavLink, useLocation } from 'react-router-dom'

// formtype bolon collectiontype oor data tai irj baigaa pagination etc
const SubLeftMenu = ({ data, subHeight, heightAddition, menuOpen }) => {
   const { pathname } = useLocation()
   const { storeid, typeid } = useParams()
   const [aIndex, setAIndex] = useState(0)
   const [items, setItems] = useState(0)

   const props = { setAIndex, aIndex, pathname, storeid, typeid }

   useEffect(() => {
      const items = document.querySelectorAll('.active_sub')
      setItems(items?.length)
   }, [pathname])

   return (
      <Container subheight={subHeight} heightAddition={heightAddition ?? ''}>
         {menuOpen === false && <div className="main_title">{data.name}</div>}
         <ul className="sub_parent">
            {data.subMenu?.map((El, ind) => {
               return <SubMenu forceInActive={items > 1 && ind === 0} parentPath={data.path} Data={El} key={ind} index={ind} {...props} />
            })}
         </ul>
      </Container>
   )
}

export default SubLeftMenu

export const SubMenu = ({ Data, parentPath, storeid, typeid, index, pathname, aIndex, setAIndex, forceInActive }) => {
   const navRef = useRef()
   const [active, setActive] = useState({ isActive: false, type: 'blank' })

   if (Data.name === '#') {
      return <div />
   }

   useEffect(() => {
      if (navRef?.current?.className?.includes('active_sub')) {
         setActive({ isActive: true, type: 'blank' })
         setAIndex(index)
      } else {
         setActive({ isActive: false, type: 'blank' })
         // setAIndex(index)
      }
   }, [pathname, forceInActive])

   // if (Data.push) {
   //    return (
   //       <div className="sub_menu sub_menu_uniq" onClick={() => window.open(`${Data.pushLink}/${storeid}?slug=/&type=page`, '_blank')}>
   //          <Design />
   //          <span className="text">{Data.name}</span>
   //       </div>
   //    );
   // }

   return (
      <NavLink
         to={`/webspaces/${storeid}/${parentPath}${Data.path ? `/${Data.path}` : ``}`}
         className={({ isActive }) => `sub_menu ${isActive && !forceInActive ? 'active_sub' : ''}`}
         end={Data.path === '' ? (typeid ? false : true) : false}
         ref={navRef}
      >
         <div className={`arrow ${active.isActive ? `actives` : ``}`}>
            {active.isActive ? <DownToRight /> : aIndex > index ? <DownOnly /> : null}
            <div className="active_arrow">
               <SmArrow />
            </div>
         </div>
         <span className="text">{Data.name}</span>
         {/* <Ripple /> */}
      </NavLink>
   )
}

const Container = styled.nav`
   display: flex;
   flex-direction: column;
   justify-content: space-between;
   .main_title {
      line-height: ${(props) => props.heightAddition}px;
      font-size: ${(props) => props.theme.fs2};
      color: ${(props) => props.theme.textColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
      padding-bottom: 3px;
   }
   .sub_parent {
      display: flex;
      flex-direction: column;
      a {
         text-decoration: none;
      }
      .loader {
         padding: 6px;
         display: flex;
         flex-direction: column;
         margin-top: 18px;
         gap: 18px;
      }
   }
   .sub_menu {
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      cursor: pointer;
      position: relative;
      height: ${(props) => props.subheight}px;
      border-right: 0px solid ${(props) => props.theme.mainColor};
      transition: all 0.2s ease;
      border-radius: ${(props) => props.theme.halfBorderRadius};
      gap: 10px;
      .items {
         display: flex;
         align-items: center;
      }
      .text {
         font-size: ${(props) => props.theme.fs};
         color: ${(props) => props.theme.lightTextColor};
      }
      .arrow {
         width: 21px;
         height: 100%;
         display: flex;
         align-items: center;
         justify-content: center;
         position: relative;
         .active_arrow {
            display: none;
            position: absolute;
            top: -10px;
            right: 0%;
         }
      }
      .actives {
         transform: translateY(4px);
         display: block;
         .active_arrow {
            display: block;
         }
      }
      &:hover {
         background-color: ${(props) => props.theme.lightMainColor};
      }
   }
   .sub_menu_uniq {
      padding: 12px 6px;
      margin-bottom: 0px;
      color: ${(props) => props.theme.mainColor};
      gap: 10px;
      .text {
         font-weight: ${(props) => props.theme.fontSemiBold};
         color: ${(props) => props.theme.mainColor};
      }
      svg {
         fill: ${(props) => props.theme.mainColor};
      }
      &:hover {
         opacity: 0.7;
      }
   }

   .active_sub {
      // background-color: ${(props) => props.theme.lightMainColor};
      //   border-right: 2px solid ${(props) => props.theme.mainColor};
      .text {
         font-weight: ${(props) => props.theme.fontBold};
         // font-weight: ${(props) => props.theme.fontBold};
         color: ${(props) => props.theme.textColor};
      }
      svg {
         color: ${(props) => props.theme.mainColor};
      }
   }
`
