import React, { useEffect, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import request, { useReFetch } from 'utils/request';
import styled from 'styled-components';
import { Loading, QueueAnimate, Button } from 'components/custom';
import { BiWorld } from 'react-icons/bi';
import { RxExternalLink } from 'react-icons/rx';
import { MdAdminPanelSettings } from 'react-icons/md';
// import { Result }

const templates = [
   { title: 'Хоосон үүсгэх', type: 'BLANK' },
   { title: 'Танилцуулга', type: 'LANDING' },
   { title: 'Блог', type: 'BLOG' },
   { title: 'Онлайн дэлгүүр', type: 'STORE' },
];
// { webdata, setModalOpen, mutate }
const ChooseTemplate = ({ webdata, setSteps }) => {
   const navigate = useNavigate();
   const [finish, setFinish] = useState({ cond: false, type: 'LANDING', active: false });
   const { mutate, isLoading, data } = useMutation({
      mutationFn: (data) => request({ url: `web/applyTemplate`, method: 'post', body: data }),
      onSuccess: () => {
         useReFetch('web');
         setSteps(3);
         setFinish((prev) => ({ ...prev, cond: true }));
         // console.log(data, '------>data');
         // afterSuccess({ id: 'web', resdata: data, type: 'add' });
      },
   });

   useEffect(() => {
      if (finish.cond) {
         setTimeout(() => {
            setFinish((prev) => ({ ...prev, active: true }));
         }, 300);
      }
   }, [finish.cond]);

   const submitAction = (type) => {
      setFinish((prev) => ({ ...prev, cond: prev.cond }));
      mutate({ webId: webdata.id, templateType: type });
   };

   return (
      <StyledTemplate>
         <Loading load={isLoading} inside />
         {finish.cond ? (
            <ChooseButtons active={finish.active}>
               <div className="personal">
                  {/* <Result status="success" title="Веб хуудас амжилтай үүслээ!" /> */}
                  {/* {daraa shine iig uusge} */}
                  <h3>Веб хуудас амжилтай үүслээ</h3>
                  <div className="btns">
                     <Button sizes="lg" onClick={() => window.open(`${window.urls.builder}/${data.id}?slug=/&type=page`, '_blank')}>
                        <RxExternalLink />
                        Web Builder
                     </Button>
                     <Button sizes="lg" onClick={() => navigate(`webspaces/${data.id}/mainsetting`)}>
                        <MdAdminPanelSettings /> Admin
                     </Button>
                  </div>
               </div>
               <div className="personal">
                  <div className="btns template">
                     <img
                        onClick={() => window.open(`https://${data?.domain}`, '_blank')}
                        src={process.env.PUBLIC_URL + `/img/landing_placeholder.jpeg`}
                        alt="zurag"
                     />
                     <Button
                        sizes="lg"
                        onClick={() => window.open(`https://${data?.domain}.siro.com`, '_blank')}
                        style={{ width: '180px' }}
                     >
                        <BiWorld />
                        {/* {data?.domain?.slice(-10)?.replace('.siro', '...siro')} */}
                        {data?.domain}.siro.com
                     </Button>
                  </div>
               </div>
            </ChooseButtons>
         ) : (
            <QueueAnimate className="templates" type="fadeInRight">
               {templates.map((item, i) => {
                  return (
                     <div key={i} className="items">
                        <div className="img_par">
                           <img src={item.type === 'BLANK' ? process.env.PUBLIC_URL + `/img/landing_placeholder.jpeg` : `/temp/${item.type}.png`} alt="zurag" />
                           <div className="btns">
                              <Button loading={isLoading} onClick={() => submitAction(item.type)} style={{ minWidth: `130px` }}>
                                 Сонгох
                              </Button>
                           </div>
                           <div className="ghost" />
                        </div>
                        <div className="title">{item.title}</div>
                     </div>
                  );
               })}
            </QueueAnimate>
         )}
      </StyledTemplate>
   );
};

export default ChooseTemplate;

const ChooseButtons = styled.div`
   display: grid;
   grid-template-columns: repeat(2, 1fr);
   grid-gap: 15px;
   // opacity: 0;
   // scale: 0.8;
   // transform: translate(0%, 60%);
   // transition: all 0.3s ease;
   .personal {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 40px;
   }
   .ant-result {
      padding-top: 0;
      .ant-result-icon {
         transition: all 0.5s ease;
         opacity: 0;
         scale: 0.5;
         transform: translate(0%, 60%);
      }
   }
   .btns {
      display: flex;
      align-items: center;
      gap: 20px;
      button {
         width: 160px;
         font-weight: ${(props) => props.theme.fontSemiBold};
         display: flex;
         align-items: center;
         gap: 8px;
         transform: translate(0%, 60%);
         scale: 0.9;
         opacity: 0;
         transition: all 0.5s ease;
         svg {
            font-size: 16px;
         }
      }
   }
   .template {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
      img {
         cursor: pointer;
         box-shadow: 1px 1px 22px -10px black;
         width: 180px;
         height: auto;
         transform: translate(0%, 60%);
         scale: 0.9;
         opacity: 0;
         transition: all 0.5s ease;
      }
      &:hover {
         img {
            border: 1px solid ${(props) => props.theme.mainColor};
         }
      }
   }
   ${(props) =>
      props.active
         ? `background-color:${(props) => props.theme.maskBackground}; 
            // opacity: 1;
            // scale: 1;
            // transform: translate(0%, 0%);
            .template{
               img{
                  transform:translate(0%, 0%);
                  scale:1;
                  opacity:1;
               }
            }
            .btns{
               button{
                  transform:translate(0%, 0%);
                  scale:1;
                  opacity:1;
               }
            }
            .ant-result{
               padding-top:0;
               .ant-result-icon{
                  opacity:1;
                  scale:1;
                  transform: translate(0%, 0%);
               }
            }
            `
         : ``}
`;

const StyledTemplate = styled.div`
   position: relative;
   padding: 0px 10px;
   padding-bottom: 45px;
   .templates {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 25px;
      .items {
         .img_par {
            aspect-ratio: 9 / 12;
            position: relative;
            overflow: hidden;
            border-radius: 8px;
            box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
            transition: all 0.4s ease;
            display: flex;
            img {
               width: 100%;
               height: auto;
               object-fit: contain;
               transition: all 0.3s ease;
            }
            .ghost {
               position: absolute;
               left: 0;
               top: 0;
               width: 100%;
               height: 100%;
               z-index: 1;
               transition: all 0.3s ease;
            }
            .btns {
               position: absolute;
               z-index: 2;
               top: 60%;
               scale: 0.8;
               opacity: 0;
               left: 45%;
               transform: translate(-50%, 0%);
               transition: all 0.25s ease;
            }
            &:hover {
               .ghost {
                  backdrop-filter: blur(3px);
               }
               .btns {
                  transform: translate(-50%, -50%);
                  top: 50%;
                  left: 50%;
                  opacity: 1;
                  scale: 1;
               }
            }
         }
         .title {
            text-align: center;
            font-weight: ${(props) => props.theme.fontSemiBold};
            font-size: ${(props) => props.theme.fs3};
            margin-top: 18px;
         }
      }
   }
`;
