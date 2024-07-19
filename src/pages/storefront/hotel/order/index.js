import { useQuery } from '@tanstack/react-query'
import { Dialog, Table } from 'components/custom'
import Header from 'components/layouts/Header'
import React, { useState } from 'react'
import { PiEyeLight } from 'react-icons/pi'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import Order from '../orderCalendar/components/Order'
import Action from './Action'
const defaultpag = { pageSize: 10, pageIndex: 0 }
const initialSort = { id: 'dt_created_at', desc: true }
const index = (props) => {
   const [pagination, setPagination] = useState(defaultpag)
   const [select, setSelect] = useState({ isOpen: false, type: 'add', data: {} })
   const [sort, setSort] = useState([initialSort])

   const {
      data = [],
      isLoading,
      refetch,
   } = useQuery({
      queryKey: [`${qKey.reservation}`, pagination, sort],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: `${qKey.reservation}`,
            method: 'get',
            searchParams: {
               page: pagination?.pageIndex + 1,
               size: pagination.pageSize,
               ...convertSort(sort),
            },
         }),
   })
   function convertSort(sortData) {
      if (sortData?.[0]) {
         return { sort: `${sortData?.[0].id}:${sortData?.[0].desc ? `desc` : `asc`}` }
      }
      return {}
   }
   return (
      <>
         <Header headerAsset={props?.headerAsset} title={props.name} onClick={() => setSelect({ isOpen: true, type: 'add' })} btntext="Захиалга үүсгэх" />
         <Table
            isScroll
            loading={isLoading}
            columns={columnDef}
            data={data}
            manualPagination
            pagination={pagination}
            setPagination={setPagination}
            manualSorting
            sort={sort}
            setSort={setSort}
            hideAction
            additionalBtn={(data) => {
               return (
                  <div onClick={() => setSelect({ isOpen: true, type: 'view', data: data?.data })} className="action">
                     <PiEyeLight />
                  </div>
               )
            }}
         />

         <Dialog title={'Захиалга'} width={select?.type === 'view' ? 200 : 800} open={select.isOpen} onCancel={(e) => setSelect((prev) => ({ ...prev, isOpen: e }))}>
            {select?.type === 'add' && <Action setSelect={setSelect} refetch={refetch} />}
            {select?.type === 'view' && <Order selected={select} />}
         </Dialog>
      </>
   )
}

export default index
const columnDef = [
   {
      header: 'Захиалгын дугаар',
      accessorKey: 'order_number',
      enableHiding: false,
   },
   {
      header: 'Хэрэглэгчийн нэр',
      accessorKey: 'user_name',
      enableHiding: false,
   },
   {
      header: 'Мэйл хаяг',
      accessorKey: 'user_email',
      enableHiding: false,
   },
   {
      header: 'Дугаар',
      accessorKey: 'user_phone',
      enableHiding: false,
   },
   {
      header: 'Төлөв',
      accessorKey: 'status',
   },
   {
      header: 'Захиалгын дүн',
      accessorKey: 'pmnt_full_amount',
      // defaultHide: true,
   },
   {
      header: 'Үүсгэсэн огноо',
      accessorKey: 'dt_created_at',
      cell: ({ getValue }) => getValue()?.slice(0, 16)?.replace('T', ' / ') ?? '',
      // defaultHide: true,
   },
]
