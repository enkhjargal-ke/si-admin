import React, { useState } from 'react';
import request from 'miscs/request';
import { FaRegCircleCheck } from "react-icons/fa6"
import { AiOutlineReload } from "react-icons/ai"
import { PiWarningCircleBold } from "react-icons/pi"
import { MdOutlineDangerous } from "react-icons/md"
import { QueueAnimate } from 'miscs/Animated';
import { planStatus } from '../components/enums';
import Skeleton from 'components/custom/Skeleton';
import { rotate } from 'miscs/Loading';
import Header from 'components/layouts/Header';
import { useQuery } from '@tanstack/react-query';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import Modal from 'components/library/Modal';
import { Tag } from 'antd';
import WebHandle from 'pages/general/landing/Handle';
import AddCard from 'components/AddCard';

let arr = [];
for (let i = 0; i < 6; i++) {
   arr.push(i);
}

const LandingPage = ({ onlyList, setSearch }) => {
   const { isLoading, data = [] } = useQuery({ queryKey: ['web'], queryFn: () => request({ url: 'web' }) });
   const [modalOpen, setModalOpen] = useState(false);

   if(onlyList){
      return(
         isLoading
            ? arr?.map((ind) => <Skeleton key={ind} width="270px" height="270px" />)
            : Array.isArray(data) && data?.map((El, ind) => <StoreCard data={El} key={ind} setSearch={setSearch} />)
      )
   }

   return (
      <Container>
         <Header onClick={() => setModalOpen(true)} title="Сайтууд" />
         <QueueAnimate className="store_list_parent" type="fadeInUp">
            <StoreCard setModalOpen={setModalOpen} add />
            {isLoading
               ? arr?.map((ind) => <Skeleton key={ind} width="270px" height="270px" />)
               : Array.isArray(data) && data?.map((El, ind) => <StoreCard data={El} key={ind} />)}
         </QueueAnimate>
         <Modal title="Шинэ сайт үүсгэх" onCancel={() => setModalOpen(false)} open={modalOpen} footer={null}>
            <WebHandle modalOpen={modalOpen} setModalOpen={setModalOpen} />
         </Modal>
      </Container>
   );
};

export default LandingPage;

const Container = styled.div`
   padding-bottom: 60px;
   .store_list_parent {
      display: flex;
      flex-wrap: wrap;
      gap: 30px;
   }
`;

const StoreCard = ({ data, add, setModalOpen, loading, animprop, setSearch }) => {
   const { data: Users = [], isLoading } = useQuery({
      queryKey: ['user', data?.id],
      enabled: !add,
      queryFn: () => request({ mainUrl: window.urls.auth, url: `user`, headerBody: { webid: data.id } }),
   });

   const { data: checkPlan, isLoading:statusLoad } = useQuery({
      queryKey: ['check_plan', data?.id],
      enabled: !add,
      queryFn: () => request({ mainUrl: window.urls.plan, url: `subscription/last-subscription/${data.id}` }),
   });

   const navigate = useNavigate();

   const asLinkTag = (id) => {
      // zowhon plan baigaa ued tsaashaa yvna baihgui bol shalga
      if(checkPlan.lastSub?.status !== planStatus.ACTIVE && checkPlan?.pendingSub){
         navigate(`/plan?webid=${id}&detail=${checkPlan?.pendingSub.planId}&subid=${checkPlan?.pendingSub?.id}`);
         return
      }
      
      if(setSearch) return setSearch({ webid: id })
      
      navigate(`webspaces/${id}`);
   };


   function checkStatus(){
      if(statusLoad) return <Skeleton width="100px" height="27px" />
      if(checkPlan.lastSub?.status === planStatus.ACTIVE){
         return <Tag icon={<FaRegCircleCheck />} color="success">Идэвхтэй</Tag>
      }
      if(checkPlan?.pendingSub){
         return <Tag icon={<AiOutlineReload className='loading' />} color="processing">Хүлээгдэж байна...</Tag> 
      }
      if(checkPlan.lastSub?.status === planStatus.INACTIVE){
         return <Tag icon={<PiWarningCircleBold />} color="warning">Хугацаа дууссан</Tag>
      }

      return <Tag icon={<MdOutlineDangerous />} color="error">Идэвхгүй</Tag>
      
   }

   return (
      <StoreCardStyle className={`store_item`} {...animprop}>

         {add 
         ?  <AddCard action={() => setModalOpen(true)} loading={loading} />
         : (
            <div onClick={() => asLinkTag(data?.id)} className="card_parent">
               <div>
                  <div className="title">{data?.name}</div>
                  <div className="domain">{data?.domain}</div>
               </div>

               <div className="img_par">
                  <img className="store_logo" src="/img/siro.svg" alt="logo" />
               </div>
               <div className="bottom">
                  {/* <p>Үүсгэсэн: {data.createdAt?.slice(0, 10)}</p> */}
                  <div className='status'>
                     {checkStatus()}
                  </div>

                  <div className="wrap">
                     <QueueAnimate className="users" type="zoomIn">
                        {isLoading? 
                        <>
                           <Skeleton width="27px" height="27px" />
                           <Skeleton width="27px" height="27px" />
                        </>
                        :
                           Users?.slice(0, 5)?.map((el, ind) => {
                              return (
                                 <NameLetterStyle key={ind} Ids={ind}>
                                    <div className="letter">{el.firstName?.slice(0, 1)}</div>
                                    <div className="more_detail">
                                       <div className="one_line">{el.firstName}</div>
                                    </div>
                                 </NameLetterStyle>
                              );
                           })}
                     </QueueAnimate>
                     {/* <div className="more">
                        <FiMoreHorizontal />
                     </div> */}
                  </div>
               </div>
            </div>
         )}
      </StoreCardStyle>
   );
};

const NameLetterStyle = styled.div`
   display: flex;
   align-items: center;
   justify-content: center;
   posititon: relative;
   .letter {
      text-transform: uppercase;
      background-color: ${(props) => props.theme.lightMainColor};
      width: 27px;
      height: 27px;
      font-size: ${(props) => props.theme.fs};
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: ${(props) => props.theme.halfBorderRadius};
      color: ${(props) => props.theme.textColor};
      font-weight: 700;
   }
   .more_detail {
      border-radius: ${(props) => props.theme.halfBorderRadius};
      transition: all 0.2s ease;
      width: 60px;
      box-shadow: 0px 0px 20px -13px black;
      height: 60px;
      position: absolute;
      background-color: ${(props) => props.theme.boxBackground};
      top: 0%;
      left: 50%;
      transform: translate(-50%, -100%) scale(0);
      z-index: 1000;
      opacity: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 500;
      font-size: 14px;
   }
   .letter {
      &:hover {
         background-color: ${(props) => props.theme.mainColor};
         color: #fff;
      }
      &:hover ~ .more_detail {
         padding: 10px 15px;
         width: 120px;
         height: 60px;
         z-index: 1000;
         transform: translate(-50%, -110%) scale(1);
         opacity: 1;
      }
   }
`;

const StoreCardStyle = styled.div`
   cursor: pointer;
   position: relative;
   // width: calc((100% - 90px) / 4);
   aspect-ratio: 16 / 13.85;
   height: 270px;
   // height: 30.474040632054177dvh;
   opacity: 1;
   user-select: none;
   transition:all 0.3s ease;
   &:hover {
      transform: scale(1.01);
      box-shadow: 0px 0px 20px -13px black;
   }
   .card_parent {
      width: 100%;
      height: 100%;
      box-shadow: 0px 4px 12px 0px rgba(0, 0, 0, 0.03);
      border-radius: ${(props) => props.theme.borderRadius};
      background: ${(props) => props.theme.boxBackground};
      padding: 30px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      .title {
         font-size: ${(props) => props.theme.fs3};
         font-weight: 600;
         color: ${(props) => props.theme.textColor};
         padding-bottom: 5px;
      }
      .domain {
         color: ${(props) => props.theme.lightTextColor};
      }
      .img_par {
         height: 40px;
         img {
            height: 100%;
            width: auto;
         }
      }
      .bottom {
         display: flex;
         flex-direction: column;
         gap: 20px;
         p {
            font-size: ${(props) => props.theme.fs};
            font-weight: 500;
            color: ${(props) => props.theme.lightTextColor};
         }
         .status{
            display:flex;
            align-items:center;
            gap:10px;
            .ant-tag{
               display:flex;
               align-items:center;
               gap:5px;
               line-height: 24px;
               font-size: ${(props) => props.theme.fs};
               .loading{
                  animation: ${rotate} 1.2s linear infinite;
               }
            }
         }
         .wrap {
            display: flex;
            justify-content: space-between;
            align-items: center;
            .users {
               display: flex;
               gap: 10px;
            }
            .more {
               border-radius: ${(props) => props.theme.halfBorderRadius};
               border: 1px solid ${(props) => props.theme.mainColor};
               width: 28px;
               height: 28px;
               display: flex;
               align-items: center;
               justify-content: center;
               svg {
                  color: ${(props) => props.theme.mainColor};
                  width: 17px;
                  height: 17px;
               }
            }
         }
      }
   }
`;
