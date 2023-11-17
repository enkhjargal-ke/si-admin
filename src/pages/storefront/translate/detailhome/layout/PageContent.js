import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import request, { getDefaultLang } from 'utils/request';
import useCustomSearchParams from 'utils/hooks/CustomSearchParams';
// import ContentTable from '../../components/ContentTable';
// import styled from 'styled-components';
import Header from 'components/layouts/Header';
import { Skeleton } from 'components/custom';
import { WrapperBox, StyledContainer } from 'utils/elements/Styles';
import TranslateInput, { TextInput, autoTranslate, ImageHolder } from '../../components/TranslateInput';
// import RichText from 'pages/storefront/content/components/RichText';
import { converts } from 'utils/hooks/queriesWithTranlate';
// import styled from 'styled-components';
// const getDefaultLang() = 'mn';

const pageAsset = {
   name: {
      title: 'Хуудасны нэр',
      key: 'name',
   },
   seo_title: {
      title: 'seo title',
      key: 'seo',
      childKey: 'title',
   },
   seo_description: {
      title: 'seo description',
      key: 'seo',
      childKey: 'description',
   },
   seo_media: {
      title: 'seo media',
      key: 'seo',
      childKey: 'media',
   },
};

const MainContent = ({ translateid }) => {
   const [search] = useCustomSearchParams();
   const [secondLang, setSecondLang] = useState({});
   const [autoLoading, setAutoLoading] = useState(false);

   const { mutate } = useMutation({
      mutationKey: [translateid, search.id],
      mutationFn: (body) => request({ headerBody: { lang: search.secLang }, body: body, method: 'put', url: `page/${search.id}` }),
      onSuccess: (resdata) => {
         setSecondLang(converts[translateid](resdata, search.secLang));
      },
      onSettled: () => setAutoLoading(false),
   });

   const { isLoading, data } = useQuery({
      enabled: !!search.id,
      queryKey: [`${translateid}/${search.secLang}`, search.id],
      queryFn: () => request({ url: `page?id=${search.id}` }),
      onSuccess: (resdata) => {
         setSecondLang(converts[translateid](resdata, search.secLang));
      },
   });

   const onChange = (value, key, childKey) => {
      if (childKey) {
         setSecondLang((prev) => ({ ...prev, progress: true, [key]: { ...prev[key], [childKey]: value } }));
         return;
      }
      setSecondLang((prev) => ({ ...prev, [key]: value }));
   };

   const rowSaveAction = async (type, value, key, childKey, imgurl) => {
      setAutoLoading(true);
      if (type === 'auto') {
         const translated = await autoTranslate(value, search, setAutoLoading);
         if (childKey) {
            mutate({ ...secondLang, [key]: { ...secondLang[key], [childKey]: translated } });
         } else {
            mutate({ ...secondLang, [key]: translated });
         }
         return;
      }
      if(type === "image"){
         mutate({...secondLang, seo:{ ...secondLang.seo, media: imgurl }});
         return
      }
      mutate(secondLang);
   };

   const saveAction = () => {
      return null;
   };

   // 3dahid table ee neg bolgo
   // return <ContentTable {...{ isLoading, saveAction, data, pageAsset, getDefaultLang(), secondLang, onChange, rowSaveAction, autoLoading }} />;

   // console.log(secondValue)

   return (
      <StyledContainer>
         <Header className="header_v2" title="Орчуулга" onClick={saveAction} btntext="Хадгалах" Icon={() => null} />
         <WrapperBox padding="0px" className="content_wrapper">
            <div className="title">{data?.[pageAsset['name'].key]?.[getDefaultLang()]}</div>
            {isLoading ? (
               <Skeleton height="220px" />
            ) : (
               <div className="table_parent">
                  <table>
                     <TableHeader />
                     <tbody>
                        {Object.keys(pageAsset)?.map((item, ind) => {
                           const defValue = pageAsset[item].childKey
                              ? data?.[pageAsset[item].key]?.[pageAsset[item].childKey]?.[getDefaultLang()]
                              : data?.[pageAsset[item].key]?.[getDefaultLang()];

                           const secondValue = pageAsset[item].childKey
                              ? secondLang?.[pageAsset[item].key]?.[pageAsset[item].childKey]
                              : secondLang?.[pageAsset[item].key];

                           return (
                              <tr key={ind}>
                                 <td>{pageAsset[item].title}</td>
                                 <td className="with_content withpadding content_disabled">
                                    <div className="disabled one_line">
                                       {pageAsset[item].childKey === 'media' ? <ImageHolder url={defValue} /> : defValue}
                                    </div>
                                    <div className="ghost" />
                                 </td>
                                 <td className="with_content">
                                    {pageAsset[item].childKey === 'media' ? (
                                       <ImageHolder
                                          padding="0px 14px"
                                          mutateLoading={autoLoading}
                                          url={secondValue}
                                          rowSaveAction={(data) => {
                                             // onChange(data.url, pageAsset[item].key, pageAsset[item].childKey);
                                             rowSaveAction('image', defValue, pageAsset[item].key, pageAsset[item].childKey, data.url);
                                          }}
                                       />
                                    ) : (
                                       <TranslateInput
                                          value={secondValue}
                                          mutateLoading={autoLoading}
                                          onChange={(value) => onChange(value, pageAsset[item].key, pageAsset[item].childKey)}
                                          rowSaveAction={(type) =>
                                             rowSaveAction(type, defValue, pageAsset[item].key, pageAsset[item].childKey)
                                          }
                                          pholder={defValue}
                                          Content={TextInput}
                                       />
                                    )}
                                 </td>
                                 <td>
                                    <div className={`status ${secondValue ? `active` : ``}`}>
                                       {secondValue ? `Орчуулагдсан` : `Орчуулаагүй`}
                                    </div>
                                    {/* <div className={`status `}>Орчуулаагүй</div> */}
                                 </td>
                              </tr>
                           );
                        })}

                        {/* <tr >
                     <td className='first'>description</td>
                     <td className='with_content content_disabled'><RichText width="200px" className="custom_richtext" labelClassName="custom_label" /><div className='ghost' /></td>
                     <td className='with_content'><RichText width="200px" className="custom_richtext" labelClassName="custom_l" /></td>
                     <td ><div className='status'>Орчуулаагүй</div></td>
                  </tr> */}
                        {/* <tr>
                     <td className='first'>title</td>
                     <td className='with_content withpadding content_disabled'>first<div className='ghost' /></td>
                     <td className='with_content'><TranslateInput Content={TextInput} /></td>
                     <td ><div className='status'>Орчуулаагүй</div></td>
                  </tr> */}
                     </tbody>
                  </table>
               </div>
            )}
         </WrapperBox>
      </StyledContainer>
   );
};

export default MainContent;

export const TableHeader = () => {
   return (
      <>
         <colgroup>
            <col width="200px" />
            <col />
            <col />
            <col width="110px" />
         </colgroup>
         <thead>
            <tr>
               <th></th>
               <th>Монгол</th>
               <th>Англи</th>
               <th></th>
            </tr>
         </thead>
      </>
   );
};
