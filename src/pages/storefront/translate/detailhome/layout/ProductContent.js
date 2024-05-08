import React, { useState } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import request from 'utils/request'
import useCustomSearchParams from 'utils/hooks/CustomSearchParams'
import { qKey } from 'utils/config/queryKeys'
import { WrapperBox, StyledContainer } from 'utils/elements/Styles'
import Header from 'components/layouts/Header'
import { Skeleton } from 'components/custom'
import { TableHeader } from '../Detailpage'
import TranslateInput, { TextInput, autoTranslate, RichTextEditor } from '../../components/TranslateInput'

const prodAsset = {
   name: {
      title: 'Бүтээгдэхүүний нэр',
      key: 'name',
   },
   description: {
      title: 'Үндсэн тайлбар',
      key: 'description',
   },
}

const additionalDescs = {
   name: {
      title: 'Нэр',
      key: 'name',
   },
   description: {
      title: 'Тайлбар',
      key: 'description',
   },
}

const ProductContent = ({ translateid }) => {
   const [search] = useCustomSearchParams()
   const [secAddition, setSecAddition] = useState([])
   const [secondLang, setSecondLang] = useState({})
   const [autoLoading, setAutoLoading] = useState(false)
   //  const { typeid, storeid } = useParams();

   function conv(state) {
      let obj = {}
      Object.keys(prodAsset)?.forEach((item) => {
         obj[item] =
            //  item === 'seoMedia' ? state?.[search.secLang]?.[item] ?? state?.[getDefaultLang()]?.[item] ?
            state?.[search.secLang]?.[item] ?? ''
      })
      return obj
   }

   function setReset(resdata) {
      setSecondLang({ id: resdata?._id, ...resdata?._source, ...conv(resdata?._source.translations) })
      setSecAddition(
         resdata?._source?.additionalDescs?.map((item) => {
            let obj = {}
            Object.keys(additionalDescs)?.map((el) => {
               obj[el] = item?.[search.secLang]?.[el] ?? ''
            })
            return { sort: item.sort, ...obj }
         })
      )
   }

   const { data, isLoading } = useQuery({
      enabled: !!search.id,
      queryKey: [qKey.product, search.id],
      queryFn: () => request({ mainUrl: window.urls.product, url: `product/${search.id}` }),
      onSuccess: (resdata) => {
         setReset(resdata)
      },
   })

   const { mutate } = useMutation({
      mutationKey: [translateid, search.id],
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            headerBody: { lang: search.secLang },
            body: body,
            method: 'put',
            url: `product/${search.id}`,
         }),
      onSuccess: (resdata) => {
         setReset(resdata)
      },
      onSettled: () => setAutoLoading(false),
   })

   const onChange = (value, key) => {
      setSecondLang((prev) => ({ ...prev, [key]: value }))
   }

   const onChangeAddition = async (value, key, rowIndex, transtype) => {
      if (transtype === 'auto') {
         const translated = await autoTranslate(value, search, setAutoLoading)
         setSecAddition((prev) => prev.map((item) => (item.sort === rowIndex ? { ...item, [key]: translated } : item)))
         setAutoLoading(false)
         return
      }
      setSecAddition((prev) => prev.map((item) => (item.sort === rowIndex ? { ...item, [key]: value } : item)))
   }

   //  const onTranslateAddition = (value, key, rowIndex) => {
   //     setSecAddition((prev) => prev.map((item) => (item.sort === rowIndex ? { ...item, [key]: value } : item)));
   //  };

   const rowSaveAction = async (type, value, key) => {
      setAutoLoading(true)
      if (type === 'auto') {
         const translated = await autoTranslate(value, search, setAutoLoading)
         mutate({ ...secondLang, [key]: translated, additionalDescs: secAddition })
         return
      }
      mutate({ ...secondLang, additionalDescs: secAddition })
   }

   return (
      <StyledContainer>
         <Header className="header_v2" title={data?._source.name} initialLoad={isLoading} />
         <WrapperBox padding="0px" className="content_wrapper">
            {/* <div className="title">{data?._source.name}</div> */}
            {isLoading ? (
               <Skeleton height="220px" />
            ) : (
               <div className="table_parent">
                  <table>
                     <TableHeader />
                     <tbody>
                        {Object.keys(prodAsset)?.map((item, ind) => {
                           const defValue = data?._source?.[item]
                           const secondValue = secondLang?.[item]
                           return (
                              <tr key={ind}>
                                 <td>{prodAsset[item].title}</td>
                                 <td className="with_content withpadding content_disabled">
                                    <div className="disabled one_line">
                                       {item === 'description' ? (
                                          <div
                                             className="section_item"
                                             dangerouslySetInnerHTML={{
                                                __html: defValue ?? '',
                                             }}
                                          />
                                       ) : (
                                          defValue
                                       )}
                                    </div>
                                    <div className="ghost" />
                                 </td>

                                 <td className="with_content">
                                    <TranslateInput
                                       value={secondValue}
                                       mutateLoading={autoLoading}
                                       onChange={(value) => onChange(value, item)}
                                       rowSaveAction={(type) => rowSaveAction(type, defValue, item)}
                                       pholder={defValue}
                                       type={item === 'description'?'richtext':'text'}
                                       Content={item === 'description' ? RichTextEditor : TextInput}
                                    />
                                 </td>
                                 <td>
                                    <div className={`status ${secondValue ? `active` : ``}`}>{secondValue ? `Орчуулагдсан` : `Орчуулаагүй`}</div>
                                 </td>
                              </tr>
                           )
                        })}
                     </tbody>
                  </table>
               </div>
            )}
         </WrapperBox>

         {data?._source?.additionalDescs?.length > 0 &&
            data?._source?.additionalDescs?.map((element, index) => {
               return (
                  <WrapperBox key={index} padding="0px" margin={`${index === 0 ? `28` : ``}px 0px 0px 0px`} className={`content_wrapper none-${index === 0 ? `bottom` : `top`}`}>
                     {/* {index === 0 && <div className="title">Нэмэлт мэдээлэл {element.sort}</div>} */}
                     <div className="title">{element.sort + 1}. Нэмэлт мэдээлэл </div>

                     <div className="table_parent">
                        <table>
                           <TableHeader blank={index !== 0} />
                           <tbody>
                              {Object.keys(additionalDescs)?.map((item, ind) => {
                                 //  const defValue = data?._source?.additionalDescs?.at(index)?.[item];
                                 const defValue = element?.[item]
                                 const secondValue = secAddition.find((e) => e.sort === element.sort)?.[item]

                                 return (
                                    <tr key={ind}>
                                       <td>{additionalDescs[item].title}</td>
                                       <td className="with_content withpadding content_disabled">
                                          <div className="disabled">{defValue}</div>
                                          <div className="ghost" />
                                       </td>

                                       <td className="with_content">
                                          <TranslateInput
                                             value={secondValue}
                                             mutateLoading={autoLoading}
                                             onChange={(value) => onChangeAddition(value, item, element.sort)}
                                             rowSaveAction={(type) => (type === 'auto' ? onChangeAddition(defValue, item, element.sort, 'auto') : rowSaveAction(type, defValue, item))}
                                             pholder={defValue}
                                             Content={item === 'description' ? RichTextEditor : TextInput}
                                          />
                                       </td>
                                       <td>
                                          <div className={`status ${secondValue ? `active` : ``}`}>{secondValue ? `Орчуулагдсан` : `Орчуулаагүй`}</div>
                                       </td>
                                    </tr>
                                 )
                              })}
                           </tbody>
                        </table>
                     </div>
                  </WrapperBox>
               )
            })}
      </StyledContainer>
   )
}

export default ProductContent
