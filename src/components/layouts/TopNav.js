import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import PopoverComponent from 'components/custom/Popover';
import { getWebList, getWeb } from 'pages/general/components/useQueryFn';
import { SlArrowDown } from 'react-icons/sl';
import { IoMdCheckmark } from 'react-icons/io';
import { IoAdd } from 'react-icons/io5';

const TopNav = () => {
   const navigate = useNavigate();
   const { storeid } = useParams();
   const { webData } = getWeb({ storeid });
   const { isLoading, isSuccess, data: webs = [] } = getWebList();

   return (
      <StyledTopNav>
         <div className="sector left">
            {/* <img /> */}
            <div className="logo_parent" onClick={() => navigate('/')}>
               <img src="/img/siro.svg" />
            </div>

            {storeid && <PopoverComponent align="start" content={<WebList navigate={navigate} data={webs} selected={webData} />}>
               <div className="menu_item webselect">
                  {webData.name} <SlArrowDown />
               </div>
            </PopoverComponent>}

            <div className="menu_item">plan</div>
         </div>
         <div className="sector right">profile</div>
      </StyledTopNav>
   );
};

export default TopNav;

const WebList = ({ data, selected, navigate }) => {

   const Actions = (url) =>{
      navigate(url)
   }

   return (
      <StyledWebList>
         <div className="header"><IoAdd /> Шинээр үүсгэх</div>
         <div className="weblist">
            {data?.map((item, i) => {
               return (
                  <div onClick={() => Actions(`/webspaces/${item.id}`)} key={i} className={`items ${item.id === selected.id?`active`:``}`}>
                     <div className="image">
                        <img src={item.renderData?.mainconfig?.thumbnail??"/placeholder.jpg"} alt='logo' />
                     </div>
                     <div className="mainsector">
                        <div className="title">{item.name}</div>
                        <div className="desc">{item?.domain?.length > 30 ? item?.domain?.slice(-14)?.replace('.siro', '...siro') : item?.domain}</div>
                     </div>
                     {item.id === selected.id && <div className="last"><IoMdCheckmark /></div>}
                  </div>
               );
            })}
         </div>
         <div className="footer" onClick={() => Actions('/')}>Нүүр хуудас</div>
      </StyledWebList>
   );
};
const StyledWebList = styled.div`
   
   width:400px;
   .header{
      cursor:pointer;
      padding: 15px 20px;
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      color:${(props) => props.theme.mainColor};
      display:flex;
      align-items:center;
      justify-content:flex-end;
      gap:10px;
      svg{
         font-size:18px;
      }
      &:hover{
         opacity:0.7;
      }
   }
   .footer{
      cursor:pointer;
      color:${(props) => props.theme.mainColor};
      font-weight:${(props) => props.theme.fontSemiBold};
      text-align:center;
      padding: 15px 20px;
      border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
      &:hover{
         opacity:0.7;
      }
   }
   .weblist {
      max-height:50dvh;
      overflow-y:scroll;
      .items{
         cursor:pointer;
         padding:10px 20px; 
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         display: flex;
         align-items: center;
         gap:15px;
         .last{
            // width:30px;
            display:flex;
            justify-content:center;
            svg{
               font-size:18px;
               color:${(props) => props.theme.lightTextColor};
            }
         }
         .mainsector{
            flex:1;
            .title{
               margin-bottom:8px;
               font-size:${(props) => props.theme.fs2};
            }
            .desc{
               color:${(props) => props.theme.lightTextColor};
               font-size:${(props) => props.theme.fs};
            }
         }
         .image{
            width:65px;
            border-radius:5px;
            overflow:hidden;
            img{
               width:100%;
               height:auto;
               object-fit:contain;
            }
         }
         &:hover{
            background-color:${(props) => props.theme.lightMainColor};
         }
      }
      .active{
         background-color:${(props) => props.theme.lightMainColor};
      }
   }
`;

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
      gap: 18px;
   }
   .left {
      .logo_parent {
         cursor: pointer;
         padding: 10px 0px;
         padding-right: 20px;
         img {
            width: 100%;
            height: auto;
            object-fit: contain;
         }
      }
      .webselect {
         padding: 0px 18px;
         display: flex;
         align-items: center;
         border-left: 1px solid ${(props) => props.theme.sectionBorderColor};
         border-right: 1px solid ${(props) => props.theme.sectionBorderColor};
         height: ${(props) => props.theme.topNavHeight}px;
         color: ${(props) => props.theme.textColor};
         font-weight: ${(props) => props.theme.fontSemiBold};
         gap: 15px;
         &:hover {
            background-color: ${(props) => props.theme.inputBackground};
         }
         svg {
            font-size: 12px;
         }
      }
      .menu_item {
         cursor: pointer;
      }
   }
`;
