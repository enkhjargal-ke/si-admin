import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import useCustomSearchParams from 'utils/hooks/CustomSearchParams';
import Header from 'components/layouts/Header';
import request from 'utils/request';
// import { qKey } from 'utils/config/queryKeys';
import { Skeleton } from 'components/custom';
import { initial } from 'pages/storefront/content/collectiondata';
import EmptyState from 'components/EmptyState';
import { useGetCT } from 'utils/hooks/useQueries';
import { saveType, bfields } from 'utils/config/enums';
import { WrapperBox, StyledContainer } from 'utils/elements/Styles';
import { TableHeader } from '../Detailpage';
import TranslateInput, { TextInput, RichTextEditor, autoTranslate, ImageHolder } from '../../components/TranslateInput';
import { Empty } from 'components/svgs/advanced';
import { ttypes, addType, _blank } from 'pages/storefront/content/components/assets/CD';

const CollectionContent = ({ translateid }) => {
   const [search] = useCustomSearchParams();
   const [autoLoading, setAutoLoading] = useState(false);
   const [defData, setDefData] = useState([]);
   const { data } = useGetCT({ qId: search.id });
   // const collectiontype = queryData(qKey.ct);
   // const ctdata = collectiontype?.find?.((item) => item?._id === search.id);

   const { mutate } = useMutation({
      mutationFn: (body) =>
         request({
            headerBody: { lang: search.secLang },
            mainUrl: window.urls.mainservice,
            url: `/collection/cd/updateCd`,
            body: body,
            method: 'put',
         }),
      onSuccess: (resdata) => {
         setDefData((prev) =>
            prev?.map((item) => {
               if (item?._id === resdata?._id) {
                  return {
                     ...resdata,
                     data: convert(resdata?._source?.data),
                  };
               } else {
                  return item;
               }
            })
         );
      },
      onSettled: () => setAutoLoading(false),
   });

   function convert(data) {
      const newdata = data
         ?.filter((el) => ttypes.includes(el.type))
         ?.map((item) => {
            const secl = item.value?.[bfields.tr]?.[search.secLang]?.[item.type];
            return {
               ...item,
               [`${item.key}_${search.secLang}`]: secl ? secl : item.type === 'media' ? item.value[item.type] : null,
               [item.key]: item.value[item.type],
            };
         });
      return newdata;
   }

   const { data: ctdata, isLoading: ctLoading } = useQuery({
      enabled: !!search.id,
      queryKey: [`${translateid}`, search.id],
      queryFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/collection/ct/getCt`,
            method: 'post',
            body: { _id: search.id },
         }),
   });

   const { isLoading } = useQuery({
      enabled: !!search.id,
      queryKey: [`${translateid}/${search.secLang}`, search.id],
      queryFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/collection/cd/listCd`,
            method: 'post',
            body: { ctId: search.id, ...{ ...initial, pagination: { number: 1, size: 100 } } },
         }),
      onSuccess: (resdata) => {
         setDefData(
            resdata.data?.map((item) => ({
               ...item,
               data: convert(structuredClone(item?._source?.data)),
            }))
         );
      },
   });

   // const saveAction = () => {
   //    return null;
   // };

   const onChange = (value, id, itemid) => {
      setDefData((prev) =>
         prev.map((item) => {
            if (item?._id === id) {
               let newitem = item.data?.map((el) => {
                  if (el.key === itemid) {
                     return { ...el, progress: true, [`${el.key}_${search.secLang}`]: value };
                  } else {
                     return el;
                  }
               });

               return { ...item, data: newitem };
            } else {
               return item;
            }
         })
      );
      // return null;
   };

   const rowSaveAction = async (type, itemid, defval, elemid, imgval) => {
      const state = {};
      function setState(id, value) {
         defData
            .find((item) => item?._id === itemid)
            ?.data?.map((item) => {
               if (item.key === id) {
                  state[item.key] = value;
               } else {
                  state[item.key] = item[`${item.key}_${search.secLang}`];
               }
            });
      }

      if (type === 'auto') {
         const translated = await autoTranslate(defval, search, setAutoLoading);
         setState(elemid, translated);
      } else if (type === 'image') {
         setState(elemid, imgval);
      } else {
         setState();
      }

      setAutoLoading(true);
      const newbody = Object.keys(state)
         ?.map((item) => addType(data, item, state))
         .filter((item) => !_blank.includes(item.value[item.type]));
      // let bodyData = Object.keys(state)
      mutate({ _id: itemid, status: saveType.published, cd: { status: saveType.published, ctId: search.id, data: newbody } });
   };

   const content = {
      text: TextInput,
      richtext: RichTextEditor,
      media: TextInput,
   };

   return (
      <StyledContainer>
         <Header className="header_v2" title={ctdata?._source?.name ?? 'Орчуулга'} initialLoad={ctLoading} />
         {!isLoading && defData?.length === 0 ? (
            <EmptyState icon={<Empty />} title={`Орчуулах контент байхгүй байна`} />
         ) : isLoading ? (
            <Skeleton height="220px" />
         ) : (
            defData.map((item, ind) => {
               if (item.data?.length === 0) return;
               return (
                  <WrapperBox
                     key={ind}
                     padding="0px"
                     margin={`${ind === 0 ? `28` : ``}px 0px 0px 0px`}
                     // className="content_wrapper"
                     // margin={`${ind > 0 ? `28` : `0`}px 0px 0px 0px`}
                     className={`content_wrapper none-${ind === 0 ? `bottom` : `top`}`}
                  >
                     <div className="title">{ind + 1}.</div>
                     <div className="table_parent">
                        <table>
                           <TableHeader blank={ind !== 0} />
                           <tbody>
                              {item.data.map((element, index) => {
                                 // const seclangValue = element?.value?.[bfields?.tr]?.[search.secLang]?.[element.type];
                                 return (
                                    <tr key={index}>
                                       <td>{element.label}</td>
                                       <td className="with_content withpadding content_disabled">
                                          <div className="disabled one_line">
                                             {element.type === 'media' ? (
                                                <ImageHolder url={element[element.key]?.url} />
                                             ) : (
                                                element[element.key]
                                             )}
                                          </div>
                                          <div className="ghost" />
                                       </td>
                                       <td className="with_content">
                                          {element.type === 'media' ? (
                                             <ImageHolder
                                                padding="0px 20px"
                                                mutateLoading={autoLoading}
                                                url={element[`${element.key}_${search.secLang}`]?.url}
                                                // url={seclangValue?.url}
                                                rowSaveAction={(data) => {
                                                   // onChange(data.url, pageAsset[item].key, pageAsset[item].childKey);
                                                   // onChange(data, item?._id, element.key)
                                                   rowSaveAction('image', item?._id, element[element.key], element.key, data);
                                                }}
                                             />
                                          ) : (
                                             <TranslateInput
                                                value={element[`${element.key}_${search.secLang}`]}
                                                // value={seclangValue}
                                                mutateLoading={autoLoading}
                                                onChange={(value) => onChange(value, item?._id, element.key)}
                                                rowSaveAction={(type) => rowSaveAction(type, item?._id, element[element.key], element.key)}
                                                pholder={element[element.key]}
                                                Content={content[element.type]}
                                             />
                                          )}
                                       </td>
                                       <td>
                                          {/* <div className={`status `}>Орчуулаагүй</div> */}
                                          <div className={`status ${element[`${element.key}_${search.secLang}`] ? `active` : ``}`}>
                                             {element[`${element.key}_${search.secLang}`] ? `Орчуулагдсан` : `Орчуулаагүй`}
                                          </div>
                                       </td>
                                    </tr>
                                 );
                              })}
                           </tbody>
                        </table>
                     </div>
                  </WrapperBox>
               );
            })
         )}
      </StyledContainer>
   );
};

export default CollectionContent;
