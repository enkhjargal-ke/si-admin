import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import EmptyState from 'components/EmptyState'
import { qKey } from 'utils/config/queryKeys'
import Header from 'components/layouts/Header'
import { Table, TagActive, Dialog } from 'components/custom'
import { initialAction } from 'utils/config/enums'
import StatusAction from './StatusAction'
import { MdEdit } from 'react-icons/md'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'

const OrderStatus = (props) => {
   const [select, setSelect] = useState(initialAction)
   const { data: StatusData = [], isLoading } = useQuery({
      queryKey: [qKey.orderstatus], //JSON.stringify(pagination)
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'local-status',
         }),
   })

   const tableAction = (cond, _, rowData) => {
      setSelect({ isOpen: cond, type: 'edit', data: rowData })
   }

   return (
      <>
         <Header headerAsset={props?.headerAsset} title={props.name} />
         {StatusData.length === 0 && !isLoading ? (
           <PermissionWrapper size="lg" accessKey={permissionKey.order_status}><EmptyState title="Төлөв олдсонгүй" /></PermissionWrapper> 
         ) : (
            <Table
               action={tableAction}
               hideAction
               protectedKey={permissionKey.order_status}
               additionalBtn={(rowdata) => {
                  return (
                     <div onClick={() => tableAction(true, 'edit', rowdata?.data)} className="action">
                        <MdEdit />
                     </div>
                  )
               }}
               loading={isLoading}
               columns={columnDef}
               data={StatusData}
            />
         )}
         <Dialog title={`Төлөв - ${select.data?.status_key}`} open={select.isOpen} onCancel={(e) => setSelect((prev) => ({ ...prev, isOpen: e }))}>
            <StatusAction selected={select} setSelect={setSelect} />
         </Dialog>
      </>
   )
}

export default OrderStatus

const columnDef = [
   {
      header: 'Код',
      accessorKey: 'status_key',
   },
   {
      header: 'Төлөвийн нэр',
      accessorKey: 'status_name',
   },
   {
      header: 'Тайлбар',
      accessorKey: 'description',
   },
   {
      header: 'E-мэйл',
      accessorKey: 'notify_email',
      size: 60,
      cell: ({ getValue }) => {
         return <TagActive isActive={getValue()}>{getValue() ? `Тийм` : `Үгүй`}</TagActive>
      },
   },
   {
      header: 'Мессэж',
      accessorKey: 'notify_sms',
      size: 60,
      cell: ({ getValue }) => {
         return <TagActive isActive={getValue()}>{getValue() ? `Тийм` : `Үгүй`}</TagActive>
      },
   },
   {
      header: 'Вэб мэдэгдэл',
      accessorKey: 'notify_web',
      size: 60,
      cell: ({ getValue }) => {
         return <TagActive isActive={getValue()}>{getValue() ? `Тийм` : `Үгүй`}</TagActive>
      },
   },
]
