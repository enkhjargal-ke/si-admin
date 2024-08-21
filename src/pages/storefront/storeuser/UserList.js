import React, { useState } from 'react'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { GrList } from 'react-icons/gr'
// import TableComponent from 'components/custom/Table';
// import { converts } from 'utils/hooks/queriesWithTranlate';
import { qKey } from 'utils/config/queryKeys'
import { Table, Dialog } from 'components/custom'
import HistoryOfOrder from './HistoryOfOrder'
// import { RiVipCrown2Line } from 'react-icons/ri'
// import UserAction from './UserAction'

const defaultpag = { pageSize: 10, pageIndex: 0 }
const UserList = () => {
   const [select, setSelect] = useState({ open: false, type: 'add', data: undefined })
   // const [selectAction, setSelectAction] = useState({ open: false, type: 'add', data: undefined })

   const [pagination, setPagination] = useState(defaultpag)

   const { isLoading, data } = useQuery({
      queryKey: [qKey.storeuser, JSON.stringify([pagination.pageSize, pagination.pageIndex])],
      queryFn: () =>
         request({
            mainUrl: window.urls.userservice,
            url: `admin/users`,
            searchParams: { pageSize: pagination?.pageSize, page: pagination?.pageIndex + 1 },
         }),
      onSuccess: (resdata) => {
         setPagination({
            pageSize: parseInt(resdata.pagination?.pageSize),
            pageIndex: parseInt(resdata.pagination?.page) - 1,
            total: resdata.pagination?.total,
         })
      },
   })

   return (
      <>
         <Table
            loading={isLoading}
            columns={columnDef}
            data={data?.users ?? []}
            // hideHead
            additionalBtn={({ data }) => {
               return (
                  <>
                     {/* <div onClick={() => setSelectAction({ open: true, type: 'edit', data: data })} className="action">
                        <RiVipCrown2Line />
                     </div> */}
                     <div onClick={() => setSelect({ open: true, type: 'edit', data: data })} className="action">
                        <GrList />
                     </div>
                  </>
               )
            }}
            hideAction
            hideSearch
            manualPagination
            pagination={pagination}
            setPagination={setPagination}
         />
         <Dialog title="Хэрэглэгчийн захиалгын жагсаалт" width={900} onCancel={() => setSelect({ open: false, type: 'add' })} open={select.open}>
            <HistoryOfOrder select={select} />
         </Dialog>

         {/* <Dialog title="Vip дугаарыг нэмдэх" width={400} onCancel={() => setSelectAction({ open: false, type: 'add' })} open={selectAction.open}>
            <UserAction select={select} handle={() => setSelectAction({ open: false, type: 'add' })} />
         </Dialog> */}
      </>
   )
}

export default UserList

const columnDef = [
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
