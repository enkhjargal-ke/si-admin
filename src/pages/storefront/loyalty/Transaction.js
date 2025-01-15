import React, { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { formatDateToCustomISO } from 'utils/config/CustomTimeZone'
import request from 'utils/request'
import { Table, Tabs, TagActive } from 'components/custom'
import { CiInboxIn, CiInboxOut } from 'react-icons/ci'
// import styled from 'styled-components'

const defaultpag = { pageSize: 10, pageIndex: 0 }

const initialSort = { id: 'created_at', desc: true }

// export enum LoyaltyTxnIncomeTypeEnum {
//   PURCHASE = 'purchase',
//   GIFT = 'gift',
//   MANUAL = 'manual',
//   REFUND = 'refund',
//   SIGNUP = 'signup',
// }

// export enum LoyaltyTxnExpenseTypeEnum {
//   PURCHASE = 'purchase',
//   GIFT = 'gift',
//   MANUAL = 'manual',
//   EXPIRATION = 'expiration',
//   CANCELLATION = 'cancellation',
// }

const TBoth = {
   purchase: 'Худалдан авалтаар',
   gift: 'Бэлэг',
   manual: 'Гараар',
}

const IncomeType = {
   ...TBoth,
   refund: 'Буцаалтаар',
   signup: 'Бүртгэлээр',
}

const ExpenseType = {
   ...TBoth,
   expiration: 'Хугацаа дууссан',
   cancellation: 'Цуцалсан',
}

export function convertSort(sortData) {
   if (sortData?.[0]) {
      return { sort: `${sortData?.[0].id}:${sortData?.[0].desc ? `desc` : `asc`}` }
   }
   return {}
}

const Transaction = ({ select, transType, userList, isRefetching }) => {
   const [current, setCurrent] = useState('income')
   const [sort, setSort] = useState([initialSort])
   const [pagination, setPagination] = useState(defaultpag)
   //  const [ userId, setUserId ] = useState({})

   const user_id = select?.data?.id ? { user_id: select?.data?.user_id } : {}

   const {
      data: IncomeAndExpenseData,
      isLoading,
      refetch,
   } = useQuery({
      queryKey: [`list/${current}`, { ...pagination, ...sort, ...user_id, current: current }],
      queryFn: () =>
         request({
            fullResponse: true,
            mainUrl: window.urls.order,
            url: `loyalty-txn/list/${current}`,
            searchParams: { ...user_id, size: pagination?.pageSize, page: pagination?.pageIndex + 1, ...convertSort(sort) },
         }),
      onSuccess: (resdata) => {
         if (resdata) {
            setPagination({ pageSize: resdata.meta?.size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.itemCount })
         }
      },
   })

   useEffect(() => {
      if (transType) {
         setCurrent(transType)
      }
   }, [transType])

   useEffect(() => {
      refetch()
   }, [isRefetching])

   return (
      <>
         {!transType && <Tabs activeKey={current} items={items} onChange={(e) => setCurrent(e)} />}
         <Table
            hideSearch
            hideAction
            loading={isLoading}
            columns={[
               {
                  header: 'Хэрэглэгч',
                  accessorKey: 'user_id',
                  cell: ({ getValue }) => {
                     return <span>{transType ? userList?.find((item) => item.user_id === getValue())?.user?.email : select.data?.user?.email}</span>
                  },
               },
               ...columnDefTrans,
               {
                  header: 'Ямар шугамаар?',
                  accessorKey: 'action_type',
                  cell: ({ getValue }) => {
                     return <TagActive>{current === 'income' ? IncomeType?.[getValue()] : ExpenseType?.[getValue()]}</TagActive>
                  },
               },
            ]}
            data={IncomeAndExpenseData?.data ?? []}
            isHideColumnAction
            hideHead
            manualPagination
            pagination={pagination}
            setPagination={setPagination}
            manualSorting
            sort={sort}
            setSort={setSort}
         />
      </>
   )
}

export default Transaction

export const items = [
   {
      label: 'Олж авсан',
      key: 'income',
      icon: <CiInboxIn />,
   },
   {
      label: 'Зарцуулсан',
      key: 'expense',
      icon: <CiInboxOut />,
   },
]

const columnDefTrans = [
   //going to write different componnet by type on next Modnay ( Income - Expense )
   // {
   //    header: 'Төрөл',
   //    accessorKey: 'txn_action',
   // },
   {
      header: 'Оноо',
      accessorKey: 'txn_amount',
      cell: ({ getValue }) => {
         return <strong>{getValue()}</strong>
      },
   },
   {
      header: 'Үүсгэсэн',
      accessorKey: 'created_at',
      cell: ({ getValue }) => {
         return formatDateToCustomISO(new Date(getValue()))?.slice(0, 16)?.replace('T', ' / ')
      },
   },
]
