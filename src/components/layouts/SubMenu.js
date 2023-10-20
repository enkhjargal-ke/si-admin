import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { BsDot } from 'react-icons/bs';
import { RiAddLine } from 'react-icons/ri';
import Ripple from 'components/custom/miscs/Ripple';
// import WebStatus from './WebStatus';
import { useParams, NavLink, useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { coretypes } from 'miscs/enums';
import request from 'miscs/request';
import Skeleton from 'components/custom/Skeleton';
import { Design } from 'components/svgs';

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
         <ul className="sub_parent">
            {(!isLoading || !data.mainpath) &&
               menuData.subMenu?.map((El, ind) => (
                  <SubMenu parentdata={data} parentPath={menuData.path} storeid={storeid} Data={El} key={ind} />
               ))}
            {isLoading && !!data.mainpath && (
               <div className="loader">
                  {[1, 2].map((_, index) => {
                     return <Skeleton key={index} />;
                  })}
               </div>
            )}
         </ul>
      </Container>
   );
};

export default SubLeftMenu;

export const SubMenu = ({ Data, parentPath, storeid, parentdata }) => {
   const { typeid } = useParams();
   const location = useLocation();

   if (Data?._id) {
      const activeCollection = location.pathname.includes('collectiondata') && parentPath === 'collectiontype' && Data._id === typeid;
      const activeForm = location.pathname.includes('formdata') && parentPath === 'formtype' && Data._id === typeid;
      return (
         <NavLink
            to={`/webspaces/${storeid}/${parentPath}/${Data._id}`}
            className={({ isActive }) => `sub_menu ${isActive || activeCollection || activeForm ? 'active_sub' : ''}`}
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
         <div className="sub_menu sub_menu_uniq" onClick={() => window.open(`${Data.pushLink}/${storeid}?slug=/&type=page`, '_blank')}>
            {/* <AiFillThunderbolt /> */}
            <Design />
            <span className="text">{Data.name}</span>
         </div>
      );
   }

   return (
      <NavLink
         to={`/webspaces/${storeid}/${parentPath}${Data.path ? `/${Data.path}` : ``}`}
         className={({ isActive }) => `sub_menu ${isActive ? 'active_sub' : ''}`}
         end={Data.path === '' ? true : false}
      >
         <BsDot />
         <span className="text">{Data.name}</span>
         <Ripple />
      </NavLink>
   );
};

const Container = styled.nav`
   display: flex;
   flex-direction: column;
   justify-content: space-between;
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
      padding: 8px 0px;
      cursor: pointer;
      gap: 3px;
      position: relative;
      margin: 5px 0px;
      border-right: 0px solid ${(props) => props.theme.mainColor};
      transition: all 0.2s ease;
      .items {
         display: flex;
         align-items: center;
      }
      .text {
         font-size: ${(props) => props.theme.fs};
         color: ${(props) => props.theme.lightTextColor};
         font-weight: ${(props) => props.theme.fontSemiBold};
      }
      svg {
         font-size: 20px;
      }
      &:hover {
         background-color: ${(props) => props.theme.lightMainColor};
      }
   }
   .sub_menu_uniq {
      margin-top: 10px;
      margin-bottom: 0px;
      background-color: ${(props) => props.theme.lightMainColor};
      color: ${(props) => props.theme.mainColor};
      gap:10px;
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
   .addbtn {
      position: relative;
      overflow: hidden;
      padding: 8px 0px;
      color: ${(props) => props.theme.mainColor};
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: ${(props) => props.theme.fontSemiBold};
      font-size: ${(props) => props.theme.fs};
      cursor: pointer;
      background: none;
      &:hover {
         opacity: 0.8;
      }
      svg {
         font-size: 22px;
      }
   }

   .active_sub {
      background-color: ${(props) => props.theme.lightMainColor};
      border-right: 3px solid ${(props) => props.theme.mainColor};
      .text {
         font-weight: ${(props) => props.theme.fontBold};
         color: ${(props) => props.theme.mainColor};
      }
      svg {
         color: ${(props) => props.theme.mainColor};
      }
   }
`;
