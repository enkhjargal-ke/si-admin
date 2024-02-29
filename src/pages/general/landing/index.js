import React, { useEffect, useState } from 'react';
// import { FaRegCircleCheck } from 'react-icons/fa6';
import { RxExternalLink } from 'react-icons/rx';
import { MdAdminPanelSettings } from 'react-icons/md'; // MdOutlineDangerous, MdWorkspacePremium, 
import { Skeleton, QueueAnimate, TextInput, Button, Dialog } from 'components/custom'; // TagActive
import { rotate } from 'components/custom/Loading';
import { getWebList } from 'pages/general/components/useQueryFn';
import { StickyHeader } from 'components/layouts/Header';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import useCustomSearchParams from 'utils/hooks/CustomSearchParams';
// import { BiWorld } from 'react-icons/bi';
import WebCreateAction from 'pages/general/landing/Action';
import { IoSearchOutline } from 'react-icons/io5';
// import TestDrag from "components/TestDrag"

const Status = Object.freeze({
   ACTIVE: 'ACTIVE',
   INACTIVE: 'INACTIVE',
});

const LandingPage = ({ onlyList, setSearch }) => {
   const [param, setParams] = useCustomSearchParams();
   const [searchWeb, setSearchWeb] = useState('');
   const { isLoading, isSuccess, data = [] } = getWebList();
   const [select, setSelect] = useState({ open: false, type: 'add', data: undefined });

   useEffect(() => {
      if (isSuccess) {
         if (data.length === 0 || param.create) {
            setSelect({ open: true, type: 'add', data: undefined });
            setParams({});
         }
      }
   }, [isSuccess]);

   if (onlyList) {
      // return <div>Please update</div>
      return isLoading ? (
         <Skeleton range={6} width="100%" height="270px" />
      ) : (
         Array.isArray(data) && data?.map((El, ind) => <StoreCard data={El} key={ind} setSearch={setSearch} />)
      );
   }

   return (
      <Container>
         {/* <TestDrag /> */}
         <StickyHeader
            btntext="Шинээр сайт үүсгэх"
            className="container"
            onClick={() => setSelect({ open: true, type: 'add' })}
            title="Сайтууд"
         />

         <div className="container webs_parent">
            <div className="header">
               <div className="title">
                  Сайтуудын жагсаалт <div className="count">/ {data?.length}</div>
               </div>
               <TextInput
                  addonBefore={<IoSearchOutline />}
                  className="custom_inp"
                  radiusfull
                  onlyInp
                  value={searchWeb}
                  onChange={(_, value) => setSearchWeb(value)}
                  placeholder="Хайх..."
               />
            </div>

            <QueueAnimate className="store_list_parent" type="fadeInUp">
               {isLoading ? (
                  <Skeleton range={6} width="100%" height="320px" />
               ) : Array.isArray(data) && searchWeb ? (
                  data
                     ?.filter((item) => item.name?.toLowerCase()?.includes(searchWeb.toLowerCase()))
                     ?.map((El, ind) => <StoreCard data={El} key={ind} setModalOpen={setSelect} />)
               ) : (
                  data?.map((El, ind) => <StoreCard data={El} key={ind} setModalOpen={setSelect} />)
               )}
            </QueueAnimate>
         </div>

         <Dialog maskClosable={false} width={800} onCancel={() => setSelect({ open: false, type: 'add' })} open={select.open}>
            <WebCreateAction setModalOpen={setSelect} select={select} />
         </Dialog>
      </Container>
   );
};

export default LandingPage;

const Container = styled.div`
   padding-bottom: 80px;
   display: flex;
   flex-direction: column;
   align-items: center;
   .custom_inp {
      width: 300px;
   }
   .webs_parent {
      background-color: ${(props) => (props.theme?.isDark ? props.theme.bodyBackground : props.theme.boxBackground)};
      border-radius: ${(props) => props.theme.halfBorderRadius};
      width: 100%;
      .header {
         display: flex;
         align-items: center;
         justify-content: space-between;
         padding: 15px 20px;
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         .title {
            font-size: ${(props) => props.theme.fs2};
            font-weight: ${(props) => props.theme.fontSemiBold};
            display: flex;
            align-items: end;
            gap: 10px;
            .count {
               color: ${(props) => props.theme.lightTextColor};
               font-weight: ${(props) => props.theme.fontBold};
               font-size: ${(props) => props.theme.fs3};
               opacity: 0.7;
            }
         }
      }
      .store_list_parent {
         padding:25px 20px;
         display: grid;
         grid-template-columns: repeat(4, 1fr);
         grid-gap: 30px;
      }
   }
`;

const StoreCard = ({ data, setModalOpen, animprop, setSearch }) => {
   const navigate = useNavigate();

   const asLinkTag = (id, type) => {
      function link() {
         if (type === 'admin' || !data?.plan?.id) return navigate(`webspaces/${id}/mainsetting`);
         if (type === 'builder' || !data?.plan?.id) return window.open(`${window.urls.builder}/${data.id}?slug=/&type=page`, '_blank');

         window.open(`https://${id}`, '_blank');
      }

      if (Status.INACTIVE === data.status) {
         setModalOpen({ open: true, type: 'edit', data: data });
         return;
      }

      link();
   };

   // function checkStatus() {
   //    if (data?.plan?.id) {
   //       return (
   //          <>
   //             <div className="fieldtext">
   //                <MdWorkspacePremium /> {data?.plan?.name}:
   //             </div>
   //             <div className="status">
   //                <TagActive icon={<FaRegCircleCheck />} isActive>
   //                   Идэвхтэй
   //                </TagActive>
   //                {/* <Tag icon={<FaRegCircleCheck />} color="green">
   //                   Идэвхтэй
   //                </Tag> */}
   //             </div>
   //          </>
   //       );
   //    }

   //    return (
   //       <div className="status">
   //          <TagActive icon={<MdOutlineDangerous />}>Хугацаа дууссан</TagActive>
   //       </div>
   //    );
   // }

   return (
      <StoreCardStyle {...animprop}>
         <div onClick={() => setSearch?.({ webid: data?.id })} className={`card_parent ${setSearch ? `` : `cp_active_hover`}`}>
            <div className={`img_par`}>
               {/* <img className="store_logo" src={data.renderData?.mainconfig?.thumbnail ?? '/img/siro.svg'} alt="logo" /> */}
               <img
                  className="store_logo"
                  src={
                     data.renderData?.mainconfig?.thumbnail && data.renderData?.mainconfig?.thumbnail !== ""
                        ? data.renderData?.mainconfig?.thumbnail
                        : process.env.PUBLIC_URL + `/img/landing_placeholder.jpeg`
                  }
                  alt="log"
               />
               <div className='withdark' />
               {!setSearch && (
                  <div className="hover_sector">
                     <QueueAnimate className="btns">
                        <Button onClick={() => asLinkTag(data?.id, 'builder')}>
                           <RxExternalLink />
                           Web Builder
                        </Button>
                        <Button onClick={() => asLinkTag(data?.id, 'admin')}>
                           <MdAdminPanelSettings /> Admin
                        </Button>
                     </QueueAnimate>
                     {/* buruu ajillaj baigaa bolohoor tur commit hiisen */}
                     {/* {data.status !== Status.INACTIVE && (
                        <QueueAnimate className="btns">
                           <Button sizes="sm" onClick={() => asLinkTag(data.domain, 'domain')}>
                              <BiWorld />
                              {data.domain?.length > 30 ? data.domain?.slice(-14)?.replace('.siro', '...siro') : data.domain}
                           </Button>
                        </QueueAnimate>
                     )} */}
                  </div>
               )}
            </div>

            <div className="bottom">
               <div className="title one_line">{data?.name}</div>
               <a  href={`https://${data?.domain?.replace(`.siro.mn`, '')}.siro.mn`} rel="noreferrer" target="_blank" className="domain one_line">https://{data?.domain?.replace(`.siro.mn`, '')}.siro.mn</a>
               {/* <StyledStatus>{checkStatus()}</StyledStatus> */}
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
   // box-shadow: 0px 0px 20px -10px ${(props) => props.theme.lightTextColor};
   box-shadow: 0 2px 4px 0 rgba(22, 45, 61, 0.12), 0 2px 4px 0 rgba(22, 45, 61, 0.12), 0 0 6px 0 rgba(22, 45, 61, 0.12);
   &:hover {
      box-shadow: 0px 0px 20px -7px ${(props) => props.theme.lightTextColor};
      translate: 0px -8px;
   }
   .cp_active_hover {
      transition: transform 0.3s ease;
      position: relative;
      .withdark{
         position: absolute;
         top: 0;
         left: 0;
         width: 100%;
         height: 100%;
         background-color:rgba(0,0,0,.4);
         display:${props=>props.theme.isDark?`block`:`none`};
      }
     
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
         gap: 12px;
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
               opacity: 0 !important;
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
                  opacity: 1 !important;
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
         height: 130px;
         position: relative;
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         overflow: hidden;
         img {
            width: 100%;
            height: 100%;
            object-fit: cover;
         }
      }
      .bottom {
         display: flex;
         flex-direction: column;
         gap: 5px;
         padding: 14px 18px;
         .domain{
            color: ${(props) => props.theme.lightTextColor};
            text-decoration: none;
            &:hover{
               text-decoration: underline;
               color: ${(props) => props.theme.textColor};
            }
         }
         .title {
            font-size: ${(props) => props.theme.fs4};
            font-weight: ${(props) => props.theme.fontSemiBold};
            color: ${(props) => props.theme.textColor};
            padding-bottom: 2px;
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
