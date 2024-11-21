import React, { useState } from 'react'
import { Table, Dialog, Button } from 'components/custom'
import { IoAdd } from 'react-icons/io5'
import Action from './Action'
import styled from 'styled-components'

const initalModal = { isOpen: false, type: 'add', data: {} }

const index = ({ dataBranch, branchLoading }) => {
   const [selectData, setSelectData] = useState(initalModal)

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   }

   return (
      <div>
         <StyledTitle>Орчин</StyledTitle>
         <Table
            loading={branchLoading}
            columns={columnDef}
            data={dataBranch}
            action={handle}
            headAction={
               <Button sizes="sm" onClick={() => handle(true, 'add')} fullradius icon={<IoAdd />} variant="primary">
                  Нэмэх
               </Button>
            }
         />

         <Dialog width={700} title="Web Branch" open={selectData.isOpen} onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}>
            <Action handle={handle} selected={selectData} />
         </Dialog>
      </div>
   )
}

export default index

const StyledTitle = styled.div`
   font-size: ${(props) => props.theme.fs5};
   font-weight: ${(props) => props.theme.fontBold};
   margin-bottom: 12px;
   color: ${(props) => props.theme.textColor};
`

const columnDef = [
   {
      header: 'Орчны нэр',
      accessorKey: 'name',
   },
   {
      header: 'Өөрийн домайн',
      accessorKey: 'custom_domain',
   },
   {
      header: 'Домайн',
      accessorKey: 'domain',
   },
   //    {
   //       header: 'ENV.Key',
   //       accessorKey: 'env.key',
   //    },
   // {
   //    header: 'is_preview',
   //    accessorKey: 'domain',
   // },
]
