import React, { useState } from 'react';
import Header from 'components/layouts/Header';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';
import { Table, Tag, Dialog } from 'components/custom';
import Action from './Action';
import InviteUser from './InviteUser';

const initalModal = { isOpen: false, type: 'add', data: {} };

const Users = (props) => {
   const { data: rolesData } = useQuery({ queryKey: ['role'], queryFn: () => request({ mainUrl: window.urls.auth, url: `role` }) });
   const { isLoading, data = [] } = useQuery({ queryKey: ['user'], queryFn: () => request({ mainUrl: window.urls.auth, url: `user` }) });
   const [selectData, setSelectData] = useState(initalModal);
   const [inviteUser, setInviteUser] = useState(initalModal);

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} });
   };

   const handleInvite = (isOpen, type, data) => {
      setInviteUser({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} });
   };

   return (
      <>
         <Header title={props.name} onClick={() => handle(true, 'add', {})} />
         {/* <TableComponent isLoading={isLoading} handle={handle} data={data} TableData={Items} /> */}
         <Table loading={isLoading} action={handle} data={data} columns={ColumnDef} />
         <Dialog title="Хэрэглэгч урих" open={inviteUser.isOpen} width={650} onCancel={() => setInviteUser({ isOpen: false })}>
            <InviteUser rolesData={rolesData} handleInvite={handleInvite} />
         </Dialog>

         <Dialog title="Хэрэглэгч" open={selectData.isOpen} width={700} onCancel={() => setSelectData({ isOpen: false })}>
            <Action rolesData={rolesData} selected={selectData} handle={handle} handleInvite={handleInvite} />
         </Dialog>
      </>
   );
};

export default Users;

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
         <span>
            {getValue()?.map((item, ind) => (
               <Tag isActive={item.type === 'GENERATED' ? true : false} key={ind}>
                  {item.name.toUpperCase()}
               </Tag>
            ))}
         </span>
      ),
   },
];
