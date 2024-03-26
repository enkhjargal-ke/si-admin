import styled from 'styled-components'
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
// import { SendOutlined } from '@ant-design/icons';
import { useMutation } from '@tanstack/react-query'
import request, { useReFetch } from 'utils/request'
import SetErrorToInput from 'utils/setErroToInput'
import DeleteContent from 'components/DeleteContent'
import { TextInput, Table, Checkbox } from 'components/custom'
// import { actionTypes as type } from 'utils/config/enums';
import { qKey } from 'utils/config/queryKeys'
import { permissionKey } from 'components/PermissionWrapper'

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '', roles: [] }

const HandleUsers = ({ handle, selected, rolesData }) => {
   const { control, setError, reset, watch, setValue } = useForm({
      defaultValues: initial,
   })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.auth,
            url: `user/${selected.data.id}`,
            method: 'delete',
            body: body,
         }),
      onSuccess: () => {
         useReFetch(qKey.user)
         handle(false)
      },
      onError: (err) => SetErrorToInput(err, setError),
   })

   const { mutate: roleMutate, isLoading: roleLoad } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.auth,
            url: `user${body?.method === 'post' ? `` : `/${selected.data.id}`}`,
            method: body?.method,
            body: body.body,
         }),
      onSuccess: (resdata) => {
         setValue(
            'roles',
            resdata?.roles?.map((el) => el.id)
         )
         useReFetch(qKey.user)
      },
      onError: (err) => SetErrorToInput(err, setError),
   })

   useEffect(() => {
      if (selected.type) {
         reset({ ...selected.data, roles: selected.data?.roles?.map((el) => el.id) })
      } else {
         reset(initial)
      }
   }, [selected.type])

   const roleAction = (check, data) => {
      if (check) {
         roleMutate({ body: { roleId: data.id, action: 'ADD' }, method: 'put' })
         return
      }
      roleMutate({ body: { roleId: data.id, action: 'REMOVE' }, method: 'put' })
   }

   if (selected.type === 'delete') return <DeleteContent protectedKey={permissionKey.remove_user} modal={handle} handle={() => mutate({})} isLoading={isLoading} />

   return (
      <Container>
         <div className="rows">
            <TextInput name="firstName" disabled={true} control={control} label="Нэр" placeholder="Нэр..." />
            <TextInput name="lastName" disabled={true} control={control} label="Овог" placeholder="Овог..." />
         </div>
         <div className="rows">
            <TextInput name="email" disabled={true} control={control} label="И-мэйл хаяг" placeholder="И-мэйл хаяг..." type="email" />
            <TextInput name="phoneNumber" disabled={true} control={control} label="Утасны дугаар" placeholder="Утасны дугаар..." />
         </div>

         <div className="table_comp">
            <Table
               hideHead
               hidePagination
               protectedKey={permissionKey.update_user}
               // hideActions
               loading={roleLoad}
               data={rolesData}
               columns={[
                  {
                     header: 'Төлөв',
                     accessorKey: 'id',
                     size: 60,
                     cell: ({ row }) => {
                        return <Checkbox checked={watch()?.roles?.includes(row.original?.id)} onChange={(e) => roleAction(e, row.original)} />
                     },
                  },
                  ...ColumnDef,
               ]}
            />
         </div>
      </Container>
   )
}

export default HandleUsers

const Container = styled.div`
   padding-bottom: 15px;
   .rows {
      display: flex;
      gap: 40px;
   }
   .table_comp {
      width: 100%;
   }
`

const ColumnDef = [
   {
      header: 'Хэрэглэгчийн эрх',
      accessorKey: 'name',
   },
   {
      header: 'Тайлбар',
      accessorKey: 'description',
   },
   // {
   //    header: 'Хэрэглэгчид',
   //    accessorKey: 'permissions',
   //    cell: ({ getValue }) => (
   //       <Tag isActive>{getValue()?.length}</Tag>
   //    ),
   // },
]
