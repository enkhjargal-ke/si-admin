import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { SelectInput, TextInput, Button, Dialog, Table } from 'components/custom'
import { useMutation, useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import { IoMdAdd } from 'react-icons/io'
import moment from 'moment'
import DeleteContent from 'components/DeleteContent'

const perkList = [
   { type_field: 'order', label: 'Бүтээгдэхүүн худалдан авахад' },
   { type_field: 'trip', label: 'Аялал захиалга хийхэд' },
   { type_field: 'booking', label: 'Цаг захиалга хийхэд' },
   { type_field: 'reservation', label: 'Буудал захиалга хийхэд' },
]
const amoutType = [
   { value: 'percent', label: 'Хувь' },
   { value: 'amount', label: 'Дүн' },
]

function PerkAction({ typeid }) {
   const [select, setSelect] = useState({ isOpen: false, type: 'add', data: {} })

   const { data, isLoading, refetch } = useQuery({
      queryKey: [`membership/perks/list`],
      queryFn: () =>
         request({
            url: `membership/perks/list`,
            mainUrl: window.urls.userservice,
            searchParams: {
               size: 10000,
               // search: search,
               sort: `createdAt:desc`,
               ms_tier_id: typeid,
            },
         }),
   })

   return (
      <div>
         <Table
            isHideColumnAction
            headAction={
               <Button onClick={() => setSelect({ isOpen: true, type: 'add' })} icon={<IoMdAdd />} variant="secondary" fullradius>
                  Нэмэх
               </Button>
            }
            action={(cond, type, data) => setSelect({ isOpen: cond, type: type, data })}
            loading={isLoading}
            data={data}
            columns={columnDef}
         />
         <Dialog width={700} title="Нэмэлт нөхцөлүүд" open={select.isOpen} onCancel={() => setSelect({ isOpen: false })}>
            <SelectPerk {...{ typeid, refetch, setSelect, selected: select }} />
         </Dialog>
      </div>
   )
}

export default PerkAction

const SelectPerk = ({ typeid, refetch, setSelect, selected }) => {
   const [values, setValues] = useState({})

   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.userservice,
            // url: `membership/perk`,
            url: `membership/perk${body?.method !== 'post' ? `/${values?.id}` : ``}`,
            // method: body.method,
            method: body.method,
            body: body?.data,
         }),
      onSuccess: () => {
         refetch()
         setSelect({ isOpen: false })
      },
   })

   const finalSubmit = () => {
      if (selected?.type === 'add') {
         mutate({ method: 'post', data: { ms_tier_id: typeid, ...values } })
         return
      }
      mutate({ method: 'put', data: { ms_tier_id: typeid, ...values } })
   }

   useEffect(() => {
      if (selected?.type !== 'add') {
         setValues(selected.data)
      }
   }, [])

   if (selected.type === 'delete') {
      return (
         <DeleteContent
            isLoading={isLoading}
            handle={() => {
               mutate({ method: 'delete' })
               // navigate(-1)
            }}
         />
      )
   }

   return (
      <StyledContainer>
         {perkList?.map((item, index) => {
            return (
               <div key={index} className="item_list">
                  {item.label}
                  <SelectInput
                     value={values[`${item.type_field}_type`]}
                     onChange={(value) => {
                        setValues((prev) => ({ ...prev, [`${item.type_field}_type`]: value, [`${item.type_field}_value`]: '' }))
                     }}
                     options={amoutType}
                     onlyInp
                  />
                  {values[`${item.type_field}_type`] ? (
                     <TextInput
                        value={values[`${item.type_field}_value`] ?? ''}
                        onChange={(_, value) => setValues((prev) => ({ ...prev, [`${item.type_field}_value`]: value }))}
                        onlyInp
                        addonBefore={values[`${item.type_field}_type`] === 'percent' ? '%' : '₮'}
                        type="number"
                     />
                  ) : (
                     <span />
                  )}
               </div>
            )
         })}
         <div className="btn_par">
            <Button onClick={() => finalSubmit()} loading={isLoading} disabled={!Object.keys(values)?.some((item) => !!values[item])} fullradius>
               Нөхцөлүүд хадгалах
            </Button>
         </div>
      </StyledContainer>
   )
}

const StyledContainer = styled.div`
   .btn_par {
      margin-top: 30px;
      display: flex;
      width: 100%;
      justify-content: end;
   }
   .item_list {
      display: grid;
      grid-template-columns: 32% 1fr 1fr;
      gap: 25px;
      align-items: center;
      padding: 12px 0px;
      // padding-bottom:10px;
      // margin-bottom:10px;
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
   }
`

const columnDef = [
   {
      header: 'Үүсгэсэн огноо',
      accessorKey: 'created_at',
      cell: ({ getValue }) => moment(getValue()).format('YYYY-MM-DD / HH:mm'),
   },
   {
      header: 'Бүтээгдэхүүн',
      accessorKey: 'order_value',
      cell: ({ getValue, row }) => (
         <span>
            {getValue()} {getValue() ? (row.original.order_type === 'percent' ? '%' : '₮') : ``}
         </span>
      ),
   },
   {
      header: 'Цаг захиалга',
      accessorKey: 'booking_value',
      cell: ({ getValue, row }) => (
         <span>
            {getValue()} {getValue() ? (row.original.booking_type === 'percent' ? '%' : '₮') : ``}
         </span>
      ),
   },
   {
      header: 'Буудал',
      accessorKey: 'reservation_value',
      cell: ({ getValue, row }) => (
         <span>
            {getValue()} {getValue() ? (row.original.reservation_type === 'percent' ? '%' : '₮') : ``}
         </span>
      ),
   },
   {
      header: 'Аялал',
      accessorKey: 'trip_value',
      cell: ({ getValue, row }) => (
         <span>
            {getValue()} {getValue() ? (row.original.trip_type === 'percent' ? '%' : '₮') : ``}
         </span>
      ),
   },
]

// {
//     "ms_tier_id": "string",
//     "order_type": "percent",
//     "order_value": 0,
//     "trip_type": "percent",
//     "trip_value": 0,
//     "booking_type": "percent",
//     "booking_value": 0,
//     "reservation_type": "percent",
//     "reservation_value": 0
// }
