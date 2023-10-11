import React, { useState } from 'react';
import request from 'miscs/request';
import { FaRegCircleCheck } from 'react-icons/fa6';
import { RxExternalLink } from 'react-icons/rx';
import { MdOutlineDangerous, MdWorkspacePremium, MdAdminPanelSettings } from 'react-icons/md';
import { QueueAnimate } from 'miscs/Animated';
import Skeleton from 'components/custom/Skeleton';
import { rotate } from 'miscs/Loading';
import ButtonComponent from 'components/library/Button';
import Header from 'components/layouts/Header';
import { useQuery } from '@tanstack/react-query';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import Modal from 'components/library/Modal';
import { Tag } from 'antd';
import { BiWorld } from 'react-icons/bi';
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
      display:grid;
      grid-template-columns:repeat(4, 1fr);
      grid-gap: 25px;
   }
`;

const StoreCard = ({ data, add, setModalOpen, loading, animprop, setSearch }) => {
   const navigate = useNavigate();

   const asLinkTag = (id, type) => {
      function link() {
         if(type === "admin" || !data?.plan?.id) return navigate(`webspaces/${id}`);

         window.open(`${window.urls.builder}/${data.id}?slug=/&type=page`, '_blank')
      }

      if(!data.renderData?.initials) return link()

      if (!data.renderData.initials.chooseTemplate) {
         setModalOpen({ open: true, type: 'edit', data: data });
      } else {
         link()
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
            // <div onClick={() => asLinkTag(data?.id)} className="card_parent">
            <div onClick={() => setSearch?.({ webid: data?.id })} className={`card_parent ${setSearch?``:`cp_active_hover`}`}>
               <div>
                  <div className="title">{data?.name}</div>
               </div>

               <div className="img_par">
                  <img className="store_logo" src={data.renderData?.mainconfig?.thumbnail ?? '/img/siro.svg'} alt="logo" />
               </div>
               <div className="bottom">
                  {/* <p>Үүсгэсэн: {data.createdAt?.slice(0, 10)}</p> */}
                  <StyledStatus >{checkStatus()}</StyledStatus>

                  <StyledStatus >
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
                  </StyledStatus>
               </div>

               {!setSearch && <div className='hover_sector'>
                  <QueueAnimate className='btns'>
                     <ButtonComponent onClick={() => asLinkTag(data?.id, 'builder')}><RxExternalLink />Web Builder</ButtonComponent>
                     <ButtonComponent onClick={() => asLinkTag(data?.id, 'admin')}><MdAdminPanelSettings /> Admin</ButtonComponent>
                  </QueueAnimate>
               </div>}
            </div>
         )}
      </StoreCardStyle>
   );
};

const StoreCardStyle = styled.div`
   // cursor: pointer;
   position: relative;
   // width: calc((100% - 90px) / 4);
   aspect-ratio: 16 / 13.85;
   width:100%;
   opacity: 1;
   user-select: none;
   transition: all 0.3s ease;
   &:hover {
      transform: scale(1.01);
      box-shadow: 0px 0px 20px -13px black;
   }
   .cp_active_hover{
      position:relative;
      overflow:hidden;
      .hover_sector{
         position:absolute;
         top:0;
         left:0;
         width:100%;
         height:100%;
         background-color:transparent;
         z-index: 1;
         transition: all 0.2s ease;
         display:flex;
         align-items:center;
         justify-content:center;
         .btns{
            display:flex;
            align-items:center;
            gap:15px;
            button{
               font-weight:500;
               display:flex;
               align-items:center;
               gap:8px;
               transform:translate(0%, 60%);
               scale:0.9;
               opacity:0;
               transition: all 0.3 ease;
               svg{
                  font-size:16px;
               }
            }
         }
      }
      &:hover{
         .hover_sector{
            background-color:${props=>props.theme.maskBackground}; 
            .btns{
               button{
                  transform:translate(0%, 0%);
                  scale:1;
                  opacity:1;
               }
            }
         }
      }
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
         text-transform:lowercase;
         span{
            ::first-letter {
               text-transform: uppercase;
            }
         }
         .loading {
            animation: ${rotate} 1.2s linear infinite;
         }
      }
   }
`