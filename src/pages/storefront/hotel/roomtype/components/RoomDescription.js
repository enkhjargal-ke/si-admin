import { useMutation, useQuery } from '@tanstack/react-query'
import { Button, Dialog, ImageHolder, Table, TagActive, TooltipComponent } from 'components/custom'
import Sticky from 'components/custom/utils/Sticky'
import DeleteContent from 'components/DeleteContent'
import ContentImage from 'components/ImageContent'
import Header from 'components/layouts/Header'
import RouteHeader from 'components/RouteHeader'
import React, { useState } from 'react'
import { GoArrowLeft } from 'react-icons/go'
import { RiAddLine } from 'react-icons/ri'
import { TfiCheck } from 'react-icons/tfi'
import { useNavigate, useParams } from 'react-router-dom'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import HandleRoom from './HandleRoom'
const defaultpag = { pageSize: 10, pageIndex: 0 }

const RoomDescription = () => {
   const navigate = useNavigate()
   const [pagination, setPagination] = useState(defaultpag)
   const { roomTypeId, storeid } = useParams()
   const [selected, setSelected] = useState({ isOpen: false, type: 'add', id: undefined })
   const [roomType, setRoomType] = useState()

   const {
      data = [],
      isFetching,
      refetch,
   } = useQuery({
      queryKey: [qKey.reservationRoom, roomTypeId, pagination],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: qKey.reservationRoom,
            fullResponse: true,
            method: 'get',
            searchParams: {
               page: pagination?.pageIndex + 1,
               size: pagination.pageSize,
               typeId: roomTypeId,
            },
         }),
      onSuccess: (resdata) => {
         if (resdata) {
            setPagination((prev) => ({ ...prev, total: resdata.meta?.itemCount }))
         }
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
   })

   const { mutate, isLoading: isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: body.method,
            url: `${qKey.reservationRoom}/${body.id}`,
            body: body.data,
         }),
      onSuccess: () => {
         refetch()
         setSelected({ isOpen: false })
      },
   })

   const handle = (isOpen, type, data) => {
      setSelected({ isOpen: isOpen, type, id: data?.id })
   }
   return (
      <StyledC>
         <Sticky stuckClasses="inscroll_header">
            <Header
               initialLoad={isFetchingRoomType}
               isLoading={isLoading}
               className="header_v3"
               Icon={TfiCheck}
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
                           title: 'Өрөөний дэлгэрэнгүй',
                           isActive: false,
                        },
                     ]}
                  />
               }
               headAction={
                  <>
                     <Button icon={<GoArrowLeft />} onClick={() => navigate(`/webspaces/${storeid}/reservation/roomType/${roomTypeId}`)} variant="secondary">
                        Буцах
                     </Button>
                     <Button icon={<RiAddLine />} onClick={() => setSelected({ isOpen: true, type: 'add' })} variant="primary">
                        Өрөө үүсгэх
                     </Button>
                  </>
               }
            />
         </Sticky>
         <Table
            loading={isFetching}
            action={handle}
            manualPagination
            pagination={pagination}
            setPagination={setPagination}
            data={data?.data?.map((item) => ({ id: item._id, ...item?._source }))}
            columns={columnDef}
         />
         <Dialog title={`Өрөө ${selected.type !== 'delete' ? 'үүсгэх' : 'устгах'}`} width={500} open={selected.isOpen} onCancel={() => setSelected({ isOpen: false })}>
            {selected.type !== 'delete' && <HandleRoom setSelect={setSelected} select={selected} typeId={roomTypeId} refetch={refetch} />}
            {selected.type === 'delete' && (
               <DeleteContent handle={() => mutate({ id: selected?.id, method: 'delete' })} modal={(e) => setSelected((prev) => ({ ...prev, isOpen: e }))} isLoading={isLoading} />
            )}
         </Dialog>
      </StyledC>
   )
}

export default RoomDescription
const StyledC = styled.form`
   margin-bottom: 80px;
`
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
   },
   {
      header: 'Давхар',
      accessorKey: 'floor',
      enableSorting: false,
      size: 100,
   },
   {
      header: 'Дугаар',
      accessorKey: 'roomNumber',
      size: 100,
      enableSorting: false,
   },
   {
      header: 'Хэмжээ(м²)',
      accessorKey: 'dimension',
      enableSorting: false,
   },
   {
      header: 'Нийтэлсэн',
      accessorKey: 'isPublished',
      enableSorting: false,
      cell: ({ getValue }) => {
         return <TagActive isActive={getValue()}>{getValue() ? `Тийм` : `Үгүй`}</TagActive>
      },
   },
   {
      header: 'Унтлагын өрөө',
      accessorKey: 'bedroomCount',
      enableSorting: false,
   },
   {
      header: 'Угаалгын өрөө',
      accessorKey: 'bathroomCount',
      enableSorting: false,
   },
]
