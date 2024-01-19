import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { useParams, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { getWeb, getWebList } from 'pages/general/components/useQueryFn';
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
import { Star } from 'components/svgs/menu';
import { useAuth } from 'utils/hooks/useZustand';
import SubMenu from './SubMenu';
// import useSearchParams from 'utils/hooks/CustomSearchParams';
import { MdKeyboardArrowDown } from 'react-icons/md';
import WebList from './components/WebList';
import { Skeleton, Popover, Button } from 'components/custom';
import UserPopUp from './components/UserPopup';
import NameLetter from './components/NameLetter';

const subHeight = 45;

const LeftMenu = ({ menuData, hideMenu }) => {
   const { pathname } = useLocation();
   const [isOpen, setIsOpen] = useState(false);
   const navigate = useNavigate();
   const { user } = useAuth();
   const { storeid } = useParams();
   const { data: webData, isLoading } = getWeb({ storeid });
   const { data: webs = [] } = getWebList();

   // if(isError){
   //    navigate('/')
   // }

   return (
      <Container hidden={hideMenu}>
         <div className="left_menu">
            <div className="menu_header">
               <div className="logo_parent" onClick={() => navigate('/')}>
                  <img src="/img/siro.svg" />
               </div>
               <Popover align="start" side="right" sideOffset={10} content={<WebList navigate={navigate} data={webs} selected={webData} />}>
                  <div className="webselect">
                     {isLoading ? <Skeleton width="80px" height="18px" /> : webData?.name}
                     <MdKeyboardArrowDown />
                  </div>
               </Popover>
            </div>

            <div className="menu_sector">
               <div className="menu">
                  <div className="menu_parent">
                     {menuData
                        // ?.filter((item) => !item.hide)
                        .map((El, ind) => {
                           return (
                              <MenuItems
                                 Data={El}
                                 subMenuHeight={El.subMenu?.filter((item) => item.name !== '#')?.length * subHeight}
                                 key={ind}
                                 storeid={storeid}
                                 pathname={pathname}
                              />
                           );
                        })}
                  </div>
               </div>
            </div>

            <div className="bottom">
               <Popover
                  open={isOpen}
                  onOpenChange={setIsOpen}
                  sideOffset={25}
                  side="right"
                  content={<UserPopUp setIsOpen={setIsOpen} data={user} />}
               >
                  <div data-state={pathname.includes('profile')} className="bottom_items user_parent">
                     <NameLetter data={user} />
                     <div className="more_info">
                        <div className="one_line name">{user?.firstName}</div>
                        <div className="one_line mail">{user?.email}</div>
                     </div>
                  </div>
               </Popover>

               <div className="bottom_items plans">
                  <div className="info">
                     <Star />
                     <span className="one_line">{webData?.plan?.name}</span>
                  </div>
                  <Button onClick={() => navigate(`/plan?webid=${storeid}&type=redirect`)} sizes="sm">
                     Багц
                  </Button>
               </div>
            </div>
         </div>
      </Container>
   );
};

export default LeftMenu;

const MenuItems = ({ Data, storeid, pathname, subMenuHeight }) => {
   // const subRef = useRef();
   const navRef = useRef();
   const [isActive, setIsActive] = useState(false);
   const withChild = !!Data.subMenu;

   useEffect(() => {
      if (!navRef?.current?.className.includes('active_item')) {
         setIsActive(false);
         return;
      }
      setIsActive(true);
   }, [pathname, withChild]);

   const navClick = () => {
      setIsActive((prev) => (withChild ? !prev : true));
   };
   // console.log(Data.subMenu?.filter(item=>item.name !== "#")?.length * subHeight, "------------>")

   const condition = isActive && !!withChild;

   return (
      <StyledMenu isactive={condition ? condition?.toString() : ''}>
         <NavLink
            to={`/webspaces/${storeid}/${Data?.path.replace('/*', '')}`}
            className={({ isActive }) => `menu_item ${isActive ? 'active_item' : ''}`}
            ref={navRef}
            onClick={() => navClick()}
            // end={Data.path === '' ? true : false}
            end={false}
         >
            <Data.icon className="basic_icon" />
            <span className="text">{Data?.name}</span>
            {withChild && (
               <div className="arrow_icon">
                  <MdOutlineKeyboardArrowRight />
               </div>
            )}
            {/* <Ripple /> */}
         </NavLink>
         {withChild && (
            <StyledSub active={isActive ? isActive?.toString() : ''} height={subMenuHeight}>
               <div className="collapse">
                  <SubMenu data={Data} subHeight={subHeight} />
               </div>
            </StyledSub>
         )}
      </StyledMenu>
   );
};

const StyledSub = styled.div`
   transition: height 0.3s ease;
   overflow: hidden;
   padding: ${(props) => (props.active ? `6px 10px` : `0`)};
   height: ${(props) => (props.active ? `calc(${props.height}px + 16px)` : `0px`)};
   .collapse {
      transition: opacity 0.4s ease;
      opacity: ${(props) => (props.active ? `1` : `0`)};
   }
`;

const StyledMenu = styled.div`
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
      padding: 9px 10px;
      cursor: pointer;
      svg {
         fill: ${(props) => props.theme.lightTextColor};
      }
      .basic_icon {
         width: 24px;
         height: 24px;
      }
      .text {
         font-size: ${(props) => props.theme.fs2};
         color: ${(props) => props.theme.lightTextColor};
         // font-weight: ${(props) => props.theme.fontSemiBold};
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
`;

const mainpadding = 22;

const Container = styled.nav`
   // height: calc(100dvh - ${(props) => props.theme.topNavHeight}px);
   // padding: 10px;
   height: 100dvh;
   width: ${(props) => props.theme.leftMenuWidth}px;
   transition: all 0.3s ease;
   ${(props) => (props.hidden ? `margin-right: -${props.theme.leftMenuWidth}px;` : ``)}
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
         padding-left: ${mainpadding}px;
         display: flex;
         align-items: center;
         justify-content: space-between;
         .logo_parent {
            cursor: pointer;
            max-width: 50%;
            img {
               width: 100%;
               height: auto;
               object-fit: contain;
            }
         }
         .webselect {
            border-radius: ${(props) => props.theme.halfBorderRadius};
            cursor: pointer;
            padding: 8px 15px;
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: ${(props) => props.theme.fs2};
            font-weight: ${(props) => props.theme.fontSemiBold};
            color: ${(props) => props.theme.textColor};
            &:hover {
               background-color: ${(props) => props.theme.inputBackground};
            }
            svg {
               color: ${(props) => props.theme.lightTextColor};
               font-size: 18px;
            }
         }
      }
      .bottom {
         padding: 12px ${mainpadding}px;
         .bottom_items {
            padding: 10px;
            border-radius: ${(props) => props.theme.halfBorderRadius};
            border: 1px solid ${(props) => props.theme.sectionBorderColor};
            display: flex;
            align-items: center;
         }
         .user_parent {
            user-select: none;
            cursor: pointer;
            gap: 12px;
            margin-bottom: 12px;
            .more_info {
               max-width: 70%;
               .name {
                  font-size: ${(props) => props.theme.fs};
                  font-weight: ${(props) => props.theme.fontSemiBold};
                  margin-bottom: 4px;
               }
               .mail {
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
            padding: 16px ${mainpadding}px;
            padding-top: 0;
            height: 100%;
            .menu_parent {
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
`;
