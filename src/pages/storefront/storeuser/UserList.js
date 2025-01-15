import React, { useState } from 'react'
import request from 'utils/request'
import styled from 'styled-components'
import { useQuery, useMutation } from '@tanstack/react-query'
import { GrList } from 'react-icons/gr'
// import TableComponent from 'components/custom/Table';
// import { converts } from 'utils/hooks/queriesWithTranlate';
import { qKey } from 'utils/config/queryKeys'
import { Table, Dialog, Select } from 'components/custom'
import { DebouncedInput } from 'components/custom/Table'
import HistoryOfOrder from './HistoryOfOrder'
import DeleteContent from 'components/DeleteContent'

// import { RiVipCrown2Line } from 'react-icons/ri'
// import UserAction from './UserAction'

const defaultpag = { pageSize: 10, pageIndex: 0 }
const UserList = () => {
   const [select, setSelect] = useState({ open: false, type: 'add', data: undefined })
   const [selectAction, setSelectAction] = useState({ open: false, type: 'add', data: undefined })
   const [filter, setFilter] = useState({ type: '', search: '' })
   const [pagination, setPagination] = useState(defaultpag)

   const { isLoading, data, refetch } = useGetUsers({ setPagination, pagination, filter })

   const { mutate, isLoading: deleteLoad } = useMutation({
      mutationFn: (body) =>
         request({
            url: `admin/delete/user?web_user_id=${body?.id}`,
            method: 'delete',
            mainUrl: window.urls.userservice,
            // body: body,
            successAlert: true,
         }),
      onSuccess: () => {
         refetch()
         setSelectAction({ open: false })
      },
   })

   return (
      <>
         <Table
            loading={isLoading}
            columns={columnDefCustomer}
            data={data?.users ?? []}
            // hideHead
            additionalBtn={({ data }) => {
               return (
                  <>
                     <div onClick={() => setSelect({ open: true, type: 'edit', data: data })} className="action">
                        <GrList />
                     </div>
                  </>
               )
            }}
            action={(cond, type, data) => {
               if (type === 'delete') {
                  setSelectAction({ open: cond, type: type, data: data })
                  return
               }
               setSelect({ open: cond, type: 'edit', data: data })
            }}
            hideActionType="edit"
            hideSearch
            manualPagination
            pagination={pagination}
            setPagination={setPagination}
            additionalRight={<FilterSelect {...{ filter, setFilter }} />}
         />

         <Dialog title="Хэрэглэгчийн захиалгын жагсаалт" width={900} onCancel={() => setSelect({ open: false, type: 'add' })} open={select.open}>
            <HistoryOfOrder select={select} />
         </Dialog>

         <Dialog title="" width={600} onCancel={() => setSelectAction({ open: false })} open={selectAction.open}>
            <DeleteContent isLoading={deleteLoad} modal={() => setSelectAction({ open: false })} handle={() => mutate(selectAction.data)} />
         </Dialog>

         {/* <Dialog title="Vip дугаарыг нэмдэх" width={400} onCancel={() => setSelectAction({ open: false, type: 'add' })} open={selectAction.open}>
            <UserAction select={select} handle={() => setSelectAction({ open: false, type: 'add' })} />
         </Dialog> */}
      </>
   )
}

export default UserList

export const columnDefCustomer = [
   {
      header: 'Нэр',
      accessorKey: 'firstName',
   },
   {
      header: 'Утасны дугаар',
      accessorKey: 'phoneNumber',
   },
   {
      header: 'Е-mail',
      accessorKey: 'email',
   },
   {
      header: 'Бүртгүүлсэн огноо',
      accessorKey: 'createdAt',
      cell: ({ getValue }) => getValue()?.slice(0, 16)?.replace('T', ' / ') ?? '',
   },
]

const StyledTableFilter = styled.div`
   display: flex;
   gap: 8px;
   align-items: center;
   .custom_select {
      border-radius: 50px;
      width: 200px;
      max-width: 200px;
   }
`

export const useGetUsers = ({ setPagination, pagination, filter }) => {
   const useFilter = (type) => {
      if (type) {
         return { [type]: filter.search }
      }
      return {}
   }
   return useQuery({
      queryKey: [qKey.storeuser, JSON.stringify([pagination.pageSize, pagination.pageIndex, filter])],
      queryFn: () =>
         request({
            mainUrl: window.urls.userservice,
            url: `admin/users`,
            searchParams: { pageSize: pagination?.pageSize, page: pagination?.pageIndex + 1, ...useFilter() },
         }),
      onSuccess: (resdata) => {
         setPagination({
            pageSize: parseInt(resdata.pagination?.pageSize),
            pageIndex: parseInt(resdata.pagination?.page) - 1,
            total: resdata.pagination?.total,
         })
      },
   })
}

export const FilterSelect = ({ filter, setFilter }) => {
   return (
      <StyledTableFilter>
         <Select
            value={filter.type}
            onChange={(value) => {
               setFilter({ search: '', type: value ?? '' })
            }}
            withCloseIcon
            triggerClassName="custom_select one_line"
            placeholder="Шүүх..."
            onlyInp
            options={[
               { label: 'Е-мэйлээр', value: 'email' },
               { label: 'Утасны дугаараар', value: 'phoneNumber' },
            ]}
         />
         <DebouncedInput
            disabled={!filter.type}
            value={filter.search}
            width="200px"
            onChange={(value) => {
               setFilter((prev) => ({ ...prev, search: prev.type ? value : '' }))
            }}
            placeholder={filter.type === 'email' ? 'Е-мэйлээр' : 'Утасны дугаараар...'}
         />
      </StyledTableFilter>
   )
}
