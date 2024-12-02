import React, { useEffect, useState } from 'react'
import { Table, Dialog, Button, TagActive, Switch } from 'components/custom'
import { IoAdd } from 'react-icons/io5'
import Action from './Action'
import styled from 'styled-components'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import { useParams } from 'react-router-dom'
import request from 'utils/request'

const initalModal = { isOpen: false, type: 'add', data: {} }

const index = () => {
   const { storeid } = useParams()
   const [selectData, setSelectData] = useState(initalModal)

   const {
      data: dataBranch,
      isLoading: branchLoading,
      isRefetching,
   } = useQuery({
      queryKey: [qKey.web_branch, storeid],
      queryFn: () => request({ url: `web-branch` }),
      refetchOnWindowFocus: true,
      refetchInterval: 3000,
   })

   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   }

   useEffect(() => {
      if (selectData.isOpen) {
         setSelectData((prev) => ({ ...prev, data: { ...prev.data, status: dataBranch?.find((item) => item.id === selectData?.data?.id)?.status } }))
      }
   }, [isRefetching])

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
      header: 'Домайн',
      accessorKey: 'domain',
   },
   {
      header: 'Өөрийн домайн',
      accessorKey: 'custom_domain',
   },
   {
      header: 'Is Preview',
      accessorKey: 'is_preview',
      cell: ({ getValue }) => {
         return <Switch checked={getValue()} />
      },
   },
   {
      header: 'Төлөв',
      accessorKey: 'status',
      cell: ({ getValue }) => {
         return <TagActive fullRadius>{getValue()}</TagActive>
      },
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
