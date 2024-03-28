import React, { useMemo, useState } from 'react'
import Header from 'components/layouts/Header'
import request from 'utils/request'
import { useQuery, useMutation } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import Action, { TestAction } from './Action'
import { Dialog, Table, Tabs, Button, ImageHolder, Switch } from 'components/custom'
import styled from 'styled-components'
import { IoAdd } from 'react-icons/io5'
import { MdAddCard } from 'react-icons/md'
import { initialAction } from 'utils/config/enums'
import { GoShieldCheck } from 'react-icons/go'
import { useParams } from 'react-router-dom'

import { permissionKey } from 'components/PermissionWrapper'

const tabItem = [
   { key: 'local', label: 'Өөрийн' },
   { key: 'public', label: 'Боломжит хэлбэрүүд' },
]

const Payment = (props) => {
   const { storeid } = useParams()
   const [tabKey, setTabKey] = useState('public')
   const [selectTest, setSelectTest] = useState(initialAction)
   const [selectData, setSelectData] = useState(initialAction)
   const [methods, setMethods] = useState([])

   const {
      isLoading: CredentialLoading,
      isRefetching,
      data: Credential = [],
      refetch,
   } = useQuery({
      queryKey: [qKey.credential, storeid],
      queryFn: () => request({ url: `credential`, mainUrl: window.urls.payment }),
      onSuccess: (resdata) => {
         if (resdata.length > 0) {
            setTabKey('local')
         }
      },
   })

   const { data: Fields = [], isSuccess } = useQuery({
      queryKey: ['fields'],
      queryFn: () => request({ url: `credential/list/fields`, mainUrl: window.urls.payment }),
   })

   const {
      isLoading,
      data = [],
      isRefetching: methodRefetch,
   } = useQuery({
      enabled: isSuccess,
      queryKey: [qKey.methodlist],
      queryFn: () => request({ url: `method/list`, mainUrl: window.urls.payment }),
      onSuccess: (resdata) => {
         setMethods(resdata?.map((item) => ({ ...item, actionConfig: Fields[item.key] })))
      },
   })

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {}, passSelect: data?.key })
   }

   const Available = useMemo(() => {
      return methods?.filter((item) => !Credential.some((el) => el.method === item.key))
   }, [methodRefetch, isRefetching, methods])

   const { mutate, isLoading: MutateLoading } = useMutation({
      mutationFn: (body) => request({ mainUrl: window.urls.payment, body: body, url: `credential/status/update`, method: 'put' }),
      onSuccess: () => refetch(),
   })

   return (
      <>
         <Header headerAsset={props?.headerAsset} title={props.name} />
         <Tabs items={tabItem} activeKey={tabKey} onChange={setTabKey} />
         {tabKey === 'local' ? (
            <Table
               loading={CredentialLoading || isLoading || isRefetching || MutateLoading}
               columns={[
                  {
                     header: 'Тохиргоо амжилттай эсэх',
                     accessorKey: 'asAction',
                     asAction: true,
                     cell: ({ row }) => {
                        return (
                           <Button onClick={() => setSelectTest({ isOpen: true, data: row.original })} type="button" variant="default" sizes="sm" width="130px" icon={<GoShieldCheck />}>
                              Шалгах
                           </Button>
                        )
                     },
                  },
                  ...columnDefCredential,
                  {
                     header: 'Төлөв',
                     // accessorKey: 'is_enabled',
                     accessorKey: 'is_enabled',
                     asAction: true,
                     cell: ({ row, getValue }) => {
                        return <Switch checked={getValue()} onChange={(e) => mutate({ is_enabled: e, id: row.original.id })} label={getValue() ? `Нээлттэй` : `Хаалттай`} />
                     },
                  },
               ]}
               protectedKey={permissionKey.payment_credential}
               action={handle}
               data={Credential?.map((item) => {
                  const found = data.find((el) => el.key === item.method)
                  return { ...item, name: found?.name, logo_url: found?.logo_url }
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
               protectedKey={permissionKey.payment_credential}
               action={(cond, __, rowdata) => handle(cond, 'add', rowdata)}
               data={Available}
               hideAction
               additionalBtn={(rowdata) => {
                  return (
                     <div onClick={() => handle(true, 'add', rowdata?.data)} className="action">
                        <MdAddCard />
                     </div>
                  )
               }}
            />
         )}
         <Dialog width={600} title={props.name} open={selectData.isOpen} onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}>
            <Action handle={handle} selected={selectData} available={Available} totalMethod={methods} />
         </Dialog>

         <Dialog padding="0px" width={500} title="Тохиргоо амжилттай эсэх" open={selectTest.isOpen} onCancel={() => setSelectTest((prev) => ({ ...prev, isOpen: false }))}>
            <TestAction setSelectTest={setSelectTest} selected={selectTest} />
         </Dialog>
      </>
   )
}

export default Payment

const mainDef = [
   {
      header: '',
      accessorKey: 'icon_url',
      size: 50,
      cell: ({ getValue }) => {
         return <IconImage image={getValue()} />
      },
   },
   {
      header: 'Нэр',
      accessorKey: 'name',
   },
]

const columnDefCredential = [
   ...mainDef,
   {
      header: 'Key',
      accessorKey: 'method',
   },
]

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
]

// const TestItem = ({ value }) => {
//    return <StyledButton><Button variant="default" sizes="sm" width="130px" icon={<GoShieldCheck />}>Шалгах</Button></StyledButton>;
// };

// const StyledButton = styled.div`
//    position:relative;
//    z-index:2;
// `

export const IconImage = ({ image }) => {
   return (
      <StyledImages>
         {/* <img src={choose?.icon_url && choose?.icon_url !== 'icon_url' ? choose?.icon_url : ImageHolder} alt="icon" /> */}
         <img src={image && image !== 'icon_url' ? image : ImageHolder} alt="icon" />
         <div className="withdark" />
      </StyledImages>
   )
}

const StyledImages = styled.div`
   width: 36px;
   height: 36px;
   position: relative;
   .withdark {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.2);
      border-radius: 50%;
      display: ${(props) => (props.theme.isDark ? `block` : `none`)};
   }
   img {
      border-radius: 50%;
      width: 100%;
      height: 100%;
      overflow: hidden;
      object-fit: cover;
   }
`
