import { useMutation, useQuery } from '@tanstack/react-query'
import { Dialog, ImageHolder, Table, TagActive, TooltipComponent } from 'components/custom'
import DeleteContent from 'components/DeleteContent'
import EmptyState from 'components/EmptyState'
import ContentImage from 'components/ImageContent'
import Header from 'components/layouts/Header'
import { ProductAdd } from 'components/svgs/advanced'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import messageAlert from 'utils/MessageAlert'
import request from 'utils/request'
const defaultpag = { pageSize: 10, pageIndex: 0 }
function Property(props) {
   const navigate = useNavigate()
   const [pagination, setPagination] = useState(defaultpag)
   const [confirm, setConfirm] = useState({ isOpen: false, id: '' })
   const {
      data = [],
      isLoading,
      refetch,
   } = useQuery({
      queryKey: [`${qKey.reservationProperty}`, pagination],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationProperty}?page=${pagination?.pageIndex + 1}&size=${pagination.pageSize}`,
            method: 'get',
         }),
   })
   const { mutate, isLoading: updateLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: 'delete',
            url: `${qKey.reservationProperty}/${body.id}`,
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
         <Header headerAsset={props?.headerAsset} title={props.name} onClick={() => navigate('new')} btntext="Үл хөдлөх нэмэх" />
         {data.length === 0 ? (
            <EmptyState icon={<ProductAdd />} action={() => navigate('new')} title="Анхны үл хөдлөх үүсгэх" actionTitle={`Шинэ үл хөдлөх`} />
         ) : (
            <Table
               isScroll
               action={handle}
               loading={isLoading}
               columns={columnDef}
               data={data.map((item) => ({ id: item._id, ...item?._source })) ?? []}
               manualPagination
               pagination={pagination}
               setPagination={setPagination}
               manualSorting
               // protectedKey={permissionKey.ecom_product_update}
            />
         )}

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

const columnDef = [
   {
      header: 'Зураг',
      accessorKey: 'image',
      size: 80,
      cell: ({ getValue }) => {
         return (
            <TooltipComponent padding="0px" borderRadius="50%" side="top" sideOffset={10} width="200px" content={<ContentImage value={getValue()} />}>
               <StyledImage>
                  <img src={getValue() ? getValue() : ImageHolder} alt="img" />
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
      header: 'Тайлбар',
      accessorKey: 'description',
      size: 100,
      enableHiding: false,
      defaultHide: true,
   },
   {
      header: 'Өөрчлөгдсөн огноо',
      accessorKey: 'updatedAt',
      cell: ({ getValue }) => getValue()?.slice(0, 16)?.replace('T', ' / ') ?? '',
   },

   {
      header: 'Үүсгэсэн огноо',
      accessorKey: 'createdAt',
      cell: ({ getValue }) => getValue()?.slice(0, 16)?.replace('T', ' / ') ?? '',
      // defaultHide: true,
   },
   {
      header: 'Нийтэлсэн',
      accessorKey: 'isPublished',
      enableSorting: false,
      cell: ({ getValue }) => {
         return <TagActive isActive={getValue()}>{getValue() ? `Тийм` : `Үгүй`}</TagActive>
      },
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

export default Property
