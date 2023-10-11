import React, { useState } from 'react';
import request from 'miscs/request';
import { FaRegCircleCheck } from 'react-icons/fa6';
import { MdOutlineDangerous, MdWorkspacePremium } from 'react-icons/md';
import { BiWorld } from 'react-icons/bi';
import { QueueAnimate } from 'miscs/Animated';
import Skeleton from 'components/custom/Skeleton';
import { rotate } from 'miscs/Loading';
import Header from 'components/layouts/Header';
import { useQuery } from '@tanstack/react-query';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import Modal from 'components/library/Modal';
import { Tag } from 'antd';
import WebCreateAction from 'pages/general/landing/Action';
import AddCard from 'components/AddCard';

let arr = [];
for (let i = 0; i < 6; i++) {
   arr.push(i);
}

const LandingPage = ({ onlyList, setSearch }) => {
   const { isLoading, data = [] } = useQuery({ queryKey: ['web'], queryFn: () => request({ url: 'web' }) });
   const [select, setSelect] = useState({ open: false, type: 'add', data: undefined });

   if (onlyList) {
      return isLoading
         ? arr?.map((ind) => <Skeleton key={ind} width="270px" height="270px" />)
         : Array.isArray(data) && data?.map((El, ind) => <StoreCard data={El} key={ind} setSearch={setSearch} />);
   }

   return (
      <Container>
         <Header onClick={() => setSelect({ open: true, type: 'add' })} title="Сайтууд" />
         <QueueAnimate className="store_list_parent" type="fadeInUp">
            <StoreCard setModalOpen={setSelect} add />
            {isLoading
               ? arr?.map((ind) => <Skeleton key={ind} width="270px" height="270px" />)
               : Array.isArray(data) && data?.map((El, ind) => <StoreCard data={El} key={ind} setModalOpen={setSelect} />)}
         </QueueAnimate>
         <Modal
            maskClosable={false}
            width={800}
            title=""
            onCancel={() => setSelect({ open: false, type: 'add' })}
            open={select.open}
            footer={null}
         >
            <WebCreateAction setModalOpen={setSelect} select={select} />
         </Modal>
      </Container>
   );
};

export default LandingPage;

const Container = styled.div`
   padding-bottom: 60px;
   .store_list_parent {
      // display: flex;
      // flex-wrap: wrap;
      display:grid;
      grid-template-columns:repeat(4, 1fr);
      grid-gap: 25px;
   }
`;

const StoreCard = ({ data, add, setModalOpen, loading, animprop, setSearch }) => {
   const navigate = useNavigate();

   // const { data: Users = [], isLoading } = useQuery({
   //    queryKey: ['user', data?.id],
   //    enabled: !add,
   //    queryFn: () => request({ mainUrl: window.urls.auth, url: `user`, headerBody: { webid: data.id } }),
   // });

   const asLinkTag = (id) => {
      if (setSearch) return setSearch({ webid: id });

      if (data.renderData?.initials) {
         if (!data.renderData?.initials?.chooseTemplate) {
            setModalOpen({ open: true, type: 'edit', data: data });
         } else {
            navigate(`webspaces/${id}`);
         }
      } else {
         navigate(`webspaces/${id}`);
      }
   };

   function checkStatus() {
      if (data?.plan?.id) {
         return (
            <>
               <div className="fieldtext">
                  <MdWorkspacePremium /> {data?.plan?.name} :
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
         {add ? (
            <AddCard action={() => setModalOpen({ open: true, type: 'add' })} loading={loading} />
         ) : (
            <div onClick={() => asLinkTag(data?.id)} className="card_parent">
               <div>
                  <div className="title">{data?.name}</div>
               </div>

               <div className="img_par">
                  <img className="store_logo" src={data.renderData?.mainconfig?.thumbnail ?? '/img/siro.svg'} alt="logo" />
               </div>
               <div className="bottom">
                  {/* <p>Үүсгэсэн: {data.createdAt?.slice(0, 10)}</p> */}
                  <div className="statusline">{checkStatus()}</div>

                  <div className="statusline">
                     <div className="fieldtext">
                        <BiWorld /> {data?.domain} :
                     </div>

                     <div className="status">
                        <Tag
                           icon={data.deploymentStatus === 'SUCCESS' ? <FaRegCircleCheck /> : false}
                           color={data.deploymentStatus === 'SUCCESS' ? `green` : `geekblue`}
                        >
                           {data.deploymentStatus}
                        </Tag>
                     </div>
                  </div>

                  {/* <div className="wrap">
                     <QueueAnimate className="users" type="zoomIn">
                        {isLoading ? (
                           <>
                              <Skeleton width="27px" height="27px" />
                              <Skeleton width="27px" height="27px" />
                           </>
                        ) : (
                           Users?.slice(0, 5)?.map((el, ind) => {
                              return (
                                 <NameLetterStyle key={ind} Ids={ind}>
                                    <div className="letter">{el.firstName?.slice(0, 1)}</div>
                                    <div className="more_detail">
                                       <div className="one_line">{el.firstName}</div>
                                    </div>
                                 </NameLetterStyle>
                              );
                           })
                        )}
                     </QueueAnimate>
                     {data.deploymentStatus !== 'SUCCESS' && (
                        <div className="more one_line">
                           <FiMoreHorizontal />
                           {data.deploymentStatus}
                        </div>
                     )}
                  </div> */}
               </div>
            </div>
         )}
      </StoreCardStyle>
   );
};

// const NameLetterStyle = styled.div`
//    display: flex;
//    align-items: center;
//    justify-content: center;
//    posititon: relative;
//    .letter {
//       text-transform: uppercase;
//       background-color: ${(props) => props.theme.lightMainColor};
//       width: 27px;
//       height: 27px;
//       font-size: ${(props) => props.theme.fs};
//       display: flex;
//       align-items: center;
//       justify-content: center;
//       border-radius: ${(props) => props.theme.halfBorderRadius};
//       color: ${(props) => props.theme.textColor};
//       font-weight: 700;
//    }
//    .more_detail {
//       border-radius: ${(props) => props.theme.halfBorderRadius};
//       transition: all 0.2s ease;
//       width: 60px;
//       box-shadow: 0px 0px 20px -13px black;
//       height: 60px;
//       position: absolute;
//       background-color: ${(props) => props.theme.boxBackground};
//       top: 0%;
//       left: 50%;
//       transform: translate(-50%, -100%) scale(0);
//       z-index: 1000;
//       opacity: 1;
//       display: flex;
//       align-items: center;
//       justify-content: center;
//       font-weight: 500;
//       font-size: 14px;
//    }
//    .letter {
//       &:hover {
//          background-color: ${(props) => props.theme.mainColor};
//          color: #fff;
//       }
//       &:hover ~ .more_detail {
//          padding: 10px 15px;
//          width: 120px;
//          height: 60px;
//          z-index: 1000;
//          transform: translate(-50%, -110%) scale(1);
//          opacity: 1;
//       }
//    }
// `;

const StoreCardStyle = styled.div`
   cursor: pointer;
   position: relative;
   // width: calc((100% - 90px) / 4);
   aspect-ratio: 16 / 13.85;
   width:100%;
   // height: 270px;
   // height: 30.474040632054177dvh;
   opacity: 1;
   user-select: none;
   transition: all 0.3s ease;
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
      padding: 28px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      .title {
         font-size: ${(props) => props.theme.fs4};
         font-weight: 600;
         color: ${(props) => props.theme.textColor};
         padding-bottom: 5px;
      }
      .img_par {
         width: 140px;
         aspect-ratio: 16 / 6.8;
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
         gap: 15px;
         // p {
         //    font-size: ${(props) => props.theme.fs};
         //    font-weight: 500;
         //    color: ${(props) => props.theme.lightTextColor};
         // }
         .statusline {
            display: flex;
            align-items: center;
            // justify-content:space-between;
            gap: 8px;

            .fieldtext {
               color: ${(props) => props.theme.lightTextColor};
               display: flex;
               align-items: center;
               gap: 5px;
               font-weight: 500;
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
                  font-weight: 500;
                  // font-size: ${(props) => props.theme.fs};
                  .loading {
                     animation: ${rotate} 1.2s linear infinite;
                  }
               }
            }
         }
      }
   }
`;
