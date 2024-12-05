import React, { useState } from 'react'
import Header from 'components/layouts/Header'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import { Dialog, Table } from 'components/custom'
import Action from './Action'

const SegmentHome = (props) => {
   const [select, setSelect] = useState({ isOpen: false, type: 'add', data: {} })
   const { isLoading, data = [] } = useQuery({ queryKey: [qKey.segment], queryFn: () => request({ mainUrl: window.urls.userservice, url: `segment/list`, method: 'post' }) })

   const handle = (isOpen, type, data) => {
      setSelect({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   }

   return (
      <>
         <Header headerAsset={props?.headerAsset} onClick={() => handle(true, 'add', {})} title={props.name} />

         <Table
            loading={isLoading}
            columns={columnDef}
            action={handle}
            data={data}
            // additionalBtn={({ data }) => (
            //    <div onClick={() => handle(true, 'copy', data)} className="action">
            //       <BiDuplicate />
            //    </div>
            // )}
            // headAction={<Button sizes='sm' onClick={() => handle(true, 'add')} fullradius icon={<IoAdd />} variant="primary">Нэмэх</Button>}
         />
         <Dialog width={1000} title={props.name} open={select.isOpen} onCancel={() => setSelect((prev) => ({ ...prev, isOpen: false }))}>
            <Action setSelect={setSelect} selected={select} />
         </Dialog>
      </>
   )
}

export default SegmentHome

const columnDef = [
   {
      header: 'Сегментийн нэр',
      accessorKey: 'title',
   },
   {
      header: 'Тайлбар',
      accessorKey: 'description',
   },
]
