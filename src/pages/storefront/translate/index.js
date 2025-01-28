import React, { useEffect, useState } from 'react'
import Header from 'components/layouts/Header'
import EmptyState from 'components/EmptyState'
import { TranslateSVG } from 'components/svgs/advanced'
import LanguageSelectAction from './LanguageSelectAction'
import { WrapperBox } from 'utils/elements/Styles'
import { Skeleton, Dialog } from 'components/custom'
import { MNG } from 'components/svgs/flags'
import styled from 'styled-components'
import useCustomSearchParams, { useNavigateSearch } from 'utils/hooks/CustomSearchParams'
import { useParams } from 'react-router-dom'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { IoIosArrowForward } from 'react-icons/io'
import LangActions from './components/LangActions'
import { getCTBody } from '../content'
import { formBody } from '../form'
import { prodFetchBody } from '../products/component/UseProductsFilters'
import PageContent from './detailhome/layout/PageContent'
import CollectionContent from './detailhome/layout/CollectionContent'
import FormContent from './detailhome/layout/FormContent'
import ProductContent from './detailhome/layout/ProductContent'
import OtherContents from './detailhome/layout/product/OtherContents'
import { getDefaultLang } from 'utils/request'

// import { fecthBodyCategory } from '../products/category'

export const localRoutes = {
   [qKey.product]: {
      name: 'Бүтээгдэхүүн',
      Component: ProductContent,
      afterSuccess: (resdata, settle) => {
         const resdatas = resdata?.data?.hits?.hits
         settle(
            resdatas,
            resdatas.map((item) => ({ id: item?._id, name: item._source?.name }))
         )
      },
      fetchBody: prodFetchBody,
   },
   [qKey.collection]: {
      group: qKey.product,
      name: 'Коллекц',
      Component: OtherContents,
      afterSuccess: (resdata, settle) => {
         settle(
            resdata,
            resdata.map((item) => ({ id: item?._id, name: item._source?.name }))
         )
      },
      assets: {
         name: {
            title: 'Нэр',
         },
         description: {
            title: 'Тайлбар',
         },
      },
      fetchBody: {
         mainUrl: window.urls.product,
         url: 'collection/search',
         method: 'post',
      },
   },

   [qKey.brand]: {
      group: qKey.product,
      name: 'Брэнд',
      Component: OtherContents,
      afterSuccess: (resdata, settle) => {
         settle(
            resdata,
            resdata.map((item) => ({ id: item?._id, name: item._source?.name }))
         )
      },
      assets: {
         name: {
            title: 'Нэр',
         },
      },
      fetchBody: {
         mainUrl: window.urls.product,
         url: 'brand',
      },
   },

   [qKey.category]: {
      group: qKey.product,
      name: 'Ангилал',
      Component: OtherContents,
      // angilal deer description button nemeh
      // ableToTranslate:{
      //    description:{
      //       title: 'Тайлбар',
      //    }
      // },
      assets: {
         name: {
            title: 'Нэр',
         },
         description: {
            title: 'Тайлбар',
         },
      },
      afterSuccess: (resdata, settle) => {
         settle(
            resdata?.map((item) => ({ ...item, _source: { ...item._source, name: item._source?.translations?.[getDefaultLang()]?.name } })),
            resdata?.map((item) => ({ id: item?._id, name: item._source?.translations?.[getDefaultLang()]?.name }))
         )
      },
      fetchBody: {
         mainUrl: window.urls.product,
         url: 'category/dictionary',
      },
   },

   [qKey.discount]: {
      group: qKey.product,
      name: 'Хөнгөлөлт',
      Component: OtherContents,
      assets: {
         name: {
            title: 'Нэр',
         },
         description: {
            title: 'Тайлбар',
         },
      },
      afterSuccess: (resdata, settle) => {
         settle(
            resdata,
            resdata?.map((item) => ({ id: item?._id, name: item._source?.name }))
         )
      },
      fetchBody: {
         mainUrl: window.urls.product,
         url: 'discount',
      },
   },
   // ene 2 deer list data tai orj irj bgaa ( with variant option )
   [qKey.property]: {
      group: qKey.product,
      name: 'Бүтээгдэхүүний үзүүлэлтүүд',
      Component: OtherContents,
      values: true,
      assets: {
         label: {
            title: 'Нэр',
         },
      },
      afterSuccess: (resdata, settle) => {
         settle(
            resdata,
            resdata?.map((item) => ({ id: item?._id, name: item._source?.label }))
         )
      },
      fetchBody: {
         mainUrl: window.urls.product,
         url: 'property',
      },
   },

   [qKey.variantoption]: {
      group: qKey.product,
      name: 'Сонголтын үзүүлэлтүүд',
      Component: OtherContents,
      values: true,
      assets: {
         label: {
            title: 'Нэр',
         },
      },
      afterSuccess: (resdata, settle) => {
         settle(
            resdata,
            resdata?.map((item) => ({ id: item?._id, name: item._source?.label }))
         )
      },
      fetchBody: {
         mainUrl: window.urls.product,
         url: 'variant-option',
      },
   },

   [qKey.pages]: {
      name: 'Хуудас удирдлага',
      Component: PageContent,
      afterSuccess: (resdata, settle) => {
         settle(resdata, resdata)
      },
      fetchBody: {
         url: 'page',
      },
   },
   [qKey.ct]: {
      name: 'Контент дата',
      fetchBody: getCTBody,
      afterSuccess: (resdata, settle) => {
         settle(
            resdata,
            resdata.map((item) => ({ id: item?._id, name: item._source?.name }))
         )
      },
      Component: CollectionContent,
   },
   [qKey.ft]: {
      name: 'Форм удирдлага',
      fetchBody: formBody,
      afterSuccess: (resdata, settle) => {
         resdata.map((item) => ({ id: item?._id, name: item._source?.title }))
         settle(
            resdata,
            resdata
               // ?.map((item) => ({ ...item, _source: c[qKey.ft](item._source) }))
               .map((item) => ({ id: item?._id, name: item._source?.title }))
         )
      },
      Component: FormContent,
   },
}

export const fetchLanguages = ({ storeid }) => {
   return useQuery({
      queryKey: ['storelangs', storeid],
      queryFn: () => request({ url: `web/${storeid}/language` }),
   })
}

// https://rapidapi.com/gatzuma/api/deep-translate1/pricing
const Translate = (props) => {
   const navigateSearch = useNavigateSearch()
   const [search, setSearch] = useCustomSearchParams()
   const { storeid } = useParams()
   const { data: langlist, isSuccess, refetch, isLoading } = fetchLanguages({ storeid: storeid })
   const [select, setSelect] = useState({ isOpen: false, data: null })

   useEffect(() => {
      if (!isSuccess) return
      if (langlist?.languages?.length > 0) {
         if (search?.secLang) {
            setSelect({ isOpen: false, data: langlist?.languages?.find((item) => item.key === search?.secLang) })
            return
         }
         setSelect({ isOpen: false, data: langlist?.languages?.at(0) })
         setSearch({ ...search, secLang: langlist?.languages?.at(0)?.key })
      }
   }, [isSuccess, search.secLang])

   return (
      <Container>
         <Header headerAsset={props.headerAsset} title={props.name} onClick={() => setSelect((prev) => ({ ...prev, isOpen: true }))} btntext="Хэлний сонголт нэмэх" />
         {isLoading ? (
            <div className="empty_comp">
               <Skeleton height="300px" />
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
                              <div key={ind} onClick={() => navigateSearch(item, search)} className={`list_items ${localRoutes[item]?.group ? `children` : ``}`}>
                                 {localRoutes[item]?.name} <IoIosArrowForward />
                              </div>
                           )
                        })}
                     </div>
                  </WrapperBox>
                  <LangActions withAction setSearch={setSearch} refetch={refetch} langlist={langlist} foundLang={select.data} onChange={(e) => setSelect({ isOpen: false, data: e })} />
               </div>
            </div>
         ) : (
            <div className="empty_comp">
               <EmptyState className="empty" icon={<TranslateSVG />} action={() => setSelect({ isOpen: true })} title="Сайт дээр хэлний сонголт нэмэх" actionTitle={`Хэлний сонголт нэмэх`} />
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
            <LanguageSelectAction setSelect={setSelect} listdata={langlist?.languages ?? []} refetch={refetch} />
         </Dialog>
      </Container>
   )
}

export default Translate

const Container = styled.div`
   .list_parent {
      .content_parent {
         display: grid;
         grid-template-columns: 62% 1fr;
         grid-gap: 30px;
         .wrapper_custom {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 14px;
            .settings {
               cursor: pointer;
               svg {
                  width: 22px;
                  height: 22px;
                  fill: ${(props) => props.theme.textColor};
               }
               &:hover {
                  svg {
                     fill: ${(props) => props.theme.mainColor};
                  }
               }
            }
         }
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
            .children {
               padding-left: 54px;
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
`
