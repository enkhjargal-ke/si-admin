import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from 'components/layouts/Header'
import { useQuery, useMutation } from '@tanstack/react-query'
import EmptyState from 'components/EmptyState'
import { useForm } from 'react-hook-form'
import useCustomSearchParams from 'utils/hooks/CustomSearchParams'
import { Table, Dialog, ImageHolder, TooltipComponent, Button } from 'components/custom'
import request from 'utils/request'
import Brands from './container/Brands'
import { qKey } from 'utils/config/queryKeys'
import DeleteContent from 'components/DeleteContent'
import { CommaPrice } from 'utils/CellRenders'
import { ProductAdd } from 'components/svgs/advanced'
import { PiEyeLight, PiEyeSlashLight } from 'react-icons/pi'
import { LuListFilter } from 'react-icons/lu'
import messageAlert from 'utils/MessageAlert'
import styled from 'styled-components'
import ContentImage from 'components/ImageContent'
import { RiArrowRightSLine } from 'react-icons/ri'
import { permissionKey } from 'components/PermissionWrapper'

import {
   SelectCategory,
   // AdditionalInfo,
   // SEO,
   // // Tags, // delete hii
   // TagList,
   // VariantOptions,
   // Variants,
   // // ShowUnit,
   // Properties,
   // MainDescription,
} from './container'
// import UseBardAi from 'components/UseBardAi';

const defaultpag = { pageSize: 8, pageIndex: 0 }

export const prodFetchBody = {
   fullResponse: true,
   mainUrl: window.urls.product,
   url: 'product/search',
}

// const formatter = Intl.DateTimeFormat('mn')

const Products = (props) => {
   const [filters, setFilters] = useCustomSearchParams()
   const [isOpen, setIsOpen] = useState(false)

   const [confirm, setConfirm] = useState({ isOpen: false, id: '' })
   const [pagination, setPagination] = useState(defaultpag)
   const [search, setSearch] = useState('')

   const filterReturn = () => {
      delete filters._tempCategoryId
      return filters ?? {}
   }

   const { data, isLoading, refetch } = useQuery({
      queryKey: [qKey.product, JSON.stringify([pagination.pageSize, pagination.pageIndex, search, filters])], //JSON.stringify(pagination)
      queryFn: () =>
         request({
            ...prodFetchBody,
            searchParams: {
               size: pagination?.pageSize,
               page: pagination?.pageIndex + 1,
               search: search,
               ...filterReturn(),
            },
         }),
      onSuccess: (resdata) => {
         setPagination({ pageSize: resdata.meta?.size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.itemCount })
      },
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

   // Dialog

   //*** PRODUCT DETAIL DEER VARIANT NEMEHDEE DELETE HIIJ CHADAHGUI BN
   return (
      <>
         <Header protectedKey={permissionKey.ecom_product_create} headerAsset={props?.headerAsset} title={props.name} onClick={() => navigate('new')} btntext="Бүтээгдэхүүн оруулах" />
         {!search && data?.data?.hits?.hits?.length === 0 && Object.keys(filters)?.length === 0 ? (
            <EmptyState icon={<ProductAdd />} action={() => navigate('new')} title="Анхны бүтээгдэхүүн үүсгэх" actionTitle={`Шинэ бүтээгдэхүүн`} />
         ) : (
            <Table
               // hideHead
               isScroll
               action={handle}
               headAction={
                  <Button variant="default" fullradius onClick={() => setIsOpen(true)} className="action" icon={<LuListFilter />}>
                     Шүүх
                  </Button>
               }
               loading={isLoading}
               columns={columnDef}
               data={data?.data?.hits?.hits?.map((item) => ({ id: item._id, ...item?._source })) ?? []}
               setSearch={(val) => (setSearch(val), setPagination((prev) => ({ ...prev, pageIndex: 0 })))}
               searchValue={search}
               manualPagination
               pagination={pagination}
               setPagination={setPagination}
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
         <Dialog drawer title="Шүүх" open={isOpen} onCancel={(e) => setIsOpen(e)} hideOverlay>
            <FilterComponent filters={filters} setFilters={setFilters} />
         </Dialog>
      </>
   )
}

export default Products

const initial = {
   _tempCategoryId: '',
   category: '',
   brandId: '',
   /// collection oor bhgu bga
}

const FilterComponent = ({ filters, setFilters }) => {
   const { setValue, watch, control, reset } = useForm({ mode: 'onChange', defaultValues: initial })
   const filterData = watch()

   useQuery({
      enabled: filterData._tempCategoryId !== '',
      queryKey: [`category/find`, filterData?._tempCategoryId],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `category/${filterData?._tempCategoryId}`,
         }),
      onSuccess: (resdata) => {
         setValue('category', resdata?._source?.path)

         setValue('_tempCategoryId', resdata?._id)
      },
   })

   useEffect(() => {
      if (filterData._tempCategoryId === '' || filterData._tempCategoryId === undefined) {
         setValue('category', '')
      }
   }, [filterData._tempCategoryId])

   useEffect(() => {
      reset(filters)
   }, [])

   useEffect(() => {
      let values = {}
      Object.keys(filterData ?? {}).forEach((item) => {
         if (filterData[item] !== '' && filterData[item] !== 'undefined') {
            values[item] = filterData[item]
         }
      })
      setFilters(values)
   }, [filterData?.brandId, filterData?.category])

   return (
      <StyledFilterContent>
         <SelectCategory control={control} name="_tempCategoryId" isUpdate={false} fromFilter={true} />
         <div className="row">
            <Brands setValue={setValue} product={watch()} />
         </div>
      </StyledFilterContent>
   )
}

const StyledFilterContent = styled.div`
   padding: 25px;
   .row {
      margin-bottom: 25px;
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
   },
   {
      header: 'Бүтээгдэхүүний нэр',
      accessorKey: 'name',
      enableHiding: false,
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
      defaultHide: true,
   },
   {
      header: 'SKU',
      accessorKey: 'sku',
      defaultHide: true,
   },
   {
      header: 'Төлөв',
      accessorKey: 'isPublished',
      size: 50,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         return <StyledStatus isAction={row.original?.rowAction}>{getValue() ? <PiEyeLight /> : <PiEyeSlashLight />}</StyledStatus>
      },
      // defaultHide: true,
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
`
