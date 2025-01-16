import React, { useEffect, useMemo, useState } from 'react'
import { Tabs, SelectInput, Button, Table, Checkbox, TextInput } from 'components/custom' //Checkbox
import styled from 'styled-components'
import { CiFilter } from 'react-icons/ci'
import { VscListFilter } from 'react-icons/vsc'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import { useGetUsers, columnDefCustomer, FilterSelect } from '../storeuser/UserList'
import { useSegment } from '../storeuser/segment'
import { useSegmentUsers } from '../storeuser/segment/SegmentUsers'
import { useMembership } from '../membership'

const items = [
   { key: 'users', label: 'Нийт хэрэглэгчид' },
   { key: 'segment', label: 'Сегментийн хэрэглэгчид' },
   { key: 'membership', label: 'Гишүүнчлэл' },
]

const initial = {
   user_ids: [],
   amount: '',
   segment: '',
   membership: '',
}

const UserSelect = ({ onSuccess }) => {
   const [current, setCurrent] = useState('users')
   const [switchSelected, setSwitchSelected] = useState(false)
   const { handleSubmit, control, setValue, watch } = useForm({ defaultValues: initial })
   const [filter, setFilter] = useState({ type: '', search: '' })
   const [pagination, setPagination] = useState({ pageSize: 10, pageIndex: 0 })

   const { isLoading, data, isFetchedAfterMount, refetch } = useGetUsers({ setPagination, pagination, filter })

   const { data: segments, isFetching: segmentLoad } = useSegment({ disabled: current !== 'segment' })
   const { data: segmentUsers, isFetchedAfterMount: segmentAfter, isFetching } = useSegmentUsers({ segment_id: watch('segment') })

   const { data: memberships, isLoading: membershipLoad } = useMembership({ disabled: current !== 'membership' })
   const {
      data: membershipUsers,
      isFetching: MSUserFetching,
      isFetchedAfterMount: afterMSUser,
   } = useQuery({
      queryKey: ['membershipUsers', watch('membership')],
      queryFn: () =>
         request({
            mainUrl: window.urls.userservice,
            url: `membership/members/list?ms_tier_id=${watch('membership')}`,
         }),
      enabled: !!watch('membership') && current === 'membership',
   })

   useEffect(() => {
      if (segmentAfter) {
         setValue(
            'user_ids',
            segmentUsers?.map((item) => item.id)
         )
      }
   }, [segmentAfter, watch('segment'), isFetching])

   useEffect(() => {
      if (afterMSUser) {
         setValue(
            'user_ids',
            membershipUsers?.map((item) => item?.user?.id)
         )
      }
   }, [afterMSUser, watch('membership'), MSUserFetching])

   const { mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            url: `loyalty-txn/admin/create`,
            method: 'post',
            body: body,
         }),
      onSuccess: () => onSuccess(),
   })

   const submitHandle = (data) => {
      mutate(data)
   }

   const rowAction = (item, condition) => {
      if (condition) {
         setValue('user_ids', [...watch('user_ids'), item.id])
      } else {
         setValue(
            'user_ids',
            watch('user_ids').filter((el) => el !== item.id)
         )
      }
   }

   const filteredUsers = useMemo(() => {
      let filtered = []
      if (current === 'segment') {
         if (watch('segment') === '') return []
         filtered = segmentUsers ?? []
      } else if (current === 'membership') {
         if (watch('membership') === '') return []
         filtered = membershipUsers?.map((item) => item.user)?.filter((item) => item?.id) ?? []
      } else {
         filtered = data?.users
      }

      const addedAction = filtered?.map((item) => ({ ...item, is_selected: watch('user_ids')?.some((el) => el === item.id), rowAction }))

      return switchSelected ? addedAction?.filter((item) => !!watch('user_ids')?.find((el) => el === item.id)) : addedAction ?? []
   }, [switchSelected, watch('user_ids'), isFetchedAfterMount, segmentAfter, current, watch('segment'), watch('membership'), afterMSUser])

   return (
      <>
         <StyledSelectInput>
            <form onSubmit={handleSubmit(submitHandle)}>
               <TextInput
                  className="text_inp"
                  placeholder="0..."
                  width="300px"
                  sizes="sm"
                  onlyInp
                  label="Нийт хэрэглэгчид өгөх оноо"
                  control={control}
                  rules={{ required: true }}
                  name="amount"
                  type="number"
               />
               {/* <SelectCustomer title="хэрэглэгчид" control={control} name="members" isRow /> */}
               <Tabs
                  className={current === 'users' ? 'tabs' : ''}
                  activeKey={current}
                  onChange={(value) => {
                     setCurrent(value)
                     setSwitchSelected(false)
                     setValue('user_ids', [])
                     setValue('membership', '')
                     setValue('segment', '')
                     setPagination({ pageSize: 10, pageIndex: 0 })
                     setFilter({ type: '', search: '' })
                     if (value === 'users') {
                        refetch()
                     }
                  }}
                  items={items}
               />
               {current === 'segment' && (
                  <SelectInput
                     control={control}
                     name="segment"
                     placeholder="Сегмент сонгох..."
                     options={segments?.map((item) => ({ value: item.id, label: item.title }))}
                     isLoading={segmentLoad}
                  />
               )}
               {current === 'membership' && (
                  <SelectInput
                     control={control}
                     name="membership"
                     placeholder="Гишүүнчлэл сонгох..."
                     options={memberships?.map((item) => ({ value: item.id, label: item.name }))}
                     isLoading={membershipLoad}
                  />
               )}
               <Table
                  loading={isLoading || isFetching || MSUserFetching}
                  columns={[
                     {
                        header: '',
                        accessorKey: 'is_selected',
                        size: 50,
                        cell: ({ row }) => {
                           return (
                              <div>
                                 <Checkbox
                                    checked={row.original?.is_selected}
                                    onChange={(event) => {
                                       row.original?.rowAction(row.original, event)
                                    }}
                                 />
                              </div>
                           )
                        },
                     },
                     ...columnDefCustomer.slice(0, 3),
                  ]}
                  data={filteredUsers}
                  hideAction
                  hideSearch
                  isHideColumnAction
                  manualPagination
                  pagination={pagination}
                  setPagination={setPagination}
                  hideHead={filteredUsers?.length === 0 || current !== 'users'}
                  additionalRight={<FilterSelect {...{ filter, setFilter }} />}
                  headAction={
                     current === 'users' && (
                        <Button
                           onClick={() => {
                              setSwitchSelected((prev) => !prev)
                           }}
                           sizes="sm"
                           variant="secondary"
                           fullradius
                           type="button"
                           icon={switchSelected ? <VscListFilter /> : <CiFilter />}
                        >
                           {switchSelected ? 'Бүгд' : 'Сонгосон хэрэглэгчид'}
                        </Button>
                     )
                  }
               />
               <div className="float_button">
                  <Button type="submit" disabled={watch('user_ids')?.length === 0} variant="primary">
                     Сонгосон хэрэглэгчид хадгалах
                  </Button>
               </div>
            </form>
         </StyledSelectInput>
      </>
   )
}

export default UserSelect

const StyledSelectInput = styled.div`
   margin-top: 0px;
   position: relative;
   .text_inp {
      flex-direction: row;
      align-items: center;
      gap: 20px;
      label {
         margin-bottom: 0px;
      }
      margin-bottom: 8px;
   }
   .tabs {
      margin-bottom: 0px;
   }
   .float_button {
      position: sticky;
      bottom: -25px;
      left: 0px;
      background-color: ${(props) => props.theme.boxBackground};
      padding: 15px 0px;
      border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
      display: flex;
      justify-content: flex-end;
   }
`
