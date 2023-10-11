import React from 'react';
import ButtonComponent from 'components/library/Button';
import { QueueAnimate } from 'miscs/Animated';
import styled from 'styled-components';

const templates = [
   { title: 'Танилцуулга', url: 'https://wp.ditsolution.net/techno-preview/assets/images/demo/startup1.jpg' },
   { title: 'Блог', url: 'https://wp.ditsolution.net/techno-preview/assets/images/demo/it2.jpg' },
   { title: 'Онлайн дэлгүүр', url: 'https://wp.ditsolution.net/techno-preview/assets/images/demo/new02.jpg' },
];
// { webdata, setModalOpen, mutate }
const ChooseTemplate = () => {
   //error garch baina
   // console.log(webdata, "---------->")
   const submitAction = () => {
      // mutate(
      //    {
      //       method: 'put',
      //       body: {
      //          ...webdata,
      //          renderData: {
      //             ...webdata.renderData,
      //             initials: {
      //                chooseTemplate: true,
      //             },
      //          },
      //       },
      //    },
      //    {
      //       onSuccess: () => {
      //          setModalOpen({ open: false, type: 'add' });
      //       },
      //    }
      // );
   };

   return (
      <StyledTemplate>
         <QueueAnimate className="templates" type="fadeInRight">
            {templates.map((item, i) => {
               return (
                  <div key={i} className="items">
                     <div className="img_par">
                        <img src={item.url} alt="zurag" />
                        <div className="btns">
                           <ButtonComponent onClick={submitAction} style={{ minWidth: `130px` }}>
                              Сонгох
                           </ButtonComponent>
                        </div>
                        <div className="ghost" />
                     </div>
                     <div className="title">{item.title}</div>
                  </div>
               );
            })}
         </QueueAnimate>
      </StyledTemplate>
   );
};

export default ChooseTemplate;

const StyledTemplate = styled.div`
   padding: 0px 10px;
   padding-bottom: 45px;
   .templates {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 25px;
      .items {
         .img_par {
            position: relative;
            overflow: hidden;
            border-radius: 8px;
            box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
            transition: all 0.4s ease;
            img {
               width: 100%;
               heigh: auto;
               max-height: 230px;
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
               transition: all 0.35s ease;
            }
            &:hover {
               .ghost {
                  background-color: ${props=>props.theme.maskBackground};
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
            font-weight: 500;
            font-size: ${(props) => props.theme.fs4};
            margin-top: 18px;
         }
      }
   }
`;
