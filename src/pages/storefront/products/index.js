import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from 'components/layouts/Header'
import { useMutation } from '@tanstack/react-query'
import EmptyState from 'components/EmptyState'
import { formatDateToCustomISO } from 'utils/config/CustomTimeZone'
import { Table, Dialog, ImageHolder, TooltipComponent, Button, TagActive } from 'components/custom'
import request from 'utils/request'
// import Brands from './container/Brands'
import DeleteContent from 'components/DeleteContent'
import CartButton from './purchase/CartButton'
import { CommaPrice } from 'utils/CellRenders'
import { ProductAdd } from 'components/svgs/advanced'
import { AiOutlineShoppingCart } from 'react-icons/ai'
import { PiEyeLight, PiEyeSlashLight } from 'react-icons/pi'
import messageAlert from 'utils/MessageAlert'
import styled from 'styled-components'
import ContentImage from 'components/ImageContent'
import { RiArrowRightSLine } from 'react-icons/ri'
import { permissionKey } from 'components/PermissionWrapper'
import { useProductsFilterSearch, FilterDialogComponent, defaultpag } from './component/UseProductsFilters'
// import {
//    SelectCategory,
//    // AdditionalInfo,
//    // SEO,
//    // TagList,
//    // VariantOptions,
//    // Variants,
//    // // ShowUnit,
//    // Properties,
//    // MainDescription,
// } from './container'
// import UseBardAi from 'components/UseBardAi';

const Products = (props) => {
   const { sort, setSort, pagination, setPagination, filterAsset, search, FilterActionComponent, searchValue, paramsForFilter, isLoading, data, refetch, filters, setFilters } =
      useProductsFilterSearch()

   const [isOpen, setIsOpen] = useState(false)
   const [confirm, setConfirm] = useState({ isOpen: false, id: '' })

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

   return (
      <StyledProduct>
         <CartButton />
         <Header
            protectedKey={permissionKey.ecom_product_create}
            headerAsset={props?.headerAsset}
            title={props.name}
            onClick={() => navigate('new')}
            btntext="Бүтээгдэхүүн нэмэх"
            headAction={
               <Button variant="secondary" icon={<AiOutlineShoppingCart />} onClick={() => navigate('checkout')}>
                  Захиалга хийх
               </Button>
            }
         />
         {!search && data?.data?.hits?.hits?.length === 0 && paramsForFilter?.length < 1 ? (
            <EmptyState icon={<ProductAdd />} action={() => navigate('new')} title="Анхны бүтээгдэхүүн үүсгэх" actionTitle={`Шинэ бүтээгдэхүүн`} />
         ) : (
            <Table
               // hideHead
               isScroll
               action={handle}
               headAction={<FilterActionComponent setIsOpen={setIsOpen} />}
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
         <FilterDialogComponent {...{ isOpen, setIsOpen, data, filterAsset, isLoading, filters, setFilters }} />
      </StyledProduct>
   )
}

export default Products

const StyledProduct = styled.div`
   margin-bottom: 80px;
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
