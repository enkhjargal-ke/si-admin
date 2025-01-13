import React, { useMemo, useState } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import styled from 'styled-components'
import { VirtualTable } from 'components/custom'
import { useController } from 'react-hook-form'
import { DebouncedInput } from 'components/custom/Table'
import { IoMdAdd } from 'react-icons/io'
import { GoTrash } from 'react-icons/go'
import { columnDefCustomer } from '../storeuser/UserList'

const SelectCustomer = ({ control, name, padding, isRow, refetch, typeid, title }) => {
   const [search, setSearch] = useState('')
   const { field } = useController({ control: control, name: name ?? 'members', defaultValue: [] })

   const { data: products, isLoading: productLoad } = useQuery({
      queryKey: [`${qKey.user}/list`],
      queryFn: () =>
         request({
            url: `admin/users`,
            mainUrl: window.urls.userservice,
            searchParams: {
               size: 10000,
               // search: search,
               sort: `createdAt:desc`,
            },
         }),
   })

   const { isLoading: membersLoading, mutate: membersMutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.userservice,
            url: `membership/member${body?.method === 'delete' ? `/${body?.id}` : ``}`,
            method: body.method,
            body: body?.data,
         }),
      onSuccess: () => {
         refetch()
      },
   })

   const addHandle = (data, type) => {
      if (type === 'add') {
         membersMutate({ method: 'post', data: { cust_id: data?.id, ms_tier_id: typeid } })
      } else {
         membersMutate({ method: 'delete', id: field.value?.find((item) => item?.cust_id === data?.id)?.id })
         //  field.onChange(field?.value?.filter((item) => item?.cust_id !== data?.id))
      }
   }

   const productList = products?.users

   const defualtList = useMemo(() => {
      return (
         productList
            ?.filter((item) => !field.value?.some((el) => el.cust_id === item.id))
            ?.filter((item) => {
               if (search?.length < 2) {
                  return item
               }
               if (item.firstName?.toLowerCase()?.includes(search.toLowerCase())) {
                  return item
               }
            }) ?? []
      )
   }, [field.value, search, productLoad])

   return (
      <StyledSelectCustomer isRow={isRow} padding={padding ?? `0px`}>
         <div className="column">
            <div className="label v2_label">
               Сонгосон {title ?? `бүтээгдэхүүн`} <span>Сонгогдсон: {field.value?.length}</span>
            </div>
            <VirtualTable
               loading={productLoad || membersLoading}
               columns={columnDefCustomer?.slice(0, -2)}
               data={productList?.filter((item) => field.value?.some((el) => el.cust_id === item.id))}
               hidePagination
               hideHead
               hideAction
               height={300}
               additionalBtn={(rowdata) => {
                  return (
                     <div onClick={() => addHandle(rowdata?.data, 'delete')} className="action">
                        <GoTrash />
                     </div>
                  )
               }}
            />
         </div>

         <div className="column">
            <div className="head_row">
               <DebouncedInput disabled={productLoad} onlyInp value={search} onChange={(value) => setSearch?.(String(value))} width="100%" placeholder="Нэрээр хайх..." />
               <span>Нийт: {defualtList?.length}</span>
            </div>
            <VirtualTable
               loading={productLoad || membersLoading}
               // height={435}
               height={300}
               columns={columnDefCustomer?.slice(0, -2)}
               data={productList
                  ?.filter((item) => !field.value.some((el) => el.cust_id === item.id))
                  ?.filter((item) => {
                     if (search?.length < 2) {
                        return item
                     }
                     if (item.firstName?.toLowerCase()?.includes(search.toLowerCase())) {
                        return item
                     }
                  })}
               additionalBtn={(rowdata) => {
                  return (
                     <div onClick={() => addHandle(rowdata?.data, 'add')} className="action">
                        <IoMdAdd />
                     </div>
                  )
               }}
               hideAction
            />
         </div>
      </StyledSelectCustomer>
   )
}

export default SelectCustomer

const StyledSelectCustomer = styled.div`
   display: grid;
   grid-template-columns: ${(props) => (props.isRow ? `1fr 1fr` : `1fr`)};
   gap: 30px;
   margin-top: 8px;
   padding: ${(props) => props.padding};
   padding-bottom: 25px;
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
      .head_row {
         display: flex;
         align-items: center;
         justify-content: space-between;
         margin-bottom: 12px;
      }
      .v2_label {
         color: ${(props) => props.theme.mainColor};
      }
      // .scrollable {
      //    height: 494px;
      //    overflow-y: auto;
      // }
   }
`
