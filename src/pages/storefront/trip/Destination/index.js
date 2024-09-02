import React, { useState } from 'react'
import Header from 'components/layouts/Header'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import { Dialog, Table } from 'components/custom'
import Action from './Action'
import EmptyState from 'components/EmptyState'
import { Empty } from 'components/svgs/advanced'
import { initialAction } from 'utils/config/enums'

function index(props) {
   const [select, setSelect] = useState(initialAction)
   const { isLoading, data, refetch } = useQuery({
      queryKey: [qKey.trip],
      queryFn: () =>
         request({
            url: `${qKey.trip}-destination`,
            mainUrl: window.urls.product,
         }),
   })
   const handle = (isOpen, type, data) => {
      setSelect({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   }
   return (
      <>
         <Header onClick={() => handle(true, 'add', {})} title={props.name} />
         {data?.length === 0 ? (
            <EmptyState icon={<Empty />} action={() => handle(true, 'add', {})} title="Анхны очих газар үүсгэх" actionTitle={`Шинэ очих газар`} />
         ) : (
            <Table hideHead action={handle} loading={isLoading} columns={columnDef} data={data?.map((item) => ({ id: item._id, ...item?._source }))} />
         )}

         <Dialog width={550} title={props.name} open={select.isOpen} drawer={select.type !== 'delete'} onCancel={() => setSelect((prev) => ({ ...prev, isOpen: false }))}>
            <Action setSelect={setSelect} select={select} refetch={refetch} />
         </Dialog>
      </>
   )
}

export default index
const columnDef = [
   {
      header: 'Очих газрын нэр',
      accessorKey: 'name',
   },
]
