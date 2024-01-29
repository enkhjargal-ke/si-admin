import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import request, { getDefaultLang } from 'utils/request';
import useCustomSearchParams from 'utils/hooks/CustomSearchParams';
// import ContentTable from '../../components/ContentTable';
// import styled from 'styled-components';
import Header from 'components/layouts/Header';
import { Skeleton } from 'components/custom';
import { TableHeader } from '../Detailpage';
import { WrapperBox, StyledContainer } from 'utils/elements/Styles';
import TranslateInput, { TextInput, autoTranslate, ImageHolder } from '../../components/TranslateInput';
// import RichText from 'pages/storefront/content/components/RichText';
// import { converts } from 'utils/hooks/queriesWithTranlate';
// import styled from 'styled-components';
// const getDefaultLang() = 'mn';

const pageAsset = {
   name: {
      title: 'Хуудасны нэр',
      key: 'name',
   },
   seoTitle: {
      title: 'seo title',
      key: 'seoTitle',
      // childKey: 'title',
   },
   seoDescription: {
      title: 'seo description',
      key: 'seoDescription',
      // childKey: 'description',
   },
   seoMedia: {
      title: 'seo media',
      key: 'seoMedia',
      // childKey: 'media',
   },
};

const MainContent = ({ translateid }) => {
   const [search] = useCustomSearchParams();
   const [secondLang, setSecondLang] = useState({});
   const [autoLoading, setAutoLoading] = useState(false);

   function conv(state) {
      let obj = {};
      Object.keys(pageAsset)?.forEach((item) => {
         obj[item] =
            item === 'seoMedia'
               ? state?.[search.secLang]?.[item] ?? state?.[getDefaultLang()]?.[item]
               : state?.[search.secLang]?.[item] ?? '';
      });
      return obj;
   }

   const { mutate } = useMutation({
      mutationKey: [translateid, search.id],
      mutationFn: (body) => request({ headerBody: { lang: search.secLang }, body: body, method: 'put', url: `page/${search.id}` }),
      onSuccess: (resdata) => {
         setSecondLang({ ...resdata, ...conv(resdata.translations) });
      },
      onSettled: () => setAutoLoading(false),
   });

   const { isLoading, data } = useQuery({
      enabled: !!search.id,
      queryKey: [`${translateid}/${search.secLang}`, search.id],
      queryFn: () => request({ url: `page?id=${search.id}` }),
      onSuccess: (resdata) => {
         setSecondLang({ ...resdata, ...conv(resdata.translations) });
      },
   });

   const onChange = (value, key) => {
      setSecondLang((prev) => ({ ...prev, [key]: value }));
   };

   const rowSaveAction = async (type, value, key, imgurl) => {
      setAutoLoading(true);
      if (type === 'auto') {
         const translated = await autoTranslate(value, search, setAutoLoading);
         mutate({ ...secondLang, [key]: translated });
         return;
      }
      if (type === 'image') {
         mutate({ ...secondLang, seoMedia: imgurl });
         return;
      }
      mutate(secondLang);
   };

   // const saveAction = () => {
   //    return null;
   // };

   // 3dahid table ee neg bolgo
   // return <ContentTable {...{ isLoading, saveAction, data, pageAsset, getDefaultLang(), secondLang, onChange, rowSaveAction, autoLoading }} />;

   // console.log(secondLang, 'second lang');

   return (
      <StyledContainer>
         <Header className="header_v2" title="Орчуулга" />
         <WrapperBox padding="0px" className="content_wrapper">
            <div className="title">{data?.name}</div>
            {isLoading ? (
               <Skeleton height="220px" />
            ) : (
               <div className="table_parent">
                  <table>
                     <TableHeader />
                     <tbody>
                        {Object.keys(pageAsset)?.map((item, ind) => {
                           const defValue = data?.[item];
                           const secondValue = secondLang?.[item];
                           // console.log(defValue, "------------>defValue")
                           return (
                              <tr key={ind}>
                                 <td>{pageAsset[item].title}</td>
                                 <td className="with_content withpadding content_disabled">
                                    <div className="disabled one_line">
                                       {item === 'seoMedia' ? <ImageHolder url={defValue} /> : defValue}
                                    </div>
                                    <div className="ghost" />
                                 </td>

                                 <td className="with_content">
                                    {item === 'seoMedia' ? (
                                       <ImageHolder
                                          padding="0px 14px"
                                          mutateLoading={autoLoading}
                                          url={secondValue}
                                          rowSaveAction={(data) => {
                                             // onChange(data.url, pageAsset[item].key, pageAsset[item].childKey);
                                             rowSaveAction('image', defValue, pageAsset[item].key, data.url);
                                          }}
                                       />
                                    ) : (
                                       <TranslateInput
                                          value={secondValue}
                                          mutateLoading={autoLoading}
                                          onChange={(value) => onChange(value, pageAsset[item].key)}
                                          rowSaveAction={(type) => rowSaveAction(type, defValue, pageAsset[item].key)}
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
