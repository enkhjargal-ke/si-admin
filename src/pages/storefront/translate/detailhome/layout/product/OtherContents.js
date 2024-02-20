import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import request, { getDefaultLang } from 'utils/request';
import useCustomSearchParams from 'utils/hooks/CustomSearchParams';
// import ContentTable from '../../components/ContentTable';
// import styled from 'styled-components';
import Header from 'components/layouts/Header';
import { Skeleton } from 'components/custom';
import { TableHeader } from '../../Detailpage';
import { WrapperBox, StyledContainer } from 'utils/elements/Styles';
import TranslateInput, { TextInput, autoTranslate } from '../../../components/TranslateInput';

const OtherContents = ({ translateid, assets = {}, values }) => {
   const [search] = useCustomSearchParams();
   const [secondLang, setSecondLang] = useState({});
   const [autoLoading, setAutoLoading] = useState(false);
   const [secAddition, setSecAddition] = useState([]);

   const pageAsset = assets ?? {
      name: {
         title: 'Нэр',
      },
   };

   function conv(state) {
      let obj = {};
      Object.keys(pageAsset)?.forEach((item) => {
         obj[item] = state?.[search.secLang]?.[item] ?? '';
      });
      return obj;
   }

   function setReset(resdata) {
      setSecondLang({ id: resdata?._id, ...resdata?._source, ...conv(resdata?._source?.translations) });
      const newarr = Object.keys(resdata._source?.valueTranslations?.[getDefaultLang()]??{})?.map((item) => {
         return { value: item, translation: resdata._source?.valueTranslations?.[search.secLang]?.[item] ?? '' };
      });
      setSecAddition(newarr);
   }

   const { mutate } = useMutation({
      mutationKey: [translateid, search.id],
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            headerBody: { lang: search.secLang },
            body: body,
            method: 'put',
            url: `${translateid}/${search.id}`,
         }),
      onSuccess: (resdata) => {
         setReset(resdata);
      },
      onSettled: () => setAutoLoading(false),
   });

   const { isLoading, data } = useQuery({
      enabled: !!search.id,
      queryKey: [`${translateid}/${search.secLang}`, search.id],
      //end localeRoute - iig damjuul
      queryFn: () => request({ mainUrl: window.urls.product, url: `${translateid}/${search.id}` }),
      onSuccess: (resdata) => {
         setReset(resdata);
      },
   });

   const onChange = (value, key) => {
      setSecondLang((prev) => ({ ...prev, [key]: value }));
   };

   const rowSaveAction = async (type, value, key) => {
      setAutoLoading(true);
      if (type === 'auto') {
         const translated = await autoTranslate(value, search, setAutoLoading);
         mutate({ ...secondLang, [key]: translated });
         return;
      }
      mutate(secondLang);
   };

   const { mutate: mutateList } = useMutation({
      mutationKey: [translateid, search.id],
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            headerBody: { lang: search.secLang },
            body: body,
            method: 'put',
            url: `${translateid}/${search.id}/translation`,
         }),
      // onSuccess: (resdata) => {
      //    console.log(resdata, '-------->resdata');
      //    // setReset(resdata);
      // },
      onSettled: () => setAutoLoading(false),
   });

   const onChangeAddition = (value, key) => {
      setSecAddition((prev) => prev.map((item) => (item.value === key ? { ...item, translation: value } : item)));
   };
   const onSaveAddition = async (value, key, transtype) => {
      setAutoLoading(true);
      if (transtype === 'auto') {
         const translated = await autoTranslate(value, search, setAutoLoading);
         setSecAddition((prev) => prev.map((item) => (item.value === key ? { ...item, translation: translated } : item)));
         mutateList({ values: secAddition.map((item) => (item.value === key ? { ...item, translation: translated } : item)) });
         return;
      }
      mutateList({ values: secAddition });
   };

   return (
      <StyledContainer>
         <Header className="header_v2" title="Орчуулга" />
         <WrapperBox padding="0px" className="content_wrapper">
            <div className="title">{data?._source.name ?? data?._source.label}</div>
            {isLoading ? (
               <Skeleton height="220px" />
            ) : (
               <>
                  <div className="table_parent">
                     <table>
                        <TableHeader />
                        <tbody>
                           {Object.keys(pageAsset)?.map((item, ind) => {
                              const defValue = data?._source[item];
                              const secondValue = secondLang?.[item];
                              return (
                                 <tr key={ind}>
                                    <td>{pageAsset[item].title}</td>
                                    <td className="with_content withpadding content_disabled">
                                       <div className="disabled one_line">{defValue}</div>
                                       <div className="ghost" />
                                    </td>

                                    <td className="with_content">
                                       <TranslateInput
                                          value={secondValue}
                                          mutateLoading={autoLoading}
                                          onChange={(value) => onChange(value, item)}
                                          rowSaveAction={(type) => rowSaveAction(type, defValue, item)}
                                          pholder={defValue}
                                          Content={TextInput}
                                       />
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
                        </tbody>
                     </table>
                  </div>
                  {values &&
                     secAddition?.length > 0 &&
                     secAddition?.map((element, index) => {
                        // const defValue = element.value;
                        const secondValue = element.translation;
                        return (
                           <WrapperBox
                              key={index}
                              padding="0px"
                              margin={`${index === 0 ? `28` : `0`}px 0px 0px 0px`}
                              className={`content_wrapper none-${index === 0 ? `bottom` : `top`}`}
                           >
                              {index === 0 && <div className="title">Нэмэлт утга</div>}
                              <div className="table_parent">
                                 <table>
                                    <TableHeader blank={index !== 0} />
                                    <tbody>
                                       <tr>
                                          <td>{index + 1}.</td>
                                          <td className="with_content withpadding content_disabled">
                                             <div className="disabled one_line">{element.value}</div>
                                             <div className="ghost" />
                                          </td>
                                          <td className="with_content">
                                             <TranslateInput
                                                value={secondValue}
                                                mutateLoading={autoLoading}
                                                onChange={(value) => onChangeAddition(value, element.value)}
                                                rowSaveAction={(type) => onSaveAddition(element.value, element.value, type)}
                                                pholder={element.value}
                                                Content={TextInput}
                                             />
                                          </td>
                                          <td>
                                             <div className={`status ${secondValue ? `active` : ``}`}>
                                                {secondValue ? `Орчуулагдсан` : `Орчуулаагүй`}
                                             </div>
                                          </td>
                                       </tr>
                                    </tbody>
                                 </table>
                              </div>
                           </WrapperBox>
                        );
                     })}
               </>
            )}
         </WrapperBox>
      </StyledContainer>
   );
};

export default OtherContents;
