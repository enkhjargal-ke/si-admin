import React, { useState } from 'react'
import Header from 'components/layouts/Header'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { Table } from 'components/custom'
import { useNavigate, useParams } from 'react-router-dom'
import { formatDateToCustomISO } from 'utils/config/CustomTimeZone'

const index = (props) => {
   const { storeid } = useParams()
   const navigate = useNavigate()
   const [pagination, setPagination] = useState({ pageSize: 10, pageIndex: 0 })

   const { isLoading, data = [] } = useQuery({
      queryKey: ['coupons', { ...pagination, storeid: storeid }],
      queryFn: () => request({ mainUrl: window.urls.order, url: `coupon-config?page=${pagination.pageIndex + 1}&size=${pagination.pageSize}&web_id=${storeid}`, fullResponse: true }),
      onSuccess: (result) => {
         setPagination({ pageIndex: result.meta.page - 1, pageSize: result.meta.size, total: result.meta.itemCount })
      },
   })

   return (
      <>
         <Header onClick={() => navigate('create')} btntext={`${props.name} үүсгэх`} headerAsset={props?.headerAsset} title={props.name} />
         <Table
            loading={isLoading}
            columns={columnDef}
            hideSearch
            action={(_, __, data) => navigate(`${data?.id}`)}
            data={data?.data}
            manualPagination
            pagination={pagination}
            hideActionType="delete"
            setPagination={setPagination}
            // headAction={<Button sizes='sm' onClick={() => handle(true, 'add')} fullradius icon={<IoAdd />} variant="primary">Нэмэх</Button>}
         />
      </>
   )
}

export default index

const columnDef = [
   {
      header: 'Купоны нэр',
      accessorKey: 'coupon_name',
   },
   {
      header: 'Төрөл',
      accessorKey: 'coupon_type',
   },
   {
      header: 'Дүн',
      accessorKey: 'discount_value',
   },
   {
      header: 'Үүсгэсэн',
      accessorKey: 'created_at',
      cell: ({ getValue }) => {
         return formatDateToCustomISO(new Date(getValue()))?.slice(0, 16)?.replace('T', ' / ')
      },
   },
]
