import React, { useState } from 'react'
// import { converts } from 'utils/hooks/queriesWithTranlate';
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
// import TableComponent from 'components/custom/Table';
import { qKey } from 'utils/config/queryKeys'
import { Table, Dialog } from 'components/custom'
import HistoryOfOrder from './HistoryOfOrder'

const defaultpag = { pageSize: 10, pageIndex: 0 }
const UserList = () => {
   const [select, setSelect] = useState({ open: false, type: 'add', data: undefined })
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
            action={(isopen, type, data) => setSelect({ open: isopen, type: type, data: data })}
            // additionalBtn={({ data }) => (
            //    <div onClick={() => handle(true, 'copy', data)} className="action">
            //       <BiDuplicate />
            //    </div>
            // )}
            // headAction={<Button sizes='sm' onClick={() => handle(true, 'add')} fullradius icon={<IoAdd />} variant="primary">Нэмэх</Button>}
            // hideHead
            hideSearch
            manualPagination
            pagination={pagination}
            setPagination={setPagination}
         />
         <Dialog title="Хэрэглэгчийн захиалгын жагсаалт" width={900} onCancel={() => setSelect({ open: false, type: 'add' })} open={select.open}>
            {/* <WebCreateAction setModalOpen={setSelect} select={select} /> */}
            <HistoryOfOrder select={select}/>
         </Dialog>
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
