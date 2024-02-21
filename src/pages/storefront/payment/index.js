import React, { useState } from 'react';
import Header from 'components/layouts/Header';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';
import { qKey } from 'utils/config/queryKeys';
import { Dialog, Table, Tabs, Button } from 'components/custom';
import Action from './Action';
import { IoAdd } from 'react-icons/io5';
import { MdAddCard } from 'react-icons/md';
import { initialAction } from 'utils/config/enums';
import { ReactComponent as KhanBank } from './khanbank.svg';

const tabItem = [
   { key: 'local', label: 'Өөрийн' },
   { key: 'public', label: 'Боломжит хэлбэрүүд' },
];

const Payment = (props) => {
   const [tabKey, setTabKey] = useState('local');
   const [selectData, setSelectData] = useState(initialAction);

   const { isLoading, data = [] } = useQuery({
      queryKey: [qKey.methodlist],
      queryFn: () => request({ url: `method/list`, mainUrl: window.urls.payment }),
   });

   const { isLoading: CredentialLoading, data: Credential = [] } = useQuery({
      queryKey: [qKey.credential],
      queryFn: () => request({ url: `credential/list/web_id`, mainUrl: window.urls.payment }),
   });

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} });
   };

   return (
      <>
         <Header title={props.name} />
         <Tabs items={tabItem} activeKey={tabKey} onChange={setTabKey} />

         {tabKey === 'local' ? (
            <Table
               loading={CredentialLoading || isLoading}
               columns={columnDefCredential}
               action={handle}
               data={Credential?.map((item) => {
                  const found = data.find((el) => el.key === item.method);
                  return { ...item, name: found.name, logo_url: found.logo_url };
               })}
               headAction={
                  <Button sizes="md" onClick={() => handle(true, 'add')} fullradius icon={<IoAdd />}>
                     Нэмэх
                  </Button>
               }
            />
         ) : (
            <Table
               loading={CredentialLoading || isLoading}
               columns={columnDef}
               action={handle}
               data={data?.filter((item) => !Credential.some((el) => el.key === item.key))}
               hideAction
               additionalBtn={(rowdata) => {
                  return (
                     <div onClick={() => handle(true, 'add', rowdata?.data)} className="action">
                        <MdAddCard />
                     </div>
                  );
               }}
            />
         )}

         <Dialog width={600} title={props.name} open={selectData.isOpen} onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}>
            <Action handle={handle} selected={selectData} />
         </Dialog>
      </>
   );
};

export default Payment;

const mainDef = [
   {
      header: '',
      accessorKey: 'icon_url',
      size: 50,
      cell: () => {
         return (
            <div>
               <KhanBank />
            </div>
         );
      },
   },
   {
      header: 'Нэр',
      accessorKey: 'name',
   },
];

const columnDefCredential = [
   ...mainDef,
   {
      header: 'Key',
      accessorKey: 'method',
   },
];

const columnDef = [
   ...mainDef,
   {
      header: 'Key',
      accessorKey: 'key',
   },
   {
      header: 'Тайлбар',
      accessorKey: 'description',
   },
];
