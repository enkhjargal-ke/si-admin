import { useMutation, useQuery } from '@tanstack/react-query'
import { Dialog, ImageHolder, Table, TagActive, TooltipComponent } from 'components/custom'
import DeleteContent from 'components/DeleteContent'
import ContentImage from 'components/ImageContent'
import Header from 'components/layouts/Header'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import { permissionKey } from 'components/PermissionWrapper'
import messageAlert from 'utils/MessageAlert'
import request from 'utils/request'
import moment from 'moment'

const defaultpag = { pageSize: 10, pageIndex: 0 }
function index(props) {
   const navigate = useNavigate()
   const [pagination, setPagination] = useState(defaultpag)
   const [confirm, setConfirm] = useState({ isOpen: false, id: '' })
   const {
      data = [],
      isLoading,
      refetch,
   } = useQuery({
      queryKey: [`${qKey.trip}`, pagination?.pageSize, pagination?.pageIndex],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            fullResponse: true,
            url: `${qKey.trip}`,
            searchParams: {
               page: pagination?.pageIndex + 1,
               size: pagination.pageSize,
            },
            method: 'get',
         }),
      onSuccess: (resdata) => {
         if (resdata) {
            setPagination((prev) => ({ ...prev, total: resdata.meta?.itemCount }))
         }
      },
   })
   const { mutate, isLoading: updateLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: 'delete',
            url: `${qKey.trip}/${body.id}`,
         }),
      onSuccess: () => {
         setConfirm({ isOpen: false, id: '' })
         messageAlert('Хүсэлт амжилттай')
         refetch()
         if (pagination.pageIndex > 0) {
            setPagination(defaultpag)
            return
         }
      },
   })

   const handle = (isOpen, type, data) => {
      if (type === 'delete') {
         setConfirm({ isOpen: isOpen, id: data.id })
         return
      }
      navigate(`${data.id}`)
   }

   return (
      <>
         <Header protectedKey={permissionKey.trip_create} headerAsset={props?.headerAsset} title={props.name} onClick={() => navigate('new')} btntext="Аялал нэмэх" />
         <Table
            isScroll
            action={handle}
            loading={isLoading}
            columns={columnDef}
            data={data?.data?.map((item) => ({ id: item._id, ...item?._source })) ?? []}
            manualPagination
            pagination={pagination}
            setPagination={setPagination}
            manualSorting
            // protectedKey={permissionKey.ecom_product_update}
         />

         <Dialog open={confirm.isOpen} onCancel={(e) => setConfirm((prev) => ({ ...prev, isOpen: e }))}>
            <DeleteContent
               //    protectedKey={permissionKey.ecom_product_delete}
               handle={() => mutate({ id: confirm.id })}
               modal={(e) => setConfirm({ id: '', isOpen: e })}
               isLoading={updateLoading}
               useMutation
            />
         </Dialog>
      </>
   )
}

export default index
const columnDef = [
   {
      header: 'Зураг',
      accessorKey: 'image',
      size: 80,
      cell: ({ getValue }) => {
         return (
            <TooltipComponent padding="0px" borderRadius="50%" side="top" sideOffset={10} width="200px" content={<ContentImage value={getValue()} />}>
               <StyledImage>
                  <img src={getValue() ? `${getValue()}?w=100` : ImageHolder} alt="img" />
               </StyledImage>
            </TooltipComponent>
         )
      },
      enableHiding: false,
   },
   {
      header: 'Нэр',
      accessorKey: 'name',
      enableHiding: false,
   },
   {
      header: 'Үргэлж нээлттэй',
      accessorKey: 'alwaysOpen',
      enableSorting: false,
      cell: ({ getValue }) => {
         return <TagActive isActive={getValue()}>{getValue() ? `Тийм` : `Үгүй`}</TagActive>
      },
   },
   {
      header: 'Үүсгэсэн огноо',
      accessorKey: 'createdAt',
      cell: ({ getValue }) => moment(getValue()).format('YYYY-MM-DD / HH:mm'),

      // defaultHide: true,
   },
]
const StyledImage = styled.div`
   display: grid;
   place-items: center;
   img {
      border-radius: ${(props) => props.theme.halfBorderRadius};
      width: 35px;
      height: 35px;
      overflow: hidden;
      object-fit: cover;
   }
`
