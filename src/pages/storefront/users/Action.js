import styled from 'styled-components';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { SendOutlined } from '@ant-design/icons';
import { useMutation } from '@tanstack/react-query';
import request, { useReFetch } from 'utils/request';
import SetErrorToInput from 'utils/setErroToInput';
import DeleteContent from 'components/DeleteContent';
import SelectComp, { Option } from 'components/Inputs/SelectInput';
import { validEmail, validPhoneNum } from 'utils/setErroToInput';
import { TextInput, Button, Table, Checkbox } from 'components/custom';
import { actionTypes as type } from 'utils/config/enums';
import { qKey } from 'utils/config/queryKeys';

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '', password: '', roleIds: [] };

const HandleUsers = ({ handle, selected, rolesData, handleInvite }) => {
   const [ roles, setRoles ] = useState([])
   const isCreate = selected.type === 'add';
   // const [role, setRole] = useState({ isOpen: false });
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.auth,
            url: `user${type[selected.type]?.method !== 'post' ? `/${selected.data.id}` : ''}`,
            method: type[selected.type]?.method,
            body: body,
         }),
      onSuccess: () => {
         useReFetch(qKey.user);
         handle(false);
      },
      onError: (err) => SetErrorToInput(err, setError),
   });

   const { mutate: roleMutate, isLoading: roleLoad } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.auth,
            url: `user/${selected.data.id}/role${body?.method === 'post' ? `` : `/${body.body.roleId}`}`,
            method: body?.method,
            body: body.body,
         }),
      onSuccess: (resdata) => {
         setRoles(resdata?.roles??[])
         useReFetch(qKey.user);
      },
      onError: (err) => SetErrorToInput(err, setError),
   });

   const { handleSubmit, control, setError, reset } = useForm({
      defaultValues: initial,
   });

   useEffect(() => {
      if (selected.data?.id) {
         reset({ ...selected.data, roleIds: selected.data?.roles?.map((el) => el.id) });
         setRoles(selected.data?.roles??[])
      } else {
         reset(initial);
      }
   }, [selected.data?.id, selected.type]);

   const submitHandle = (data) => {
      mutate(data);
   };

   const DeleteHandle = () => {
      mutate({});
   };

   const roleAction = (check, data) => {
      if(check){
         roleMutate({ body:{ roleId: data.id }, method:'post' })
         return
      }
      roleMutate({ body:{ roleId: data.id }, method:'delete' })
   };

   if (selected.type === 'delete') return <DeleteContent handle={DeleteHandle} isLoading={isLoading} />;

   return (
      <Container>
         {/* <Dialog open={role.isOpen} onCancel={(e) => setRole({ isOpen: e })}>
            <RoleContent>
               <h1>heheheheheheh</h1>
            </RoleContent>
         </Dialog> */}
         <form onSubmit={handleSubmit(submitHandle)}>
            <div className="rows">
               <TextInput
                  name="firstName"
                  disabled={!isCreate}
                  rules={{
                     required: 'Өөрийн нэр ээ оруулна уу',
                     validate: (value, { lastName }) => (value === lastName ? 'Нэр болон овог адил байна' : null),
                     // ...olyMnText
                  }}
                  control={control}
                  label="Нэр"
                  placeholder="Нэр..."
               />

               <TextInput
                  name="lastName"
                  disabled={!isCreate}
                  rules={{
                     required: 'Өөрийн овог оо оруулна уу',
                     validate: (value, { firstName }) => (value === firstName ? 'Нэр болон овог адил байна' : null),
                     // ...olyMnText
                  }}
                  control={control}
                  label="Овог"
                  placeholder="Овог..."
               />
            </div>

            <div className="rows">
               <TextInput
                  name="email"
                  disabled={!isCreate}
                  control={control}
                  rules={{
                     required: 'Е-мэйл хаяг аа оруулна уу',
                     ...validEmail,
                  }}
                  label="И-мэйл хаяг"
                  placeholder="И-мэйл хаяг..."
                  type="email"
               />

               <TextInput
                  name="phoneNumber"
                  disabled={!isCreate}
                  rules={{
                     required: 'Утасны дугаараа оруулна уу',
                     ...validPhoneNum,
                  }}
                  control={control}
                  label="Утасны дугаар"
                  placeholder="Утасны дугаар..."
               />
            </div>
            <div className="rows">
               {selected.type !== 'add' && (
                  <div className="table_comp">
                     <Table
                        hideHead
                        hidePagination
                        // hideActions
                        loading={roleLoad}
                        data={
                           (roles.map((item) => ({ ...item, selected: true })) ?? [])?.concat(
                              rolesData?.filter((item) => {
                                 let found = roles.find((el) => el.id === item.id);
                                 if (!found) return item;
                              })
                           ) ?? []
                        }
                        columns={[
                           {
                              header: 'Төлөв',
                              accessorKey: 'id',
                              size: 50,
                              cell: ({ row }) => {
                                 return <Checkbox checked={!!row.original?.selected} onChange={(e) => roleAction(e, row.original)} />;
                              },
                           },
                           ...ColumnDef,
                        ]}
                     />
                  </div>
               )}
               {isCreate && (
                  <SelectComp
                     name="roleIds"
                     rules={{ required: 'Хэрэглэгчийн эрх сонгонуу' }}
                     control={control}
                     // onChange={RoleAction}
                     label="Хэрэглэгчийн эрх"
                     mode="multiple"
                     style={{ width: `100%` }}
                     placeholder="Хэрэглэгчийн эрх"
                     maxTagCount="responsive"
                  >
                     {rolesData.map((el, ind) => {
                        return (
                           <Option key={ind} name={el.name} value={el.id}>
                              {el.name}
                           </Option>
                        );
                     })}
                  </SelectComp>
               )}
               {isCreate && (
                  <TextInput
                     name="password"
                     type="password"
                     rules={{
                        required: 'Нууц үг оруулна уу',
                        pattern: { value: /^(?=.{6,}$).*/, message: '6 ба түүнээс дээш урттай байх ёстой' },
                     }}
                     control={control}
                     // disabled={selected.type !== "add"}
                     label="Нууц үг"
                     placeholder="Нууц үг..."
                  />
               )}
            </div>
            <div className="button_par">
               {isCreate ? (
                  <Button
                     onClick={() => (handle(false), handleInvite(true))}
                     loading={isLoading}
                     icon={<SendOutlined />}
                     sizes="lg"
                     variant="default"
                  >
                     Хэрэглэгч урих
                  </Button>
               ) : (
                  <div></div>
               )}
               {isCreate && (
                  <Button loading={isLoading} sizes="lg" type="submit">
                     {type[selected.type]?.button_text ?? `Хадгалах`}
                  </Button>
               )}
            </div>
         </form>
      </Container>
   );
};

export default HandleUsers;

const Container = styled.div`
   padding: 25px 0px;
   .rows {
      display: flex;
      gap: 20px;
      .table_comp {
         width: 100%;
      }
   }
   .button_par {
      display: flex;
      justify-content: space-between;
      padding-top: 20px;
   }
`;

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
];
