import React, { useEffect, useState } from 'react';
// import request from 'miscs/request';
import { FaRegCircleCheck } from 'react-icons/fa6';
import { RxExternalLink } from 'react-icons/rx';
// import { BiSearchAlt } from 'react-icons/bi';
import { InputStyle } from 'miscs/elements/Styles';
import { MdOutlineDangerous, MdWorkspacePremium, MdAdminPanelSettings } from 'react-icons/md';
import { QueueAnimate } from 'components/custom/miscs/Animated';
import Skeleton from 'components/custom/Skeleton';
import { rotate } from 'miscs/Loading';
// import { AiOutlineLoading3Quarters } from 'react-icons/ai';
import { getWebList } from 'pages/general/components/useQueryFn';
import ButtonComponent from 'components/library/Button';
import { HeaderWithItem } from 'components/layouts/Header';
import Sticky from 'components/custom/miscs/Sticky';
// import { useQuery } from '@tanstack/react-query';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import useCustomSearchParams from 'miscs/CustomSearchParams';
import Modal from 'components/library/Modal';
import { Tag } from 'antd';
import { BiWorld } from 'react-icons/bi';
import WebCreateAction from 'pages/general/landing/Action';
// import AddCard from 'components/AddCard';
import InputComponent from 'components/library/Input';
// import InputComponent from "components/Inputs/TextInput"

let arr = [];
for (let i = 0; i < 6; i++) {
   arr.push(i);
}

const Status = Object.freeze({
   ACTIVE: 'ACTIVE',
   INACTIVE: 'INACTIVE',
});

const LandingPage = ({ onlyList, setSearch }) => {
   const [ param, setParams ] = useCustomSearchParams()
   const [ searchWeb, setSearchWeb ] = useState('');
   const { isLoading, isSuccess, data = [] } = getWebList();
   const [ select, setSelect ] = useState({ open: false, type: 'add', data: undefined });

   useEffect(() => {
      if (isSuccess) {
         if (data.length === 0 || param.create) {
            setSelect({ open: true, type: 'add', data: undefined });
            setParams({})
         }
      }
   }, [isSuccess]);

   if (onlyList) {
      // return <div>Please update</div>
      return isLoading
         ? arr?.map((ind) => <Skeleton key={ind} width="270px" height="270px" />)
         : Array.isArray(data) && data?.map((El, ind) => <StoreCard data={El} key={ind} setSearch={setSearch} />);
   }

   return (
      <Container>
         <Sticky className="header_parent" stuckClasses="inscroll">
            <HeaderWithItem
               headAction={<WebSearch searchWeb={searchWeb} setSearchWeb={setSearchWeb} />}
               btntext="Шинээр сайт үүсгэх"
               className="header"
               onClick={() => setSelect({ open: true, type: 'add' })}
               title="Сайтууд"
            />
         </Sticky>

         <QueueAnimate className="store_list_parent" type="fadeInUp">
            {isLoading
               ? arr?.map((ind) => <Skeleton key={ind} width="370px" height="320px" />)
               : Array.isArray(data)
               &&  searchWeb
               ? data?.filter(item=>item.name?.toLowerCase()?.includes(searchWeb.toLowerCase()))?.map((El, ind) => <StoreCard data={El} key={ind} setModalOpen={setSelect} />)
               : data?.map((El, ind) => <StoreCard data={El} key={ind} setModalOpen={setSelect} />)
            }
         </QueueAnimate>

         <Modal maskClosable={false} width={800} onCancel={() => setSelect({ open: false, type: 'add' })} open={select.open}>
            <WebCreateAction setModalOpen={setSelect} select={select} />
         </Modal>
      </Container>
   );
};

export default LandingPage;

const WebSearch = ({ searchWeb, setSearchWeb }) => {
   return (
      <InputStyle onlyInp width="300px">
         <InputComponent value={searchWeb} onChange={(e) => setSearchWeb(e.target.value)} placeholder="Хайх..." />
      </InputStyle>
   );
};

const Container = styled.div`
   padding-bottom: 60px;
   display: flex;
   flex-direction: column;
   align-items: center;
   .header_parent {
      width: 100%;
      display: flex;
      justify-content: center;
      position: sticky;
      top: 0;
      left: 0;
      z-index: 1;
      background-color: ${(props) => props.theme.boxBackground};
      margin-bottom: 40px;
      .header {
         padding: 30px 0px 30px;
         max-width: 1200px;
         width: 1200px;
         align-self: flex-start;
      }
   }
   .inscroll {
      box-shadow: 0 1px 5px 0 rgba(41, 85, 115, 0.21);
      .header {
         padding: 10px 0px 10px;
         .text {
            transition: all 0.3s ease;
            font-size: ${(props) => props.theme.fs3};
         }
      }
   }
   .store_list_parent {
      width:100%;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-gap: 40px;
      max-width: 1200px;
   }
`;

const StoreCard = ({ data, setModalOpen, animprop, setSearch }) => {
   const navigate = useNavigate();

   const asLinkTag = (id, type) => {
      function link() {
         if (type === 'admin' || !data?.plan?.id) return navigate(`webspaces/${id}`);
         if (type === 'builder' || !data?.plan?.id) return window.open(`${window.urls.builder}/${data.id}?slug=/&type=page`, '_blank');

         window.open(`https://${id}`, '_blank');
      }

      if (Status.INACTIVE === data.status) {
         setModalOpen({ open: true, type: 'edit', data: data });
         return;
      }

      link();
   };

   function checkStatus() {
      if (data?.plan?.id) {
         return (
            <>
               <div className="fieldtext">
                  <MdWorkspacePremium /> {data?.plan?.name}:
               </div>
               <div className="status">
                  <Tag icon={<FaRegCircleCheck />} color="green">
                     Идэвхтэй
                  </Tag>
               </div>
            </>
         );
      }

      return (
         <div className="status">
            <Tag icon={<MdOutlineDangerous />} color="orange">
               Хугацаа дууссан
            </Tag>
         </div>
      );
   }

   return (
      <StoreCardStyle {...animprop}>
            <div onClick={() => setSearch?.({ webid: data?.id })} className={`card_parent ${setSearch ? `` : `cp_active_hover`}`}>
               <div className="img_par">
                  {/* <img className="store_logo" src={data.renderData?.mainconfig?.thumbnail ?? '/img/siro.svg'} alt="logo" /> */}
                  <img className="store_logo" src={data.renderData?.mainconfig?.thumbnail ?? '/placeholder.jpg'} alt="logo" />
                  {!setSearch && (
                     <div className="hover_sector">
                        <QueueAnimate className="btns">
                           <ButtonComponent onClick={() => asLinkTag(data?.id, 'builder')}>
                              <RxExternalLink />
                              Web Builder
                           </ButtonComponent>
                           <ButtonComponent onClick={() => asLinkTag(data?.id, 'admin')}>
                              <MdAdminPanelSettings /> Admin
                           </ButtonComponent>
                        </QueueAnimate>
                        {data.status !== Status.INACTIVE && (
                           <QueueAnimate className="btns">
                              <ButtonComponent onClick={() => asLinkTag(data.domain, 'domain')}>
                                 <BiWorld />
                                 {data.domain?.length > 30 ? data.domain?.slice(-14)?.replace('.siro', '...siro') : data.domain}
                              </ButtonComponent>
                           </QueueAnimate>
                        )}
                     </div>
                  )}
               </div>

               <div className="bottom">
                  <div className="title">{data?.name}</div>
                  <StyledStatus>{checkStatus()}</StyledStatus>
               </div>
            </div>
       
      </StoreCardStyle>
   );
};

const StoreCardStyle = styled.div`
   position: relative;
   width: 100%;
   opacity: 1;
   user-select: none;
   transition: all 0.3s ease;
   background: ${(props) => props.theme.boxBackground};
   overflow: hidden;
   border-radius: ${(props) => props.theme.halfBorderRadius};
   box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.09);
   &:hover {
      box-shadow: 0px 0px 20px -7px ${(props) => props.theme.textColor};
      translate: 0px -8px;
   }
   .cp_active_hover {
      transition: transform 0.3s ease;
      position: relative;
      .hover_sector {
         position: absolute;
         top: 0;
         left: 0;
         width: 100%;
         height: 100%;
         background-color: transparent;
         z-index: 2;
         transition: all 0.2s ease;
         display: flex;
         align-items: center;
         justify-content: center;
         flex-direction: column;
         gap: 15px;
         .btns {
            display: flex;
            align-items: center;
            gap: 15px;
            button {
               font-weight: ${(props) => props.theme.fontSemiBold};
               display: flex;
               align-items: center;
               gap: 8px;
               transform: translate(0%, 60%);
               scale: 0.9;
               opacity: 0;
               transition: all 0.3 ease;
               svg {
                  font-size: 16px;
               }
            }
         }
      }
      &:hover {
         .hover_sector {
            backdrop-filter: blur(3px);
            background-color: ${(props) => props.theme.maskBackground};
            .btns {
               button {
                  transform: translate(0%, 0%);
                  scale: 1;
                  opacity: 1;
               }
            }
         }
      }
   }
   .card_parent {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      .img_par {
         height: 200px;
         position: relative;
         border-bottom: 1px solid #f1f1f1;
         overflow: hidden;
         img {
            width: 100%;
            height: auto;
            object-fit: cover;
         }
      }
      .bottom {
         display: flex;
         flex-direction: column;
         gap: 5px;
         padding: 20px 25px;
         .title {
            font-size: ${(props) => props.theme.fs5};
            color: ${(props) => props.theme.textColor};
            padding-bottom: 5px;
         }
      }
   }
`;

export const StyledStatus = styled.div`
   display: flex;
   align-items: center;
   gap: 8px;
   .fieldtext {
      color: ${(props) => props.theme.lightTextColor};
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: ${(props) => props.theme.fontSemiBold};
      .loading {
         animation: ${rotate} 1.2s linear infinite;
      }
      svg {
         font-size: 13px;
      }
   }
   .status {
      display: flex;
      align-items: center;
      gap: 8px;
      .ant-tag {
         display: flex;
         align-items: center;
         gap: 5px;
         margin-inline-end: 0px;
         line-height: 20px;
         font-weight: ${(props) => props.theme.fontSemiBold};
         text-transform: lowercase;
         span {
            ::first-letter {
               text-transform: uppercase;
            }
         }
      }
   }
`;
