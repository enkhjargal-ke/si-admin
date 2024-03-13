import React, { useState } from 'react'
import Header from 'components/layouts/Header'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { Table, TagActive, Dialog } from 'components/custom'
import RolesHandle from './Action'
import { qKey } from 'utils/config/queryKeys'
import { permissionKey } from 'components/PermissionWrapper'

const initalModal = { isOpen: false, type: 'add', data: {} }

const RolesPage = (props) => {
   const [selectData, setSelectData] = useState(initalModal)
   const { isLoading, data = [] } = useQuery({ queryKey: [qKey.role], queryFn: () => request({ mainUrl: window.urls.auth, url: `role`, searchParams: { type: 'NORMAL' } }) })

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   }

   return (
      <>
         <Header protectedKey={permissionKey.create_role} headerAsset={props?.headerAsset} onClick={() => handle(true, 'add', {})} title={props.name} />
         <Table 
            loading={isLoading}
            protectedKey={permissionKey.read_role}
            action={handle} 
            // data={data.filter((item) => !item.isGenerated)}
            data={data}
            columns={ColumnDef}
         />
         <Dialog padding={`${selectData.type === 'delete'?`25px`:`0px`} 25px`} title="Хэрэглэгч эрх" width={selectData.type === 'delete' ? 500 : 800} open={selectData.isOpen} onCancel={() => setSelectData({ isOpen: false })}>
            <RolesHandle handle={handle} selected={selectData} />
         </Dialog>
      </>
   )
}

export default RolesPage

const ColumnDef = [
   {
      header: 'Хэрэглэгчийн эрх',
      accessorKey: 'name',
   },
   {
      header: 'Тайлбар',
      accessorKey: 'description',
      cell: ({ getValue }) => getValue()?.slice(0, 90),
   },
   // {
   //    header: 'Хэрэглэгчид',
   //    accessorKey: 'permissions',
   //    cell: ({ getValue }) => (
   //       <TagActive isActive>{getValue()?.length}</TagActive>
   //    ),
   // },
   {
      header: 'Төрөл',
      accessorKey: 'type',
      cell: ({ getValue }) => <TagActive>{getValue()}</TagActive>,
   },
]
// permissions
