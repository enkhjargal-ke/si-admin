import React, { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import styled from 'styled-components'
import { Table, ImageHolder } from 'components/custom'
import { useController } from 'react-hook-form'
import { DebouncedInput } from 'components/custom/Table'
import { IoMdAdd } from 'react-icons/io'
import { GoTrash } from 'react-icons/go'
import { CommaPrice } from 'utils/CellRenders'

const SelectProduct = ({ control, name, padding, isRow }) => {
   const [search, setSearch] = useState('')
   const { field } = useController({ control: control, name: name ?? 'productIds', defaultValue: [] })
   const { data: products, isLoading: productLoad } = useQuery({
      queryKey: [`${qKey.product}/search`],
      queryFn: () =>
         request({
            url: `product/search`,
            mainUrl: window.urls.product,
            searchParams: {
               size: 1000,
               // search: search,
               sort: `createdAt:desc`,
            },
         }),
      onSuccess: () => {},
   })

   const addHandle = (data, type) => {
      if (type === 'add') {
         field.onChange([...field.value, data?.id])
      } else {
         field.onChange(field?.value?.filter((item) => item !== data?.id))
      }
   }

   const productList = products?.hits.hits?.map((item) => ({ id: item?._id, ...item?._source })) ?? []

   const defualtList = useMemo(() => {
      return (
         productList
            ?.filter((item) => !field.value.includes(item.id))
            ?.filter((item) => {
               if (search?.length < 2) {
                  return item
               }
               if (item.name?.toLowerCase()?.includes(search.toLowerCase())) {
                  return item
               }
            }) ?? []
      )
   }, [field.value, search, productLoad])

   return (
      <StyledSelectProduct isRow={isRow} padding={padding ?? `0px`}>
         <div className="column">
            <div className="label v2_label">
               Сонгосон бүтээгдэхүүн <span>Сонгогдсон: {productList?.filter((item) => field.value.includes(item.id))?.length}</span>
            </div>
            <div className="scrollable">
               <Table
                  loading={productLoad}
                  columns={columnDef}
                  data={productList?.filter((item) => field.value.includes(item.id))}
                  hidePagination
                  hideHead
                  hideAction
                  additionalBtn={(rowdata) => {
                     return (
                        <div onClick={() => addHandle(rowdata?.data, 'delete')} className="action">
                           <GoTrash />
                        </div>
                     )
                  }}
               />
            </div>
         </div>

         <div className="column">
            <div className="label">
               Бүтээгдэхүүний жагсаалт <span>Нийт: {defualtList?.length}</span>
            </div>
            <DebouncedInput disabled={productLoad} onlyInp={false} value={search} onChange={(value) => setSearch?.(String(value))} width="100%" sizes="md" placeholder="Нэрээр хайх..." />
            <div className="scrollable">
               <Table
                  loading={productLoad}
                  columns={columnDef}
                  data={productList
                     ?.filter((item) => !field.value.includes(item.id))
                     ?.filter((item) => {
                        if (search?.length < 2) {
                           return item
                        }
                        if (item.name?.toLowerCase()?.includes(search.toLowerCase())) {
                           return item
                        }
                     })}
                  // data={listProduct}
                  hidePagination
                  hideHead
                  hideAction
                  additionalBtn={(rowdata) => {
                     return (
                        <div onClick={() => addHandle(rowdata?.data, 'add')} className="action">
                           <IoMdAdd />
                        </div>
                     )
                  }}
               />
            </div>
         </div>
      </StyledSelectProduct>
   )
}

export default SelectProduct

const StyledSelectProduct = styled.div`
   display: grid;
   grid-template-columns: ${(props) => (props.isRow ? `1fr 1fr` : `1fr`)};
   gap: 30px;
   margin-top: 8px;
   padding: ${(props) => props.padding};
   .column {
      max-width: 100%;
      .label {
         font-size: ${(props) => props.theme.fs2};
         font-weight: ${(props) => props.theme.fontSemiBold};
         margin-bottom: 16px;
         display: flex;
         align-items: center;
         justify-content: space-between;
      }
      .v2_label {
         color: ${(props) => props.theme.mainColor};
      }
      .scrollable {
         height: 50vh;
         max-height: 50vh;
         overflow-y: auto;
      }
   }
`
const columnDef = [
   // {
   //    header: '',
   //    accessorKey: 'index',
   //    size: 20,
   //    cell: ({ row }) => {
   //       return <StyledIndex>{row.index + 1}.</StyledIndex>
   //    },
   // },
   {
      header: '',
      accessorKey: 'image',
      size: 60,
      cell: ({ getValue }) => {
         return (
            <StyledImage>
               <img src={getValue() ? getValue() : ImageHolder} alt="img" />
            </StyledImage>
         )
      },
      enableSorting: false,
   },
   {
      header: 'Нэр',
      accessorKey: 'name',
      // size: 240,
      enableSorting: false,
   },
   {
      header: 'Үнэ',
      accessorKey: 'price',
      cell: ({ getValue }) => {
         return (
            <StyledPrice>
               <span className="price">₮</span> {CommaPrice(getValue())}
            </StyledPrice>
         )
      },
      enableSorting: false,
   },
]

const StyledImage = styled.div`
   display: grid;
   place-items: center;
   img {
      border-radius: ${(props) => props.theme.halfBorderRadius};
      width: 28px;
      height: 28px;
      min-width: 28px;
      overflow: hidden;
      object-fit: cover;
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
