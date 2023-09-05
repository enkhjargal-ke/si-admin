import React, { useState } from 'react';
// import { getRequest } from 'miscs/request';
// import { queryClient } from "index"
import request from 'miscs/request';
import { QueueAnimate } from 'miscs/Animated';
import Skeleton from 'antd/es/skeleton';
import Header from 'components/layouts/Header';
import { useQuery } from '@tanstack/react-query';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { VscAdd } from 'react-icons/vsc';
import Modal from 'components/library/Modal';
import WebHandle from 'pages/general/LandingPage/Handle';
import { FiMoreHorizontal } from 'react-icons/fi';

let arr = [];
for (let i = 0; i < 3; i++) {
   arr.push(i);
}

const LandingPage = () => {
   const { isLoading, data = [] } = useQuery({ queryKey: ['web'], queryFn: () => request({ url: 'web' }) });
   const [modalOpen, setModalOpen] = useState(false);

   return (
      <Container>
         <Header onClick={() => setModalOpen(true)} title="Сайтууд" />
         <QueueAnimate className="store_list_parent" type="fadeInUp">
            <StoreCard setModalOpen={setModalOpen} add />
            {isLoading
               ? arr?.map((el, ind) => (
                    <ImageCard disable_anim key={ind}>
                       <Skeleton.Node active>
                          {' '}
                          <img className="store_logo" src="/img/siro.svg" alt={`logo${el}`} />
                       </Skeleton.Node>
                    </ImageCard>
                 ))
               : Array.isArray(data) && data?.map((El, ind) => <StoreCard data={El} key={ind} />)}
         </QueueAnimate>
         <Modal title="Шинэ сайт үүсгэх" onCancel={() => setModalOpen(false)} open={modalOpen} footer={null}>
            <WebHandle modalOpen={modalOpen} setModalOpen={setModalOpen} />
         </Modal>
      </Container>
   );
};

export default LandingPage;

const ImageCard = styled.div`
   .ant-skeleton {
      .ant-skeleton-image {
         width: 270px;
         height: 270px;
         border-radius: ${(props) => props.theme.borderRadius};
         store_logo {
            width: 100%;
         }
      }
   }
`;

const Container = styled.div`
   padding-bottom: 60px;
   .store_list_parent {
      display: flex;
      flex-wrap: wrap;
      gap: 30px;
   }
`;

const StoreCard = ({ data, add, setModalOpen, loading, animprop }) => {
   // const { data: Users = [] } = useQuery({
   //    queryKey: ['user', data?.id],
   //    enabled: !add,
   //    queryFn: () => request({ mainUrl: window.urls.auth, url: `user`, headerBody: { webid: data.id } }),
   // });

   const navigate = useNavigate();

   const asLinkTag = (id) => {
      navigate(`webspaces/${id}`);
   };

   return (
      <StoreCardStyle className={`store_item `} {...animprop}>
         {/* <h2 onClick={DeleteAction} className=''>delete</h2> */}

         {add ? (
            <div onClick={() => setModalOpen(true)} className="add_card">
               {loading ? (
                  ``
               ) : (
                  <>
                     <VscAdd />
                     <span className="text">Шинээр үүсгэх</span>
                  </>
               )}
            </div>
         ) : (
            <div onClick={() => asLinkTag(data?.id)} className="card_parent">
               <div>
                  <div className="title">{data?.name}</div>
                  <div className="domain">{data?.domain}</div>
               </div>

               <div className="img_par">
                  <img className="store_logo" src="/img/siro.svg" alt="logo" />
               </div>
               <div className="bottom">
                  <p>Үүсгэсэн: {data.createdAt?.slice(0, 10)}</p>
                  <div className="wrap">
                     {/* <QueueAnimate className="users" type="zoomIn">
                        {Array.isArray(Users) &&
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
                     </QueueAnimate> */}
                     <div className="more">
                        <FiMoreHorizontal />
                     </div>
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
      width: 28px;
      height: 28px;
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
      font-weight: 600;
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
         height: 80px;
         z-index: 1000;
         transform: translate(-50%, -110%) scale(1);
         opacity: 1;
      }
   }
`;

export const StoreCardStyle = styled.div`
   cursor: pointer;
   position: relative;
   width: calc((100% - 90px) / 4);
   height: 270px;
   // overflow: hidden;
   opacity: 1;
   user-select: none;
   transition: 0.3s ease;
   &:hover {
      transform: scale(1.03);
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
   .add_card {
      border-radius: ${(props) => props.theme.borderRadius};
      border: 1px solid ${(props) => props.theme.mainColor};
      background-color: ${(props) => props.theme.boxBackground};
      width: 100%;
      height: 100%;
      display: flex;
      gap: 8px;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: ${(props) => props.theme.textColor};
      svg {
         font-size: 24px;
         color: ${(props) => props.theme.mainColor};
      }
      .text {
         font-size: 14px;
         color: ${(props) => props.theme.mainColor};
      }
   }
`;
