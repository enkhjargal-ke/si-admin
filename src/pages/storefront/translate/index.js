import React, { useEffect, useState } from 'react';
import Header from 'components/layouts/Header';
import EmptyState from 'components/EmptyState';
import { Dialog } from 'components/custom';
import { TranslateSVG } from 'components/svgs/advanced';
import Action from './Action';
import { WrapperBox } from 'utils/elements/Styles';
import { Skeleton } from 'components/custom';
import { MNG } from 'components/svgs/flags';
import styled from 'styled-components';
import useCustomSearchParams, { useNavigateSearch } from 'utils/hooks/CustomSearchParams';
import { useParams } from 'react-router-dom';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';
import { IoIosArrowForward } from 'react-icons/io';
import SelectedLanguage from './components/SelectedLanguage';
import { getCTBody } from '../content';
import { formBody } from '../form';
import PageContent from './detailhome/layout/PageContent';
import CollectionContent from './detailhome/layout/CollectionContent';
import FormContent from './detailhome/layout/FormContent';
// import axios from 'axios';

export const localRoutes = {
   [qKey.pages]: {
      name: 'Хуудас удирдлага',
      Component:PageContent,
      fetchBody:{
         url:'page'
      }
   },
   [qKey.ct]: {
      name: 'Контент дата',
      fetchBody:getCTBody,
      Component:CollectionContent,
     
   },
   [qKey.ft]:{
      name: 'Форм удирдлага',
      fetchBody:formBody,
      Component:FormContent,
   }
   // form: {
   //    name: 'Форм удирдлага',
   // },
   // products: {
   //    name: 'Бүтээгдэхүүн',
   // },
};

export const fetchLanguages = ({ storeid }) =>{
   return useQuery({
      queryKey: ['storelangs', storeid],
      queryFn: () => request({ url: `web/${storeid}/language` }),
   });
}

// https://rapidapi.com/gatzuma/api/deep-translate1/pricing
const Translate = ({ name }) => {
   const navigateSearch = useNavigateSearch();
   const [search, setSearch] = useCustomSearchParams();
   const { storeid } = useParams();
   const { data:langlist , isSuccess, refetch, isLoading } = fetchLanguages({ storeid:storeid });
   const [select, setSelect] = useState({ isOpen: false, data: null });

   useEffect(() => {
      if (!isSuccess) return;
      if (langlist?.languages?.length > 0) {
         if (search?.secLang) {
            setSelect({ isOpen: false, data: langlist?.languages?.find((item) => item.key === search?.secLang) });
            return;
         }
         setSelect({ isOpen: false, data: langlist?.languages?.at(0) });
      }
   }, [isSuccess]);

   useEffect(() => {
      if (select.data?.key) {
         setSearch({ ...search, secLang: select.data?.key });
      }
   }, [select.data?.key]);

   // console.log(isRefetching)
   // console.log(data,"heeey")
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
         {isLoading ? (
            <div className="empty_comp">
               <Skeleton height="300px"  />
               <Skeleton height="300px" />
            </div>
         ) : langlist?.languages?.length > 0 ? (
            <div className="list_parent">
               <div className="content_parent">
                  <WrapperBox padding="0px">
                     <div className="lists">
                        <div className="list_items header">Орчуулах боломжтой контентууд</div>
                        {Object.keys(localRoutes).map((item, ind) => {
                           return (
                              <div key={ind} onClick={() => navigateSearch(item, search)} className="list_items">
                                 {localRoutes[item]?.name} <IoIosArrowForward />
                              </div>
                           );
                        })}
                     </div>
                  </WrapperBox>
                  <WrapperBox padding="20px 25px">
                     <SelectedLanguage langlist={langlist} value={search.secLang} onChange={e=> setSelect({ isOpen:false, data:e })} />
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
            <Action setSelect={setSelect} listdata={langlist?.languages ?? []} refetch={refetch} />
         </Dialog>
      </Container>
   );
};

export default Translate;


const Container = styled.div`
   .list_parent {
      .content_parent {
         display: grid;
         grid-template-columns: 65% 1fr;
         grid-gap: 25px;
         .lists {
            .list_items {
               border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
               padding: 16px 25px;
               font-size: ${(props) => props.theme.fs3};
               cursor: pointer;
               display: flex;
               align-items: center;
               justify-content: space-between;
               svg {
                  font-size: 17px;
                  color: ${(props) => props.theme.lightTextColor};
               }
               &:hover {
                  background-color: ${(props) => props.theme.bgHover};
               }
            }
            .header {
               background-color: ${(props) => props.theme.bgHover};
               font-size: ${(props) => props.theme.fs3};
               color: ${(props) => props.theme.textColor};
               font-weight: ${(props) => props.theme.fontBold};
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
