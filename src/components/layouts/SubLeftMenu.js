import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
// import { PopoverStyle } from "components/layouts/LeftMenu"
import { BsDot } from 'react-icons/bs';
// import { Popover } from 'antd'
import { RiAddLine } from 'react-icons/ri';
import { AiFillThunderbolt } from 'react-icons/ai';
import { RxExternalLink } from 'react-icons/rx';
import Ripple from 'components/custom/miscs/Ripple'
// import { FaExternalLinkAlt } from "react-icons/fa"
import WebStatus from './WebStatus';
import { useParams, NavLink, useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { coretypes } from 'miscs/enums';
import request from 'miscs/request';
import Skeleton from 'components/custom/Skeleton';

// formtype bolon collectiontype oor data tai irj baigaa pagination etc
const SubLeftMenu = ({ data }) => {
   const { storeid } = useParams();
   const [menuData, setMenuData] = useState({});

   const { isLoading } = useQuery({
      queryKey: [data.mainpath],
      enabled: !!data.mainpath,
      queryFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: data.fetchpath,
            method: 'post',
            body: { pagination: { size: 50, number: 0 } },
         }),
      onSuccess: (resdata) => {
         setMenuData(() => ({ ...data, subMenu: [...data.subMenu, ...resdata] }));
      },
   });

   useEffect(() => {
      if (!data.mainpath) return setMenuData(data);
   }, [data.path]);

   return (
      <Container>
         <div className="header one_line">{menuData?.name}</div>
         {/* <h1 onClick={()=>useReFetch('formtype')}>hehehehe</h1> */}
         {/* <div className="menu"> */}
         <ul className="menu_parent">
            {(!isLoading || !data.mainpath) &&
               menuData.subMenu?.map((El, ind) => (
                  <MenuItems parentdata={data} parentPath={menuData.path} storeid={storeid} Data={El} key={ind} />
               ))}
            {isLoading && !!data.mainpath && (
               <div className="loader">
                  {[1, 2, 3, 4, 5, 6].map((_, index) => {
                     return <Skeleton key={index} />;
                  })}
               </div>
            )}
         </ul>
         {/* </div> */}
      </Container>
   );
};

export default SubLeftMenu;

const MenuItems = ({ Data, parentPath, storeid, parentdata }) => {
   const { typeid } = useParams();
   const location = useLocation();
   // const [popover, setPopover] = useState(false)

   if (Data?._id) {
      const activeCollection = location.pathname.includes('collectiondata') && parentPath === 'collectiontype' && Data._id === typeid;
      const activeForm = location.pathname.includes('formdata') && parentPath === 'formtype' && Data._id === typeid;
      return (
         <NavLink
            // ?name=${Data.name}
            to={`/webspaces/${storeid}/${parentPath}/${Data._id}`}
            className={({ isActive }) => `menu_item ${isActive || activeCollection || activeForm ? 'active_item' : ''}`}
         >
            <BsDot />
            <span className="text one_line">{parentdata.key === coretypes.ct ? Data?._source?.name : Data?._source?.title}</span>
            <Ripple />
         </NavLink>
      );
   }

   if (Data.name === '#') {
      return <div />;
   }

   if (parentdata.dynamicmenu) {
      return (
         <NavLink
            to={`/webspaces/${storeid}/${parentdata.mainpath}/${parentdata.key === coretypes.ct ? `fromMenu=true` : `new`}`}
            className="addbtn"
         >
            <RiAddLine />
            <span className="text">{Data.name}</span>
            <Ripple />
         </NavLink>
      );
   }

   if (Data.push) {
      return (
         <WebStatus>
            <div className="menu_item menu_item_uniq" onClick={() => window.open(`${Data.pushLink}/${storeid}?slug=/&type=page`, '_blank')}>
               <div className="item">
                  <AiFillThunderbolt />
                  <span className="text">{Data.name}</span>
               </div>
               <RxExternalLink />
            </div>
         </WebStatus>
      );
   }

   return (
      <NavLink
         to={`/webspaces/${storeid}/${parentPath}${Data.path ? `/${Data.path}` : ``}`}
         className={({ isActive }) => `menu_item ${isActive ? 'active_item' : ''}`}
         end={Data.path === '' ? true : false}
      >
         <BsDot />
         <span className="text">{Data.name}</span>
         <Ripple />
      </NavLink>
   );
};

const Container = styled.nav`
   width: ${(props) => props.theme.leftMenuWidth}px;
   background-color: ${(props) => props.theme.bodyBackround};
   border-right: 1px solid ${(props) => props.theme.sectionBorderColor};
   display: flex;
   flex-direction: column;
   justify-content: space-between;
   height: calc(100dvh - ${props=>props.theme.topNavHeight}px);
   .header {
      padding: 0px 24px;
      display: flex;
      align-items: center;
      font-size: 16px;
      font-weight:  ${props=>props.theme.fontBold};
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
      color: ${(props) => props.theme.textColor};
      min-height: 64px;
   }
   .menu_parent {
      padding-top: 20px;
      height: calc(100dvh - 64px);
      max-height: calc(100dvh - 64px);
      overflow-y: scroll;
      display: flex;
      flex-direction: column;
      ::-webkit-scrollbar {
         display: none;
       }
       
      a {
         text-decoration: none;
      }
      .loader {
         padding: 6px 25px 6px 25px;
         display: flex;
         flex-direction: column;
         margin-top: 18px;
         gap: 18px;
      }
   }
   .menu_item {
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      padding: 10px 15px 10px 20px;
      cursor: pointer;
      gap: 3px;
      position: relative;
      margin: 8px 0px;
      border-right: 0px solid ${(props) => props.theme.mainColor};
      transition: all 0.2s ease;
      .items {
         display: flex;
         align-items: center;
      }
      .text {
         font-size: ${(props) => props.theme.fs2};
         color: ${(props) => props.theme.lightTextColor};
         font-weight:  ${props=>props.theme.fontSemiBold};
         line-height: normal;
      }
      svg {
         font-size: 20px;
      }
      &:hover {
         background-color: ${(props) => props.theme.lightMainColor};
      }
   }
   .menu_item_uniq {
      margin-top: 25px;
      margin-bottom: 0px;
      border: 1px solid ${(props) => props.theme.mainColor};
      border-right: none;
      border-left: none;
      background-color: ${(props) => props.theme.lightMainColor};
      color: ${(props) => props.theme.mainColor};
      justify-content: space-between;
      .item {
         display: flex;
         align-items: center;
         gap: 10px;
         svg {
            font-size: 17px;
         }
         .text {
            font-weight:  ${props=>props.theme.fontSemiBold};
            color: ${(props) => props.theme.mainColor};
         }
      }
      svg {
         font-size: 17px;
      }
      &:hover {
         opacity: 0.7;
      }
   }
   .addbtn {
      position: relative;
      overflow: hidden;
      padding: 6px 10px 6px 20px;
      color: ${(props) => props.theme.mainColor};
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight:  ${props=>props.theme.fontSemiBold};
      font-size: ${(props) => props.theme.fs2};
      cursor: pointer;
      background: none;
      &:hover {
         opacity: 0.8;
      }
      svg {
         font-size: 22px;
      }
   }

   .active_item {
      background-color: ${(props) => props.theme.lightMainColor};
      border-right: 3px solid ${(props) => props.theme.mainColor};
      .text {
         font-weight:  ${props=>props.theme.fontBold};
         color: ${(props) => props.theme.mainColor};
      }
      svg {
         color: ${(props) => props.theme.mainColor};
      }
   }
`;
