import React, { useState } from 'react'
import Header from 'components/layouts/Header'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import { Dialog, Table } from 'components/custom'
import Action from './Action'
import { CommaPrice } from 'utils/CellRenders'
import { initialAction } from 'utils/config/enums'
import { StyledPrice } from '..'
import { permissionKey } from 'components/PermissionWrapper'

const defaultpag = { pageSize: 10, pageIndex: 0 }

const Discount = (props) => {
   const [pagination, setPagination] = useState(defaultpag)
   const [selectData, setSelectData] = useState(initialAction)
   const { isLoading, data, refetch, isRefetching } = useQuery({
      queryKey: [qKey.discount, pagination],
      queryFn: () => request({ url: `discount`, fullResponse: true, mainUrl: window.urls.product, searchParams: { size: pagination?.pageSize, page: pagination?.pageIndex + 1 } }),
      onSuccess: (resdata) => {
         // console.log(resdata, "-------->resdata1")
         setPagination({ pageSize: resdata.meta?.size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.itemCount })
      },
   })
   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   }
   // ?number=100
   return (
      <>
         <Header protectedKey={permissionKey.ecom_discount_create} headerAsset={props?.headerAsset} onClick={() => handle(true, 'add', {})} title={props.name} />
         <Table
            loading={isLoading || isRefetching}
            columns={columnDef}
            action={handle}
            data={data?.data?.map((item) => ({ id: item?._id, ...item?._source }))}
            manualPagination
            hideSearch
            pagination={pagination}
            setPagination={setPagination}
         />
         <Dialog
            padding={`${selectData?.type === 'delete' ? `25px` : `0px`} 25px`}
            width={600}
            title={props.name}
            open={selectData.isOpen}
            onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}
         >
            <Action handle={handle} refetch={refetch} selected={selectData} />
         </Dialog>
      </>
   )
}

export default Discount

const columnDef = [
   {
      header: 'Хуудасны нэр',
      accessorKey: 'name',
   },
   {
      header: 'Тайлбар',
      accessorKey: 'description',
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
         return getValue()?.slice(0, 16)?.replace('T', ' / ') ?? ''
      },
   },
   {
      header: 'Дуусах огноо',
      accessorKey: 'endAt',
      cell: ({ getValue }) => {
         return getValue()?.slice(0, 16)?.replace('T', ' / ') ?? ''
      },
   },
]
