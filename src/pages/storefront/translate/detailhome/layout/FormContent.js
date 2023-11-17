import React, { useState } from 'react';
import { useGetFT } from 'utils/hooks/useQueries';
import useCustomSearchParams from 'utils/hooks/CustomSearchParams';
import { WrapperBox, StyledContainer } from 'utils/elements/Styles';
import { getDefaultLang } from 'utils/request';
import Header from 'components/layouts/Header';
import { TableHeader } from './PageContent';
import { Skeleton } from 'components/custom';
import { converts } from 'utils/hooks/queriesWithTranlate';
import TranslateInput, { TextInput } from '../../components/TranslateInput';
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

   const { isLoading } = useGetFT({
      qId: search.id,
      options: {
         onSuccess: (resdata) => {
            setSecLang({
               [getDefaultLang()]: { _id: resdata?._id, ...converts[qKey.ft](resdata?._source) },
               [search.secLang]: { _id: resdata?._id, ...converts[qKey.ft](resdata?._source, search.secLang) },
            });
         },
      },
   });

   const onChange = () => {
      setAutoLoading(false);
      return null;
   };
   const rowSaveAction = () => {
      return null;
   };

   // continue here on Monday
   return (
      <StyledContainer>
         <Header className="header_v2" title="Орчуулга" Icon={() => null} />
         {isLoading ? (
            <Skeleton height="220px" />
         ) : (
            <WrapperBox padding="0px" className="content_wrapper">
               <div className="title">{secLang?.[getDefaultLang()]?.title}</div>
               <div className="table_parent">
                  <table>
                     <TableHeader />
                     <tbody>
                        {Object.keys(assets).map((item, ind) => {
                           return (
                              <tr key={ind} className="with_content">
                                 <td>{assets[item].label}</td>
                                 <td className="with_content withpadding content_disabled">
                                    <div className="disabled one_line">{secLang?.[getDefaultLang()]?.[item]}</div>
                                    <div className="ghost" />
                                 </td>
                                 <td className="with_content">
                                    <TranslateInput
                                       value={secLang?.[search.secLang]?.[item]}
                                       mutateLoading={autoLoading}
                                       onChange={(value) => onChange(value)}
                                       rowSaveAction={(type) => rowSaveAction(type)}
                                       pholder={secLang?.[getDefaultLang()]?.[item]}
                                       Content={TextInput}
                                    />
                                 </td>
                                 <td>
                                    <div className={`status`}>{`Орчуулаагүй`}</div>
                                 </td>
                              </tr>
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
