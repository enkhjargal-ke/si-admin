import React, { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import { useParams, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { getWeb } from 'pages/general/components/useQueryFn'
import { MdOutlineKeyboardArrowRight } from 'react-icons/md'
// import { Star } from 'components/svgs/menu';
import { useAuth, useTheme, useWarning, useOrderNotify } from 'utils/hooks/useZustand'
import SubMenu from './SubMenu'
// import useSearchParams from 'utils/hooks/CustomSearchParams';
// import { MdKeyboardArrowDown } from 'react-icons/md'
// import WebList from './components/WebList'
import { Skeleton, Popover, TooltipWithTrigger } from 'components/custom'
import UserPopUp from './components/UserPopup'
import NameLetter from './components/NameLetter'
import { RiArrowLeftSLine } from 'react-icons/ri'
import WarnTrigger from 'components/WarnToolTip'
import useMenu from 'utils/hooks/useMenu'
import OrderStatus from 'components/OrderStatus'
import PermissionWrapper from 'components/PermissionWrapper'
import { CheckPermission } from 'utils/hooks/useQueries'
import { permissionKey } from 'components/PermissionWrapper'

// getWebList

const subHeight = 36
const heightAddition = 32

const orderWarn = {
   isActive: true,
   label: 'Шинэ захиалга ирсэн байна',
   btntext: 'Захиалгын жагсаалт',
   // path: 'settings/orderconfig',
   type: 'recommend', // error, recommend, required
   key: '',
   group: 'order',
}

export const FilterEnabledMenu = (localMenu, fetchedMenu) =>{
   const tempMenu = []
   localMenu?.forEach((item) => {
      const foundParent = fetchedMenu?.find((el) => el.menu_key === item.path && !el.parent_key)
      const subMenus = []

      item.subMenu?.forEach((subitem) => {
         let subpath = subitem.path === '' ? item.path : subitem.path
         const foundSub = fetchedMenu?.find((el) => el.menu_key === subpath && el.parent_key === item.path)
         if (!foundSub) {
            subMenus.push(subitem)
         } else {
            if (foundSub.status) {
               subMenus.push(subitem)
            }
         }
      })

      if (!foundParent) {
         tempMenu.push({ ...item, subMenu: subMenus?.length > 0 ? subMenus : undefined })
      } else {
         if (foundParent.status) {
            tempMenu.push({ ...item, subMenu: subMenus?.length > 0 ? subMenus : undefined })
         }
      }
   })

   return tempMenu
}

const LeftMenu = () => {
   // const [coreMenu, setCoreMenu] = useState([])
   const { orderInfo, setOrder } = useOrderNotify()
   const warnInSetting = useWarning((state) => state.warnAssets.filter((item) => item.group === 'settings' && item.isActive))
   const { menuOpen, setMenuOpen } = useTheme()
   const { pathname } = useLocation()
   const [isOpen, setIsOpen] = useState(false)
   const navigate = useNavigate()
   const { user } = useAuth()
   const { storeid } = useParams()
   const { data: webData, isLoading } = getWeb({ storeid })
   // const { data: webs = [] } = getWebList()
   const { isAccess } = CheckPermission({ accessKey: permissionKey.order_read })
   const {  enabledMenu, menuLoading } = useMenu({ storeid })

   useEffect(() => {
      if (pathname.includes(`webspaces/${storeid}/order`)) {
         setOrder({ orderInfo: [] })
      }
   }, [pathname])

   useEffect(() => {
      const menu = localStorage.getItem('menuOpen')
      setMenuOpen({ menuOpen: menu === null ? true : menu === 'true' })
   }, [])

   return (
      <Container menuOpen={menuOpen ? `true` : ``}>
         <div className="left_menu">
            <div className="menu_header">
               <div className="logo_parent" onClick={() => navigate('/')}>
                  <img src="/img/siro.svg" />
               </div>

               {menuOpen && <div className="webselect">{isLoading ? <Skeleton width="80px" height="18px" /> : webData?.name}</div>}
               {/* {menuOpen && (
                  <Popover align="start" side="right" sideOffset={10} content={<WebList navigate={navigate} data={webs} selected={webData} />}>
                     <div className="webselect">
                        {isLoading ? <Skeleton width="80px" height="18px" /> : webData?.name}
                        <MdKeyboardArrowDown />
                     </div>
                  </Popover>
               )} */}
            </div>

            <div className="menu_sector">
               <div className="menu">
                  <div className="menu_parent">
                     {menuLoading ? (
                        <Skeleton range={10} height="36px" styles="margin-bottom:8px;" />
                     ) : (
                        enabledMenu
                           .map((item) => (item.path === 'settings' ? { ...item, warning: warnInSetting } : item))
                           .map((item) => (item.path === 'order' ? { ...item, warning: orderInfo?.length > 0 ? [orderWarn] : [] } : item))
                           // ?.filter((item) => !item.hide)
                           .map((El, ind) => {
                              return (
                                 <MenuItems
                                    menuOpen={menuOpen}
                                    Data={El}
                                    subMenuHeight={El.subMenu?.filter((item) => item.name !== '#')?.length * subHeight}
                                    key={ind}
                                    storeid={storeid}
                                    pathname={pathname}
                                 />
                              )
                           })
                     )}
                  </div>
               </div>
            </div>

            <div className="bottom">
               <div className="move_action" onClick={() => setMenuOpen({ menuOpen: !menuOpen })}>
                  <RiArrowLeftSLine />
               </div>

               {isAccess && <OrderStatus menuOpen={menuOpen} />}

               <Popover open={isOpen} onOpenChange={setIsOpen} sideOffset={25} side="right" content={<UserPopUp setIsOpen={setIsOpen} data={user} />}>
                  <div data-state={pathname.includes('profile')} className={`user_parent ${menuOpen ? `` : `closed`}`}>
                     <NameLetter data={user} sm />
                     {menuOpen && (
                        <div className="more_info">
                           {/* <div className="one_line name">{user?.firstName}</div> */}
                           <div className="one_line mail">{user?.email}</div>
                        </div>
                     )}
                     <div className="box" />
                  </div>
               </Popover>

               {/* <div className={`bottom_items plans ${menuOpen ? `` : `closed`}`}>
                  {menuOpen && (
                     <div className="info">
                        <Star />
                        <span className="one_line">{webData?.plan?.name}</span>
                     </div>
                  )}
                  <Button className="custom_button" onClick={() => navigate(`/plan?webid=${storeid}&type=redirect`)} sizes="sm">
                     Багц
                  </Button>
               </div> */}
            </div>
         </div>
      </Container>
   )
}

export default LeftMenu

const MenuItems = ({ Data, storeid, pathname, subMenuHeight, menuOpen }) => {
   // const subRef = useRef();
   const [isOpen, setIsOpen] = useState(false)
   const navRef = useRef()
   const [isActive, setIsActive] = useState(false)
   const withChild = !!Data.subMenu && !Data.hideSub
   const ClosedWithChild = withChild && !menuOpen

   const navClick = () => {
      setIsActive((prev) => (withChild ? !prev : true))
   }

   useEffect(() => {
      navClick()
   }, [])

   useEffect(() => {
      if (!navRef?.current?.className.includes('active_item')) {
         setIsActive(false)
         return
      }
      setTimeout(() => {
         setIsOpen(false)
      }, 100)
   }, [pathname, withChild])

   const condition = isActive && !!withChild

   return (
      <StyledMenu isactive={condition ? condition?.toString() : ''}>
         <PermissionWrapper fullwidth accessKey={Data.protectedKey}>
            {ClosedWithChild ? (
               <Popover
                  open={isOpen}
                  onOpenChange={setIsOpen}
                  sideOffset={18}
                  side="right"
                  align="start"
                  contentWidth={200}
                  content={
                     <StyledSub active height={subMenuHeight + heightAddition}>
                        <div className="collapse">
                           <SubMenu data={Data} subHeight={subHeight} menuOpen={menuOpen} heightAddition={heightAddition} />
                        </div>
                     </StyledSub>
                  }
               >
                  <div className={`menu_item ${pathname.includes(`/webspaces/${storeid}/${Data?.path}`) ? 'active_item' : ''}`} ref={navRef} onClick={() => navClick()}>
                     <Data.icon className="basic_icon" />
                     <TooltipWithTrigger sideOffset={18} contentstyle="font-size:10px;" side="right" insideInp content={<>{Data.name}</>} className="toooltipv2" />
                  </div>
               </Popover>
            ) : (
               <NavLink
                  to={`/webspaces/${storeid}/${Data?.path.replace('/*', '')}`}
                  className={({ isActive }) => `menu_item ${isActive ? 'active_item' : ''}`}
                  ref={navRef}
                  onClick={() => navClick()}
                  // end={Data.path === '' ? true : false}
                  end={false}
               >
                  <Data.icon className="basic_icon" />
                  {menuOpen ? (
                     <>
                        <span className="text">{Data?.name}</span>
                        {withChild && (
                           <div className="arrow_icon">
                              <MdOutlineKeyboardArrowRight />
                           </div>
                        )}
                     </>
                  ) : (
                     <TooltipWithTrigger contentstyle="font-size:10px;" side="right" insideInp content={<>{Data.name}</>} className="toooltipv2" />
                  )}
               </NavLink>
            )}
         </PermissionWrapper>

         {Data.warning?.length > 0 ? <WarnTrigger data={Data.warning?.at?.(0)} /> : null}

         {withChild && menuOpen && (
            <StyledSub active={isActive ? isActive?.toString() : ''} height={subMenuHeight}>
               <div className="collapse">
                  <SubMenu data={Data} subHeight={subHeight} heightAddition={heightAddition} />
               </div>
            </StyledSub>
         )}
      </StyledMenu>
   )
}

const StyledSub = styled.div`
   transition: height 0.3s ease;
   overflow: hidden;
   padding: ${(props) => (props.active ? `6px 10px` : `0`)};
   height: ${(props) => (props.active ? `calc(${props.height}px + 16px)` : `0px`)};
   .collapse {
      transition: opacity 0.4s ease;
      opacity: ${(props) => (props.active ? `1` : `0`)};
   }
`

const StyledMenu = styled.div`
   position: relative;
   padding: 4px;
   border-radius: ${(props) => props.theme.halfBorderRadius};
   background-color: ${(props) => (props.isactive ? props.theme.bgHover : ``)};
   .menu_item {
      position: relative;
      overflow: hidden;
      border-radius: ${(props) => props.theme.halfBorderRadius};
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 8px 10px;
      cursor: pointer;
      .toooltipv2 {
         position: absolute;
         background-color: inheret;
         left: 0;
         top: 0;
         width: 100%;
         height: 100%;
         svg {
            display: none;
         }
      }
      svg {
         fill: ${(props) => props.theme.lightTextColor};
      }
      .basic_icon {
         width: 20px;
         height: 20px;
      }
      .text {
         font-size: ${(props) => props.theme.fs};
         color: ${(props) => props.theme.lightTextColor};
         font-weight: ${(props) => props.theme.fontSemiBold};
      }
      .arrow_icon {
         position: absolute;
         top: 25%;
         right: 8px;
         transition: all 0.2s ease;
         transform-origin: center;
         transform: rotate(${(props) => (props.isactive ? `90` : `0`)}deg);
         svg {
            font-size: 20px;
            color: ${(props) => props.theme.lightTextColor};
         }
      }
      &:hover {
         background-color: ${(props) => props.theme.lightMainColor};
         border-radius: ${(props) => props.theme.halfBorderRadius};
      }
   }
   .active_item {
      background-color: ${(props) => props.theme.mainColor};
      border-radius: ${(props) => props.theme.halfBorderRadius};
      svg {
         fill: #fff;
      }
      .text {
         font-weight: ${(props) => props.theme.fontSemiBold};
         color: #fff;
      }
      &:hover {
         background-color: ${(props) => props.theme.mainColor};
         border-radius: ${(props) => props.theme.halfBorderRadius};
         svg {
            fill: #fff;
         }
         .text {
            font-weight: ${(props) => props.theme.fontSemiBold};
            color: #fff;
         }
      }
   }
`

const mainpadding = 17

const Container = styled.nav`
   // height: calc(100dvh - ${(props) => props.theme.topNavHeight}px);
   // padding: 10px;
   height: 100dvh;
   width: ${(props) => (props.menuOpen ? props.theme.leftMenuWidth : props.theme.menuHideWidth)}px;
   transition: all 0.3s ease;
   // ${(props) => (props.hidden ? `margin-right: -${props.theme.leftMenuWidth}px;` : ``)}
   padding-right: 0px;
   .left_menu {
      background-color: ${(props) => props.theme.boxBackground};
      border-right: 1px solid ${(props) => props.theme.sectionBorderColor};
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      // border-radius: ${(props) => props.theme.halfBorderRadius};
      box-shadow: 0px 0px 12px -8px ${(props) => props.theme.lightTextColor};
      .menu_header {
         padding: 20px 10px;
         padding-left: ${(props) => (props.menuOpen ? mainpadding : `15`)}px;
         display: flex;
         align-items: center;
         justify-content: space-between;
         .logo_parent {
            cursor: pointer;
            max-width: ${(props) => (props.menuOpen ? `46%` : `95%`)};
            min-width: ${(props) => (props.menuOpen ? `68px` : `44px`)};
            img {
               width: 100%;
               height: auto;
               object-fit: contain;
            }
         }
         .webselect {
            border-radius: ${(props) => props.theme.halfBorderRadius};
            cursor: pointer;
            padding-left: 15px;
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: ${(props) => props.theme.fs2};
            font-weight: ${(props) => props.theme.fontSemiBold};
            color: ${(props) => props.theme.textColor};
            svg {
               color: ${(props) => props.theme.lightTextColor};
               font-size: 18px;
            }
         }
      }
      .bottom {
         /* padding: 12px ${(props) => (props.menuOpen ? mainpadding : `10`)}px; */
         position: relative;
         .move_action {
            position: absolute;
            z-index: 2;
            right: ${(props) => (props.menuOpen ? `-14` : `-18`)}px;
            bottom: 14%;
            transform: translate(-0%, -0%);
            width: 28px;
            height: 28px;
            border: 1px solid ${(props) => props.theme.borderColor};
            background-color: ${(props) => props.theme.boxBackground};
            border-radius: 50%;
            display: grid;
            place-items: center;
            cursor: pointer;
            transition: all 0.3s ease;
            svg {
               color: ${(props) => props.theme.mainColor};
               font-size: 22px;
               transition: rotate 0.3s ease;
               rotate: ${(props) => (props.menuOpen ? `0` : `180`)}deg;
            }
            &:hover {
               background-color: ${(props) => props.theme.mainColor};
               svg {
                  color: #fff;
               }
            }
         }
         /* .bottom_items {
            height: 40px;
            padding: 0px 18px 0px 24px;
            border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
            display: flex;
            align-items: center;
         } */
         .closed {
            justify-content: center !important;
            padding: 6px 2px !important;
            .custom_button {
               padding-right: 5px;
               padding-left: 5px;
            }
         }
         .user_parent {
            position: relative;
            padding: 0px 18px 0px 24px;
            border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
            display: flex;
            align-items: center;
            height: 60px;
            user-select: none;
            cursor: pointer;
            gap: 12px;
            /* margin-bottom: 12px; */
            .box {
               position: absolute;
               right: 0;
               top: 50%;
               transform: translateY(-50%);
               width: 22px;
               height: 44px;
               background-color: ${(props) => props.theme.bodyBackground};
               border-radius: 44px 0 0 44px;
            }
            .more_info {
               max-width: 70%;
               /* .name {
                  font-size: ${(props) => props.theme.fs};
                  font-weight: ${(props) => props.theme.fontSemiBold};
                  margin-bottom: 4px;
               } */
               .mail {
                  font-size: ${(props) => props.theme.fs2};
                  color: ${(props) => props.theme.mainColor};
               }
            }
            &:hover {
               background-color: ${(props) => props.theme.bgHover};
            }
            &[data-state='true'] {
               background-color: ${(props) => props.theme.bgHover};
            }
         }

         .plans {
            justify-content: space-between;
            .info {
               display: flex;
               align-items: center;
               font-weight: ${(props) => props.theme.fontSemiBold};
               gap: 5px;
               .one_line {
                  width: 75%;
               }
               svg {
                  fill: ${(props) => props.theme.textColor};
                  width: 24px;
                  height: 24px;
               }
            }
         }
      }
      .menu_sector {
         flex-grow: 1;
         max-height: 100%;
         overflow-y: auto;
         ::-webkit-scrollbar {
            display: none;
         }
         .menu {
            padding: 16px ${(props) => (props.menuOpen ? mainpadding : `10`)}px;
            padding-top: 0;
            height: 100%;
            .menu_parent {
               padding-bottom: 15px;
               display: flex;
               flex-direction: column;
               gap: 0px;
               a {
                  text-decoration: none;
               }
            }
         }
      }
   }
`
