import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ftAssets, tableAddition } from '../components/SelectItems'
import request from 'utils/request'
import { RiFileExcel2Line } from 'react-icons/ri'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Table, TagActive, Button } from 'components/custom'
import { PiEyeLight } from 'react-icons/pi'
import { formStatus } from './Detail'

const List = ({ setSelect, formData, isSuccess, currentTab, formtype }) => {
   const { typeid } = useParams()
   const [pagination, setPagination] = useState({ pageSize: 10, pageIndex: 0 })
   const [columns, setColumns] = useState([])

   useEffect(() => {
      if (!isSuccess) return

      const exists = formData?._source?.fields?.map((item) => ({
         ...ftAssets[item.type],
         type: item.type,
         header: item.label,
         accessorKey: item.key,
         cell: ({ getValue }) => ftAssets[item.type]?.cell?.(getValue()) ?? getValue(),
      }))

      const addition = Object.keys(tableAddition).map((el) => ({
         ...tableAddition[el],
         cell: ({ getValue }) => tableAddition[el].cell?.(getValue()) ?? getValue(),
      }))

      setColumns([
         {
            header: 'Төрөл',
            accessorKey: 'status',
            type: 'date',
            cell: ({ row }) => {
               return (
                  <TagActive isActive={row.original.status === 'verified'} danger={row.original.status === 'cancelled'}>
                     {formStatus.find((item) => item.key === row.original.status)?.label}
                  </TagActive>
               )
            },
         },
         ...exists,
         ...addition,
      ])
   }, [isSuccess, currentTab])

   const { isLoading, data: ftdata } = useQuery({
      enabled: !!formData,
      queryKey: ['formdata', `${typeid}/${JSON.stringify([pagination.pageSize, pagination.pageIndex])}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/formdata`,
            body: {
               formId: typeid,
               pagination: {
                  number: pagination.pageIndex + 1,
                  size: pagination.pageSize,
               },
            },
            method: 'post',
         }),
      onSuccess: (result) => {
         setPagination({ pageIndex: result.pagination.number - 1, pageSize: result.pagination.size, total: result.pagination.total })
      },
   })

   const handle = (cond, type, fdata) => {
      setSelect({ cond: cond, type: type, fdata })
   }
   // console.log(formtype, "---------->formtype")

   const { isFetching: excelLoading, mutate: downloadMutate } = useMutation({
      mutationFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/formdata/export?formId=${formtype?._id}`,
            fullResponse: true,
            responseType: 'blob',
         }),
      onSuccess: (resdata) => {
         const url = URL.createObjectURL(new Blob([resdata], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }))
         const link = document.createElement('a')
         link.href = url
         link.setAttribute('download', `${formtype?._source?.title}.xlsx`)
         link.click()
      },
   })

   return (
      <>
         <Table
            isScroll
            loading={isLoading}
            columns={columns}
            data={ftdata?.data?.map((item) => ({ id: item._id, ...item._source, ...convertObject(item) })) ?? []}
            action={handle}
            hideSearch
            // hideHead
            additionalRight={
               <Button
                  disabled={!!ftdata?.data && ftdata?.data?.length === 0}
                  loading={excelLoading}
                  onClick={() => downloadMutate()}
                  variant="secondary"
                  sizes="sm"
                  fullradius
                  icon={<RiFileExcel2Line />}
               >
                  Татах
               </Button>
            }
            manualPagination
            hideAction
            pagination={pagination}
            setPagination={setPagination}
            additionalBtn={({ data }) => (
               <div onClick={() => handle(true, 'edit', data)} className="action">
                  <PiEyeLight />
               </div>
            )}
         />
      </>
   )
}

export default List

function convertObject(item) {
   let temp = {}
   item?._source?.answers?.forEach((item) => {
      temp[item.key] = item?.value[item?.value?.type]
   })
   return { ...temp, status: item?._source.status }
}
