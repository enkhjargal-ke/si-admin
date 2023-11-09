import React, { useState } from 'react';
import Header from 'components/layouts/Header';
import EmptyState from 'components/EmptyState';
import { useNavigate } from 'react-router-dom';
import { Dialog } from 'components/custom';
import { TranslateSVG } from 'components/svgs/advanced';
import Action from './Action';
import { WrapperBox } from 'utils/elements/Styles';
import { MNG } from 'components/svgs/flags';
import styled from 'styled-components';
import { PiArrowRightBold } from 'react-icons/pi';
import { MdKeyboardArrowDown } from 'react-icons/md';
import { IoIosArrowForward } from 'react-icons/io';
import { Popover } from 'components/custom';
// import axios from 'axios';

export const localRoutes = {
   collection:{
      name:'Контент дата'
   },
   form:{
      name:'Форм удирдлага'
   },
   products:{
      name:'Бүтээгдэхүүн'
   },
   SEO:{
      name:'google - SEO'
   },
}

// https://rapidapi.com/gatzuma/api/deep-translate1/pricing
const Translate = ({ name }) => {
   const navigate = useNavigate()
   const [select, setSelect] = useState({ isOpen: false, data: null });

   // const fetchdata = async () => {
   //    const encodedParams = new URLSearchParams();
   //    encodedParams.set('q', 'hello world');
   //    // encodedParams.set('format', 'html');
   //    // encodedParams.set('format', 'text');
   //    encodedParams.set('target', 'es');
   //    encodedParams.set('source', 'en');

   //    const options = {
   //       method: 'POST',
   //       url: 'https://deep-translate1.p.rapidapi.com/language/translate/v2',
   //       headers: {
   //          'X-RapidAPI-Key': '07eaf9cee6mshce233c759cba485p1505cajsn82379565d005',
   //          'X-RapidAPI-Host': 'deep-translate1.p.rapidapi.com',
   //       },
   //       // data: encodedParams,
   //       data: {
   //          q: 'Hello World!',
   //          source: 'en',
   //          target: 'mn',
   //       },
   //    };

   //    const resdata = await axios.request(options);
   //    console.log(resdata);
   // };

   return (
      <Container>
         <Header title={name} onClick={() => setSelect((prev) => ({ ...prev, isOpen: true }))} btntext="Хэлний сонголт нэмэх" />
         {select.data?.name ? (
            <div className="list_parent">
               <div className='content_parent'>
                  <WrapperBox padding="0px">
                     <div className='lists'>
                        <div className='list_items header'>Орчуулах боломжтой контентууд</div>
                        {Object.keys(localRoutes).map((item,ind)=>{
                           return(
                              <div key={ind} onClick={()=>navigate(item)} className='list_items'>{localRoutes[item]?.name} <IoIosArrowForward /></div>
                           )
                        })}
                     </div>
                  </WrapperBox>
                  <WrapperBox padding="20px 25px">
                     <div className="action_parent">
                        <div className="select_lang">
                           <img src={`http://www.geognos.com/api/en/countries/flag/MN.png`} alt="" />
                           Монгол
                        </div>
                        <PiArrowRightBold className="arrow" />
                        <Popover triggerWidth content={<PopoverContent />}>
                           <div className="select_lang">
                              <img src={select.data?.flag} alt="" />
                              {select.data?.name}
                              <MdKeyboardArrowDown />
                           </div>
                        </Popover>
                     </div>
                  </WrapperBox>
               </div>
            </div>
         ) : (
            <div className="empty_comp">
               <EmptyState
                  className="empty"
                  icon={<TranslateSVG />}
                  action={() => setSelect({ isOpen: true })}
                  title="Сайт дээр хэлний сонголт нэмэх"
                  actionTitle={`Хэлний сонголт нэмэх`}
               />
               <WrapperBox padding="0px" className="wrap_box">
                  <div className="content">
                     <MNG />
                     <div className="title">
                        <span>Монгол</span>
                        <span className="description">Үндсэн хэл</span>
                     </div>
                  </div>
               </WrapperBox>
            </div>
         )}

         <Dialog title="Хэл сонгох" width={300} open={select.isOpen} onCancel={(e) => setSelect((prev) => ({ ...prev, isOpen: e }))}>
            <Action setSelect={setSelect} />
         </Dialog>
      </Container>
   );
};

export default Translate;

const PopoverContent = () => {
   return (
      <StyledContent>
         {/* <div className="items">
            <div className="text">Монгол</div>
            <CheckOnly />
         </div> */}
      </StyledContent>
   );
};

const StyledContent = styled.div`
   width: 100%;
   padding: 12px 0px;

   .items {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: ${(props) => props.theme.fs3};
      color: ${(props) => props.theme.textColor};
      padding: 10px 12px;
      cursor: pointer;
      .text {
         display: flex;
         align-items: center;
         gap: 6px;
      }
      .active {
         font-weight: ${(props) => props.theme.fontSemiBold};
      }
      &:hover {
         background-color: ${(props) => props.theme.bgHover};
      }
      svg {
         fill: ${(props) => props.theme.lightTextColor};
      }
   }
`;

const Container = styled.div`
   .list_parent {
      .content_parent{
         display:grid;
         grid-template-columns:65% 1fr;
         grid-gap:25px;
         .lists{
            .list_items{
               border-bottom:1px solid ${(props) => props.theme.sectionBorderColor};
               padding:16px 25px;
               font-size: ${(props) => props.theme.fs3};
               cursor:pointer;
               display:flex;
               align-items:center;
               justify-content:space-between;
               svg{
                  font-size:17px;
                  color:${(props) => props.theme.lightTextColor};
               }
               &:hover{
                  background-color: ${(props) => props.theme.bgHover};
               }
            }
            .header{
               background-color:${(props) => props.theme.bgHover};
               font-size: ${(props) => props.theme.fs3};
               color: ${(props) => props.theme.textColor};
               font-weight: ${(props) => props.theme.fontBold};
            }
         }
         .action_parent {
            display: flex;
            align-items: center;
            justify-content:space-between;
            border-bottom:1px solid ${(props) => props.theme.sectionBorderColor};
            padding-bottom:20px;
            .arrow {
               font-size: 14px;
               color: ${(props) => props.theme.lightTextColor};
            }
            .select_lang {
               border-radius: ${(props) => props.theme.halfBorderRadius};
               cursor: pointer;
               padding: 8px 15px;
               display: flex;
               align-items: center;
               gap: 2px;
               font-size: ${(props) => props.theme.fs3};
               font-weight: ${(props) => props.theme.fontSemiBold};
               color: ${(props) => props.theme.lightTextColor};
               background-color: ${(props) => props.theme.bgHover};
               img {
                  margin-right: 8px;
                  width: 28px;
                  height: auto;
                  object-fit: contain;
               }
               &:hover {
                  background-color: ${(props) => props.theme.inputBackground};
               }
               svg {
                  color: ${(props) => props.theme.lightTextColor};
                  font-size: 18px;
               }
            }
         }
      }
   }
   .empty_comp {
      display: grid;
      grid-template-columns: 1fr 20%;
      grid-gap: 20px;
      .wrap_box {
         height: fit-content;
         // display:flex;
         // align-items:center;
         .content {
            display: flex;
            align-items: center;
            padding: 15px 20px;
            gap: 14px;
            font-weight: 500;
            .title {
               display: flex;
               flex-direction: column;
               font-size: ${(props) => props.theme.fs4};
               gap: 3px;
               color: ${(props) => props.theme.textColor};
               .description {
                  color: ${(props) => props.theme.lightTextColor};
                  font-size: ${(props) => props.theme.fs2};
               }
            }
            svg {
               width: 36px;
               height: 36px;
            }
         }
      }
   }
`;
