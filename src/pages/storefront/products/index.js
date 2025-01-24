import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from 'components/layouts/Header'
import { useQuery, useMutation } from '@tanstack/react-query'
import EmptyState from 'components/EmptyState'
import { formatDateToCustomISO } from 'utils/config/CustomTimeZone'
import useCustomSearchParams from 'utils/hooks/CustomSearchParams'
import { Table, Dialog, ImageHolder, TooltipComponent, Button, TagActive } from 'components/custom'
import request from 'utils/request'
// import Brands from './container/Brands'
import { LiaArrowLeftSolid } from 'react-icons/lia'
import { qKey } from 'utils/config/queryKeys'
import DeleteContent from 'components/DeleteContent'
import CartButton from './purchase/CartButton'
import { CommaPrice } from 'utils/CellRenders'
import { BsArrows } from 'react-icons/bs'
import { ProductAdd } from 'components/svgs/advanced'
import { AiOutlineShoppingCart } from 'react-icons/ai'
import { PiEyeLight, PiEyeSlashLight } from 'react-icons/pi'
import { LuListFilter } from 'react-icons/lu'
import messageAlert from 'utils/MessageAlert'
import styled from 'styled-components'
import ContentImage from 'components/ImageContent'
import { RiArrowRightSLine } from 'react-icons/ri'
import { permissionKey } from 'components/PermissionWrapper'
import { IoMdCloseCircle } from 'react-icons/io'
import Productfilters from './component/ProductFilter'
import POSCheckout from './purchase/POSCheckout'

// import {
//    SelectCategory,
//    // AdditionalInfo,
//    // SEO,
//    // // Tags, // delete hii
//    // TagList,
//    // VariantOptions,
//    // Variants,
//    // // ShowUnit,
//    // Properties,
//    // MainDescription,
// } from './container'
// import UseBardAi from 'components/UseBardAi';

const defaultpag = { pageSize: 10, pageIndex: 0 }
const initialSort = { id: 'updatedAt', desc: true }

export const prodFetchBody = {
   fullResponse: true,
   mainUrl: window.urls.product,
   url: 'product/search',
}

// const formatter = Intl.DateTimeFormat('mn')
const Products = (props) => {
   const [sort, setSort] = useState([initialSort])
   const [filters, setFilters] = useCustomSearchParams()
   const [isOpen, setIsOpen] = useState(false)
   const [confirm, setConfirm] = useState({ isOpen: false, id: '' })
   const [pagination, setPagination] = useState(defaultpag)
   const [search, setSearch] = useState('')
   const excludedKeys = ['pageIndex', 'pageSize', 'min_price', 'search', 'pos_checkout'] //'max_price', 'min_price',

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

   const { data, isLoading, refetch } = useQuery({
      queryKey: [qKey.product, JSON.stringify([pagination.pageSize, pagination.pageIndex, search, filters, sort])], //JSON.stringify(pagination)
      queryFn: () =>
         request({
            ...prodFetchBody,
            searchParams: {
               size: pagination?.pageSize,
               page: pagination?.pageIndex + 1,
               search: search,
               ...setCategoryToUrl(),
               ...(filters?.brand ? { brand: filters.brand } : {}),
               ...(filters?.collection ? { collection: filters.collection } : {}),
               ...(filters?.min_price ? { [`price[min]`]: filters.min_price } : {}),
               ...(filters?.max_price ? { [`price[max]`]: filters.max_price } : {}),
               ...JSON.parse(filters?.properties ?? '{}'),
               ...convertSort(sort),
            },
         }),
      onSuccess: (resdata) => {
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

   const { mutate, isLoading: updateLoad } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: 'delete',
            url: `product/${body.id}`,
         }),
      onSuccess: () => {
         setConfirm({ isOpen: false, id: '' })
         messageAlert('Хүсэлт амжилттай')
         if (pagination.pageIndex > 0) {
            setPagination(defaultpag)
            return
         }
         refetch()
      },
   })

   const navigate = useNavigate()

   const handle = (isOpen, type, data) => {
      if (type === 'delete') {
         setConfirm({ isOpen: isOpen, id: data.id })
         return
      }
      navigate(`${data.id}`)
   }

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

   // console.log(data, '---------->data')
   // console.log(filterAsset, '---------->filterAsset')

   //*** PRODUCT DETAIL DEER VARIANT NEMEHDEE DELETE HIIJ CHADAHGUI BN

   const navCheckout = () => {
      if (filters?.pos_checkout) {
         delete filters['pos_checkout']
         setFilters({ ...defaultpag })
         return
      }
      setFilters({
         ...defaultpag,
         pos_checkout: true,
      })
   }
   
   return (
      <StyledProduct>
         {!filters?.pos_checkout && <CartButton navCheckout={navCheckout} />}

         <Header
            protectedKey={permissionKey.ecom_product_create}
            headerAsset={filters?.pos_checkout ? `` : props?.headerAsset}
            title={props.name}
            onClick={filters?.pos_checkout ? null : () => navigate('new')}
            btntext="Бүтээгдэхүүн нэмэх"
            headAction={
               <Button variant="secondary" icon={filters?.pos_checkout ? <LiaArrowLeftSolid /> : <AiOutlineShoppingCart />} onClick={navCheckout}>
                  {filters?.pos_checkout ? `Бүтээгдэхүүний жагсаалт` : `Захиалга хийх`}
               </Button>
            }
         />
         {!search && data?.data?.hits?.hits?.length === 0 && paramsForFilter?.length < 1 ? (
            <EmptyState icon={<ProductAdd />} action={() => navigate('new')} title="Анхны бүтээгдэхүүн үүсгэх" actionTitle={`Шинэ бүтээгдэхүүн`} />
         ) : filters?.pos_checkout ? (
            <POSCheckout data={data} />
         ) : (
            <Table
               // hideHead
               isScroll
               action={handle}
               headAction={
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
               }
               columnCacheKey="product"
               loading={isLoading}
               columns={columnDef}
               data={data?.data?.hits?.hits?.map((item) => ({ id: item._id, ...item?._source })) ?? []}
               setSearch={(val) => searchValue(val)}
               searchValue={search}
               manualPagination
               pagination={pagination}
               setPagination={setPagination}
               manualSorting
               sort={sort}
               setSort={setSort}
               // protectedKey={permissionKey.ecom_product_update}
            />
         )}
         <Dialog open={confirm.isOpen} onCancel={(e) => setConfirm((prev) => ({ ...prev, isOpen: e }))}>
            <DeleteContent
               protectedKey={permissionKey.ecom_product_delete}
               handle={() => mutate({ id: confirm.id })}
               modal={(e) => setConfirm({ id: '', isOpen: e })}
               isLoading={updateLoad}
            />
         </Dialog>
         {/* hideOverlay */}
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
            />
         </Dialog>
      </StyledProduct>
   )
}

export default Products

const StyledProduct = styled.div`
   margin-bottom: 80px;
`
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
         gap: 8px;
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

const columnDef = [
   {
      header: 'Зураг',
      accessorKey: 'image',
      size: 80,
      cell: ({ getValue }) => {
         return (
            <TooltipComponent padding="0px" borderRadius="50%" side="top" sideOffset={10} width="200px" content={<ContentImage value={getValue()} />}>
               <StyledImage>
                  <img src={getValue() ? getValue() : ImageHolder} alt="img" />
               </StyledImage>
            </TooltipComponent>
         )
      },
      enableHiding: false,
      enableSorting: false,
   },
   {
      header: 'Бүтээгдэхүүний нэр',
      accessorKey: 'name',
      enableHiding: false,
      enableSorting: false,
   },
   {
      header: 'Үндсэн үнэ',
      accessorKey: 'price',
      size: 100,
      cell: ({ getValue }) => {
         return (
            <StyledPrice>
               <span className="price">₮</span> {CommaPrice(getValue())}
            </StyledPrice>
         )
      },
      enableHiding: false,
   },
   {
      header: 'Өөрчлөгдсөн огноо',
      accessorKey: 'updatedAt',
      cell: ({ getValue }) => formatDateToCustomISO(new Date(getValue()))?.slice(0, 16)?.replace('T', ' / '),
   },
   {
      header: 'Үлдэгдэл',
      accessorKey: 'stock',
      size: 80,
      cell: ({ getValue }) => {
         return <StyledPrice>{getValue()}</StyledPrice>
      },
      // enableSorting: false,
   },

   {
      header: 'Хөнгөлөлт',
      accessorKey: 'discount',
      size: 100,
      cell: ({ getValue }) => {
         return (
            <StyledPrice>
               <span className="price">₮</span> {CommaPrice(getValue()?.amount)}
            </StyledPrice>
         )
      },
      enableSorting: false,
      defaultHide: true,
   },
   {
      header: 'Брэнд',
      accessorKey: 'brand',
      size: 100,
      cell: ({ getValue }) => {
         return getValue()?.name ? (
            <StyledBrand>
               <TooltipComponent padding="0px" borderRadius="50%" side="top" sideOffset={10} width="200px" content={<ContentImage value={getValue()?.image} />}>
                  <StyledImages>
                     <img src={getValue()?.image ? getValue()?.image : ImageHolder} alt="img" />
                  </StyledImages>
               </TooltipComponent>
               <div className="name one_line">{getValue()?.name}</div>
            </StyledBrand>
         ) : null
      },
      defaultHide: true,
      enableSorting: false,
   },
   {
      header: 'Ангилал',
      accessorKey: 'categories',
      cell: ({ getValue }) => {
         return (
            <StyledCategory>
               {getValue()?.map((item, index) => {
                  return (
                     <div className="item" key={index}>
                        {item.name} {getValue()?.length !== index + 1 && <RiArrowRightSLine />}
                     </div>
                  )
               })}
            </StyledCategory>
         )
      },
      enableSorting: false,
      // defaultHide: true,
   },
   {
      header: 'SKU',
      accessorKey: 'sku',
      defaultHide: true,
      enableSorting: false,
   },

   {
      header: 'Үүсгэсэн огноо',
      accessorKey: 'createdAt',
      // cell: ({ getValue }) => getValue()?.slice(0, 16)?.replace('T', ' / ') ?? '',
      cell: ({ getValue }) => formatDateToCustomISO(new Date(getValue()))?.slice(0, 16)?.replace('T', ' / '),
      defaultHide: true,
   },

   {
      header: 'Нэмэлт зурагнууд',
      accessorKey: 'images',
      size: 100,
      cell: ({ getValue }) => {
         return (
            <StyledImages>
               {getValue()?.length === 0 ? (
                  <img src={ImageHolder} alt="img" />
               ) : (
                  getValue()
                     ?.slice(0, 3)
                     ?.map((item, index) => {
                        return (
                           <TooltipComponent padding="0px" borderRadius="50%" side="bottom" sideOffset={10} width="200px" key={index} content={<ContentImage value={item} />}>
                              <img key={index} src={item} alt="img" />
                           </TooltipComponent>
                        )
                     })
               )}
            </StyledImages>
         )
      },
      defaultHide: true,
      enableSorting: false,
   },
   {
      header: 'Төлөв',
      accessorKey: 'isPublished',
      size: 50,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         return <StyledStatus isAction={row.original?.rowAction}>{getValue() ? <PiEyeLight /> : <PiEyeSlashLight className="inactive" />}</StyledStatus>
      },
      // defaultHide: true,
   },
   {
      header: 'Эрэмбэлэх эсэх',
      accessorKey: 'toggleSortOrder',
      // size: 100,
      enableSorting: false,
      defaultHide: true,
      cell: ({ getValue }) => {
         return <TagActive isActive={getValue()}>{getValue() ? 'Тийм' : 'Үгүй'}</TagActive>
      },
      // defaultHide: true,
   },
   {
      header: 'Эрэмбэ',
      accessorKey: 'order',
      enableSorting: true,
      defaultHide: true,
   },
]

const StyledBrand = styled.div`
   display: flex;
   align-items: center;
   gap: 8px;
   .name {
      font-weight: 500;
      color: ${(props) => props.theme.lightTextColor};
   }
`

const StyledCategory = styled.div`
   display: flex;
   align-items: center;
   gap: 6px;
   .item {
      display: flex;
      align-items: center;
      gap: 6px;
   }
   svg {
      font-size: 16px;
      color: ${(props) => props.theme.lightTextColor};
   }
`

export const StyledPrice = styled.div`
   display: flex;
   align-items: flex-end;
   // justify-content: flex-end;
   gap: 6px;
   font-weight: ${(props) => props.theme.fontSemiBold};
   font-size: ${(props) => props.theme.fs};
   .price {
      font-weight: 300;
      color: ${(props) => props.theme.lightTextColor};
      font-size: ${(props) => props.theme.fs2};
      opacity: 0.8;
   }
`

const StyledImages = styled.div`
   display: flex;
   align-items: center;
   gap: 5px;
   img {
      border-radius: 50%;
      width: 30px;
      height: 30px;
      min-width: 30px;
      overflow: hidden;
      object-fit: cover;
   }
`

const StyledImage = styled.div`
   display: grid;
   place-items: center;
   img {
      border-radius: ${(props) => props.theme.halfBorderRadius};
      width: 35px;
      height: 35px;
      overflow: hidden;
      object-fit: cover;
   }
`

const StyledStatus = styled.div`
   display: flex;
   justify-content: start;
   svg {
      color: ${(props) => props.theme.mainColor};
      font-size: 19px;
      cursor: pointer;
      &:hover {
         opacity: 0.8;
      }
   }
   .inactive {
      color: ${(props) => props.theme.lightTextColor};
   }
`
