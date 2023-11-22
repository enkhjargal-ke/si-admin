import styled from 'styled-components';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { SendOutlined } from '@ant-design/icons';
import { useMutation } from '@tanstack/react-query';
import request, { useReFetch } from 'utils/request';
import SetErrorToInput from 'utils/setErroToInput';
import DeleteContent from 'components/DeleteContent';
import SelectComp, { Option } from 'components/Inputs/SelectInput';
import { validEmail, validPhoneNum } from 'utils/setErroToInput';
import { TextInput, Button } from 'components/custom';
import { actionTypes as type } from 'utils/config/enums';

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '', password: '', roleIds: [] };

const HandleUsers = ({ handle, selected, rolesData, handleInvite }) => {
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.auth,
            url: `user${type[selected.type]?.method !== 'post' ? `/${selected.data.id}` : ''}`,
            method: type[selected.type]?.method,
            body: body,
         }),
      onSuccess: () => {
         useReFetch('user');
         handle(false);
      },
      onError: (err) => SetErrorToInput(err, setError),
   });
   const { handleSubmit, control, setError, reset } = useForm({
      defaultValues: initial,
   });

   useEffect(() => {
      if (selected.data?.id) {
         reset({ ...selected.data, roleIds: selected.data?.roles?.map((el) => el.id) });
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

   if (selected.type === 'delete') return <DeleteContent handle={DeleteHandle} isLoading={isLoading} />;

   return (
      <Container>
         <form onSubmit={handleSubmit(submitHandle)}>
            <div className="rows">
               <TextInput
                  name="firstName"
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
               <SelectComp
                  name="roleIds"
                  rules={{ required: 'Хэрэглэгчийн эрх сонгонуу' }}
                  control={control}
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
               {selected.type === 'add' && (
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
               {selected.type === 'add' ? (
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
               <Button loading={isLoading} sizes="lg" type="submit" >
                  {type[selected.type]?.button_text ?? `Хадгалах`}
               </Button>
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
   }
   .button_par {
      display: flex;
      justify-content: space-between;
      padding-top: 20px;
   }
`;
