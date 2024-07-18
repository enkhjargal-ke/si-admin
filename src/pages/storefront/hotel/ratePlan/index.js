import { useMutation, useQuery } from '@tanstack/react-query'
import { Button, Dialog, Table, TagActive } from 'components/custom'
import Sticky from 'components/custom/utils/Sticky'
import DeleteContent from 'components/DeleteContent'
import Header from 'components/layouts/Header'
import RouteHeader from 'components/RouteHeader'
import { StyledPrice } from 'pages/storefront/products'
import React, { useState } from 'react'
import { GoArrowLeft } from 'react-icons/go'
import { RiAddLine } from 'react-icons/ri'
import { TfiCheck } from 'react-icons/tfi'
import { useNavigate, useParams } from 'react-router-dom'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import RateAction from './Action'
const defaultpag = { pageSize: 10, pageIndex: 0 }
const Index = () => {
   const navigate = useNavigate()
   const [confirm, setConfirm] = useState(false)
   const [roomType, setRoomType] = useState()
   const { roomTypeId, storeid } = useParams()
   const isNew = roomTypeId === 'new'
   const [pagination, setPagination] = useState(defaultpag)
   const [selected, setSelected] = useState({ isOpen: false, type: 'add', id: undefined })

   const { data = [], refetch } = useQuery({
      enabled: !isNew,
      queryKey: [`${qKey.reservationRatePlan}`, roomTypeId, pagination],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationRatePlan}`,
            searchParams: {
               page: pagination?.pageIndex + 1,
               size: pagination.pageSize,
               roomTypeId,
            },
         }),
      onError: () => {
         // navigate(`/webspaces/${storeid}/reservation/roomType`)
      },
   })

   const { isFetching: isFetchingRoomType } = useQuery({
      queryKey: [qKey.reservationRoomType, roomTypeId],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationRoomType}/${roomTypeId}`,
         }),
      onSuccess: (resdata) => {
         setRoomType({ id: resdata._id, ...resdata._source })
      },
      onError: () => {
         // navigate(`/webspaces/${storeid}/hotel/roomtype`)
      },
   })

   const handle = (isOpen, type, data) => {
      if (type === 'delete') {
         setConfirm({ isOpen: isOpen, id: data.id })
         return
      }
      setSelected({ isOpen: isOpen, id: data?.id, roomTypeId })
   }
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: body.method,
            url: `${qKey.reservationRatePlan}${!isNew ? `/${body?.id}` : ``}`,
            body: body.data ?? {},
         }),
      onSuccess: () => {
         refetch()
         setConfirm(false)
      },
   })
   return (
      <StyledC>
         <Sticky stuckClasses="inscroll_header">
            <Header
               initialLoad={isFetchingRoomType}
               isLoading={isLoading}
               className="header_v3"
               Icon={isNew ? null : TfiCheck}
               title={
                  <RouteHeader
                     height="auto"
                     data={[
                        { title: 'Өрөөний төрөл', onClick: () => navigate(`/webspaces/${storeid}/reservation/roomType`) },
                        {
                           title: roomType?.name !== '' ? roomType?.name : '...',
                           onClick: () => navigate(`/webspaces/${storeid}/reservation/roomType/${roomType?.id}`),
                           isActive: true,
                        },
                        {
                           title: 'Үнийн тохиргоо',
                           isActive: false,
                        },
                     ]}
                  />
               }
               headAction={
                  <>
                     <Button icon={<GoArrowLeft />} onClick={() => navigate(`/webspaces/${storeid}/reservation/roomType/${roomTypeId}`)} variant="secondary">
                        Болих
                     </Button>

                     <Button variant="primary" icon={<RiAddLine />} onClick={() => setSelected({ isOpen: true, type: 'add', roomTypeId, isMaster: data.length === 0 ? true : false })}>
                        Тохиргоо нэмэх
                     </Button>
                  </>
               }
            />
         </Sticky>
         <Table
            loading={isLoading}
            action={handle}
            data={data?.map((item) => ({ id: item._id, ...item?._source }))}
            columns={columnDef}
            manualPagination
            pagination={pagination}
            setPagination={setPagination}
            manualSorting
         />

         <Dialog open={confirm} onCancel={() => setConfirm(false)}>
            <DeleteContent isLoading={isLoading} modal={setConfirm} handle={() => mutate({ method: 'delete', id: confirm.id })} />
         </Dialog>

         <Dialog title={'Үнийн тохиргоо'} width={800} open={selected?.isOpen} onCancel={() => setSelected({ isOpen: false })}>
            <RateAction refetch={refetch} select={selected} setSelect={setSelected} maxGuestCount={roomType?.maxAdultGuestCount} />
         </Dialog>
      </StyledC>
   )
}

export default Index
const StyledC = styled.form`
   margin-bottom: 80px;
`
const columnDef = [
   {
      header: 'Үндсэн үнэ',
      accessorKey: 'defaultRate',
      enableSorting: false,
      cell: ({ getValue }) => {
         return <StyledPrice> {getValue()?.price}</StyledPrice>
      },
   },
   {
      header: 'Үйлчлүүлэгчийн тоо',
      accessorKey: 'guestCount',
      enableSorting: false,
      cell: ({ row }) => {
         return <StyledPrice> {row?.original?.defaultRate?.guestCount}</StyledPrice>
      },
   },
   {
      header: 'isMaster',
      accessorKey: 'isMaster',
      enableSorting: false,
      size: 100,
      cell: ({ getValue }) => {
         return <TagActive isActive={getValue()}>{getValue() ? `Тийм` : `Үгүй`}</TagActive>
      },
   },
   {
      header: 'Үүсгэсэн огноо',
      accessorKey: 'createdAt',
      cell: ({ getValue }) => getValue()?.slice(0, 16)?.replace('T', ' / ') ?? '',
      defaultHide: true,
   },
]
