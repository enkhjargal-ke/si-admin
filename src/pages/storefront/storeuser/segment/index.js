import React, { useState } from 'react'
import Header from 'components/layouts/Header'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import { Dialog, Table } from 'components/custom'
import Action from './Action'
import { BiDuplicate } from 'react-icons/bi'

const SegmentHome = (props) => {
   const [selectData, setSelectData] = useState({ isOpen: false, type: 'add', data: {} })
   const { isLoading, data = [] } = useQuery({ queryKey: [qKey.segment], queryFn: () => request({ mainUrl: window.urls.userservice, url: `segment/list`, method: 'post' }) })

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   }

   return (
      <>
         <Header headerAsset={props?.headerAsset} onClick={() => handle(true, 'add', {})} title={props.name} />

         <Table
            loading={isLoading}
            columns={columnDef}
            action={handle}
            data={data}
            additionalBtn={({ data }) => (
               <div onClick={() => handle(true, 'copy', data)} className="action">
                  <BiDuplicate />
               </div>
            )}
            // headAction={<Button sizes='sm' onClick={() => handle(true, 'add')} fullradius icon={<IoAdd />} variant="primary">Нэмэх</Button>}
         />
         <Dialog width={800} title={props.name} open={selectData.isOpen} onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}>
            <Action handle={handle} selected={selectData} />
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
