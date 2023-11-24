import React, { useMemo, useState } from 'react';
import { useGetFT } from 'utils/hooks/useQueries';
import useCustomSearchParams from 'utils/hooks/CustomSearchParams';
import { WrapperBox, StyledContainer } from 'utils/elements/Styles';
import { useMutation } from '@tanstack/react-query';
import request, { getDefaultLang } from 'utils/request';
import { ftAssets, selectTypes } from 'pages/storefront/form/components/SelectItems';
// import { getDefaultLang } from 'utils/request';
import Header from 'components/layouts/Header';
import { TableHeader } from '../Detailpage';
import { Skeleton } from 'components/custom';
import { converts } from 'utils/hooks/queriesWithTranlate';
import TranslateInput, { TextInput, autoTranslate } from '../../components/TranslateInput';
import { qKey } from 'utils/config/queryKeys';
import { bfields } from 'utils/config/enums';

const assets = {
   title: {
      label: 'Гарчиг',
   },
   description: {
      label: 'Тайлбар',
   },
};

const FormContent = () => {
   const [search] = useCustomSearchParams();
   const [autoLoading, setAutoLoading] = useState(false);
   const [secLang, setSecLang] = useState({});

   const { mutate } = useMutation({
      mutationFn: (body) =>
         request({
            headerBody: { lang: search.secLang },
            mainUrl: window.urls.mainservice,
            url: `/form/full`,
            body: body,
            method: 'patch',
         }),
      // onSuccess: (resdata) => {
      // console.log(resdata, '--->res12');
      // setSecLang({ _id: resdata?._id, ...resdata?._source });
      // useReFetch(qKey.ft);
      // navigate(`/webspaces/${storeid}/form`);
      // },
      onSettled: () => setAutoLoading(false),
   });

   const { isLoading } = useGetFT({
      qId: search.id,
      options: {
         onSuccess: (resdata) => {
            // setSecLang({ _id: resdata?._id, ...resdata?._source });
            setSecLang(converts[qKey.ft]({ _id: resdata?._id, ...resdata?._source }, search.secLang));
         },
      },
   });

   const onChange = (name, value, itemkey, choiceKey, submit) => {
      if (itemkey) {
         setSecLang((prev) => ({
            ...prev,
            __submit: submit,
            fields: prev.fields.map((item) => {
               if (item.key === itemkey) {
                  if (choiceKey) {
                     return {
                        ...item,
                        choice: item.choice.map((choice) =>
                           choice.choiceKey === choiceKey ? { ...choice, [name]: value } : choice
                        )
                     };
                  }
                  return { ...item, [name]: value };
               }
               return item;
            }),
         }));

         return;
      }
      setSecLang((prev) => ({ ...prev, __submit: submit, [name]: value }));
      // setSecLang((prev) => ({ ...prev, __submit: submit, [name]: { ...prev[name], [search.secLang]: value } }));
   };

   useMemo(() => {
      if (secLang?.__submit) {
         mutate(secLang);
      }
   }, [secLang]);

   const rowSaveAction = async (type, name, value, itemkey, choiceKey) => {
      if (type === 'auto') {
         const translated = await autoTranslate(value, search, setAutoLoading);
         onChange(name, translated, itemkey, choiceKey, true);
         return;
      }
      setAutoLoading(true);
      mutate(secLang);
   };

   // console.log(secLang)
   // console.log(secLang.translations, "------------------1")
   // continue here on Monday

   return (
      <StyledContainer>
         <Header className="header_v2" title="Орчуулга" Icon={() => null} />
         {isLoading ? (
            <Skeleton height="220px" />
         ) : (
            <WrapperBox padding="0px" className="content_wrapper">
               <div className="title">{secLang?.title}</div>
               <div className="table_parent">
                  <table>
                     <TableHeader />
                     <tbody>
                        {Object.keys(assets).map((item, ind) => {
                           // console.log(secLang?.[bfields])
                           return (
                              <tr key={ind} className="with_content">
                                 <td>{assets[item].label}</td>
                                 <td className="with_content withpadding content_disabled">
                                    <div className="disabled one_line">{secLang?.[bfields.tr]?.[getDefaultLang()]?.[item]}</div>
                                    <div className="ghost" />
                                 </td>
                                 <td className="with_content">
                                    <TranslateInput
                                       value={secLang?.[item]}
                                       mutateLoading={autoLoading}
                                       onChange={(value) => onChange(item, value)}
                                       rowSaveAction={(type) => rowSaveAction(type, item, secLang?.[bfields.tr]?.[getDefaultLang()]?.[item])}
                                       pholder={secLang?.[bfields.tr]?.[getDefaultLang()]?.[item]}
                                       Content={TextInput}
                                    />
                                 </td>
                                 <td>
                                    <div className={`status ${secLang?.[item] ? `active` : ``}`}>
                                       {secLang?.[item] ? `Орчуулагдсан` : `Орчуулаагүй`}
                                    </div>
                                 </td>
                              </tr>
                           );
                        })}

                        {secLang.fields?.map((item, ind) => {
                           const deflabel = item?.[bfields.tr]?.[getDefaultLang()]?.label
                           return (
                              <React.Fragment key={ind}>
                                 <tr key={ind} className="with_content">
                                    <td rowSpan={selectTypes.includes(item.type) ? item?.choice ? item?.choice.length + 1 : 1 : 1}>{deflabel}</td>
                                    <td className="with_content withpadding content_disabled">
                                       <div className="disabled one_line">{deflabel}</div>
                                       <div className="ghost" />
                                    </td>
                                    <td className="with_content">
                                       <TranslateInput
                                          value={item?.label}
                                          mutateLoading={autoLoading}
                                          onChange={(value) => onChange('label', value, item.key)}
                                          rowSaveAction={(type) => rowSaveAction(type, 'label', deflabel, item.key)}
                                          pholder={deflabel} //
                                          Content={TextInput}
                                       />
                                    </td>
                                    <td>
                                       <div className={`status ${item?.label ? `active` : ``}`}>
                                          {item?.label ? `Орчуулагдсан` : `Орчуулаагүй`}
                                       </div>
                                    </td>
                                 </tr>
                                 {selectTypes.includes(item.type) && item?.choice?.map((el, ind) => {
                                    const defl = el?.[bfields.tr]?.[getDefaultLang()]?.label
                                    return (
                                       <tr className="with_content" key={ind}>
                                          <td className="with_content withpadding content_disabled">
                                             <div className="disabled one_line withicon">
                                                {ftAssets[item.type]?.icon} {defl}
                                             </div>
                                             <div className="ghost" />
                                          </td>
                                          <td className="with_content">
                                             <TranslateInput
                                                value={el?.label}
                                                mutateLoading={autoLoading}
                                                onChange={(value) => onChange('label', value, item.key, el.choiceKey)}
                                                rowSaveAction={(type) => rowSaveAction(type, 'label', defl, item.key, el.choiceKey)}
                                                pholder={defl}
                                                Content={TextInput}
                                             />
                                          </td>
                                          <td>
                                             <div className={`status ${el?.label ? `active` : ``}`}>
                                                {el?.label ? `Орчуулагдсан` : `Орчуулаагүй`}
                                             </div>
                                          </td>
                                       </tr>
                                    );
                                 })}
                              </React.Fragment>
                           );
                        })}
                     </tbody>
                  </table>
               </div>
            </WrapperBox>
         )}
      </StyledContainer>
   );
};

export default FormContent;
