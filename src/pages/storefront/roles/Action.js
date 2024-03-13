import styled from 'styled-components'
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import GroupRoles from './GroupRoles'
// import Button from 'components/library/Button';
import DeleteContent from 'components/DeleteContent'
import SetErrorToInput from 'utils/setErroToInput'
import { useMutation, useQuery } from '@tanstack/react-query'
import request, { useReFetch } from 'utils/request'
import { actionTypes as type } from 'utils/config/enums'
// import TextAreaInput from 'components/Inputs/TextAreaInput';
import { TextInput, Button, Skeleton } from 'components/custom'
import { qKey } from 'utils/config/queryKeys'
import { usePermissions } from 'utils/hooks/useQueries'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'

const initial = { name: '', description: '', permissions: [] }

const HandleRole = ({ handle, selected }) => {
   const {
      data: roleData,
      isSuccess,
      isLoading: RoleLoad,
   } = useQuery({
      queryKey: [qKey.role, selected.data?.id ?? ''],
      enabled: !!selected.isOpen,
      queryFn: () => request({ mainUrl: window.urls.auth, url: `role${selected.type !== 'add' ? `/${selected.data?.id}` : ``}`, searchParams: { type: 'NORMAL' } }),
   })

   const { data = [] } = usePermissions()

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.auth,
            method: type[selected.type].method,
            url: selected.data?.id ? `role/${selected.data?.id}` : `role`,
            body: { ...body, type: 'NORMAL' },
            successAlert: true,
            // searchParams: { type:'NORMAL' }
         }),
      onSuccess: () => {
         useReFetch(qKey.role)
         // afterSuccess({ id: qKey.role, resdata: resdata, type: selected.type, dataid: selected.data.id });
         handle(false)
         reset(initial)
      },
      onError: (err) => SetErrorToInput(err, setError),
   })

   const { handleSubmit, control, setValue, watch, setError, reset } = useForm({
      defaultValues: initial,
   })

   useEffect(() => {
      if (isSuccess) {
         reset({ ...roleData, permissions: roleData?.permissions?.map((item) => item.name) })
      } else {
         reset(initial)
      }
   }, [isSuccess])

   const userInfo = watch()

   const userHandle = async (data) => {
      if (selected.type === 'delete') {
         mutate({})
         return
      }
      mutate(data)
   }

   if (selected.type === 'delete') {
      return <DeleteContent protectedKey={permissionKey.delete_role} modal={handle} handle={userHandle} />
   }

   const setValues = (name, value) => {
      setValue(name, value)
   }
   // Хэрэглэгчийн эрхийн нэр - ner ni soligdohgui bn
   return (
      <Container>
         {RoleLoad ? (
            <>
               <Skeleton height="100px" width="100%" styles="margin-bottom:25px;" />
               <Skeleton height="300px" width="100%" styles="margin-bottom:25px;" />
            </>
         ) : (
            <form onSubmit={handleSubmit(userHandle)} className='form'>
               <PermissionWrapper size="lg" accessKey={selected.type === 'edit' ? permissionKey.update_role : permissionKey.create_role}>
                  <div className="rows">
                     <TextInput name="name" label="Хэрэглэгчийн эрхийн нэр" control={control} rules={{ required: 'Хэрэглэгчийн эрхийн нэр' }} placeholder="Хэрэглэгчийн эрхийн нэр" />
                     <TextInput
                        type="textarea"
                        name="description"
                        label="Хэрэглэгчийн эрхийн тухай"
                        control={control}
                        rules={{ required: 'Хэрэглэгчийн эрхийн тухай' }}
                        placeholder="Хэрэглэгчийн эрхийн тухай"
                     />
                     {/* <TextAreaInput
                  name="description"
                  label="Хэрэглэгчийн эрхийн тухай"
                  control={control}
                  rules={{ required: 'Хэрэглэгчийн эрхийн тухай' }}
                  placeholder="Хэрэглэгчийн эрхийн тухай"
               /> */}
                  </div>
               </PermissionWrapper>

               {/* <DropDown childComp={GroupRoles} /> */}
               {/* selected={userInfo.permissions} */}
               <PermissionWrapper size="lg" accessKey={selected.type === 'edit' ? permissionKey.update_role : permissionKey.create_role}>
                  <GroupRoles setValue={setValues} data={data ?? []} selected={userInfo.permissions} />
               </PermissionWrapper>
               <div className="sticky_footer">
                  <PermissionWrapper accessKey={selected.type === 'edit' ? permissionKey.update_role : permissionKey.create_role}>
                     <Button loading={isLoading} sizes="lg" type="submit" icon={type[selected.type]?.icon}>
                        {type[selected.type]?.button_text ?? `Хадгалах`}
                     </Button>
                  </PermissionWrapper>
               </div>
            </form>
         )}
      </Container>
   )
}

export default HandleRole

const Container = styled.div`
   padding-top: 25px;
   /* .button_par {
      display: flex;
      justify-content: flex-end;
   } */
   .rows {
      display: flex;
      gap: 40px;
   }
   .form {
      display: flex;
      flex-direction: column;
      gap: 20px;
   }
`
