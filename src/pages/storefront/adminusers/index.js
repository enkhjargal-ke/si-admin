import React, { useState } from 'react'
import Header from 'components/layouts/Header'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { Table, TagActive, Dialog } from 'components/custom'
import Action from './Action'
import InviteUser from './InviteUser'
import { qKey } from 'utils/config/queryKeys'
import styled from 'styled-components'
import { AiOutlineSend } from 'react-icons/ai'
import { permissionKey } from 'components/PermissionWrapper'

const initalModal = { isOpen: false, type: 'add', data: {} }

const Users = (props) => {
   const { data: rolesData } = useQuery({ queryKey: [qKey.role], queryFn: () => request({ mainUrl: window.urls.auth, url: `role`, searchParams: { type: 'NORMAL' } }) })
   const { isLoading, data = [] } = useQuery({ queryKey: [qKey.user], queryFn: () => request({ mainUrl: window.urls.auth, url: `user`, searchParams: { type: 'NORMAL' } }) })
   const [selectData, setSelectData] = useState(initalModal)
   const [inviteUser, setInviteUser] = useState(initalModal)

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   }

   const handleInvite = (isOpen, type, data) => {
      setInviteUser({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   }

   return (
      <>
         <Header
            protectedKey={permissionKey.invite_user}
            headerAsset={props?.headerAsset}
            title={props.name}
            Icon={AiOutlineSend}
            btntext="Хэрэглэгч урих"
            onClick={() => handleInvite(true, 'add', {})}
         />
         {/* <TableComponent isLoading={isLoading} handle={handle} data={data} TableData={Items} /> */}
         <Table protectedKey={permissionKey.read_user} loading={isLoading} action={handle} data={data} columns={ColumnDef} />

         <Dialog title="Хэрэглэгч урих" open={inviteUser.isOpen} width={650} onCancel={() => setInviteUser({ isOpen: false })}>
            <InviteUser rolesData={rolesData} handleInvite={handleInvite} />
         </Dialog>

         <Dialog padding="14px 25px 25px 25px" title="Хэрэглэгч" open={selectData.isOpen} width={selectData.type === 'delete' ? 500 : 700} onCancel={() => setSelectData({ isOpen: false })}>
            <Action rolesData={rolesData?.filter(item=>!item.isGenerated)} selected={selectData} handle={handle} />
         </Dialog>
      </>
   )
}

export default Users

const ColumnDef = [
   {
      header: 'Нэр',
      accessorKey: 'firstName',
   },
   {
      header: 'И-мэйл хаяг',
      accessorKey: 'email',
   },
   {
      header: 'Утасны дугаар',
      accessorKey: 'phoneNumber',
   },
   {
      header: 'Хэрэглэгчийн төрөл',
      accessorKey: 'roles',
      cell: ({ getValue }) => (
         <StyledCell>
            {getValue()?.map((item, ind) => (
               <TagActive isActive={item.type === 'GENERATED' ? true : false} key={ind}>
                  {item.name.toUpperCase()}
               </TagActive>
            ))}
         </StyledCell>
      ),
   },
]

const StyledCell = styled.div`
   display: flex;
   gap: 8px;
`
