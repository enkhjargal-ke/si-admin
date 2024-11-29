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
   const { isLoading, data = [] } = useQuery({ queryKey: [qKey.pages], queryFn: () => request({ url: `page` }) })

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   }

   return (
      <div>
         <Header
            headerAsset={props?.headerAsset}
            //   onClick={() => handle(true, 'add', {})}
            title={props.name}
         />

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
         <Dialog title={props.name} open={selectData.isOpen} onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}>
            <Action handle={handle} selected={selectData} />
         </Dialog>
      </div>
   )
}

export default SegmentHome

const columnDef = [
   {
      header: 'Хуудасны нэр',
      accessorKey: 'name',
   },
   {
      header: 'Холбоос (slug)',
      accessorKey: 'slug',
   },
]
