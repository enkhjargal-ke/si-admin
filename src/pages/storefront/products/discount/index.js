import React, { useState } from 'react'
import Header from 'components/layouts/Header'
import request from 'utils/request'
import { useQuery, useMutation } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import { Dialog, Table, Tabs, TagActive } from 'components/custom'
import { CommaPrice } from 'utils/CellRenders'
import DeleteContent from 'components/DeleteContent'
import { useNavigate } from 'react-router-dom'
import { StyledPrice } from '..'
import { permissionKey } from 'components/PermissionWrapper'
import { formatDateToCustomISO } from 'utils/config/CustomTimeZone'

const defaultpag = { pageSize: 10, pageIndex: 0 }

const discountTypes = [
   {
      label: 'Идэвхтэй',
      key: 'LIVE',
   },
   {
      label: 'Эхлээгүй',
      key: 'NOTSTARTED',
   },
   {
      label: 'Дууссан',
      key: 'EXPIRED',
   },
]

const initialSort = { id: 'startAt', desc: true }

const Discount = (props) => {
   const [confirm, setConfirm] = useState({ isOpen: false, id: '' })
   const navigate = useNavigate()
   const [search, setSearch] = useState('')
   const [sort, setSort] = useState([initialSort])

   const [current, setCurrent] = useState('LIVE')
   const [pagination, setPagination] = useState(defaultpag)
   const { isLoading, data, refetch, isRefetching } = useQuery({
      queryKey: [qKey.discount, JSON.stringify([pagination.pageSize, pagination.pageIndex, current, sort, search])],
      queryFn: () =>
         request({
            url: `discount`,
            fullResponse: true,
            mainUrl: window.urls.product,
            searchParams: { size: pagination?.pageSize, page: pagination?.pageIndex + 1, state: current, ...convertSort(sort), query: search },
         }),
      onSuccess: (resdata) => {
         // console.log(resdata, "-------->resdata1")
         setPagination({ pageSize: resdata.meta?.size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.itemCount })
      },
   })

   const { mutate, isLoading: updateLoad } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            url: `discount/${body.id}`,
            method: 'delete',
            successAlert: true,
         }),
      onSuccess: () => {
         refetch()
         handle(false, 'delete')
      },
   })

   function convertSort(sortData) {
      if (sortData?.[0]) {
         return { sort: `${sortData?.[0].id}:${sortData?.[0].desc ? `desc` : `asc`}` }
      }
      return {}
   }

   const handle = (isOpen, type, data) => {
      if (type === 'delete') {
         setConfirm({ id: data?.id, isOpen: isOpen })
         return
      }
      navigate(type === 'add' ? `create` : data.id)
      // setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   }
   // ?number=100
   return (
      <>
         <Header protectedKey={permissionKey.ecom_discount_create} headerAsset={props?.headerAsset} onClick={() => handle(true, 'add', {})} title={props.name} />

         <Tabs
            items={discountTypes}
            activeKey={current}
            onChange={(e) => {
               setCurrent(e)
            }}
         />

         <Table
            loading={isLoading || isRefetching}
            columns={columnDef}
            action={handle}
            data={data?.data?.map((item) => ({ id: item?._id, ...item?._source }))}
            manualPagination
            // hideSearch
            pagination={pagination}
            searchValue={search}
            setSearch={setSearch}
            setPagination={setPagination}
            manualSorting
            sort={sort}
            setSort={setSort}
            searchPlaceHolder="Нэрээр хайх..."
         />

         <Dialog padding={`25px 25px`} width={600} title={props.name} open={confirm.isOpen} onCancel={() => setConfirm((prev) => ({ ...prev, isOpen: false }))}>
            <DeleteContent
               protectedKey={permissionKey.ecom_product_delete}
               handle={() => mutate({ id: confirm.id })}
               modal={(e) => setConfirm({ id: '', isOpen: e })}
               isLoading={updateLoad}
            />
         </Dialog>
      </>
   )
}

export default Discount

const columnDef = [
   {
      header: 'Хуудасны нэр',
      accessorKey: 'name',
      enableSorting: false,
   },
   {
      header: 'Тайлбар',
      accessorKey: 'description',
      enableSorting: false,
   },
   {
      header: 'Хөнгөлөлтийн дүн',
      accessorKey: 'amount',
      cell: ({ getValue }) => {
         return (
            <StyledPrice>
               {CommaPrice(getValue())} <span className="price">₮</span>
            </StyledPrice>
         )
      },
   },
   {
      header: 'Эхлэх огноо',
      accessorKey: 'startAt',
      cell: ({ getValue }) => {
         return formatDateToCustomISO(new Date(getValue()))?.slice(0, 16)?.replace('T', ' / ')
      },
   },
   {
      header: 'Дуусах огноо',
      accessorKey: 'endAt',
      cell: ({ getValue }) => {
         return formatDateToCustomISO(new Date(getValue()))?.slice(0, 16)?.replace('T', ' / ')
      },
   },
   {
      header: 'Бүтээгдэхүүний тоо',
      accessorKey: 'productIds',
      cell: ({ row }) => {
         return <TagActive>{row.original.productIds.length}</TagActive>
      },
      enableSorting: false,
   },
]
