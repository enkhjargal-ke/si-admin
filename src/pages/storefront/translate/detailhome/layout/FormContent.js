import React, { useMemo, useState } from 'react';
import { useGetFT } from 'utils/hooks/useQueries';
import useCustomSearchParams from 'utils/hooks/CustomSearchParams';
import { WrapperBox, StyledContainer } from 'utils/elements/Styles';
import { useMutation } from '@tanstack/react-query';
import request from 'utils/request';
import { ftAssets } from 'pages/storefront/form/components/SelectItems';
import { getDefaultLang } from 'utils/request';
import Header from 'components/layouts/Header';
import { TableHeader } from '../Detailpage';
import { Skeleton } from 'components/custom';
import { converts } from 'utils/hooks/queriesWithTranlate';
import TranslateInput, { TextInput, autoTranslate } from '../../components/TranslateInput';
import { qKey } from 'utils/config/queryKeys';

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
            setSecLang({ _id: resdata?._id, ...resdata?._source });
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
                           choice.choiceKey === choiceKey ? { ...choice, [name]: { ...choice[name], [search.secLang]: value } } : choice
                        ),
                     };
                  }
                  return { ...item, [name]: { ...item[name], [search.secLang]: value } };
               }
               return item;
            }),
         }));
         return;
      }
      setSecLang((prev) => ({ ...prev, __submit: submit, [name]: { ...prev[name], [search.secLang]: value } }));
   };

   useMemo(() => {
      if (secLang?.__submit) {
         mutate(converts[qKey.ft](secLang, search.secLang));
      }
   }, [secLang]);

   const rowSaveAction = async (type, name, value, itemkey, choiceKey) => {
      if (type === 'auto') {
         const translated = await autoTranslate(value, search, setAutoLoading);
         onChange(name, translated, itemkey, choiceKey, true);
         return;
      }
      // mutate(newobj);
      setAutoLoading(true)
      mutate(converts[qKey.ft](secLang, search.secLang));
   };

   // continue here on Monday
   return (
      <StyledContainer>
         <Header className="header_v2" title="Орчуулга" Icon={() => null} />
         {isLoading ? (
            <Skeleton height="220px" />
         ) : (
            <WrapperBox padding="0px" className="content_wrapper">
               <div className="title">{secLang?.title?.[getDefaultLang()]}</div>
               <div className="table_parent">
                  <table>
                     <TableHeader />
                     <tbody>
                        {Object.keys(assets).map((item, ind) => {
                           return (
                              <tr key={ind} className="with_content">
                                 <td>{assets[item].label}</td>
                                 <td className="with_content withpadding content_disabled">
                                    <div className="disabled one_line">{secLang?.[item]?.[getDefaultLang()]}</div>
                                    <div className="ghost" />
                                 </td>
                                 <td className="with_content">
                                    <TranslateInput
                                       value={secLang?.[item]?.[search.secLang]}
                                       mutateLoading={autoLoading}
                                       onChange={(value) => onChange(item, value)}
                                       rowSaveAction={(type) => rowSaveAction(type, item, secLang?.[item]?.[getDefaultLang()])}
                                       pholder={secLang?.[item]?.[getDefaultLang()]}
                                       Content={TextInput}
                                    />
                                 </td>
                                 <td>
                                    <div className={`status ${secLang?.[item]?.[search.secLang] ? `active` : ``}`}>
                                       {secLang?.[item]?.[search.secLang] ? `Орчуулагдсан` : `Орчуулаагүй`}
                                    </div>
                                 </td>
                              </tr>
                           );
                        })}
                        {secLang.fields?.map((item, ind) => {
                           return (
                              <React.Fragment key={ind}>
                                 <tr key={ind} className="with_content">
                                    <td rowSpan={item?.choice ? item?.choice.length + 1 : 1}>{item.label?.[getDefaultLang()]}</td>
                                    <td className="with_content withpadding content_disabled">
                                       <div className="disabled one_line">{item.label?.[getDefaultLang()]}</div>
                                       <div className="ghost" />
                                    </td>
                                    <td className="with_content">
                                       <TranslateInput
                                          value={item?.label?.[search.secLang]}
                                          mutateLoading={autoLoading}
                                          onChange={(value) => onChange('label', value, item.key)}
                                          rowSaveAction={(type) => rowSaveAction(type, 'label', item.label?.[getDefaultLang()], item.key)}
                                          pholder={item?.label?.[getDefaultLang()]}
                                          Content={TextInput}
                                       />
                                    </td>
                                    <td>
                                       <div className={`status ${item?.label?.[search.secLang] ? `active` : ``}`}>
                                          {item?.label?.[search.secLang] ? `Орчуулагдсан` : `Орчуулаагүй`}
                                       </div>
                                    </td>
                                 </tr>
                                 {item?.choice?.map((el, ind) => {
                                    return (
                                       <tr className="with_content" key={ind}>
                                          <td className="with_content withpadding content_disabled">
                                             <div className="disabled one_line withicon">
                                                {ftAssets[item.type]?.icon} {el.label?.[getDefaultLang()]}
                                             </div>
                                             <div className="ghost" />
                                          </td>
                                          <td className="with_content">
                                             <TranslateInput
                                                value={el?.label?.[search.secLang]}
                                                mutateLoading={autoLoading}
                                                onChange={(value) => onChange('label', value, item.key, el.choiceKey)}
                                                rowSaveAction={(type) =>
                                                   rowSaveAction(type, 'label', el.label?.[getDefaultLang()], item.key, el.choiceKey)
                                                }
                                                pholder={`${el?.label?.[getDefaultLang()]}`}
                                                Content={TextInput}
                                             />
                                          </td>
                                          <td>
                                             <div className={`status ${el?.label?.[search.secLang] ? `active` : ``}`}>
                                                {el?.label?.[search.secLang] ? `Орчуулагдсан` : `Орчуулаагүй`}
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
