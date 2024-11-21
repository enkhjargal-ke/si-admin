import { useMutation, useQuery } from '@tanstack/react-query'
import { Dialog, Table } from 'components/custom'
import DeleteContent from 'components/DeleteContent'
import AddTextButton from 'pages/storefront/products/component/AddTextButton'
import Label from 'pages/storefront/timeservice/component/Label'
import React, { useState } from 'react'
import styled from 'styled-components'
import { initialAction } from 'utils/config/enums'
import { qKey } from 'utils/config/queryKeys'
import messageAlert from 'utils/MessageAlert'
import request from 'utils/request'
import Action from '../Schedule/Action'
const SelectSchedule = ({ tripId }) => {
   const [select, setSelect] = useState(initialAction)
   const {
      data: tripsSchedule,
      isLoading: isLoadingSchedule,
      refetch: refetchTrips,
   } = useQuery({
      enabled: !!tripId,
      queryKey: [`${qKey.trip_schedule}`, tripId],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `trip-schedule`,
            fullResponse: true,
            searchParams: {
               tripId: tripId,
            },
            method: 'get',
         }),
   })
   const { mutate, isLoading: updateLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: 'delete',
            url: `${qKey.trip}-schedule/${body.id}`,
         }),
      onSuccess: () => {
         setSelect({ isOpen: false })
         messageAlert('Хүсэлт амжилттай')
         refetchTrips()
      },
   })

   const handle = (isOpen, type, data) => {
      setSelect({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   }

   return (
      <StyledC>
         <Label title="Хуваарь" required action={<AddTextButton size="sm" padding="3px 10px" onClick={() => setSelect({ isOpen: true, type: 'add' })} text="Хуваарь нэмэх" />} />
         <Table
            isScroll
            action={handle}
            loading={isLoadingSchedule}
            columns={columnDef}
            hideHead
            data={tripsSchedule?.data?.map((item) => ({ id: item?._id, ...item?._source })) ?? []}
            // manualPagination
            // pagination={pagination}
            // setPagination={setPagination}
            // isHideColumnAction
            // manualSorting
            // sort={sort}
            // setSort={setSort}
         />

         <Dialog width={500} title="Хуваарь оруулах" open={select.isOpen} drawer={select?.type !== 'delete'} onCancel={() => setSelect((prev) => ({ ...prev, isOpen: false }))}>
            {select?.type !== 'delete' && <Action tripId={tripId} setSelect={setSelect} select={select} refetch={refetchTrips} />}
            {select?.type === 'delete' && <DeleteContent handle={() => mutate({ id: select?.data?.id })} modal={(e) => setSelect({ isOpen: e })} isLoading={updateLoading} useMutation />}
         </Dialog>
      </StyledC>
   )
}

export default SelectSchedule
const columnDef = [
   {
      header: 'Эхлэх огноо',
      accessorKey: 'startDate',
      enableHiding: false,
   },
   {
      header: 'Дуусах огноо',
      accessorKey: 'endDate',
      enableHiding: false,
   },
   {
      header: 'Боломжит суудал',
      accessorKey: 'slots',
   },
   {
      header: 'Үлдсэн суудал',
      accessorKey: 'remainingSlots',
   },
]
const StyledC = styled.div``
