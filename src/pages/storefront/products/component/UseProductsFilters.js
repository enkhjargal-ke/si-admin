import React, { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import useCustomSearchParams from 'utils/hooks/CustomSearchParams'
import { Dialog, Button } from 'components/custom'
import request from 'utils/request'
// import Brands from './container/Brands'
import { qKey } from 'utils/config/queryKeys'
import { CommaPrice } from 'utils/CellRenders'
import { BsArrows } from 'react-icons/bs'
import { LuListFilter } from 'react-icons/lu'
import styled from 'styled-components'
import { IoMdCloseCircle } from 'react-icons/io'
import Productfilters from './ProductFilter'

export const defaultpag = { pageSize: 10, pageIndex: 0 }
const initialSort = { id: 'updatedAt', desc: true }

export const prodFetchBody = {
   fullResponse: true,
   mainUrl: window.urls.product,
   url: 'product/search',
}

export const FilterDialogComponent = ({ filters, setFilters, isOpen, setIsOpen, data, filterAsset, isLoading, isInventory }) => {
   return (
      <Dialog width={260} drawer title="Бүтээгдэхүүн шүүх" open={isOpen} onCancel={(e) => setIsOpen(e)} drawerplace="right">
         <Productfilters
            prodProperties={
               data?.data?.aggregations?.proplist?.proplist?.buckets?.map((item) => {
                  return { doc_count: item?.doc_count, parent_key: item.key.split('>>')[0], value: item.key.split('>>')[1] }
               }) ?? []
            }
            {...{ filters, setFilters, setIsOpen }}
            // collection={filterAsset['collection']}
            prodLoading={isLoading}
            brands={data?.data?.aggregations?.brands?.buckets ?? []}
            category={data?.data?.aggregations?.categories?.children ?? []}
            filterAsset={filterAsset}
            aggregations={data?.data?.aggregations}
            isInventory={isInventory}
         />
      </Dialog>
   )
}

export const useProductsFilterSearch = (props) => {
   // const [isOpen, setIsOpen] = useState(false)
   const [sort, setSort] = useState([initialSort])
   const [filters, setFilters] = useCustomSearchParams()
   const [pagination, setPagination] = useState(defaultpag)
   const excludedKeys = ['pageIndex', 'pageSize', 'min_price', 'min_stock', 'search'] //'max_price', 'min_price',
   const [search, setSearch] = useState('')

   useEffect(() => {
      setFilters({ ...filters, pageIndex: pagination.pageIndex, pageSize: pagination.pageSize })
   }, [pagination])

   useEffect(() => {
      if (filters.pageIndex && filters.pageSize) {
         setPagination({ ...pagination, pageIndex: parseInt(filters.pageIndex), pageSize: parseInt(filters.pageSize) })
         if (filters.search) {
            setSearch(filters.search)
         }
      }
   }, [])

   function convertSort(sortData) {
      if (sortData?.[0]) {
         return { sort: `${sortData?.[0].id}:${sortData?.[0].desc ? `desc` : `asc`}` }
      }
      return {}
   }

   const setCategoryToUrl = () => {
      if (filters?.category_depth1) {
         return filters?.category_depth1 ? { category: filters.category_depth1 } : {}
      }
      return filters?.category ? { category: filters.category } : {}
   }

   const useFetchBody = () => {
      if (props?.inventoryFetchBody?.url) {
         return props?.inventoryFetchBody
      }
      return prodFetchBody
   }

   const { data, isLoading, refetch } = useQuery({
      queryKey: [qKey.product, JSON.stringify([pagination.pageSize, pagination.pageIndex, search, filters, sort])], //JSON.stringify(pagination)
      queryFn: () =>
         request({
            ...useFetchBody(),
            searchParams: {
               size: pagination?.pageSize,
               page: pagination?.pageIndex + 1,
               search: search,
               ...setCategoryToUrl(),
               // ...(filters?.brand ? { brand: filters.brand } : {}),
               ...(filters?.collection ? { collection: filters.collection } : {}),
               ...(filters?.min_price ? { [`price[min]`]: filters.min_price } : {}),
               ...(filters?.max_price ? { [`price[max]`]: filters.max_price } : {}),
               ...(filters?.min_stock ? { [`stock[min]`]: filters.min_stock } : {}),
               ...(filters?.max_stock ? { [`stock[max]`]: filters.max_stock } : {}),
               ...JSON.parse(filters?.properties ?? '{}'),
               ...convertSort(sort),
            },
         }),
      onSuccess: (resdata) => {
         props?.onSuccess?.()
         setPagination({ pageSize: resdata.meta?.size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.itemCount })
      },
   })

   const { data: category } = useQuery({
      queryKey: [`category/find`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'category/dictionary',
         }),
   })

   const { data: collection = [] } = useQuery({
      queryKey: [`${qKey.collection}/search`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'collection/search',
            method: 'post',
         }),
   })

   const { data: brandData } = useQuery({
      queryKey: [`brand/find`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'brand',
            searchParams: { size: 50, page: 1 },
         }),
   })

   const filterAsset = {
      category: category?.filter((item) => item._source?.path !== '')?.map((item) => ({ value: item._source?.path, label: item._source?.translations['mn']?.name, ...item?._source })) ?? [],
      brand: brandData?.map((item) => ({ value: item._source?.slug, label: item._source?.name, key: item?._id, image: item._source?.image })) ?? [],
      collection: collection?.map((item) => ({ value: item._id, label: item._source?.name })) ?? [],
   }

   const paramsForFilter = Object.keys(filters).filter((key) => !excludedKeys.includes(key))

   const renderFilters = () => {
      return paramsForFilter?.map((item, index) => {
         return (
            <div className={`filtered_button ${item === 'max_price' ? `price_button` : ``}`} key={index}>
               {item === 'max_price' ? (
                  <span className="price_inp">
                     {`${CommaPrice(filters?.['min_price'])}₮`} <BsArrows /> {`${CommaPrice(filters?.[item])}₮`}
                  </span>
               ) : item === 'max_stock' ? (
                  <span className="price_inp">
                     Ү: {filters?.['min_stock']} <BsArrows /> {filters?.[item]}
                  </span>
               ) : (
                  <div className="one_line">
                     {item === 'properties' ? (
                        <div className="props">
                           <LuListFilter />
                           Үзүүлэлтүүд
                        </div>
                     ) : item === 'category_depth1' ? (
                        filterAsset[`category`]?.find((element) => element.value === filters[item])?.label
                     ) : (
                        filterAsset[item]?.find((element) => element.value === filters[item])?.label
                     )}
                  </div>
               )}

               <IoMdCloseCircle
                  onClick={() => {
                     if (item === 'max_price') {
                        delete filters['min_price']
                     }
                     delete filters[item]
                     setFilters({ ...filters }) // Update the filters state
                  }}
                  className="custom_icon"
               />
            </div>
         )
      })
   }

   const searchValue = (value) => {
      setSearch(value)
      if (value) {
         setPagination((prev) => ({ ...prev, pageIndex: 0 }))
         setFilters({ ...filters, search: value })
      }
   }

   const FilterActionComponent = ({ setIsOpen }) => {
      return (
         <StyledAction>
            {renderFilters()}
            {paramsForFilter?.length > 0 && (
               <div onClick={() => setFilters({})} className="filtered_button v2">
                  <IoMdCloseCircle /> Цэвэрлэх
               </div>
            )}
            <Button disabled={isLoading} sizes="sm" variant="default" fullradius onClick={() => setIsOpen(true)} className="action" icon={<LuListFilter />}>
               Шүүх
            </Button>
         </StyledAction>
      )
   }

   return {
      pagination,
      setPagination,
      search,
      // FilterDialogComponent,
      FilterActionComponent,
      filterAsset,
      searchValue,
      paramsForFilter,
      isLoading,
      data,
      refetch,
      filters,
      setFilters,
      setSort,
      sort,
   }
}

const StyledAction = styled.div`
   display: flex;
   align-items: center;
   gap: 14px;
   .filtered_button {
      max-width: 120px;
      width: max-content;
      border-radius: 50px;
      padding: 6px 10px;
      border: 1px solid ${(props) => props.theme.borderColor};
      background-color: ${(props) => props.theme.lightMainColor};
      color: ${(props) => props.theme.mainColor};
      position: relative;
      display: flex;
      align-items: center;
      gap: 6px;
      .props {
         display: flex;
         align-items: center;
         gap: 6px;
      }
      .custom_icon {
         position: absolute;
         right: -6px;
         top: -40%;
         opacity: 0;
         scale: 0.5;
         transition: all 0.2s ease;
         cursor: pointer;
         font-size: 20px;
         color: red;
         &:hover {
            color: ${(props) => props.theme.dangerColor};
         }
      }
      &:hover {
         .custom_icon {
            opacity: 1;
            scale: 1;
         }
      }
   }
   .price_button {
      max-width: 400px;
      .price_inp {
         display: flex;
         gap: 10px;
         align-items: center;
         svg {
            font-size: 16px;
            color: ${(props) => props.theme.lightTextColor};
         }
      }
   }
   .v2 {
      cursor: pointer;
      &:hover {
         background-color: ${(props) => props.theme.bgHover};
      }
      svg {
         font-size: 16px;
      }
   }
`
