import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import PopoverComponent from 'components/custom/Popover';
import { useAuth } from 'hooks/useAuth';
import { getWebList, getWeb } from 'pages/general/components/useQueryFn';
import { useThemeCtx } from 'contexts/theme';
import { HiSun, HiMoon } from 'react-icons/hi2';
import UserPopUp from './components/UserPopup';
import Ripple from 'components/custom/miscs/Ripple';
import { MdKeyboardArrowDown } from 'react-icons/md';
import WebList from './components/WebList';
import { IoIosArrowDown } from 'react-icons/io';
import { Notification } from 'components/svgs';
import Skeleton from 'components/custom/Skeleton';
import NameLetter from './components/NameLetter';

const TopNav = () => {
   const navigate = useNavigate();
   const { darkMode, setDarkMode } = useThemeCtx();
   const { user } = useAuth();
   const { storeid } = useParams();
   const { webData, isLoading } = getWeb({ storeid });
   const { data: webs = [] } = getWebList();

   return (
      <StyledTopNav>
         <div className="sector left">
            {/* <img /> */}
            <div className="logo_parent" onClick={() => navigate('/')}>
               <img src="/img/siro.svg" />
            </div>

            {storeid && (
               <PopoverComponent align="start" content={<WebList navigate={navigate} data={webs} selected={webData} />}>
                  <div className="menu_item webselect">
                     {isLoading ? <Skeleton width="70px" height="30px" /> : webData.name}
                     <MdKeyboardArrowDown />
                  </div>
               </PopoverComponent>
            )}

            {!storeid && (
               <div className="menu_item plan">
                  Багц
                  {/* <Tag icon={webData.deploymentStatus === 'SUCCESS' ? <MdWorkspacePremium /> : false} color="geekblue">
                  {webData.plan?.name}
               </Tag> */}
               </div>
            )}
         </div>
         <div className="sector right">
            <div className="switch_theme">
               <button onClick={() => setDarkMode(false)} className={`switchbtn ${darkMode ? `` : `active`}`}>
                  <HiSun /><Ripple />
               </button>
               <button onClick={() => setDarkMode(true)} className={`switchbtn ${darkMode ? `active` : ``}`}>
                  <HiMoon /><Ripple />
               </button>
            </div>
            <div className='notif'><Notification /></div>
            
            <PopoverComponent align="end" content={<UserPopUp data={user} />}>
               <div className="profile">
                  <NameLetter data={user} sm />
                  <div className="arrow">
                     <IoIosArrowDown />
                  </div>
               </div>
            </PopoverComponent>
         </div>
      </StyledTopNav>
   );
};

export default TopNav;

const StyledTopNav = styled.div`
   // border-bottom: 1px solid green;
   position: relative;
   z-index: 2;
   background-color: ${(props) => props.theme.boxBackground};
   box-shadow: 0 1px 5px 0 rgba(41, 85, 115, 0.21);
   height: ${(props) => props.theme.topNavHeight}px;
   display: flex;
   align-items: center;
   justify-content: space-between;
   padding: 0px ${(props) => props.theme.containerPadding}px;
   .sector {
      display: flex;
      align-items: center;
   }
   .right {
      gap: 30px;
      .notif{
         cursor:pointer;
         fill:${(props) => props.theme.lightTextColor};
      }
      .switch_theme {
         border-radius: ${(props) => props.theme.halfBorderRadius};
         border: 1px solid ${(props) => props.theme.sectionBorderColor};
         color: ${(props) => props.theme.lightTextColor};
         display: flex;
         .switchbtn {
            position:relative;
            overflow:hidden;
            height: 28px;
            width: 35px;
            display: flex;
            align-items:center;
            justify-content:center;
            background-color: transparent;
            cursor: pointer;
            padding: 0px 0px;
            svg{
               font-size:14px;
            }
         }
         .active {
            background-color: ${(props) => props.theme.inputBackground};
            cursor: initial;
         }
      }
      .profile {
         display: flex;
         align-items: center;
         gap: 11px;
         position: relative;
         cursor: pointer;
         .arrow {
            width: 15px;
            height: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            position: absolute;
            bottom: 0px;
            right: -6px;
            background-color: ${(props) => props.theme.bodyBackground};
            border: 2px solid ${(props) => props.theme.boxBackground};
            svg {
               color: ${(props) => props.theme.textColor};
               font-size: 20px;
            }
         }
         &:hover {
            opacity: 0.9;
         }
      }
   }
   .left {
      .logo_parent {
         cursor: pointer;
         padding-right: 24px;
         img {
            width: 100%;
            height: auto;
            object-fit: contain;
         }
      }
      .webselect {
         gap: 14px;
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
      .menu_item {
         padding: 0px 20px;
         display: flex;
         align-items: center;
         height: ${(props) => props.theme.topNavHeight}px;
         border-left: 1px solid ${(props) => props.theme.sectionBorderColor};
         font-size: ${(props) => props.theme.fs2};
         cursor: pointer;
      }
   }
`;

