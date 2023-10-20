import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useParams, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Ripple from 'components/custom/miscs/Ripple';
import { getWeb } from 'pages/general/components/useQueryFn';
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
import groupBy from 'miscs/GroupBy';
import ButtonComponent from 'components/library/Button';
import { Star } from 'components/svgs';

const LeftMenu = ({ menuData, store }) => {
  const navigate = useNavigate()
   const { storeid } = useParams();
   const { webData } = getWeb({ storeid });
   const [data, setData] = useState({});

   useEffect(() => {
      setData(
         groupBy(
            menuData.filter((item) => !item.hide),
            'group'
         )
      );
   }, [menuData]);

   console.log(menuData, "----------->")

   return (
      <Container store={store}>
         <div className="left_menu">
            <div className="top">
               <div className="menu">
                  <div className="menu_parent">
                     {data?.keys?.map((el, ind) => {
                        return (
                           <div key={ind} className="sub_parent">
                              {el !== '' && el !== 'undefined' ? <div className="sub_title">{el}</div> : null}
                              {data?.group[el]?.map((El, ind) => (
                                 <MenuItems Data={El} key={ind} storeid={storeid} store={store} />
                              ))}
                           </div>
                        );
                     })}
                  </div>
               </div>
            </div>
            <div className="bottom">
               <div className="plans">
                  <div className="info">
                     <Star />
                     <span className='one_line'>{webData?.plan?.name}</span> 
                  </div>
                  <ButtonComponent onClick={() => navigate(`/plan?webid=${storeid}&type=redirect`)} size="small">Багц</ButtonComponent>
               </div>
            </div>
         </div>
      </Container>
   );
};

export default LeftMenu;

const MenuItems = ({ Data, storeid, store }) => {
   const location = useLocation();
   const activeCollection = location.pathname.includes('collectiondata') && Data.path === 'collectiontype';
   const activeForm = location.pathname.includes('formdata') && Data.path === 'formtype';

   const useLink = () => {
      if (store) return `/webspaces/${storeid}${Data.path ? `/${Data.path}` : ``}`;
      return Data.path;
   };

   if (Data.name === 'Хянах самбар') return;

   return (
      <NavLink
         to={useLink()}
         className={({ isActive }) => `menu_item ${isActive || activeCollection || activeForm ? 'active_item' : ''}`}
         end={Data.path === '' ? true : false}
      >
         <Data.icon className="basic_icon" />
         <span className="text">{Data.name}</span>
         {Data.subMenu && <div className="arrow_icon">
            <MdOutlineKeyboardArrowRight />
         </div>}
         <Ripple />
      </NavLink>
   );
};

const Container = styled.nav`
   height: calc(100dvh - ${(props) => props.theme.topNavHeight}px);
   width: ${(props) => props.theme.leftMenuWidth}px;
   padding: 10px;
   padding-right: 0px;
   .left_menu {
      background-color: ${(props) => props.theme.boxBackground};
      border-right: 1px solid ${(props) => props.theme.sectionBorderColor};
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      border-radius: ${(props) => props.theme.halfBorderRadius};
      box-shadow: 0px 0px 12px -8px ${(props) => props.theme.lightTextColor};
      .bottom {
         padding: 12px 12px;
         .plans {
            padding: 10px;
            border-radius: ${(props) => props.theme.halfBorderRadius};
            border: 1px solid ${(props) => props.theme.sectionBorderColor};
            display: flex;
            align-items: center;
            justify-content: space-between;
            .ant-btn {
               padding: 0px 12px;
               height: 30px;
               font-size: ${(props) => props.theme.fs};
               font-weight: ${(props) => props.theme.fontSemiBold};
               letter-spacing: 0.5px;
            }
            .info {
              display: flex;
              align-items: center;
              font-weight: ${(props) => props.theme.fontSemiBold};
              gap: 5px;
              .one_line{
                width:70%;
              }
              svg{
                width:24px;
                height:24px;
              }
            }
         }
      }
      .top {
         max-height: 100%;
         overflow-y: scroll;
         .menu {
            padding: 20px 12px;
            height: 100%;
            .menu_parent {
               display: flex;
               flex-direction: column;
               gap: 30px;
               .sub_parent {
                  display: flex;
                  flex-direction: column;
                  gap: 14px;
                  .sub_title {
                     text-transform: uppercase;
                     padding: 0px 12px;
                     font-size: 9px;
                     font-weight: 800;
                     color: ${(props) => props.theme.lightTextColor};
                     letter-spacing: 0.2px;
                  }
               }
               a {
                  text-decoration: none;
               }
            }
            .menu_item {
               position: relative;
               overflow: hidden;
               border-radius: ${(props) => props.theme.halfBorderRadius};
               display: flex;
               align-items: center;
               gap: 13px;
               padding: 7px 12px;
               cursor: pointer;
               svg {
                  fill: ${(props) => props.theme.lightTextColor};
               }
               .basic_icon {
                  width: 24px;
                  height: 24px;
               }
               .text {
                  font-size: ${(props) => props.theme.fs};
                  color: ${(props) => props.theme.lightTextColor};
               }
               .arrow_icon {
                  position: absolute;
                  top: 25%;
                  right: 8px;
                  transition: all 0.2s ease;
                  transform-origin: center;
                  svg {
                     font-size: 20px;
                     color: ${(props) => props.theme.lightTextColor};
                  }
               }
               &:hover {
                  background-color: ${(props) => props.theme.lightMainColor};
                  border-radius: ${(props) => props.theme.halfBorderRadius};
                  svg {
                     fill: ${(props) => props.theme.mainColor};
                  }
                  .text {
                     color: ${(props) => props.theme.mainColor};
                  }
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
               .arrow_icon {
                  transform: rotate(90deg);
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
         }
      }
   }
`;
