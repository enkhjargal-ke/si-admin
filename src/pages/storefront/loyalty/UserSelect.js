import React, { useState } from 'react'
import { Tabs, SelectInput, Button, Table } from 'components/custom' //Checkbox
import styled from 'styled-components'
import { useForm } from 'react-hook-form'
import { useGetUsers, columnDefCustomer, FilterSelect } from '../storeuser/UserList'

const items = [
   { key: 'users', label: 'Нийт хэрэглэгчид' },
   { key: 'segment', label: 'Сегментийн хэрэглэгчид' },
   { key: 'membership', label: 'Гишүүнчлэл' },
]

const initial = {
   members: [],
}

const UserSelect = () => {
   const [current, setCurrent] = useState('users')
   const {
      handleSubmit,
      //   control,
      formState: { isDirty },
   } = useForm({ defaultValues: initial })
   const [filter, setFilter] = useState({ type: '', search: '' })
   const [pagination, setPagination] = useState({ pageSize: 10, pageIndex: 0 })

   const { isLoading, data } = useGetUsers({ setPagination, pagination, filter })

   const submitHandle = () => {
      //   console.log(data)
   }

   return (
      <>
         <Tabs activeKey={current} onChange={setCurrent} items={items} fill />
         <StyledSelectInput>
            {current !== 'users' && <SelectInput placeholder="" />}
            {/* <SelectInput placeholder="Хэрэглэгч сонгох" /> */}
            <form onSubmit={handleSubmit(submitHandle)}>
               {/* <SelectCustomer title="хэрэглэгчид" control={control} name="members" isRow /> */}
               <Table
                  loading={isLoading}
                  columns={[
                     // {
                     //    header: '',
                     //    accessorKey: 'lastName',
                     //    size:50,
                     //    cell: ({ row }) =>{
                     //       return <div>
                     //          <Checkbox />
                     //       </div>
                     //    }
                     // },
                     ...columnDefCustomer.slice(0, 3),
                  ]}
                  data={data?.users ?? []}
                  hideAction
                  hideSearch
                  isHideColumnAction
                  manualPagination
                  pagination={pagination}
                  setPagination={setPagination}
                  additionalRight={<FilterSelect {...{ filter, setFilter }} />}
               />
               <Button type="submit" disabled={!isDirty} variant="primary">
                  Хадгалах
               </Button>
            </form>
         </StyledSelectInput>
      </>
   )
}

export default UserSelect

const StyledSelectInput = styled.div`
   margin-top: 25px;
`
